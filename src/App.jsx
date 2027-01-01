import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  Sparkles,
  Camera,
  Upload,
  Check,
  CheckCircle2,
  ShieldCheck,
  ChevronRight,
  ArrowLeft,
  Compass,
  Shuffle,
  Bookmark,
  Search,
  SlidersHorizontal,
  Lock,
  Unlock,
  Star,
  AlertTriangle,
  ThumbsUp,
  ThumbsDown,
  ExternalLink,
  X,
  Sun,
  Droplets,
  User,
  Scissors,
  Shirt,
  Palette,
  Footprints,
  Users,
  Bell,
  RefreshCw,
  Info,
  Loader2,
  ScanFace,
  Award,
} from 'lucide-react';

// ============================================================================
// 1. MOCK STYLE DNA & CATALOG DATA
// ============================================================================

const BEST_COLORS = [
  { name: 'Olive', hex: '#556B2F' },
  { name: 'Deep Navy', hex: '#1E3A5F' },
  { name: 'Terracotta', hex: '#C66B4F' },
  { name: 'Warm Cream', hex: '#F3EAD8' },
  { name: 'Forest Green', hex: '#1B4D3E' },
];

const AVOID_COLORS = [
  { name: 'Neon Yellow', hex: '#E8FF00' },
  { name: 'Cool Pastel Pink', hex: '#F4C2D7' },
  { name: 'Stark Ash Grey', hex: '#B2B7BD' },
];

const CONTEXT_PILLS = [
  'All',
  'Casual Outing',
  'Professional',
  'Special Occasion',
  'Summer',
  'Winter',
  'Monsoon',
];

const HAIR_SUB_PILLS = ['All', 'Short', 'Medium', 'Long'];

const SKIN_SUB_PILLS = ['All', 'Cleanser', 'Serum', 'Moisturizer', 'Sunscreen'];

const SURPRISE_OCCASIONS = [
  'Casual Outing',
  'Professional',
  'Special Occasion',
  'Summer',
  'Winter',
];

const GENDER_OPTIONS = ['Male', 'Female', 'All / Unisex'];
const AGE_RANGES = ['Under 18', '18–24', '25–34', '35+'];

function ageToRange(num) {
  if (!num || isNaN(num)) return null;
  if (num < 18) return 'Under 18';
  if (num <= 24) return '18–24';
  if (num <= 34) return '25–34';
  return '35+';
}

// Curated Unsplash photography mapped by item ID (with safe object-top framing for portraits)
const ITEM_IMAGES = {
  // Hair (Male & Unisex)
  'hair-1': 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=600&q=80',
  'hair-2': 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
  'hair-3': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
  'hair-4': 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
  // Hair (Female)
  'hair-f1': 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=600&q=80',
  'hair-f2': 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80',
  'hair-f3': 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
  // Outfits (Male & Unisex)
  'out-1': 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=600&q=80',
  'out-2': 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=600&q=80',
  'out-3': 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80',
  'out-4': 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80',
  'out-5': 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600&q=80',
  'out-6': 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=600&q=80',
  // Outfits (Female)
  'out-f1': 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80',
  'out-f2': 'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?auto=format&fit=crop&w=600&q=80',
  'out-f3': 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=600&q=80',
  'out-f4': 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=600&q=80',
  // Skincare
  'skin-1': 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=600&q=80',
  'skin-2': 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80',
  'skin-5': 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=600&q=80',
  'skin-3': 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=600&q=80',
  'skin-4': 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80',
  // Palettes
  'pal-1': 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=600&q=80',
  'pal-2': 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80',
  'pal-3': 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80',
};

// Sample multi-angle portrait thumbnails for instant onboarding simulation
const SAMPLE_PORTRAITS = {
  Male: {
    front: '/male-front.png',
    left: '/male-left.png',
    right: '/male-right.png',
    body: '/male-fullbody.png',
  },
  Female: {
    front: '/female-front.png',
    left: '/female-left.png',
    right: '/female-right.png',
    body: '/female-fullbody.png',
  },
};

const COLOR_PALETTES = [
  {
    id: 'pal-1',
    name: 'Earth & Olive Harmony',
    category: 'Palette',
    subCategory: 'Warm-Olive',
    swatches: ['#556B2F', '#F3EAD8', '#5C4033'],
    baseScore: 95,
    occasions: ['Casual Outing', 'College', 'Summer', 'Date / Night Out'],
    why: [
      'Olive and warm cream neutralize yellow-green undertones for a naturally rested look.',
      'Espresso brown grounds the outfit without creating harsh contrast.',
    ],
    pros: ['Effortless to mix and match', 'Looks expensive even in basic cotton'],
    cons: ['Cream tops stain easily during monsoon commutes'],
    concerns: 'Avoid pairing with stark white sneakers; opt for off-white or tan.',
    reviews: {
      rating: 4.9,
      count: 412,
      quotes: [
        '“Switching from stark white to warm cream instantly brightened my face.”',
        '“Olive + cream is my foolproof weekend formula now.”',
      ],
    },
  },
  {
    id: 'pal-2',
    name: 'Executive Navy & Slate',
    category: 'Palette',
    subCategory: 'Sharp',
    swatches: ['#1E3A5F', '#F3EAD8', '#7B3F00'],
    baseScore: 94,
    occasions: ['Professional', 'Special Occasion', 'Winter', 'Date / Night Out'],
    why: [
      'Deep navy gives you sharp authority without washing out warm-olive skin like pure black can.',
      'Cognac/tan leather accents warm up the palette.',
    ],
    pros: ['Universally flattering in office lighting', 'Works across all 4 seasons'],
    cons: ['Can feel too formal for relaxed weekend hangouts'],
    concerns: 'Keep navy rich and saturated—faded navy can look dull against medium contrast.',
    reviews: {
      rating: 4.8,
      count: 329,
      quotes: [
        '“Wore navy + cognac loafers to my interview and felt super confident.”',
        '“Way softer on my skin tone than charcoal grey.”',
      ],
    },
  },
  {
    id: 'pal-3',
    name: 'Festive Forest & Gold',
    category: 'Palette',
    subCategory: 'Rich',
    swatches: ['#1B4D3E', '#C66B4F', '#D4AF37'],
    baseScore: 93,
    occasions: ['Special Occasion', 'Winter', 'Date / Night Out'],
    why: [
      'Deep emerald/forest green brings out natural warmth in your undertone.',
      'Subtle antique gold and terracotta accents elevate evening and wedding fits.',
    ],
    pros: ['Photogenic under warm evening lights', 'Stands out without looking loud'],
    cons: ['Feels heavy for midday summer errands'],
    concerns: 'Stick to matte or textured fabrics so the rich tones stay refined.',
    reviews: {
      rating: 4.9,
      count: 278,
      quotes: [
        '“Got more compliments in forest green than I ever did in black.”',
        '“Looks incredible in wedding photography.”',
      ],
    },
  },
];

