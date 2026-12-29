// api/analyze.js — Vercel Serverless Function (runs securely on the server)
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error: 'Missing GEMINI_API_KEY. Add it in Vercel Project Settings → Environment Variables and redeploy.',
    });
  }

  let body;
  try {
    body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
  } catch {
    return res.status(400).json({ error: 'Invalid JSON body.' });
  }

  const { photos, userProfile } = body;

  const toInlinePart = (dataUrl) => {
    if (typeof dataUrl !== 'string') return null;
    const match = dataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
    if (!match) return null;
    return {
      inlineData: {
        mimeType: match[1],
        data: match[2],
      },
    };
  };

  const slots = [
    { key: 'front', label: 'Front face photo' },
    { key: 'left', label: 'Left 45-degree face angle' },
    { key: 'right', label: 'Right 45-degree face angle' },
    { key: 'body', label: 'Full-body photo (proportions)' },
  ];

  const imageParts = [];
  let imageCount = 0;

  for (const slot of slots) {
    const part = toInlinePart(photos?.[slot.key]);
    if (part) {
      imageParts.push({ text: `Photo label: ${slot.label}` });
      imageParts.push(part);
      imageCount += 1;
    }
  }

  if (imageCount === 0) {
    return res.status(400).json({
      error: 'No readable uploaded photos were received. Upload at least a front photo.',
    });
  }

  const gender = userProfile?.gender || 'All / Unisex';
  const ageRange = userProfile?.ageRange || '18–24';

  const prompt = `You are Veyra, an objective personal stylist and grooming analyst.
Carefully inspect the attached photo(s) for THIS specific individual.

User-selected preferences:
- Style / gender category: ${gender}
- Age range: ${ageRange}

Strict rules:
1. Analyze ONLY what is actually visible in these photos. Do NOT default to generic labels like "Soft Square" or "Warm-Olive" unless they genuinely match this person.
2. Notice lighting limitations. If indoor yellow/dim lighting could skew undertone reading, state that clearly in "lightingNote".
3. Never insult the person or diagnose medical skin conditions — cosmetic appearance observations only.
4. Every "why", "cons", "avoidIf", and color "reason" MUST reference THIS person's specific visible traits (face shape, forehead/cheekbone/jawline balance, hair texture/density, skin depth/undertone/contrast, or body proportions if full-body photo is provided).
5. Vary match scores realistically (roughly 72–97) so better matches clearly stand above weaker ones.
6. Return valid JSON ONLY matching the exact structure below (no markdown, no extra commentary):

{
  "summary": "2-sentence personalized overview referencing their visible traits.",
  "lightingNote": "Brief honest note about photo lighting/angle clarity and undertone confidence.",
  "faceShape": "e.g., Oval, Round, Square, Soft Square, Heart, Diamond, or Oblong",
  "jawline": "Short observed description of jaw width/angle/chin",
  "undertone": "e.g., Warm, Cool, Neutral, Warm-Olive, Cool-Olive, Deep-Neutral",
  "contrast": "Low | Medium | High",
  "hairTextureEstimate": "Straight | Wavy | Curly | Coily",
  "skinNotes": [
    { "text": "Observed cosmetic trait + gentle focus area", "tone": "emerald" },
    { "text": "Second observed trait or hydration/balance note", "tone": "amber" }
  ],
  "bestColors": [
    { "name": "Color Name", "hex": "#000000", "reason": "Why it suits THIS person's undertone & contrast" }
  ],
  "avoidColors": [
    { "name": "Color Name", "hex": "#000000", "reason": "Why it clashes with or washes out THIS person" }
  ],
  "hairRecommendations": [
    {
      "title": "Specific haircut name",
      "subCategory": "Short | Medium | Long",
      "score": 92,
      "swatches": ["#2C241E", "#4A3C31", "#E6DFD5"],
      "why": [
        "Specific reason tied to THIS person's face ratios & hair texture",
        "Second specific reason tied to jaw/forehead/cheekbones"
      ],
      "pros": ["Practical benefit 1", "Practical benefit 2"],
      "cons": ["Specific drawback/trade-off for THIS person"],
      "avoidIf": "Specific situation or preference where this user should skip this cut",
      "stylistTip": "Exact phrasing to tell a barber or stylist"
    }
  ],
  "outfitRecommendations": [
    {
      "title": "Specific outfit or garment name",
      "subCategory": "Casual | Formal | Ethnic/Festive | Streetwear",
      "score": 93,
      "swatches": ["#1E3A5F", "#F3EAD8", "#7B3F00"],
      "why": [
        "Why these colors suit THIS person's undertone & contrast",
        "Why this cut/neckline/silhouette works for their frame/face"
      ],
      "pros": ["Benefit 1", "Benefit 2"],
      "cons": ["Specific drawback for THIS person's tone, frame, or climate"],
      "avoidIf": "Specific fit/shade mistake this user should avoid",
      "stylistTip": "Practical pairing/styling tip"
    }
  ],
  "skinRecommendations": [
    {
      "title": "Ingredient/product category (no fake brand claims)",
      "subCategory": "Cleanser | Serum | Moisturizer | Sunscreen",
      "score": 91,
      "why": [
        "Why it fits THIS person's visible skin cues and ${ageRange} age range"
      ],
      "pros": ["Benefit 1"],
      "cons": ["Practical trade-off or adjustment tip"],
      "concerns": "Cosmetic guidance only: patch test first and consult a dermatologist for persistent issues."
    }
  ]
}

Counts required:
- bestColors: exactly 5 items
- avoidColors: exactly 3 items
- hairRecommendations: exactly 3 items (one Short, one Medium, one Long matching ${gender})
- outfitRecommendations: exactly 4 items (Casual, Formal, Ethnic/Festive, Streetwear matching ${gender})
- skinRecommendations: exactly 3 items`;

 // Primary model can still be overridden via GEMINI_MODEL in Vercel
  // (Note: gemini-3.1-flash-lite stays active until May 7, 2027)
  const modelsToTry = [
    ...new Set([
      process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite',
      'gemini-3.1-flash-lite',
      'gemini-3.6-flash',
      'gemini-3.8-flash',
    ]),
  ];

  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  let lastStatus = 503;
  let lastError = 'All AI models are temporarily busy. Please try again in a minute.';

  try {
    for (let i = 0; i < modelsToTry.length; i++) {
      const model = modelsToTry[i];
      const apiRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': apiKey,
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [{ text: prompt }, ...imageParts],
              },
            ],
            generationConfig: {
              responseMimeType: 'application/json',
            },
          }),
        }
      );

      const rawText = await apiRes.text();
      let apiData = null;
      try {
        apiData = JSON.parse(rawText);
      } catch {
        apiData = null;
      }

      if (!apiRes.ok) {
        lastStatus = apiRes.status;
        lastError =
          apiData?.error?.message ||
          `Gemini API request failed (HTTP ${apiRes.status}).`;

        const retryable = [404, 429, 500, 503, 504].includes(apiRes.status);
        if (retryable && i < modelsToTry.length - 1) {
          await sleep(750);
          continue;
        }
        return res.status(lastStatus).json({ error: lastError });
      }

      const candidateText = apiData?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      if (!candidateText) {
        lastStatus = 502;
        lastError = 'The AI model returned an empty response. Try clearer, well-lit photos.';
        if (i < modelsToTry.length - 1) {
          await sleep(500);
          continue;
        }
        return res.status(502).json({ error: lastError });
      }

      const cleaned = candidateText
        .replace(/^```json\s*/i, '')
        .replace(/^```\s*/i, '')
        .replace(/```$/i, '')
        .trim();

      try {
        const parsed = JSON.parse(cleaned);
        return res.status(200).json(parsed);
      } catch {
        lastStatus = 502;
        lastError = 'The AI model returned invalid JSON. Please try again.';
        if (i < modelsToTry.length - 1) {
          await sleep(500);
          continue;
        }
        return res.status(502).json({ error: lastError });
      }
    }

    return res.status(lastStatus).json({ error: lastError });
  } catch (err) {
    return res.status(500).json({
      error: err?.message || 'Failed to analyze photos on the server.',
    });
  }
}