const CATALOG_ITEMS = [
  // -------------------- HAIR (MALE & UNISEX) --------------------
  {
    id: 'hair-1',
    title: 'Textured Crop Fade',
    category: 'Hair',
    subCategory: 'Short',
    gender: 'Male',
    vibe: 'Sharp',
    maintenance: 'Low',
    textures: ['Wavy', 'Straight', 'Curly'],
    baseScore: 94,
    swatches: ['#2C241E', '#4A3C31', '#E6DFD5'],
    contextScores: {
      'Casual Outing': 93,
      Professional: 96,
      'Special Occasion': 92,
      Summer: 95,
      Winter: 89,
      Monsoon: 94,
    },
    isQuickUpgrade: true,
    why: [
      'Clean tapered sides sharpen your Soft Square jawline without making your face look wider.',
      'Subtle crown texture adds vertical lift that balances cheekbone width.',
    ],
    pros: ['Takes under 3 minutes to style', 'Stays neat in heat and humidity', 'Works for both office and weekend'],
    cons: ['Needs a side trim every 3–4 weeks to stay crisp'],
    concerns: 'If your hair is very straight, ask your barber for point-cutting on top so it does not lie flat.',
    reviews: {
      rating: 4.8,
      count: 642,
      quotes: [
        '“Best low-effort cut I have tried—looks sharp even right out of the shower.”',
        '“My barber nailed it with a #2 taper; zero daily blow-drying needed.”',
      ],
    },
  },
  {
    id: 'hair-2',
    title: 'Medium Curtain Flow',
    category: 'Hair',
    subCategory: 'Medium',
    gender: 'Male',
    vibe: 'Casual',
    maintenance: 'Medium',
    textures: ['Wavy', 'Curly'],
    baseScore: 91,
    swatches: ['#3A2E25', '#6B5443', '#D9CFC1'],
    contextScores: {
      'Casual Outing': 95,
      Professional: 84,
      'Special Occasion': 93,
      Summer: 82,
      Winter: 94,
      Monsoon: 78,
    },
    isQuickUpgrade: false,
    why: [
      'Soft layers around the temples complement your Soft Square bone structure.',
      'Natural movement works effortlessly with wavy or textured hair.',
    ],
    pros: ['Relaxed, modern aesthetic', 'Grows out gracefully between cuts'],
    cons: ['Can feel warm around the neck in peak summer', 'Requires sea-salt spray or light cream'],
    concerns: 'High monsoon humidity can cause frizz—keep a lightweight leave-in serum handy.',
    reviews: {
      rating: 4.7,
      count: 418,
      quotes: [
        '“Looks great pushed back with just fingers and a dab of matte cream.”',
        '“Takes a couple months to grow out, but totally worth it.”',
      ],
    },
  },
  {
    id: 'hair-3',
    title: 'Clean Buzz with Soft Fade',
    category: 'Hair',
    subCategory: 'Short',
    gender: 'Male',
    vibe: 'Streetwear',
    maintenance: 'Low',
    textures: ['Coily', 'Curly', 'Straight', 'Wavy'],
    baseScore: 87,
    swatches: ['#22201E', '#4F4A45', '#D6D3D1'],
    contextScores: {
      'Casual Outing': 90,
      Professional: 86,
      'Special Occasion': 81,
      Summer: 96,
      Winter: 79,
      Monsoon: 95,
    },
    isQuickUpgrade: false,
    why: [
      'Highlights your strong Soft Square jawline and brow symmetry.',
      'Zero frizz or sweat-flattening issues in hot weather.',
    ],
    pros: ['Zero morning styling time', 'Ultra-cool in summer & monsoon'],
    cons: ['Shows scalp dryness if you skip moisturizing', 'Requires frequent maintenance'],
    concerns: 'Pair with light stubble or a neatly lined beard to keep facial proportions balanced.',
    reviews: {
      rating: 4.6,
      count: 509,
      quotes: [
        '“Saved me 15 minutes every morning during humid summers.”',
        '“Looks super clean with a subtle fade on the temples.”',
      ],
    },
  },
  {
    id: 'hair-4',
    title: 'Shoulder-Length Textured Layers',
    category: 'Hair',
    subCategory: 'Long',
    gender: 'Unisex',
    vibe: 'Streetwear',
    maintenance: 'High',
    textures: ['Wavy', 'Curly', 'Straight'],
    baseScore: 84,
    swatches: ['#2F241D', '#5E493A', '#E8E0D5'],
    contextScores: {
      'Casual Outing': 89,
      Professional: 74,
      'Special Occasion': 88,
      Summer: 72,
      Winter: 91,
      Monsoon: 70,
    },
    isQuickUpgrade: false,
    why: [
      'Long framing layers soften angular jaw corners for an editorial look.',
      'Can be tied back cleanly for formal or gym settings.',
    ],
    pros: ['Distinctive, high-personality style', 'Great versatility (down or half-up)'],
    cons: ['Needs 15+ mins wash & dry routine', 'Prone to tangles in windy/rainy weather'],
    concerns: 'If you prefer low-maintenance grooming, this cut may feel frustrating after week 2.',
    reviews: {
      rating: 4.5,
      count: 231,
      quotes: [
        '“Love the look in winter, though I always tie it up in peak heat.”',
        '“Conditioner is non-negotiable with this length.”',
      ],
    },
  },

  // -------------------- HAIR (FEMALE) --------------------
  {
    id: 'hair-f1',
    title: 'Textured French Bob',
    category: 'Hair',
    subCategory: 'Short',
    gender: 'Female',
    vibe: 'Sharp',
    maintenance: 'Low',
    textures: ['Wavy', 'Straight', 'Curly'],
    baseScore: 95,
    swatches: ['#3B2820', '#6E4F40', '#F3EAD8'],
    contextScores: {
      'Casual Outing': 94,
      Professional: 96,
      'Special Occasion': 93,
      Summer: 96,
      Winter: 89,
      Monsoon: 92,
    },
    isQuickUpgrade: true,
    why: [
      'Jaw-skimming wispy ends soften Soft Square angles while highlighting cheekbones.',
      'Light texture adds effortless volume without heavy heat styling.',
    ],
    pros: ['Chic, Parisian feel with minimal effort', 'Keeps neck cool in warm weather'],
    cons: ['Needs a trim every 6–8 weeks to keep the crisp line'],
    concerns: 'Ask your stylist for soft point-cut ends instead of a blunt straight line so it frames the jaw gently.',
    reviews: {
      rating: 4.9,
      count: 584,
      quotes: [
        '“Air-dries into the prettiest wave—cut my morning routine in half.”',
        '“Made my cheekbones pop instantly.”',
      ],
    },
  },
  {
    id: 'hair-f2',
    title: 'Soft Layered Wolf Cut',
    category: 'Hair',
    subCategory: 'Medium',
    gender: 'Female',
    vibe: 'Streetwear',
    maintenance: 'Medium',
    textures: ['Wavy', 'Curly', 'Straight'],
    baseScore: 92,
    swatches: ['#2C211B', '#5A4336', '#E5D9C8'],
    contextScores: {
      'Casual Outing': 96,
      Professional: 83,
      'Special Occasion': 91,
      Summer: 86,
      Winter: 94,
      Monsoon: 80,
    },
    isQuickUpgrade: false,
    why: [
      'Crown volume and curtain bangs elongate your Soft Square face shape.',
      'Feathered mid-lengths add natural movement and dimension.',
    ],
    pros: ['Looks effortlessly stylish even slightly messy', 'Grows out smoothly'],
    cons: ['Curtain bangs may need a quick 2-minute round-brush touch-up'],
    concerns: 'Use a light anti-frizz cream during humid monsoon days to keep the layers defined.',
    reviews: {
      rating: 4.8,
      count: 492,
      quotes: [
        '“Best medium cut for wavy hair—zero heavy triangular bulk.”',
        '“Curtain bangs frame my face so nicely when tied in a messy bun.”',
      ],
    },
  },
  {
    id: 'hair-f3',
    title: 'Long Face-Framing Layers',
    category: 'Hair',
    subCategory: 'Long',
    gender: 'Female',
    vibe: 'Casual',
    maintenance: 'Medium',
    textures: ['Wavy', 'Straight', 'Curly'],
    baseScore: 94,
    swatches: ['#422F24', '#7A5B47', '#EFE6DA'],
    contextScores: {
      'Casual Outing': 93,
      Professional: 92,
      'Special Occasion': 97,
      Summer: 81,
      Winter: 95,
      Monsoon: 78,
    },
    isQuickUpgrade: true,
    why: [
      'Cascading collarbone-to-chest layers gently soften jawline corners.',
      'Keeps length while removing weight so hair stays bouncy.',
    ],
    pros: ['Ultra-versatile for weddings, office, or casual days', 'Flattering both open and tied up'],
    cons: ['Takes longer to dry after washing'],
    concerns: 'Apply a heat protectant if blow-drying the front framing pieces.',
    reviews: {
      rating: 4.9,
      count: 710,
      quotes: [
        '“Kept my long hair but finally got shape and bounce around my face.”',
        '“Looks gorgeous with soft waves for festive events.”',
      ],
    },
  },

  // -------------------- OUTFITS / DRESS (MALE & UNISEX) --------------------
  {
    id: 'out-1',
    title: 'Olive Linen Camp-Collar Shirt',
    category: 'Outfits',
    subCategory: 'Casual',
    gender: 'Male',
    vibe: 'Casual',
    maintenance: 'Low',
    baseScore: 95,
    swatches: ['#556B2F', '#F3EAD8', '#3B4A20'],
    contextScores: {
      'Casual Outing': 96,
      Professional: 72,
      'Special Occasion': 82,
      Summer: 97,
      Winter: 62,
      Monsoon: 86,
    },
    isQuickUpgrade: true,
    why: [
      'Warm olive directly harmonizes with your Warm-Olive skin undertone.',
      'Open camp collar elongates the neck and frames a Soft Square jawline.',
    ],
    pros: ['Ultra-breathable in summer heat', 'Pairs effortlessly with cream chinos or dark jeans'],
    cons: ['Natural linen creases easily when packed'],
    concerns: 'Steam or hang-dry after washing; avoid pairing with overly baggy bottoms.',
    reviews: {
      rating: 4.9,
      count: 874,
      quotes: [
        '“Instant upgrade over plain t-shirts—got 3 compliments on day one.”',
        '“Breathable even in 38°C heat and the olive shade looks super rich.”',
      ],
    },
  },
  {
    id: 'out-2',
    title: 'Tailored Deep Navy Structured Blazer',
    category: 'Outfits',
    subCategory: 'Formal',
    gender: 'Male',
    vibe: 'Sharp',
    maintenance: 'Medium',
    baseScore: 94,
    swatches: ['#1E3A5F', '#F3EAD8', '#7B3F00'],
    contextScores: {
      'Casual Outing': 78,
      Professional: 97,
      'Special Occasion': 94,
      Summer: 74,
      Winter: 93,
      Monsoon: 80,
    },
    isQuickUpgrade: false,
    why: [
      'Deep navy flatters your medium contrast far better than harsh jet-black.',
      'Lightly padded shoulders create a clean V-taper silhouette.',
    ],
    pros: ['Elevates even a basic cream tee', 'Boardroom and wedding-reception ready'],
    cons: ['Requires dry-cleaning and proper hanger storage'],
    concerns: 'Choose an unlined hopsack or cotton-blend weave if wearing in warmer months.',
    reviews: {
      rating: 4.8,
      count: 512,
      quotes: [
        '“The structured shoulder line makes my posture look way sharper.”',
        '“Works with dress trousers on Monday and dark denim on Friday.”',
      ],
    },
  },
  {
    id: 'out-3',
    title: 'Festive Ivory & Forest Kurta Set',
    category: 'Outfits',
    subCategory: 'Ethnic/Festive',
    gender: 'Male',
    vibe: 'Ethnic',
    maintenance: 'Low',
    baseScore: 93,
    swatches: ['#1B4D3E', '#F3EAD8', '#C66B4F'],
    contextScores: {
      'Casual Outing': 68,
      Professional: 55,
      'Special Occasion': 97,
      Summer: 86,
      Winter: 90,
      Monsoon: 82,
    },
    isQuickUpgrade: false,
    why: [
      'Forest green + warm ivory is a 10/10 match for Warm-Olive undertones.',
      'Mandarin collar sharpens your neckline and frames facial structure cleanly.',
    ],
    pros: ['Comfortable for long wedding events', 'Stands out from common pastel kurtas'],
    cons: ['Limited to festive or cultural occasions'],
    concerns: 'Keep embroidery subtle—tone-on-tone texture looks more refined than heavy mirror work.',
    reviews: {
      rating: 4.9,
      count: 389,
      quotes: [
        '“Looked incredible under warm evening wedding lights.”',
        '“Breathable cotton-silk blend kept me comfortable for 6 hours.”',
      ],
    },
  },
  {
    id: 'out-4',
    title: 'Terracotta Heavyweight Overshirt',
    category: 'Outfits',
    subCategory: 'Streetwear',
    gender: 'Unisex',
    vibe: 'Streetwear',
    maintenance: 'Low',
    baseScore: 92,
    swatches: ['#C66B4F', '#F3EAD8', '#2A2A2A'],
    contextScores: {
      'Casual Outing': 94,
      Professional: 76,
      'Special Occasion': 80,
      Summer: 64,
      Winter: 96,
      Monsoon: 85,
    },
    isQuickUpgrade: true,
    why: [
      'Earthy terracotta brings out natural warmth in your skin without looking neon.',
      'Boxy cropped hem balances upper-to-lower body proportions cleanly.',
    ],
    pros: ['Acts as a light jacket in winter/AC rooms', 'Durable twill fabric ages well'],
    cons: ['Too thick for humid afternoon sun'],
    concerns: 'Layer over a warm cream tee rather than stark white to keep the color harmony intact.',
    reviews: {
      rating: 4.8,
      count: 461,
      quotes: [
        '“My go-to winter layering piece—adds instant color without trying too hard.”',
        '“Heavy fabric drapes really nicely over the shoulders.”',
      ],
    },
  },
  {
    id: 'out-5',
    title: 'Warm Cream Minimalist Sneakers',
    category: 'Outfits',
    subCategory: 'Footwear & Accessories',
    gender: 'Unisex',
    vibe: 'Casual',
    maintenance: 'Medium',
    baseScore: 91,
    swatches: ['#F3EAD8', '#C8B89D', '#5C4033'],
    contextScores: {
      'Casual Outing': 95,
      Professional: 82,
      'Special Occasion': 76,
      Summer: 93,
      Winter: 90,
      Monsoon: 58,
    },
    isQuickUpgrade: true,
    why: [
      'Warm cream ties directly into your Best Colors palette, unlike harsh optical white.',
      'Low-profile gum sole keeps outfits sleek and versatile.',
    ],
    pros: ['Matches 90% of casual & smart-casual outfits', 'All-day walking comfort'],
    cons: ['Suede marks easily in puddles'],
    concerns: 'Skip these during heavy monsoon rain—swap for dark leather loafers or water-resistant boots.',
    reviews: {
      rating: 4.7,
      count: 720,
      quotes: [
        '“Way easier to keep looking classy than bright white sneakers.”',
        '“Spray them with suede protector on day one and they last ages.”',
      ],
    },
  },
  {
    id: 'out-6',
    title: 'Cognac Leather Penny Loafers',
    category: 'Outfits',
    subCategory: 'Footwear & Accessories',
    gender: 'Male',
    vibe: 'Sharp',
    maintenance: 'Low',
    baseScore: 93,
    swatches: ['#7B3F00', '#5C4033', '#1E3A5F'],
    contextScores: {
      'Casual Outing': 84,
      Professional: 96,
      'Special Occasion': 95,
      Summer: 89,
      Winter: 92,
      Monsoon: 72,
    },
    isQuickUpgrade: false,
    why: [
      'Rich cognac brown pairs seamlessly with navy, olive, and forest green.',
      'Sleek almond toe elongates the leg line cleanly.',
    ],
    pros: ['Slip-on convenience', 'Bridges formal, festive, and smart-casual effortlessly'],
    cons: ['Takes 2–3 wears to break in the heel'],
    concerns: 'Wear with no-show socks for summer chinos or navy dress socks for formal settings.',
    reviews: {
      rating: 4.8,
      count: 344,
      quotes: [
        '“My single most versatile pair of shoes—works with kurtas and blazers alike.”',
        '“Color gets richer after a quick polish.”',
      ],
    },
  },

  // -------------------- OUTFITS / DRESS (FEMALE) --------------------
  {
    id: 'out-f1',
    title: 'Emerald Linen Midi Dress',
    category: 'Outfits',
    subCategory: 'Casual',
    gender: 'Female',
    vibe: 'Casual',
    maintenance: 'Low',
    baseScore: 96,
    swatches: ['#1B4D3E', '#556B2F', '#F3EAD8'],
    contextScores: {
      'Casual Outing': 97,
      Professional: 84,
      'Special Occasion': 90,
      Summer: 98,
      Winter: 64,
      Monsoon: 85,
    },
    isQuickUpgrade: true,
    why: [
      'Rich emerald green makes Warm-Olive skin glow immediately in natural daylight.',
      'V-neckline and cinched waist elongate your neckline and balance proportions.',
    ],
    pros: ['Airy, breathable linen for hot days', 'Dresses up or down in 30 seconds'],
    cons: ['Natural linen creases slightly after sitting'],
    concerns: 'Pair with gold-toned jewelry and tan sandals rather than silver to keep warm harmony.',
    reviews: {
      rating: 4.9,
      count: 688,
      quotes: [
        '“My most-complimented summer dress—feels like pajamas, looks tailored.”',
        '“The emerald tone is unreal against olive skin.”',
      ],
    },
  },
  {
    id: 'out-f2',
    title: 'Tailored Camel Blazer & Trouser Set',
    category: 'Outfits',
    subCategory: 'Formal',
    gender: 'Female',
    vibe: 'Sharp',
    maintenance: 'Medium',
    baseScore: 95,
    swatches: ['#C19A6B', '#F3EAD8', '#5C4033'],
    contextScores: {
      'Casual Outing': 80,
      Professional: 98,
      'Special Occasion': 91,
      Summer: 76,
      Winter: 95,
      Monsoon: 78,
    },
    isQuickUpgrade: false,
    why: [
      'Warm camel harmonizes with your undertone without looking washed out like cool grey.',
      'High-waisted straight trousers create a sleek, confident silhouette.',
    ],
    pros: ['Separates easily into 5+ work outfits', 'Polished boardroom presence'],
    cons: ['Needs light steaming between wears'],
    concerns: 'Layer with a deep navy or forest green silk cami underneath for crisp contrast.',
    reviews: {
      rating: 4.9,
      count: 421,
      quotes: [
        '“Wore this to my presentation and felt unstoppable.”',
        '“The warm camel shade looks way more expensive than black.”',
      ],
    },
  },
  {
    id: 'out-f3',
    title: 'Sage Silk Ethnic Anarkali Set',
    category: 'Outfits',
    subCategory: 'Ethnic/Festive',
    gender: 'Female',
    vibe: 'Ethnic',
    maintenance: 'Low',
    baseScore: 95,
    swatches: ['#8A9A5B', '#F3EAD8', '#D4AF37'],
    contextScores: {
      'Casual Outing': 65,
      Professional: 50,
      'Special Occasion': 98,
      Summer: 88,
      Winter: 91,
      Monsoon: 80,
    },
    isQuickUpgrade: false,
    why: [
      'Warm sage green with antique gold zari elevates Warm-Olive skin beautifully.',
      'Sweetheart neckline softens a Soft Square jawline effortlessly.',
    ],
    pros: ['Lightweight drape for dancing and long events', 'Timeless festive silhouette'],
    cons: ['Dry-clean recommended for silk finish'],
    concerns: 'Pair with warm antique gold jhumkas instead of cool silver/oxidized pieces.',
    reviews: {
      rating: 4.9,
      count: 530,
      quotes: [
        '“Stood out from all the bright pinks at the wedding—so classy.”',
        '“Super comfortable fabric that flows beautifully in photos.”',
      ],
    },
  },
  {
    id: 'out-f4',
    title: 'Strappy Tan Block Heels',
    category: 'Outfits',
    subCategory: 'Footwear & Accessories',
    gender: 'Female',
    vibe: 'Sharp',
    maintenance: 'Low',
    baseScore: 93,
    swatches: ['#A06B43', '#F3EAD8', '#5C4033'],
    contextScores: {
      'Casual Outing': 89,
      Professional: 92,
      'Special Occasion': 96,
      Summer: 95,
      Winter: 82,
      Monsoon: 68,
    },
    isQuickUpgrade: true,
    why: [
      'Warm tan elongates the leg line against Warm-Olive undertones.',
      '2.5-inch block heel gives height with all-day stability.',
    ],
    pros: ['Zero foot ache after 6 hours', 'Pairs with dresses, jeans, and ethnic wear'],
    cons: ['Open toe is less ideal for heavy rain'],
    concerns: 'Use a quick waterproofing spray before outdoor monsoon events.',
    reviews: {
      rating: 4.8,
      count: 615,
      quotes: [
        '“Finally heels I can actually walk in all evening.”',
        '“Matches literally every dress and kurta in my closet.”',
      ],
    },
  },

  // -------------------- SKIN (AGE-AWARE & UNISEX) --------------------
  {
    id: 'skin-1',
    title: '2% Salicylic Acid Gel Cleanser',
    category: 'Skin',
    subCategory: 'Cleanser',
    gender: 'Unisex',
    ageTags: ['Under 18', '18–24'],
    vibe: 'Casual',
    maintenance: 'Low',
    baseScore: 93,
    swatches: ['#D1FAE5', '#047857', '#FFFFFF'],
    contextScores: {
      'Casual Outing': 92,
      Professional: 92,
      'Special Occasion': 90,
      Summer: 96,
      Winter: 82,
      Monsoon: 95,
    },
    isQuickUpgrade: true,
    why: [
      'Targets scan-flagged mild T-zone shine and pore congestion without stripping cheeks.',
      'Ideal gentle oil-control formula for younger combination skin.',
    ],
    pros: ['Non-foaming gentle gel texture', 'Great for humid summer & monsoon days'],
    cons: ['Can feel slightly tight in dry winter air if used twice daily'],
    concerns: 'Cosmetic guidance only: patch test on your jawline first. Consult a dermatologist for persistent acne.',
    reviews: {
      rating: 4.8,
      count: 1120,
      quotes: [
        '“Cut my midday forehead shine in half within two weeks.”',
        '“Gentle enough that my cheeks never feel flaky.”',
      ],
    },
  },
  {
    id: 'skin-2',
    title: '5% Niacinamide + Hyaluronic Serum',
    category: 'Skin',
    subCategory: 'Serum',
    gender: 'Unisex',
    ageTags: ['Under 18', '18–24', '25–34', '35+'],
    vibe: 'Sharp',
    maintenance: 'Low',
    baseScore: 94,
    swatches: ['#ECFDF5', '#10B981', '#F8FAFC'],
    contextScores: {
      'Casual Outing': 93,
      Professional: 94,
      'Special Occasion': 94,
      Summer: 94,
      Winter: 93,
      Monsoon: 94,
    },
    isQuickUpgrade: false,
    why: [
      'Directly addresses combination skin: hydrates slight cheek dryness while refining T-zone texture.',
      '5% concentration is effective with far lower irritation risk than 10%+ formulas.',
    ],
    pros: ['Absorbs in 20 seconds with zero stickiness', 'Layers smoothly under sunscreen'],
    cons: ['Takes 4–6 weeks of consistent AM/PM use for visible tone evenness'],
    concerns: 'Apply on slightly damp skin. Discontinue if redness occurs and consult a dermatologist if needed.',
    reviews: {
      rating: 4.9,
      count: 930,
      quotes: [
        '“Finally a serum that does not pill under sunscreen.”',
        '“My skin looks noticeably smoother in natural daylight.”',
      ],
    },
  },
  {
    id: 'skin-5',
    title: '10% Vitamin C + Ferulic Glow Serum',
    category: 'Skin',
    subCategory: 'Serum',
    gender: 'Unisex',
    ageTags: ['25–34', '35+'],
    vibe: 'Sharp',
    maintenance: 'Low',
    baseScore: 95,
    swatches: ['#FEF3C7', '#D97706', '#FFFBEB'],
    contextScores: {
      'Casual Outing': 94,
      Professional: 95,
      'Special Occasion': 96,
      Summer: 95,
      Winter: 94,
      Monsoon: 93,
    },
    isQuickUpgrade: true,
    why: [
      'Calibrated for 25+ skin to brighten early uneven tone and support collagen.',
      'Boosts daytime antioxidant protection when layered under SPF 50.',
    ],
    pros: ['Visible radiance within 3–4 weeks', 'Lightweight water-like absorption'],
    cons: ['Store away from direct sunlight to prevent oxidation'],
    concerns: 'Start 3 mornings a week and patch test first if you have reactive skin.',
    reviews: {
      rating: 4.9,
      count: 845,
      quotes: [
        '“My dullness faded noticeably after one bottle.”',
        '“Zero stinging and layers cleanly under moisturizer.”',
      ],
    },
  },
  {
    id: 'skin-3',
    title: 'Ceramide Barrier Cloud Moisturizer',
    category: 'Skin',
    subCategory: 'Moisturizer',
    gender: 'Unisex',
    ageTags: ['18–24', '25–34', '35+'],
    vibe: 'Casual',
    maintenance: 'Low',
    baseScore: 92,
    swatches: ['#F0FDF4', '#6EE7B7', '#E2E8F0'],
    contextScores: {
      'Casual Outing': 91,
      Professional: 91,
      'Special Occasion': 91,
      Summer: 92,
      Winter: 96,
      Monsoon: 89,
    },
    isQuickUpgrade: false,
    why: [
      'Replenishes mild cheek dryness and strengthens the moisture barrier without clogging pores.',
      'Fragrance-free barrier support keeps skin calm across weather shifts.',
    ],
    pros: ['Featherlight matte-satin finish', 'Fragrance-free & non-comedogenic'],
    cons: ['Very dry winter nights may need a second thin layer'],
    concerns: 'Always patch test new barrier creams if you have a history of sensitivity.',
    reviews: {
      rating: 4.7,
      count: 685,
      quotes: [
        '“Zero greasy shine on my nose, yet my cheeks stay soft all day.”',
        '“Great everyday staple for combination skin.”',
      ],
    },
  },
  {
    id: 'skin-4',
    title: 'Lightweight Gel Sunscreen SPF 50',
    category: 'Skin',
    subCategory: 'Sunscreen',
    gender: 'Unisex',
    ageTags: ['Under 18', '18–24', '25–34', '35+'],
    vibe: 'Sharp',
    maintenance: 'Low',
    baseScore: 96,
    swatches: ['#FEF3C7', '#F59E0B', '#FFFFFF'],
    contextScores: {
      'Casual Outing': 96,
      Professional: 95,
      'Special Occasion': 92,
      Summer: 98,
      Winter: 92,
      Monsoon: 94,
    },
    isQuickUpgrade: true,
    why: [
      'Zero white cast on Warm-Olive skin tones—keeps your natural undertone intact.',
      'Soft-matte gel finish controls midday T-zone shine for all ages.',
    ],
    pros: ['Zero chalky residue', 'Sweat-resistant for outdoor commutes'],
    cons: ['Needs reapplication every 2–3 hours in direct sun'],
    concerns: 'Use the two-finger rule for full coverage; wash off thoroughly with cleanser at night.',
    reviews: {
      rating: 4.9,
      count: 1450,
      quotes: [
        '“First SPF 50 that actually disappears on olive skin with zero grey cast.”',
        '“Feels like a light primer instead of heavy sunscreen.”',
      ],
    },
  },
];

// ============================================================================
// 1B. ELITE STYLIST KNOWLEDGE LAYER (TIMELESS RULES + MASTER TIPS)
// ============================================================================

const ELITE_ADVISOR_NOTES = {
  'hair-1': {
    scienceRule: 'Geometry · Vertical crown lift balances a Soft Square jaw',
    trendSignal: '2026 Barber Classic · High hold in humid climates',
    stylistTip:
      'Tell your barber: "Keep a low #2 taper around the ears and point-cut 1.5 inches on top for natural texture." Finish with a pea-sized dab of matte clay on dry hair.',
  },
  'hair-2': {
    scienceRule: 'Geometry · Temple-framing layers soften angular jaw corners',
    trendSignal: 'Trending 2026 · Relaxed Old-Money & Casual Editorial',
    stylistTip:
      'Mist damp hair with sea-salt spray and tuck behind the ears while air-drying—it sets a natural curtain bend without needing a round brush.',
  },
  'hair-3': {
    scienceRule: 'Geometry · Exposes brow symmetry & strong mandibular line',
    trendSignal: 'Timeless Minimalist · Peak summer practicality',
    stylistTip:
      'Ask for a #3 guard on top blended into a #1.5 skin-soft taper at the temples, and keep 3–5mm stubble so the lower third stays anchored.',
  },
  'hair-4': {
    scienceRule: 'Geometry · Vertical drape elongates square facial width',
    trendSignal: 'Editorial Streetwear · Best for cooler months',
    stylistTip:
      'Ask for internal weight removal rather than blunt ends, and apply 2 drops of lightweight argan oil to the mid-lengths only.',
  },
  'hair-f1': {
    scienceRule: 'Geometry · Jaw-skimming wispy line highlights cheekbones',
    trendSignal: '2026 Salon Favorite · Effortless Parisian silhouette',
    stylistTip:
      'Ask your stylist for soft razor-textured ends hitting 1 cm below the jaw—avoid a heavy blunt cut so it moves gently around a Soft Square face.',
  },
  'hair-f2': {
    scienceRule: 'Geometry · Crown volume + curtain bangs elongate face ratio',
    trendSignal: 'Trending 2026 · Modern layered movement',
    stylistTip:
      'Blow-dry only the front curtain pieces forward over a medium round brush for 90 seconds, then flip back to frame the cheekbones.',
  },
  'hair-f3': {
    scienceRule: 'Geometry · Collarbone-to-chest graduation softens jaw angles',
    trendSignal: 'Timeless Luxury · Works across office & festive wear',
    stylistTip:
      'Request the shortest face-framing layer to start just below your cheekbone—any shorter widens the jaw, any lower loses lift.',
  },
  'out-1': {
    scienceRule: 'Color Theory · Warm olive neutralizes yellow-green undertones',
    trendSignal: '2026 Summer Staple · Breathable European linen weave',
    stylistTip:
      'Wear unbuttoned one notch past the collar, roll sleeves twice to show the wrist bone, and pair with warm cream trousers—never stark optical white.',
  },
  'out-2': {
    scienceRule: 'Color & Contrast · Deep navy beats pure black for medium contrast',
    trendSignal: 'Executive Standard · Soft-shouldered Italian tailoring',
    stylistTip:
      'Skip the stiff dress shirt on casual Fridays—layer it over a heavyweight warm-cream crew tee and cognac loafers for an effortless 10/10 smart-casual silhouette.',
  },
  'out-3': {
    scienceRule: 'Color Theory · Deep forest green radiates against Warm-Olive skin',
    trendSignal: '2026 Festive Edit · Quiet-luxury tonal embroidery',
    stylistTip:
      'Keep the kurta tailored through the shoulders and pair with matte tan mojris or cognac loafers instead of shiny black formal shoes.',
  },
  'out-4': {
    scienceRule: 'Proportion · Cropped boxy hem follows the Rule of Thirds',
    trendSignal: 'Trending 2026 · Earth-tone structured layering',
    stylistTip:
      'Leave it open over a tucked warm-cream tee with tapered dark trousers—the horizontal break at the hip makes your legs look longer.',
  },
  'out-5': {
    scienceRule: 'Color Harmony · Off-white cream integrates seamlessly with warm skin',
    trendSignal: 'Everyday Essential · Gum-sole minimalist profile',
    stylistTip:
      'Swap harsh bright-white laces for tonal cream laces and keep the trouser hem just kissing the top of the shoe with zero heavy bunching.',
  },
  'out-6': {
    scienceRule: 'Color Harmony · Cognac leather bridges navy, olive & earth tones',
    trendSignal: 'Timeless Smart-Casual · Unlined flexible suede/calfskin',
    stylistTip:
      'Match your watch strap or belt within two shades of cognac—it quietly pulls the whole outfit together like a professional stylist.',
  },
  'out-f1': {
    scienceRule: 'Color & Silhouette · Emerald V-neck elongates neck & brightens olive skin',
    trendSignal: '2026 Resort & Summer Pick · Cinched waist midi drape',
    stylistTip:
      'Pair with warm brushed-gold hoops and tan sandals—cool silver jewelry fights your warm undertone and dulls the emerald.',
  },
  'out-f2': {
    scienceRule: 'Color & Proportion · Warm camel + high waist creates a sleek vertical line',
    trendSignal: '2026 Power Dressing · Relaxed-tailored co-ord',
    stylistTip:
      'Anchor the warm camel with a deep navy or forest green silk cami underneath so your medium contrast stays crisp and energized.',
  },
  'out-f3': {
    scienceRule: 'Color & Neckline · Sage + antique gold with sweetheart neckline softens jaw',
    trendSignal: '2026 Wedding Favorite · Understated pastel-earth elegance',
    stylistTip:
      'Drape the dupatta loosely over one shoulder rather than pinned tightly across the neck so the sweetheart neckline stays visible.',
  },
  'out-f4': {
    scienceRule: 'Proportion · Skin-adjacent warm tan visually elongates the leg line',
    trendSignal: 'All-Season Versatile · Architectural 2.5" block heel',
    stylistTip:
      'These act as a visual neutral for Warm-Olive skin—wear them whenever an outfit already has a strong color like emerald or terracotta.',
  },
  'skin-1': {
    scienceRule: 'Cosmetic Derm · Oil-soluble BHA clears pores without stripping barrier',
    trendSignal: 'Derm-Backed Staple · Gentle 2% gel vehicle',
    stylistTip:
      'Massage over your T-zone for a full 45 seconds before rinsing with lukewarm water—rinsing in 5 seconds gives the salicylic acid no time to work.',
  },
  'skin-2': {
    scienceRule: 'Cosmetic Derm · 5% Niacinamide is the clinical sweet spot (low irritation)',
    trendSignal: 'Gold-Standard Active · Barrier & pore refiner',
    stylistTip:
      'Press 3 drops onto slightly damp skin right after cleansing, then seal with moisturizer. Skip 10%+ formulas—they often trigger redness without better results.',
  },
  'skin-5': {
    scienceRule: 'Cosmetic Derm · Morning antioxidant defense + tone brightening (25+)',
    trendSignal: 'Derm-Backed Classic · Stabilized L-ascorbic + Ferulic',
    stylistTip:
      'Use strictly in your AM routine underneath SPF 50—Vitamin C and sunscreen work synergistically to guard against daytime dullness.',
  },
  'skin-3': {
    scienceRule: 'Cosmetic Derm · Ceramide-cholesterol ratio repairs dry cheek patches',
    trendSignal: '2026 Barrier-First Trend · Non-comedogenic cloud texture',
    stylistTip:
      'Apply a lighter layer on the nose/forehead and a slightly richer press on the cheeks to balance combination skin effortlessly.',
  },
  'skin-4': {
    scienceRule: 'Cosmetic Derm · Broad-spectrum UV shield prevents uneven olive pigment',
    trendSignal: 'Zero-White-Cast Leader · Sweat-resistant gel SPF 50',
    stylistTip:
      'Wait 60 seconds after moisturizer before applying two full finger-lengths of SPF so it sets into a smooth, non-pilling satin finish.',
  },
};

function getEliteAdvisorInsights(item, userProfile) {
  const custom = ELITE_ADVISOR_NOTES[item?.id];
  if (custom) return custom;
  return {
    scienceRule:
      item?.category === 'Palette'
        ? 'Color Theory · Warm-Olive + Medium Contrast Harmony'
        : `Expert Rule · Matched to Soft Square & ${userProfile?.ageRange || 'your'} profile`,
    trendSignal: 'Curated 2026 Pick · Vetted against real buyer feedback',
    stylistTip:
      item?.why?.[0] ||
      'Keep proportions clean and stick to your 5 Best Colors for an effortless, cohesive finish.',
  };
}

// ============================================================================
// 2. HELPER FUNCTIONS
// ============================================================================

function matchesGender(item, gender) {
  if (!item.gender || item.gender === 'Unisex' || gender === 'All / Unisex') return true;
  return item.gender === gender;
}

function getAgeSkinNotes(ageRange) {
  if (ageRange === 'Under 18' || ageRange === '18–24') {
    return [
      {
        text: 'Mild T-zone shine & pore congestion — focus on gentle gel cleanser & lightweight SPF',
        tone: 'emerald',
      },
      {
        text: 'Occasional surface dehydration — keep barrier balanced with light non-comedogenic gel',
        tone: 'amber',
      },
    ];
  }
  return [
    {
      text: 'Mild dryness & early uneven tone — focus on hydration barrier, Vitamin C & broad-spectrum SPF',
      tone: 'emerald',
    },
    {
      text: 'Subtle T-zone texture — pair 5% Niacinamide with ceramide-rich evening moisture',
      tone: 'amber',
    },
  ];
}

function computeDynamicScore(item, contextFilter, userPrefs, userProfile) {
  let score =
    contextFilter && contextFilter !== 'All' && item.contextScores?.[contextFilter]
      ? item.contextScores[contextFilter]
      : item.baseScore;

  // Age-aware boost for skincare
  if (item.category === 'Skin' && item.ageTags && userProfile?.ageRange) {
    if (item.ageTags.includes(userProfile.ageRange)) {
      score += 2;
    } else {
      score -= 6;
    }
  }

  // Subtle personalization based on vibe/maintenance
  if (item.maintenance) {
    if (item.maintenance === userPrefs.maintenance) {
      score += 1;
    } else if (userPrefs.maintenance === 'Low' && item.maintenance === 'High') {
      score -= 5;
    }
  }
  if (item.vibe && userPrefs.vibe !== 'All' && item.vibe === userPrefs.vibe) {
    score += 2;
  }

  return Math.max(52, Math.min(98, Math.round(score)));
}

function getScoreBreakdown(item, contextFilter, userPrefs, userProfile) {
  const overall = computeDynamicScore(item, contextFilter, userPrefs, userProfile);
  const faceUndertone = Math.min(98, Math.max(75, item.baseScore + 1));
  const occasionFit =
    contextFilter && contextFilter !== 'All' && item.contextScores?.[contextFilter]
      ? item.contextScores[contextFilter]
      : Math.min(96, overall);
  const seasonFit =
    item.contextScores?.Summer && contextFilter === 'Summer'
      ? item.contextScores.Summer
      : item.contextScores?.Winter && contextFilter === 'Winter'
      ? item.contextScores.Winter
      : Math.min(95, Math.max(70, overall - 2));
  const maintenanceFit =
    item.category === 'Skin' && item.ageTags
      ? item.ageTags.includes(userProfile?.ageRange)
        ? 96
        : 72
      : item.maintenance === userPrefs.maintenance
      ? 96
      : userPrefs.maintenance === 'Low' && item.maintenance === 'High'
      ? 62
      : 84;

  return [
    {
      label: item.category === 'Hair' ? 'Face Shape & Texture' : 'Undertone & Proportions',
      value: faceUndertone,
    },
    { label: 'Occasion Fit', value: occasionFit },
    { label: 'Season & Climate', value: seasonFit },
    {
      label: item.category === 'Skin' ? `Age Fit (${userProfile?.ageRange || 'All'})` : 'Maintenance Effort',
      value: maintenanceFit,
    },
  ];
}

// Stylized geometric / color-swatch card visual
// Reusable StyleImage component with real curated photography + rich SVG/gradient fallback
function StyleImage({
  item,
  src,
  alt,
  className = '',
  showSwatches = false,
  compact = false,
}) {
  const [imgError, setImgError] = useState(false);
  const resolvedSrc = src || (item ? ITEM_IMAGES[item.id] : null);
  const [c1, c2, c3] = item?.swatches || ['#C84A39', '#FDF2F0', '#111827'];
  const isPortrait =
    item?.category === 'Hair' ||
    item?.category === 'Outfits' ||
    alt?.toLowerCase().includes('face') ||
    alt?.toLowerCase().includes('angle') ||
    alt?.toLowerCase().includes('body');

  const Icon =
    item?.category === 'Hair'
      ? Scissors
      : item?.category === 'Skin'
      ? Droplets
      : item?.category === 'Palette'
      ? Palette
      : item?.subCategory === 'Footwear & Accessories'
      ? Footprints
      : Shirt;

  if (resolvedSrc && !imgError) {
    return (
      <div className={`relative overflow-hidden bg-slate-200 ${className}`}>
        <img
          src={resolvedSrc}
          alt={alt || item?.title || item?.name || 'Style preview'}
          loading="lazy"
          onError={() => setImgError(true)}
          className={`w-full h-full object-cover transition-transform duration-300 ${
            isPortrait ? 'object-top' : 'object-center'
          }`}
        />
        {showSwatches && item?.swatches && (
          <div className="absolute bottom-2 left-2 flex gap-1 bg-white/90 backdrop-blur-sm px-1.5 py-1 rounded-full shadow-xs">
            {item.swatches.slice(0, 3).map((hex, idx) => (
              <span
                key={idx}
                className="w-2.5 h-2.5 rounded-full border border-black/10"
                style={{ backgroundColor: hex }}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  // Rich editorial gradient + SVG fallback if image URL fails or is missing
  return (
    <div
      className={`relative overflow-hidden flex items-center justify-center ${className}`}
      style={{
        background: `linear-gradient(135deg, ${c1} 0%, ${c2} 100%)`,
      }}
    >
      <div
        className="absolute -right-5 -top-5 w-20 h-20 rounded-full opacity-25"
        style={{ backgroundColor: c3 }}
      />
      <div
        className="absolute -left-4 -bottom-6 w-16 h-16 rounded-full opacity-20"
        style={{ backgroundColor: '#FFFFFF' }}
      />
      <div
        className={`relative z-10 rounded-2xl bg-white/90 backdrop-blur-sm shadow-sm flex items-center justify-center text-slate-800 ${
          compact ? 'w-8 h-8' : 'w-11 h-11'
        }`}
      >
        <Icon className={compact ? 'w-4 h-4' : 'w-5 h-5'} />
      </div>
      {showSwatches && item?.swatches && (
        <div className="absolute bottom-2 left-2 flex gap-1 bg-white/85 backdrop-blur-sm px-1.5 py-1 rounded-full">
          {item.swatches.slice(0, 3).map((hex, idx) => (
            <span
              key={idx}
              className="w-2.5 h-2.5 rounded-full border border-black/10"
              style={{ backgroundColor: hex }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function ItemVisual({ item, compact = false, tall = false }) {
  return (
    <StyleImage
      item={item}
      compact={compact}
      showSwatches
      className={`rounded-xl w-full ${
        tall ? 'h-48' : compact ? 'h-28' : 'h-40'
      }`}
    />
  );
}

// ============================================================================
// 3. MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Onboarding state: 1=Welcome, 2=About You, 3=Photo Scan, 4=AI Scanning, 5=Style DNA, 6=Main App
  const [step, setStep] = useState(1);

  // User Profile (Name, Gender / Style Preference, Age)
  const [userProfile, setUserProfile] = useState({
    name: '',
    gender: 'Male', // 'Male' | 'Female' | 'All / Unisex'
    ageRange: '18–24', // 'Under 18' | '18–24' | '25–34' | '35+'
    exactAge: '',
  });

  const displayName = userProfile.name.trim() || 'Alex';

  // Multi-angle photo scan state (Front, Left 45°, Right 45°, Optional Body)
  const [photos, setPhotos] = useState({
    front: null,
    left: null,
    right: null,
    body: null,
  });
  const [usedSamplePhotos, setUsedSamplePhotos] = useState(false);

  // Animated AI Scanning step progress (0 to 4)
  const [scanStage, setScanStage] = useState(0);
  const [aiAnalysis, setAiAnalysis] = useState(null);
const [scanError, setScanError] = useState('');
const [isLiveScan, setIsLiveScan] = useState(false);
 
  // AI-inferred defaults + optional 1-tap vibe filter (no manual quiz required)
  const [userPrefs, setUserPrefs] = useState({
    hairTexture: 'Wavy',
    maintenance: 'Low',
    vibe: 'All',
  });

  // Main App Navigation & UI state
  const [activeTab, setActiveTab] = useState('forYou'); // forYou | explore | surprise | saved
  const [forYouCategory, setForYouCategory] = useState('All'); // All | Hair | Skin | Dress
  const [contextFilter, setContextFilter] = useState('All');
  const [forYouSubFilter, setForYouSubFilter] = useState('All');
  const [exploreCategory, setExploreCategory] = useState('Hair'); // Hair | Dress | Skin
  const [exploreSubFilter, setExploreSubFilter] = useState('All');
  const [exploreSearch, setExploreSearch] = useState('');
  const [sortByMatch, setSortByMatch] = useState(true);

  // Saved items, waitlist, modals, toast & combo state
  const [savedIds, setSavedIds] = useState([]);
  const [savedFilter, setSavedFilter] = useState('All');
  const [waitlistUser, setWaitlistUser] = useState(false);
  const [waitlistCreator, setWaitlistCreator] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [showAiLogic, setShowAiLogic] = useState(false);
  const [showDnaModal, setShowDnaModal] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const toastTimerRef = useRef(null);

  const [surpriseOccasion, setSurpriseOccasion] = useState('Casual Outing');
  const [combo, setCombo] = useState({
    hair: CATALOG_ITEMS[0],
    outfit: CATALOG_ITEMS.find((i) => i.id === 'out-1') || CATALOG_ITEMS[0],
    palette: COLOR_PALETTES[0],
    footwear: CATALOG_ITEMS.find((i) => i.id === 'out-5') || CATALOG_ITEMS[0],
  });
  const [comboLocks, setComboLocks] = useState({
    hair: false,
    outfit: false,
    palette: false,
    footwear: false,
  });

  // File input refs for photo upload slots
  const frontInputRef = useRef(null);
  const leftInputRef = useRef(null);
  const rightInputRef = useRef(null);
  const bodyInputRef = useRef(null);

  const showToast = (msg) => {
    setToastMsg(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(''), 2400);
  };

  useEffect(() => {
    if (step !== 4) return;
    setScanStage(0);
    setScanError('');

    const hasRealUploads =
      !usedSamplePhotos &&
      Object.values(photos).some(
        (val) => typeof val === 'string' && val.startsWith('data:image/')
      );

    // Demo sample photos stay instant and clearly marked as demo mode
    if (!hasRealUploads) {
      const timers = [
        setTimeout(() => setScanStage(1), 400),
        setTimeout(() => setScanStage(2), 850),
        setTimeout(() => setScanStage(3), 1300),
        setTimeout(() => setScanStage(4), 1750),
        setTimeout(() => {
          setAiAnalysis(null);
          setIsLiveScan(false);
          showToast('Demo mode: upload your own photos for live AI scanning.');
          setStep(5);
        }, 2100),
      ];
      return () => timers.forEach(clearTimeout);
    }

    const controller = new AbortController();
    let cancelled = false;
    let finishTimer = null;

    // Gentle stage progress while waiting for Gemini Vision
    const progressTimers = [
      setTimeout(() => !cancelled && setScanStage(1), 500),
      setTimeout(() => !cancelled && setScanStage(2), 1800),
      setTimeout(() => !cancelled && setScanStage(3), 3500),
    ];

    (async () => {
      try {
        const res = await fetch('/api/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ photos, userProfile }),
          signal: controller.signal,
        });

        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(data?.error || `Analysis failed (HTTP ${res.status})`);
        }

        if (cancelled) return;
        progressTimers.forEach(clearTimeout);
        setAiAnalysis(data);
        setIsLiveScan(true);
        setScanStage(4);
        finishTimer = setTimeout(() => {
          if (!cancelled) setStep(5);
        }, 400);
      } catch (err) {
        if (cancelled || err?.name === 'AbortError') return;
        progressTimers.forEach(clearTimeout);
        const msg = err?.message || 'Could not complete live scan. Please try again.';
        setScanError(msg);
        showToast(msg);
        setStep(3);
      }
    })();

    return () => {
      cancelled = true;
      controller.abort();
      progressTimers.forEach(clearTimeout);
      if (finishTimer) clearTimeout(finishTimer);
    };
  }, [step]);
  // Keep Surprise Combo synced with the user's selected Gender
  useEffect(() => {
    const validHairs = CATALOG_ITEMS.filter(
      (i) => i.category === 'Hair' && matchesGender(i, userProfile.gender)
    );
    const validOutfits = CATALOG_ITEMS.filter(
      (i) =>
        i.category === 'Outfits' &&
        i.subCategory !== 'Footwear & Accessories' &&
        matchesGender(i, userProfile.gender)
    );
    const validFootwear = CATALOG_ITEMS.filter(
      (i) =>
        i.category === 'Outfits' &&
        i.subCategory === 'Footwear & Accessories' &&
        matchesGender(i, userProfile.gender)
    );

    setCombo((prev) => ({
      hair:
        prev.hair && matchesGender(prev.hair, userProfile.gender)
          ? prev.hair
          : validHairs[0] || CATALOG_ITEMS[0],
      outfit:
        prev.outfit && matchesGender(prev.outfit, userProfile.gender)
          ? prev.outfit
          : validOutfits[0] || CATALOG_ITEMS[4],
      palette: prev.palette || COLOR_PALETTES[0],
      footwear:
        prev.footwear && matchesGender(prev.footwear, userProfile.gender)
          ? prev.footwear
          : validFootwear[0] || CATALOG_ITEMS[8],
    }));
  }, [userProfile.gender]);

  // Handle local photo upload
  const compressImageToDataUrl = (file, maxSize = 800, quality = 0.72) =>
    new Promise((resolve, reject) => {
      const tempUrl = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        try {
          const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(img.width * scale));
          canvas.height = Math.max(1, Math.round(img.height * scale));
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          const dataUrl = canvas.toDataURL('image/jpeg', quality);
          URL.revokeObjectURL(tempUrl);
          resolve(dataUrl);
        } catch (err) {
          URL.revokeObjectURL(tempUrl);
          reject(err);
        }
      };
      img.onerror = () => {
        URL.revokeObjectURL(tempUrl);
        reject(new Error('Could not read that image. Try a JPG or PNG photo.'));
      };
      img.src = tempUrl;
    });

  // Handle local photo upload (resize + encode as JPEG data URL for AI analysis)
  const handlePhotoUpload = async (slot, event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageToDataUrl(file);
      setPhotos((prev) => ({ ...prev, [slot]: dataUrl }));
      setUsedSamplePhotos(false);
      setAiAnalysis(null);
      setIsLiveScan(false);
      setScanError('');
    } catch (err) {
      showToast(err?.message || 'Could not process that photo.');
    } finally {
      event.target.value = '';
    }
  };

  // Simulate Sample Multi-Angle Daylight Scan
  const handleUseSamplePhotos = () => {
    setPhotos({
      front: 'sample-front',
      left: 'sample-left',
      right: 'sample-right',
      body: 'sample-body',
    });
    setUsedSamplePhotos(true);
    showToast('Sample multi-angle daylight photos loaded!');
  };

  const toggleSave = (id) => {
    setSavedIds((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        showToast('Removed from Saved');
        return prev.filter((item) => item !== id);
      } else {
        showToast('Saved to your Glow-Up list');
        return [...prev, id];
      }
    });
  };

  const handleForYouCategorySelect = (catId) => {
    setForYouCategory((prev) => (prev === catId ? 'All' : catId));
    setContextFilter('All');
    setForYouSubFilter('All');
  };
// Merge Gemini's live AI recommendations ahead of catalog fallbacks
  const activeCatalog = useMemo(() => {
    if (!isLiveScan || !aiAnalysis) return CATALOG_ITEMS;

    const normalizeList = (arr, category, idPrefix, defaultSwatches) => {
      if (!Array.isArray(arr)) return [];
      const toArray = (val) => (Array.isArray(val) ? val : val ? [val] : []);

      return arr
        .filter((rec) => rec && rec.title)
        .map((rec, idx) => {
          const score = Math.min(99, Math.max(50, Math.round(Number(rec.score) || 85)));
          return {
            id: `${idPrefix}-${idx}`,
            isAiLive: true,
            title: rec.title,
            category,
            subCategory: rec.subCategory || 'General',
            gender: userProfile.gender || 'All / Unisex',
            vibe: 'AI Tailored',
            maintenance: 'Custom',
            textures: aiAnalysis.hairTextureEstimate
              ? [aiAnalysis.hairTextureEstimate]
              : ['Straight', 'Wavy', 'Curly'],
            baseScore: score,
            swatches:
              Array.isArray(rec.swatches) && rec.swatches.length
                ? rec.swatches
                : defaultSwatches,
            contextScores: {
              'Casual Outing': score,
              Professional: score,
              'Special Occasion': score,
              Summer: score,
              Winter: score,
              Monsoon: score,
            },
            isQuickUpgrade: true,
            why: toArray(rec.why),
            pros: toArray(rec.pros),
            cons: toArray(rec.cons),
            concerns: rec.concerns || rec.avoidIf || '',
            avoidIf: rec.avoidIf || '',
            stylistTip: rec.stylistTip || '',
            reviews: {
              rating: 0,
              count: 0,
              quotes: [],
            },
          };
        });
    };

    const liveHair = normalizeList(
      aiAnalysis.hairRecommendations,
      'Hair',
      'ai-hair',
      ['#2C241E', '#4A3C31', '#E6DFD5']
    );
    const liveOutfits = normalizeList(
      aiAnalysis.outfitRecommendations,
      'Outfits',
      'ai-outfit',
      ['#1E3A5F', '#F3EAD8', '#7B3F00']
    );
    const liveSkin = normalizeList(
      aiAnalysis.skinRecommendations,
      'Skin',
      'ai-skin',
      ['#FDF2F0', '#E05A47', '#111827']
    );

    return [...liveHair, ...liveOutfits, ...liveSkin, ...CATALOG_ITEMS];
  }, [isLiveScan, aiAnalysis, userProfile.gender]);
  // Ranked items for "For You"
  const rankedForYou = useMemo(() => {
    let filtered = activeCatalog.filter(
      (item) => item.isAiLive || matchesGender(item, userProfile.gender)
    );

    if (forYouCategory !== 'All') {
      filtered = filtered.filter((item) =>
        forYouCategory === 'Dress'
          ? item.category === 'Outfits'
          : item.category === forYouCategory
      );
    }

    if ((forYouCategory === 'Hair' || forYouCategory === 'Skin') && forYouSubFilter !== 'All') {
      filtered = filtered.filter((item) => item.subCategory === forYouSubFilter);
    }

    const activeOccasion = forYouCategory === 'Dress' ? contextFilter : 'All';

    return filtered
      .map((item) => ({
        ...item,
        matchScore: item.isAiLive
          ? item.baseScore
          : computeDynamicScore(item, activeOccasion, userPrefs, userProfile),
      }))
      .sort((a, b) => {
        if (Boolean(b.isAiLive) !== Boolean(a.isAiLive)) {
          return b.isAiLive ? 1 : -1;
        }
        return b.matchScore - a.matchScore;
      });
  }, [activeCatalog, forYouCategory, contextFilter, forYouSubFilter, userPrefs, userProfile]);
  const topPick = rankedForYou[0];
  const quickUpgrades = useMemo(() => {
    const quick = rankedForYou.filter((i) => i.isQuickUpgrade);
    return (quick.length > 0 ? quick : rankedForYou).slice(0, 4);
  }, [rankedForYou]);

  // Filtered items for "Explore"
  const exploreSubOptions = useMemo(() => {
    if (exploreCategory === 'Hair') return ['All', 'Short', 'Medium', 'Long'];
    if (exploreCategory === 'Dress')
      return ['All', 'Casual', 'Formal', 'Streetwear', 'Ethnic/Festive', 'Footwear & Accessories'];
    return ['All', 'Cleanser', 'Serum', 'Moisturizer', 'Sunscreen'];
  }, [exploreCategory]);

  const filteredExplore = useMemo(() => {
    const targetCategory = exploreCategory === 'Dress' ? 'Outfits' : exploreCategory;
    let list = activeCatalog.filter(
    (item) =>
      item.category === targetCategory &&
      (item.isAiLive || matchesGender(item, userProfile.gender))
  );
    if (exploreSubFilter !== 'All') {
      list = list.filter((item) => item.subCategory === exploreSubFilter);
    }
    if (exploreSearch.trim()) {
      const q = exploreSearch.toLowerCase();
      list = list.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subCategory.toLowerCase().includes(q)
      );
    }
   const scored = list.map((item) => ({
    ...item,
    matchScore: item.isAiLive
      ? item.baseScore
      : computeDynamicScore(item, 'All', userPrefs, userProfile),
  }));
  return sortByMatch
    ? scored.sort((a, b) => {
        if (Boolean(b.isAiLive) !== Boolean(a.isAiLive)) {
          return b.isAiLive ? 1 : -1;
        }
        return b.matchScore - a.matchScore;
      })
    : scored;
}, [activeCatalog, exploreCategory, exploreSubFilter, exploreSearch, sortByMatch, userPrefs, userProfile]);
  // Surprise Combo Generator logic
  const generateCombo = (occasionOverride) => {
    const occ = occasionOverride || surpriseOccasion;
    const pickRandom = (arr, currentId) => {
      if (arr.length <= 1) return arr[0];
      const others = arr.filter((x) => x.id !== currentId);
      return others[Math.floor(Math.random() * others.length)];
    };

    const aiHairs = activeCatalog.filter((i) => i.isAiLive && i.category === 'Hair');
  const hairs = aiHairs.length
    ? aiHairs
    : CATALOG_ITEMS.filter(
        (i) => i.category === 'Hair' && matchesGender(i, userProfile.gender)
      );
  const aiOutfits = activeCatalog.filter((i) => i.isAiLive && i.category === 'Outfits');
  const outfits = aiOutfits.length
    ? aiOutfits
    : CATALOG_ITEMS.filter(
        (i) =>
          i.category === 'Outfits' &&
          i.subCategory !== 'Footwear & Accessories' &&
          matchesGender(i, userProfile.gender)
      );
    const footwears = CATALOG_ITEMS.filter(
      (i) =>
        i.category === 'Outfits' &&
        i.subCategory === 'Footwear & Accessories' &&
        matchesGender(i, userProfile.gender)
    );

    setCombo((prev) => ({
      hair: comboLocks.hair ? prev.hair : pickRandom(hairs, prev.hair?.id),
      outfit: comboLocks.outfit ? prev.outfit : pickRandom(outfits, prev.outfit?.id),
      palette: comboLocks.palette
        ? prev.palette
        : pickRandom(COLOR_PALETTES, prev.palette?.id),
      footwear: comboLocks.footwear
        ? prev.footwear
        : pickRandom(footwears, prev.footwear?.id),
    }));
    showToast(`Generated ${occ} combo!`);
  };

  const comboScore = useMemo(() => {
    const s1 = computeDynamicScore(combo.hair, surpriseOccasion, userPrefs, userProfile);
    const s2 = computeDynamicScore(combo.outfit, surpriseOccasion, userPrefs, userProfile);
    const s3 = combo.palette?.baseScore || 92;
    const s4 = computeDynamicScore(combo.footwear, surpriseOccasion, userPrefs, userProfile);
    return Math.round((s1 + s2 + s3 + s4) / 4);
  }, [combo, surpriseOccasion, userPrefs, userProfile]);

  // Saved items list
  const savedItemsList = useMemo(() => {
   const allItems = [...activeCatalog, ...COLOR_PALETTES];
    return allItems
      .filter((item) => savedIds.includes(item.id))
      .filter((item) => {
        if (savedFilter === 'All') return true;
        if (savedFilter === 'Dress') return item.category === 'Outfits';
        return item.category === savedFilter;
      })
      .map((item) => ({
        ...item,
        matchScore: computeDynamicScore(item, 'All', userPrefs, userProfile),
      }));
  }, [activeCatalog,savedIds, savedFilter, userPrefs, userProfile]);

  // ============================================================================
  // 4. RENDER ONBOARDING STEPS (1 - 5)
  // ============================================================================

  const renderOnboarding = () => {
    if (step === 1) {
      return (
        <div className="flex-1 flex flex-col justify-between p-6 bg-gradient-to-b from-[#FDF2F0]/70 via-slate-50 to-slate-50">
          <div className="pt-8">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FCE8E4] text-[#9E3528] text-xs font-semibold mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              AI Personal Styling Assistant · @getveyra
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
              Vey<span className="text-[#C84A39]">ra</span>
            </h1>
            <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#9E3528] bg-[#FDF2F0] border border-[#F5C7BE]/70 px-3 py-1 rounded-full">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C84A39]" />
              Score the style, not the person.
            </p>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              Upload <span className="font-semibold text-slate-900">3 quick face angles</span> — our AI detects your face shape, jawline, undertone, and best colors automatically.{' '}
              <span className="font-semibold text-[#9E3528]">No confusing quizzes.</span>
            </p>

            <div className="mt-8 space-y-4">
              {/* Sample Result Preview Card */}
              <div className="p-4 rounded-2xl bg-[#111827] text-white shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-300">
                    Sample Style DNA
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#E05A47] text-white text-[10px] font-bold">
                    96% Match
                  </span>
                </div>
                <div className="mt-2.5 text-lg font-extrabold tracking-tight">
                  Soft Square · Warm Olive
                </div>
                <p className="text-xs text-slate-300 mt-1">
                  Textured crop, crisp mid-taper, and earth-toned layers built around your face shape.
                </p>
              </div>

              {/* Short 1-line checkmarks */}
              <div className="space-y-1.5 text-xs text-slate-600 px-1">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#111827] shrink-0" />
                  <span>Auto-detects face shape, jawline & undertone</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#111827] shrink-0" />
                  <span>Honest match % for cuts, outfits & skincare</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#111827] shrink-0" />
                  <span>Instant head-to-toe combos for any occasion</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 space-y-3">
            <div className="flex items-center gap-2 text-xs text-slate-500 bg-slate-100/90 px-3.5 py-2.5 rounded-xl">
              <ShieldCheck className="w-4 h-4 text-[#111827] shrink-0" />
              <span>Photos are analyzed locally for style traits only — delete anytime.</span>
            </div>
            <button
              onClick={() => setStep(2)}
              className="w-full py-4 rounded-2xl bg-[#E05A47] hover:bg-[#C94B3A] active:scale-[0.99] text-white font-semibold text-base shadow-md shadow-[#C84A39]/20 transition flex items-center justify-center gap-2"
            >
              Get Started
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      );
    }

    if (step === 2) {
      return (
        <div className="flex-1 flex flex-col justify-between p-5 bg-slate-50 overflow-y-auto">
          <div>
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={() => setStep(1)}
                className="p-2 -ml-2 rounded-xl hover:bg-slate-200/60 text-slate-600"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <span className="text-xs font-semibold text-[#C84A39] bg-[#FDF2F0] px-3 py-1 rounded-full">
                Step 1 of 2 · About You
              </span>
              <div className="w-9" />
            </div>

            <h2 className="text-2xl font-extrabold text-slate-900">Quick Intro</h2>
            <p className="text-xs text-slate-500 mt-1">
              Takes 3 seconds — helps us show the right haircuts, outfits, and age-appropriate skincare.
            </p>

            <div className="mt-6 space-y-5">
              {/* Name Input */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">
                  What should we call you?
                </label>
                <input
                  type="text"
                  value={userProfile.name}
                  onChange={(e) =>
                    setUserProfile((p) => ({ ...p, name: e.target.value }))
                  }
                  placeholder="e.g., Alex or Priya"
                  className="w-full px-4 py-3.5 rounded-2xl bg-white border border-slate-200 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#E05A47] focus:ring-2 focus:ring-[#E05A47]/15"
                />
              </div>

              {/* Gender / Style Preference */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">
                  Who are we styling?
                </label>
                <div className="grid grid-cols-3 gap-2.5">
                  {GENDER_OPTIONS.map((opt) => {
                    const active = userProfile.gender === opt;
                    return (
                      <button
                        key={opt}
                        onClick={() =>
                          setUserProfile((p) => ({ ...p, gender: opt }))
                        }
                        className={`py-3.5 px-2 rounded-2xl border text-xs font-bold transition ${
                          active
                            ? 'bg-[#C84A39] border-[#C84A39] text-white shadow-sm'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-[#F2B5AA]'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Age Range + Optional Exact Age */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-slate-700">Your Age</label>
                  <span className="text-[10px] text-slate-400">Tailors skincare & vibe</span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {AGE_RANGES.map((range) => {
                    const active = userProfile.ageRange === range;
                    return (
                      <button
                        key={range}
                        onClick={() =>
                          setUserProfile((p) => ({
                            ...p,
                            ageRange: range,
                            exactAge: '',
                          }))
                        }
                        className={`py-2.5 px-1 rounded-xl border text-xs font-bold transition ${
                          active
                            ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                            : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                        }`}
                      >
                        {range}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-2.5 flex items-center gap-2">
                  <input
                    type="number"
                    min="12"
                    max="90"
                    value={userProfile.exactAge}
                    onChange={(e) => {
                      const val = e.target.value;
                      const mapped = ageToRange(parseInt(val, 10));
                      setUserProfile((p) => ({
                        ...p,
                        exactAge: val,
                        ageRange: mapped || p.ageRange,
                      }));
                    }}
                    placeholder="Or type exact age (optional)"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#E05A47]"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6">
            <button
              onClick={() => setStep(3)}
              className="w-full py-4 rounded-2xl bg-[#C84A39] hover:bg-[#B53F30] active:scale-[0.99] text-white font-semibold text-base shadow-md shadow-[#C84A39]/20 transition flex items-center justify-center gap-2"
            >
              Continue to Photo Scan
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      );
    }

    if (step === 3) {
      const canContinue = Boolean(photos.front);
      const slots = [
        {
          key: 'front',
          title: 'Front Face',
          badge: 'Required',
          desc: 'Detects face shape, skin undertone & skin notes',
          ref: frontInputRef,
        },
        {
          key: 'left',
          title: 'Left Side / 45° Angle',
          badge: 'Required',
          desc: 'Detects jawline structure & cheekbone depth',
          ref: leftInputRef,
        },
        {
          key: 'right',
          title: 'Right Side / 45° Angle',
          badge: 'Required',
          desc: 'Detects symmetry, hairline & side framing',
          ref: rightInputRef,
        },
        {
          key: 'body',
          title: 'Full-Body Photo',
          badge: 'Optional',
          desc: 'Detects body proportions for outfit fits',
          ref: bodyInputRef,
        },
      ];

      return (
        <div className="flex-1 flex flex-col justify-between p-5 bg-slate-50 overflow-y-auto">
          <div>
            <div className="flex items-center justify-between mb-3">
              <button
                onClick={() => setStep(2)}
                className="p-2 -ml-2 rounded-xl hover:bg-slate-200/60 text-slate-600"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <span className="text-xs font-semibold text-[#C84A39] bg-[#FDF2F0] px-3 py-1 rounded-full">
                Step 2 of 2 · Photo Scan
              </span>
              <div className="w-9" />
            </div>

            <h2 className="text-2xl font-bold text-slate-900">Upload Your Angles</h2>
            <p className="text-xs text-slate-500 mt-1">
              We’ll analyze your face shape, jawline, and undertone automatically—no manual questions.
            </p>

            {/* Daylight guidance box */}
            <div className="mt-3.5 p-3 rounded-2xl bg-[#FDF8F2] border border-[#EDE3D5] flex items-start gap-2.5 text-xs text-[#6B5B4B]">
              <Sun className="w-4 h-4 text-[#9C7A5C] shrink-0 mt-0.5" />
              <span>
                <strong>Daylight tip:</strong> Face a window in natural light, keep a neutral expression, and turn off beauty filters.
              </span>
            </div>

            {/* Instant 1-tap sample button */}
            <button
              onClick={handleUseSamplePhotos}
              className="mt-3.5 w-full py-3 px-4 rounded-2xl bg-white hover:bg-[#FAF9F6] border border-[#111827] text-[#111827] font-semibold text-sm flex items-center justify-center gap-2 transition"
            >
              <Sparkles className="w-4 h-4" />
              Use Sample Multi-Angle Photos
            </button>

            {/* 4 Upload Slots */}
            <div className="mt-3.5 space-y-2.5">
              {slots.map((slot) => {
                const value = photos[slot.key];
                const isSample = value && value.startsWith('sample-');
                return (
                  <div
                    key={slot.key}
                    onClick={() => slot.ref.current?.click()}
                    className={`cursor-pointer p-3 rounded-2xl border transition flex items-center gap-3 ${
                      value
                        ? 'bg-white border-[#E05A47] ring-1 ring-[#E05A47]/20'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <input
                      ref={slot.ref}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handlePhotoUpload(slot.key, e)}
                    />
                    <div className="w-13 h-13 rounded-xl bg-slate-100 overflow-hidden flex items-center justify-center shrink-0 border border-slate-200">
                      {value ? (
                        isSample ? (
                          <StyleImage
                            src={
                              (SAMPLE_PORTRAITS[userProfile.gender] ||
                                SAMPLE_PORTRAITS.Male)[slot.key]
                            }
                            alt={slot.title}
                            compact
                            className="w-full h-full"
                          />
                        ) : (
                          <img
                            src={value}
                            alt={slot.title}
                            className="w-full h-full object-cover object-top"
                          />
                        )
                      ) : (
                        <Upload className="w-4 h-4 text-slate-400" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-semibold text-slate-900">{slot.title}</h3>
                        <span
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                            slot.badge === 'Required'
                              ? 'bg-slate-100 text-slate-600'
                              : 'bg-slate-100 text-slate-400'
                          }`}
                        >
                          {slot.badge}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5">{slot.desc}</p>
                    </div>
                    {value ? (
                      <CheckCircle2 className="w-5 h-5 text-[#E05A47] shrink-0" />
                    ) : (
                      <Camera className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-5">
            <button
              disabled={!canContinue}
              onClick={() => setStep(4)}
              className={`w-full py-4 rounded-2xl font-semibold text-base transition flex items-center justify-center gap-2 ${
                canContinue
                  ? 'bg-[#C84A39] hover:bg-[#B53F30] text-white shadow-md shadow-[#C84A39]/20'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              Analyze My Style DNA
              <Sparkles className="w-4 h-4" />
            </button>
          </div>
        </div>
      );
    }

    if (step === 4) {
      const scanSteps = [
        'Detecting face geometry from 3 angles...',
        'Measuring natural skin undertone & contrast...',
        'Checking hair density & natural texture...',
        `Calibrating age-aware skincare (${userProfile.ageRange})...`,
      ];

      return (
        <div className="flex-1 flex flex-col items-center justify-center p-6 bg-slate-50">
          <div className="w-20 h-20 rounded-3xl bg-[#FCE8E4] text-[#C84A39] flex items-center justify-center relative mb-6 shadow-sm">
            <ScanFace className="w-10 h-10 animate-pulse" />
            <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-[#C84A39] text-white flex items-center justify-center">
              <Loader2 className="w-4 h-4 animate-spin" />
            </div>
          </div>
          <h2 className="text-xl font-extrabold text-slate-900">Analyzing Your Angles</h2>
          <p className="text-xs text-slate-500 mt-1 text-center max-w-xs">
            Building your personalized Style DNA automatically from your multi-angle photos...
          </p>

          <div className="w-full mt-8 space-y-3">
            {scanSteps.map((label, idx) => {
              const done = scanStage > idx;
              const active = scanStage === idx;
              return (
                <div
                  key={label}
                  className={`p-3.5 rounded-2xl border flex items-center gap-3 transition-all ${
                    done
                      ? 'bg-white border-slate-200 text-slate-900'
                      : active
                      ? 'bg-[#FDF2F0]/70 border-[#F2B5AA] text-[#111827]'
                      : 'bg-slate-100/60 border-slate-200/60 text-slate-400'
                  }`}
                >
                  {done ? (
                    <CheckCircle2 className="w-5 h-5 text-[#111827] shrink-0" />
                  ) : active ? (
                    <Loader2 className="w-5 h-5 text-[#C84A39] animate-spin shrink-0" />
                  ) : (
                    <div className="w-5 h-5 rounded-full border-2 border-slate-300 shrink-0" />
                  )}
                  <span className="text-xs font-semibold">{label}</span>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    // Step 5: 100% AI-Detected Style DNA Results
    const skinNotes =
  isLiveScan && aiAnalysis?.skinNotes?.length
    ? aiAnalysis.skinNotes
    : getAgeSkinNotes(userProfile.ageRange);
    return (
      <div className="flex-1 flex flex-col justify-between p-5 bg-slate-50 overflow-y-auto">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FCE8E4] text-[#9E3528] text-xs font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            {isLiveScan ? 'Live AI Analysis' : 'Demo Preset · Sample Scan'}
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 mt-2">
            Hey {displayName}, here’s your Style DNA
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Tailored for <strong>{userProfile.gender}</strong> · <strong>{userProfile.ageRange}</strong>. Every match is scored against these traits.
          </p>
          {isLiveScan && aiAnalysis?.summary && (
  <p className="text-xs text-slate-700 bg-white border border-slate-200/80 rounded-xl px-3 py-2 mt-2 leading-snug">
    {aiAnalysis.summary}
  </p>
)}
{isLiveScan && aiAnalysis?.lightingNote && (
  <p className="text-[10px] text-amber-700 bg-amber-50 border border-amber-200/70 rounded-xl px-3 py-1.5 mt-1.5 leading-snug">
    {aiAnalysis.lightingNote}
  </p>
)}

          <div className="mt-4 space-y-3">
         {/* Core Geometry & Undertone with Confidence Badges */}
     <div className="grid grid-cols-2 gap-2.5">
       <div className="p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
         <div className="flex items-center justify-between">
           <span className="text-[10px] font-semibold uppercase text-slate-400">
             Face Shape
           </span>
           <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-md bg-[#FDF2F0] text-[#C84A39]">
             {isLiveScan ? 'Live AI' : 'Demo'}
           </span>
         </div>
         <div className="text-sm font-bold text-slate-900 mt-1">
           {isLiveScan && aiAnalysis?.faceShape ? aiAnalysis.faceShape : 'Soft Square'}
         </div>
         <p className="text-[10px] text-slate-500 mt-0.5">
           {isLiveScan && aiAnalysis?.jawline
             ? aiAnalysis.jawline
             : 'Balanced forehead & cheeks'}
         </p>
       </div>
       <div className="p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
         <div className="flex items-center justify-between">
           <span className="text-[10px] font-semibold uppercase text-slate-400">
             Undertone
           </span>
           <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-md bg-[#FDF2F0] text-[#C84A39]">
             {isLiveScan ? 'Live AI' : 'Demo'}
           </span>
         </div>
         <div className="text-sm font-bold text-slate-900 mt-1">
           {isLiveScan && aiAnalysis?.undertone ? aiAnalysis.undertone : 'Warm-Olive'}
         </div>
         <p className="text-[10px] text-slate-500 mt-0.5">
           {isLiveScan && aiAnalysis?.contrast
             ? `${aiAnalysis.contrast} natural contrast`
             : 'Medium natural contrast'}
         </p>
       </div>
     </div>
{/* 5 Best Colors */}
<div className="p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
  <div className="flex items-center justify-between mb-2">
    <span className="text-xs font-bold text-slate-800">Your 5 Best Colors</span>
    <span className="text-[10px] text-[#C84A39] font-semibold">
      {isLiveScan ? 'Live AI · High Harmony' : 'Demo Preset'}
    </span>
  </div>
  <div className="grid grid-cols-5 gap-2">
    {(aiAnalysis?.bestColors?.length ? aiAnalysis.bestColors : BEST_COLORS).map((c, idx) => (
      <div key={c.name || idx} className="flex flex-col items-center gap-1">
        <div
          className="w-full h-9 rounded-xl border border-black/10 shadow-xs"
          style={{ backgroundColor: c.hex }}
          title={c.reason || c.name}
        />
        <span className="text-[9px] font-medium text-slate-600 text-center leading-tight">
          {c.name}
        </span>
      </div>
    ))}
  </div>
  {isLiveScan && aiAnalysis?.bestColors?.some((c) => c.reason) && (
    <div className="mt-2.5 pt-2.5 border-t border-slate-100 space-y-1.5">
      {aiAnalysis.bestColors.map((c, idx) => (
        <div key={c.name || idx} className="flex items-start gap-2 text-[10px] text-slate-600 leading-snug">
          <span
            className="w-2.5 h-2.5 rounded-full border border-black/10 shrink-0 mt-0.5"
            style={{ backgroundColor: c.hex }}
          />
          <span>
            <strong className="text-slate-700">{c.name}:</strong> {c.reason}
          </span>
        </div>
      ))}
    </div>
  )}
</div>

            {/* Colors to Avoid */}
<div className="p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
  <div className="flex items-center justify-between mb-2">
    <span className="text-xs font-bold text-slate-800">3 Colors to Avoid</span>
    <span className="text-[10px] text-rose-600 font-semibold">
      {isLiveScan ? 'Live AI · Washes Out Tone' : 'Demo Preset'}
    </span>
  </div>
  <div className="grid grid-cols-1 gap-2">
    {(aiAnalysis?.avoidColors?.length ? aiAnalysis.avoidColors : AVOID_COLORS).map((c, idx) => (
      <div
        key={c.name || idx}
        className="flex items-start gap-2.5 p-2 rounded-xl bg-slate-50 border border-slate-100"
      >
        <div
          className="w-6 h-6 rounded-md border border-black/10 shrink-0 mt-0.5"
          style={{ backgroundColor: c.hex }}
        />
        <div className="min-w-0">
          <div className="text-[11px] font-semibold text-slate-700 leading-tight">
            {c.name}
          </div>
          {c.reason && (
            <p className="text-[10px] text-slate-500 leading-snug mt-0.5">
              {c.reason}
            </p>
          )}
        </div>
      </div>
    ))}
  </div>
</div>

            {/* Optional 1-Tap Vibe Preference (No mandatory form) */}
            <div className="p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-800">Optional Vibe Focus</span>
                <span className="text-[10px] text-slate-400">1-tap · Skip anytime</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { val: 'All', label: 'Just show me everything' },
                  { val: 'Casual', label: 'Casual' },
                  { val: 'Sharp', label: 'Sharp' },
                  { val: 'Streetwear', label: 'Streetwear' },
                  { val: 'Ethnic', label: 'Ethnic' },
                ].map((opt) => (
                  <button
                    key={opt.val}
                    onClick={() => setUserPrefs((p) => ({ ...p, vibe: opt.val }))}
                    className={`px-3 py-1.5 rounded-full text-[11px] font-semibold transition ${
                      userPrefs.vibe === opt.val
                        ? 'bg-[#C84A39] text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-4">
          <button
            onClick={() => setStep(6)}
            className="w-full py-4 rounded-2xl bg-[#C84A39] hover:bg-[#B53F30] text-white font-semibold text-base shadow-md shadow-[#C84A39]/20 transition flex items-center justify-center gap-2"
          >
            See My Matches
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  };

  // ============================================================================
  // 5. RENDER MAIN APP TABS
  // ============================================================================

  const renderForYouTab = () => {
    const primaryCategories = [
      { id: 'Hair', label: 'Hair', icon: Scissors },
      { id: 'Skin', label: 'Skin', icon: Droplets },
      { id: 'Dress', label: 'Dress', icon: Shirt },
    ];

    const activeContextForModal = forYouCategory === 'Dress' ? contextFilter : 'All';
    const activeFilterLabel =
      forYouCategory === 'Dress'
        ? contextFilter
        : forYouCategory === 'Hair' || forYouCategory === 'Skin'
        ? forYouSubFilter
        : 'All';

    return (
      <div className="pb-24 space-y-5">
        {/* Top 3 Primary Category Icons: Hair, Skin, Dress */}
        <div>
          <div className="flex items-center justify-between mb-2.5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              What are you styling today?
            </h2>
            {forYouCategory !== 'All' && (
              <button
                onClick={() => handleForYouCategorySelect('All')}
                className="text-[11px] font-semibold text-[#C84A39] hover:text-[#9E3528] transition"
              >
                Show All
              </button>
            )}
          </div>
          <div className="grid grid-cols-3 gap-3">
            {primaryCategories.map(({ id, label, icon: Icon }) => {
              const isActive = forYouCategory === id;
              return (
                <button
                  key={id}
                  onClick={() => handleForYouCategorySelect(id)}
                  className={`p-3.5 rounded-2xl border flex flex-col items-center justify-center gap-2 transition active:scale-[0.98] ${
                    isActive
                      ? 'bg-[#C84A39] border-[#C84A39] text-white shadow-md shadow-[#C84A39]/20'
                      : 'bg-white border-slate-200/90 text-slate-800 hover:border-[#F2B5AA] shadow-xs'
                  }`}
                >
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center transition ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-[#FDF2F0] text-[#C84A39]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold">{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Category-Specific Sub-Filters */}
        {forYouCategory === 'Dress' && (
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {CONTEXT_PILLS.map((pill) => (
              <button
                key={pill}
                onClick={() => setContextFilter(pill)}
                className={`px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition ${
                  contextFilter === pill
                    ? 'bg-[#C84A39] text-white shadow-sm'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300'
                }`}
              >
                {pill}
              </button>
            ))}
          </div>
        )}

        {forYouCategory === 'Hair' && (
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {HAIR_SUB_PILLS.map((pill) => (
              <button
                key={pill}
                onClick={() => setForYouSubFilter(pill)}
                className={`px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition ${
                  forYouSubFilter === pill
                    ? 'bg-[#C84A39] text-white shadow-sm'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300'
                }`}
              >
                {pill}
              </button>
            ))}
          </div>
        )}

        {forYouCategory === 'Skin' && (
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {SKIN_SUB_PILLS.map((pill) => (
              <button
                key={pill}
                onClick={() => setForYouSubFilter(pill)}
                className={`px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition ${
                  forYouSubFilter === pill
                    ? 'bg-[#C84A39] text-white shadow-sm'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300'
                }`}
              >
                {pill}
              </button>
            ))}
          </div>
        )}

        {forYouCategory === 'All' && (
          <div className="px-3.5 py-2.5 rounded-xl bg-[#FDF2F0]/70 border border-[#FADCD6] flex items-center gap-2 text-xs text-[#111827]">
            <Sparkles className="w-3.5 h-3.5 text-[#C84A39] shrink-0" />
            <span>
              Tap <strong>Hair</strong>, <strong>Skin</strong>, or <strong>Dress</strong> above for tailored length, routine, or occasion filters.
            </span>
          </div>
        )}

        {/* Top AI Pick Hero Card */}
        {topPick && (
          <div
            onClick={() => setSelectedItem({ ...topPick, activeContext: activeContextForModal })}
            className="cursor-pointer p-4 rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-md transition"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#C84A39]">
                <Sparkles className="w-3.5 h-3.5" />
                Top {forYouCategory === 'All' ? 'AI' : forYouCategory} Pick
                {activeFilterLabel !== 'All' ? ` · ${activeFilterLabel}` : ''}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-[#C84A39] text-white text-xs font-bold">
                {topPick.matchScore}% Match
              </span>
            </div>
            <ItemVisual item={topPick} tall />
            <div className="mt-3 flex items-start justify-between gap-2">
              <div>
                <span className="text-[11px] font-medium text-slate-400">
                  {topPick.category === 'Outfits' ? 'Dress' : topPick.category} · {topPick.subCategory}
                </span>
                <h3 className="text-base font-bold text-slate-900 leading-snug">
                  {topPick.title}
                </h3>
                <p className="text-xs text-slate-500 mt-1 line-clamp-2">{topPick.why[0]}</p>
                <div className="mt-2.5 p-2.5 rounded-xl bg-[#FDF2F0]/80 border border-[#FADCD6] flex items-start gap-2">
                  <Award className="w-3.5 h-3.5 text-[#C84A39] shrink-0 mt-0.5" />
                  <p className="text-[11px] text-[#111827] leading-snug line-clamp-2">
                    <span className="font-bold">Stylist’s Tip:</span>{' '}
                    {topPick?.stylistTip || getEliteAdvisorInsights(topPick, userProfile).stylistTip}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Try These Next (Horizontal Row) */}
        <div>
          <div className="flex items-center justify-between mb-2.5">
            <h3 className="text-sm font-bold text-slate-900">Try These Next</h3>
            <span className="text-[11px] text-slate-400">Low-risk upgrades</span>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
            {quickUpgrades.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedItem({ ...item, activeContext: activeContextForModal })}
                className="cursor-pointer w-44 shrink-0 p-3 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:border-[#F2B5AA] transition"
              >
                <div className="relative">
                  <ItemVisual item={item} compact />
                  <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-slate-900/85 text-white text-[10px] font-bold">
                    {item.matchScore}%
                  </span>
                </div>
                <div className="mt-2.5">
                  <span className="text-[10px] font-medium text-[#C84A39]">
                    {item.category === 'Outfits' ? 'Dress' : item.category}
                  </span>
                  <h4 className="text-xs font-bold text-slate-900 line-clamp-2 mt-0.5">
                    {item.title}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Ranked Recommendations List */}
        <div>
          <div className="flex items-center justify-between mb-2.5">
            <h3 className="text-sm font-bold text-slate-900">
              Ranked {forYouCategory === 'All' ? '' : `${forYouCategory} `}for{' '}
              {activeFilterLabel === 'All' ? 'Your Style DNA' : activeFilterLabel}
            </h3>
            <span className="text-[11px] text-slate-400">{rankedForYou.length} items</span>
          </div>
          <div className="space-y-2.5">
            {rankedForYou.slice(1, 6).map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedItem({ ...item, activeContext: activeContextForModal })}
                className="cursor-pointer p-3 rounded-2xl bg-white border border-slate-200/80 flex items-center gap-3 hover:border-[#F2B5AA] transition"
              >
                <div className="relative w-14 h-14 shrink-0">
                  <StyleImage item={item} compact className="w-14 h-14 rounded-xl" />
                  <span className="absolute -bottom-1 -right-1 px-1.5 py-0.5 rounded-full bg-[#C84A39] text-white text-[9px] font-bold shadow-xs">
                    {item.matchScore}%
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] font-semibold text-slate-400">
                    {item.category === 'Outfits' ? 'Dress' : item.category} · {item.subCategory}
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 truncate">{item.title}</h4>
                  <p className="text-xs text-slate-500 truncate">{item.why[0]}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
              </div>
            ))}
          </div>
        </div>

        {/* Coming Soon: Style Twins & Creator Looks Teaser Card */}
        <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 text-white shadow-md">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FDF2F0]0/20 text-[#F2A699] text-[10px] font-bold uppercase tracking-wider">
            <Users className="w-3 h-3" />
            Coming Soon · Phase 2
          </div>
          <h3 className="text-base font-bold mt-2">Style Twins & Creator Looks</h3>
          <p className="text-xs text-slate-300 mt-1 leading-relaxed">
            Soon you’ll match with real fashion creators who share your Soft Square face shape, Warm-Olive undertone, and build — and see how their outfits score on you.
          </p>
          <div className="mt-4 flex gap-2">
            <button
              onClick={() => {
                setWaitlistUser((prev) => !prev);
                showToast(
                  waitlistUser ? 'Removed from Style Twins alerts' : 'You’re on the Style Twins alert list!'
                );
              }}
              className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition ${
                waitlistUser
                  ? 'bg-[#E05A47] text-white'
                  : 'bg-white text-slate-900 hover:bg-slate-100'
              }`}
            >
              {waitlistUser ? <Check className="w-3.5 h-3.5" /> : <Bell className="w-3.5 h-3.5" />}
              {waitlistUser ? 'Notifying You' : 'Notify Me'}
            </button>
            <button
              onClick={() => {
                setWaitlistCreator((prev) => !prev);
                showToast(
                  waitlistCreator
                    ? 'Removed from Creator Waitlist'
                    : 'Creator waitlist spot reserved!'
                );
              }}
              className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-semibold border transition ${
                waitlistCreator
                  ? 'bg-[#FDF2F0]0/20 border-[#EA8C7E] text-[#FADCD6]'
                  : 'border-slate-600 text-slate-200 hover:bg-slate-700'
              }`}
            >
              {waitlistCreator ? 'Creator Joined ✓' : "I'm a Creator"}
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderExploreTab = () => (
    <div className="pb-24 space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={exploreSearch}
          onChange={(e) => setExploreSearch(e.target.value)}
          placeholder="Search cuts, linen, blazer, SPF..."
          className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white border border-slate-200 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#E05A47]"
        />
      </div>

      {/* Category Switcher */}
      <div className="grid grid-cols-3 gap-2 p-1 rounded-2xl bg-slate-200/70">
        {['Hair', 'Dress', 'Skin'].map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setExploreCategory(cat);
              setExploreSubFilter('All');
            }}
            className={`py-2 rounded-xl text-xs font-bold transition ${
              exploreCategory === cat
                ? 'bg-white text-[#9E3528] shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Sub-filters & Sort Toggle */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar py-0.5">
          {exploreSubOptions.map((sub) => (
            <button
              key={sub}
              onClick={() => setExploreSubFilter(sub)}
              className={`px-3 py-1.5 rounded-full text-[11px] font-semibold whitespace-nowrap transition ${
                exploreSubFilter === sub
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-slate-600 border border-slate-200'
              }`}
            >
              {sub}
            </button>
          ))}
        </div>
        <button
          onClick={() => setSortByMatch((prev) => !prev)}
          className={`shrink-0 px-2.5 py-1.5 rounded-xl border text-[11px] font-semibold flex items-center gap-1 transition ${
            sortByMatch
              ? 'bg-[#FDF2F0] border-[#F5C7BE] text-[#9E3528]'
              : 'bg-white border-slate-200 text-slate-600'
          }`}
        >
          <SlidersHorizontal className="w-3 h-3" />
          {sortByMatch ? 'Match %' : 'Default'}
        </button>
      </div>

      {/* 2-Column Catalog Grid */}
      {filteredExplore.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-2xl border border-slate-200">
          <p className="text-sm font-semibold text-slate-700">No items match your search</p>
          <p className="text-xs text-slate-400 mt-1">Try clearing your search or switching filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {filteredExplore.map((item) => {
            const isSaved = savedIds.includes(item.id);
            return (
              <div
                key={item.id}
                onClick={() => setSelectedItem({ ...item, activeContext: 'All' })}
                className="cursor-pointer p-3 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:border-[#F2B5AA] transition flex flex-col justify-between"
              >
                <div>
                  <div className="relative">
                    <ItemVisual item={item} compact />
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-[#C84A39] text-white text-[10px] font-bold shadow-sm">
                      {item.matchScore}% Match
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSave(item.id);
                      }}
                      className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/90 flex items-center justify-center text-slate-700 shadow-sm"
                    >
                      <Bookmark
                        className={`w-3.5 h-3.5 ${
                          isSaved ? 'fill-[#C84A39] text-[#C84A39]' : 'text-slate-500'
                        }`}
                      />
                    </button>
                  </div>
                  <div className="mt-2.5">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[10px] font-semibold text-slate-400 truncate">
                        {item.subCategory}
                      </span>
                      {item.category === 'Skin' && item.ageTags ? (
                        <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-[#FDF2F0] text-[#C84A39] shrink-0">
                          {item.ageTags.includes(userProfile.ageRange)
                            ? userProfile.ageRange
                            : item.ageTags[0]}
                        </span>
                      ) : (
                        item.gender &&
                        item.gender !== 'Unisex' && (
                          <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-500 shrink-0">
                            {item.gender}
                          </span>
                        )
                      )}
                    </div>
                    <h4 className="text-xs font-bold text-slate-900 leading-snug mt-0.5 line-clamp-2">
                      {item.title}
                    </h4>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );

  const renderSurpriseTab = () => {
    const slots = [
      { key: 'hair', label: 'Hairstyle', item: combo.hair, icon: Scissors },
      { key: 'outfit', label: 'Main Outfit', item: combo.outfit, icon: Shirt },
      { key: 'palette', label: 'Color Palette', item: combo.palette, icon: Palette },
      { key: 'footwear', label: 'Footwear & Accent', item: combo.footwear, icon: Footprints },
    ];

    return (
      <div className="pb-24 space-y-5">
        <div>
          <h2 className="text-lg font-extrabold text-slate-900">AI Combo Generator</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Lock the pieces you love and re-roll the rest for an instant head-to-toe look.
          </p>
        </div>

        {/* Occasion Selector */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {SURPRISE_OCCASIONS.map((occ) => (
            <button
              key={occ}
              onClick={() => setSurpriseOccasion(occ)}
              className={`px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition ${
                surpriseOccasion === occ
                  ? 'bg-[#C84A39] text-white shadow-sm'
                  : 'bg-white text-slate-600 border border-slate-200'
              }`}
            >
              {occ}
            </button>
          ))}
        </div>

        {/* Combo Score Card */}
        <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-sm">
          <div className="flex items-center justify-between pb-3.5 border-b border-slate-100">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#C84A39]">
                {surpriseOccasion} Look
              </span>
              <h3 className="text-sm font-bold text-slate-900 mt-0.5">
                Head-to-Toe Compatibility
              </h3>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-[#FDF2F0] border-2 border-[#E05A47] flex flex-col items-center justify-center">
              <span className="text-base font-extrabold text-[#9E3528] leading-none">
                {comboScore}%
              </span>
              <span className="text-[9px] font-semibold text-[#E05A47]">MATCH</span>
            </div>
          </div>

          {/* 4 Combo Slots */}
          <div className="mt-3.5 space-y-2.5">
            {slots.map(({ key, label, item, icon: SlotIcon }) => {
              const isLocked = comboLocks[key];
              const itemScore =
                key === 'palette'
                  ? item.baseScore
                  : computeDynamicScore(item, surpriseOccasion, userPrefs, userProfile);

              return (
                <div
                  key={key}
                  className={`p-3 rounded-xl border transition flex items-center gap-3 ${
                    isLocked
                      ? 'bg-[#FDF2F0]/50 border-[#F2B5AA]'
                      : 'bg-slate-50/70 border-slate-200/80'
                  }`}
                >
                  <div
                    onClick={() =>
                      setSelectedItem({
                        ...item,
                        title: item.title || item.name,
                        matchScore: itemScore,
                        activeContext: surpriseOccasion,
                      })
                    }
                    className="flex-1 flex items-center gap-3 cursor-pointer min-w-0"
                  >
                    <StyleImage
                      item={item}
                      compact
                      className="w-12 h-12 rounded-xl shrink-0 shadow-sm"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-bold uppercase text-slate-400">
                          {label}
                        </span>
                        <span className="text-[10px] font-bold text-[#C84A39]">
                          · {itemScore}%
                        </span>
                      </div>
                      <h4 className="text-xs font-bold text-slate-900 truncate">
                        {item.title || item.name}
                      </h4>
                    </div>
                  </div>
                  <button
                    onClick={() =>
                      setComboLocks((prev) => ({ ...prev, [key]: !prev[key] }))
                    }
                    title={isLocked ? 'Unlock item' : 'Lock item'}
                    className={`p-2 rounded-xl border transition shrink-0 ${
                      isLocked
                        ? 'bg-[#C84A39] border-[#C84A39] text-white'
                        : 'bg-white border-slate-200 text-slate-400 hover:text-slate-700'
                    }`}
                  >
                    {isLocked ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
                  </button>
                </div>
              );
            })}
          </div>

          <button
            onClick={() => generateCombo()}
            className="mt-4 w-full py-3.5 rounded-2xl bg-[#C84A39] hover:bg-[#B53F30] active:scale-[0.99] text-white font-semibold text-sm shadow-md shadow-[#C84A39]/20 transition flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Generate New Combo
          </button>
        </div>
      </div>
    );
  };

  const renderSavedTab = () => (
    <div className="pb-24 space-y-4">
      {/* Mini Profile & Style DNA Card */}
      <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-sm flex items-center justify-between gap-3">
        <div className="min-w-0">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#C84A39]">
            Your Profile & Style DNA
          </span>
          <h3 className="text-sm font-extrabold text-slate-900 truncate mt-0.5">
            {displayName} · {userProfile.gender} · {userProfile.ageRange}
          </h3>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Soft Square · Warm-Olive Undertone
          </p>
        </div>
        <button
          onClick={() => setShowDnaModal(true)}
          className="px-3 py-2 rounded-xl bg-[#FDF2F0] hover:bg-[#FCE8E4] text-[#9E3528] text-xs font-bold shrink-0 transition"
        >
          Edit / Re-scan
        </button>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-extrabold text-slate-900">Saved Glow-Up List</h2>
          <p className="text-xs text-slate-500">
            {savedIds.length} {savedIds.length === 1 ? 'item' : 'items'} bookmarked
          </p>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar">
        {['All', 'Hair', 'Dress', 'Skin'].map((cat) => (
          <button
            key={cat}
            onClick={() => setSavedFilter(cat)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition ${
              savedFilter === cat
                ? 'bg-slate-900 text-white'
                : 'bg-white text-slate-600 border border-slate-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {savedItemsList.length === 0 ? (
        <div className="text-center py-14 px-6 bg-white rounded-2xl border border-slate-200">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
            <Bookmark className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-bold text-slate-800">Nothing saved here yet</h3>
          <p className="text-xs text-slate-500 mt-1">
            Tap the bookmark button on any hairstyle, outfit, or skincare item to build your personal list.
          </p>
          <button
            onClick={() => setActiveTab('explore')}
            className="mt-4 px-4 py-2 rounded-xl bg-[#C84A39] text-white text-xs font-semibold"
          >
            Explore Matches
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {savedItemsList.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem({ ...item, activeContext: 'All' })}
              className="cursor-pointer p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex items-center gap-3"
            >
              <div className="relative w-14 h-14 shrink-0">
                <StyleImage item={item} compact className="w-14 h-14 rounded-xl" />
                <span className="absolute -bottom-1 -right-1 px-1.5 py-0.5 rounded-full bg-[#C84A39] text-white text-[9px] font-bold shadow-xs">
                  {item.matchScore}%
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-[10px] font-semibold text-[#C84A39]">
                  {item.category} · {item.subCategory}
                </span>
                <h4 className="text-sm font-bold text-slate-900 truncate">
                  {item.title || item.name}
                </h4>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleSave(item.id);
                }}
                className="p-2 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-500 hover:text-rose-600 transition"
                title="Remove"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  // ============================================================================
  // 6. ITEM COMPATIBILITY DETAIL MODAL & STYLE DNA MODAL
  // ============================================================================

  const renderDetailModal = () => {
    if (!selectedItem) return null;
    const isSaved = savedIds.includes(selectedItem.id);
    const displayScore =
      selectedItem.matchScore ||
      computeDynamicScore(
        selectedItem,
        selectedItem.activeContext || 'All',
        userPrefs,
        userProfile
      );
    const breakdown = getScoreBreakdown(
      selectedItem,
      selectedItem.activeContext || 'All',
      userPrefs,
      userProfile
    );
    const eliteInsights = getEliteAdvisorInsights(selectedItem, userProfile);

    return (
      <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-end sm:items-center justify-center">
        <div className="w-full max-w-md max-h-[90vh] bg-white rounded-t-3xl sm:rounded-3xl flex flex-col overflow-hidden shadow-2xl">
          {/* Modal Header */}
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between shrink-0">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#C84A39]">
                {selectedItem.category} · {selectedItem.subCategory}
              </span>
              <h3 className="text-base font-extrabold text-slate-900 leading-tight">
                {selectedItem.title || selectedItem.name}
              </h3>
            </div>
            <button
              onClick={() => setSelectedItem(null)}
              className="p-2 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Scrollable Body */}
          <div className="flex-1 overflow-y-auto p-5 space-y-5">
            {/* Full-Width Header Image */}
            <StyleImage
              item={selectedItem}
              showSwatches
              className="w-full h-52 rounded-2xl shadow-sm"
            />

            {/* Score Hero + Breakdown Bars */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-[#C84A39] text-white flex flex-col items-center justify-center shrink-0 shadow-md shadow-[#C84A39]/20">
                  <span className="text-xl font-extrabold leading-none">{displayScore}%</span>
                  <span className="text-[9px] font-semibold tracking-wider mt-0.5">MATCH</span>
                </div>
                <div className="flex-1 space-y-1.5">
                  {breakdown.map((b) => (
                    <div key={b.label}>
                      <div className="flex justify-between text-[10px] font-semibold text-slate-600 mb-0.5">
                        <span>{b.label}</span>
                        <span>{b.value}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-slate-200 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#E05A47]"
                          style={{ width: `${b.value}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 3-Layer Elite Stylist Verdict */}
            <div className="p-4 rounded-2xl bg-gradient-to-br from-[#111827] to-slate-900 text-white shadow-sm space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#F2A699]">
                  <Award className="w-3.5 h-3.5" />
                  Master Stylist’s Playbook
                </span>
                <button
                type="button"
                onClick={() => setShowAiLogic((prev) => !prev)}
                className="text-[10px] font-semibold text-slate-300 hover:text-white underline-offset-2 hover:underline transition"
              >
                {showAiLogic ? 'Hide AI Logic ▲' : 'Why AI picked this ▾'}
              </button>
              </div>
              <p className="text-xs text-white/95 leading-relaxed">
                {selectedItem?.stylistTip || eliteInsights.stylistTip}
              </p>
              {showAiLogic && (
              <div className="pt-2 border-t border-white/10 space-y-1 text-[10px] text-slate-300">
                <div>
                  <span className="font-bold text-[#F2A699]">Layer 1 · Science:</span>{' '}
                  {eliteInsights.scienceRule}
                </div>
                <div>
                  <span className="font-bold text-[#F2A699]">Layer 2 · Trend & Data:</span>{' '}
                  {eliteInsights.trendSignal}
                </div>
              </div>
              )}
            </div>

            {/* Why It Suits You */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Why It Suits {displayName} ({userProfile.gender} · {userProfile.ageRange})
              </h4>
              <ul className="space-y-2">
                {selectedItem.why.map((reason, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#E05A47] shrink-0 mt-0.5" />
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Pros & Cons Side-by-Side */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-2xl bg-[#FDF2F0]/70 border border-[#FADCD6]">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#9E3528] mb-2">
                  <ThumbsUp className="w-3.5 h-3.5" />
                  Pros
                </div>
                <ul className="space-y-1.5 text-[11px] text-[#111827]">
                  {selectedItem.pros.map((p, i) => (
                    <li key={i}>• {p}</li>
                  ))}
                </ul>
              </div>
              <div className="p-3 rounded-2xl bg-rose-50/70 border border-rose-100">
                <div className="flex items-center gap-1.5 text-xs font-bold text-rose-800 mb-2">
                  <ThumbsDown className="w-3.5 h-3.5" />
                  Cons
                </div>
                <ul className="space-y-1.5 text-[11px] text-rose-950">
                  {selectedItem.cons.map((c, i) => (
                    <li key={i}>• {c}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Reality Check / Concerns */}
            <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200/80 flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <h5 className="text-xs font-bold text-amber-900">Reality Check / Concerns</h5>
                <p className="text-xs text-amber-800 mt-0.5 leading-relaxed">
                  {selectedItem.concerns}
                </p>
              </div>
            </div>

            {/* Online Reviews Summary */}
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-800">Online Reviews Summary</span>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-900">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  {selectedItem.reviews.rating}
                  <span className="text-[11px] font-normal text-slate-400">
                    ({selectedItem.reviews.count})
                  </span>
                </span>
              </div>
              <div className="space-y-1.5">
                {selectedItem.reviews.quotes.map((q, i) => (
                  <p key={i} className="text-xs text-slate-600 italic">
                    {q}
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Sticky Bottom Action Bar */}
          <div className="p-4 border-t border-slate-100 bg-white flex gap-3 shrink-0">
            <button
              onClick={() => toggleSave(selectedItem.id)}
              className={`flex-1 py-3 rounded-2xl font-semibold text-sm border transition flex items-center justify-center gap-2 ${
                isSaved
                  ? 'bg-[#FDF2F0] border-[#E05A47] text-[#9E3528]'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-[#C84A39]' : ''}`} />
              {isSaved ? 'Saved' : 'Save'}
            </button>
            <button
              onClick={() =>
                showToast(`Opening partner store for "${selectedItem.title || selectedItem.name}"...`)
              }
              className="flex-1 py-3 rounded-2xl bg-[#C84A39] hover:bg-[#B53F30] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm"
            >
              View / Shop
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderDnaQuickModal = () => {
    if (!showDnaModal) return null;
    return (
      <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-end sm:items-center justify-center">
        <div className="w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                {displayName}’s Profile & Style DNA
              </h3>
              <p className="text-[11px] text-slate-500">
                Switch gender or age anytime to update all matches live.
              </p>
            </div>
            <button
              onClick={() => setShowDnaModal(false)}
              className="p-1.5 rounded-xl bg-slate-100 text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Live Gender Switcher */}
          <div>
            <div className="text-xs font-bold text-slate-700 mb-1.5">Style Preference</div>
            <div className="grid grid-cols-3 gap-2">
              {GENDER_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  onClick={() => {
                    setUserProfile((p) => ({ ...p, gender: opt }));
                    showToast(`Switched catalog to ${opt}`);
                  }}
                  className={`py-2 px-2 rounded-xl text-xs font-bold border transition ${
                    userProfile.gender === opt
                      ? 'bg-[#C84A39] border-[#C84A39] text-white'
                      : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {/* Live Age Range Switcher */}
          <div>
            <div className="text-xs font-bold text-slate-700 mb-1.5">Age Range</div>
            <div className="grid grid-cols-4 gap-1.5">
              {AGE_RANGES.map((range) => (
                <button
                  key={range}
                  onClick={() => {
                    setUserProfile((p) => ({ ...p, ageRange: range }));
                    showToast(`Updated skincare & vibe for ${range}`);
                  }}
                  className={`py-2 px-1 rounded-xl text-[11px] font-bold border transition ${
                    userProfile.ageRange === range
                      ? 'bg-slate-900 border-slate-900 text-white'
                      : 'bg-slate-50 border-slate-200 text-slate-600'
                  }`}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 text-xs">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
              <div className="text-slate-400 font-medium">Face Shape</div>
              <div className="font-bold text-slate-900 mt-0.5">{isLiveScan && aiAnalysis?.faceShape ? aiAnalysis.faceShape : 'Soft Square (Demo)'}</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
              <div className="text-slate-400 font-medium">Undertone</div>
              <div className="font-bold text-slate-900 mt-0.5">{isLiveScan && aiAnalysis?.undertone ? aiAnalysis.undertone : 'Warm-Olive (Demo)'}</div>
            </div>
          </div>

          <div>
            <div className="text-xs font-bold text-slate-700 mb-2">Best Colors</div>
            <div className="flex gap-2">
             {(aiAnalysis?.bestColors?.length ? aiAnalysis.bestColors : BEST_COLORS).map((c, idx) => (
  <div
    key={c.name || idx}
    className="w-8 h-8 rounded-lg border border-black/10"
    style={{ backgroundColor: c.hex }}
    title={c.reason ? `${c.name}: ${c.reason}` : c.name}
  />
))}
            </div>
          </div>
          <button
            onClick={() => {
              setShowDnaModal(false);
              setStep(3);
            }}
            className="w-full py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition"
          >
            Retake Multi-Angle Photo Scan
          </button>
        </div>
      </div>
    );
  };

  // ============================================================================
  // 7. ROOT MOBILE-FIRST SHELL
  // ============================================================================

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex justify-center font-sans text-[#111827]">
      <div className="w-full max-w-md min-h-screen bg-white shadow-xl border-x border-slate-100 relative flex flex-col">
        {step < 6 ? (
          renderOnboarding()
        ) : (
          <>
            {/* Top App Header */}
            <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md px-5 py-3.5 border-b border-slate-200/70 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-[#E05A47] text-white flex items-center justify-center font-extrabold text-sm shrink-0">
                  V
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-extrabold tracking-tight text-slate-900 capitalize truncate">
                    Hi, {displayName}
                  </div>
                  <div className="text-[10px] font-semibold text-[#C84A39] leading-none">
                    Veyra · @getveyra
                  </div>
                </div>
              </div>
              <button
                onClick={() => setShowDnaModal(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200 hover:border-[#F2B5AA] text-[11px] font-bold text-slate-700 shadow-xs transition shrink-0"
              >
                <span className="w-2 h-2 rounded-full bg-[#E05A47]" />
                {userProfile.gender === 'All / Unisex' ? 'Unisex' : userProfile.gender} ·{' '}
                {userProfile.ageRange}
              </button>
            </header>

            {/* Active Tab Content */}
            <main className="flex-1 px-5 pt-4 overflow-y-auto">
              {activeTab === 'forYou' && renderForYouTab()}
              {activeTab === 'explore' && renderExploreTab()}
              {activeTab === 'surprise' && renderSurpriseTab()}
              {activeTab === 'saved' && renderSavedTab()}
            </main>

            {/* 4-Tab Bottom Navigation Bar */}
            <nav className="fixed bottom-0 w-full max-w-md z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2 grid grid-cols-4 gap-1">
              {[
                { id: 'forYou', label: 'For You', icon: Sparkles },
                { id: 'explore', label: 'Explore', icon: Compass },
                { id: 'surprise', label: 'Surprise', icon: Shuffle },
                { id: 'saved', label: 'Saved', icon: Bookmark, count: savedIds.length },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative py-1.5 rounded-xl flex flex-col items-center justify-center gap-0.5 transition ${
                      active ? 'text-[#C84A39] bg-[#FDF2F0]/80' : 'text-slate-400 hover:text-slate-600'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-[10px] font-bold">{tab.label}</span>
                    {tab.count > 0 && (
                      <span className="absolute top-1 right-4 w-4 h-4 rounded-full bg-[#C84A39] text-white text-[9px] font-bold flex items-center justify-center">
                        {tab.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </>
        )}

        {/* Modals */}
        {renderDetailModal()}
        {renderDnaQuickModal()}

        {/* Toast Notification */}
        {toastMsg && (
          <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-slate-900 text-white text-xs font-semibold shadow-lg flex items-center gap-2">
            <Info className="w-3.5 h-3.5 text-[#EA8C7E]" />
            {toastMsg}
          </div>
        )}
      </div>
    </div>
  );
}