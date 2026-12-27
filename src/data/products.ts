export type FragranceCategory = 'Floral' | 'Sacred & Woody' | 'Fruity & Exotic';

export type PackWeight = '250g' | '500g';

export type StickType = 'Masala' | 'White';

export interface FragranceProduct {
  id: string;
  name: string;
  subtitle: string;
  row: 'primary' | 'secondary';
  category: FragranceCategory;
  image: string;
  mobileImage?: string;
  accentColor: string;
  price500g: number;
  mrp500g: number;
  burnTimeMinutes: number;
  sticksCount500g: number;
  notes: string[];
  description: string;
  occasion: string;
}

export interface BlogArticle {
  id: string;
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  content: string;
}

export const FREE_SHIPPING_THRESHOLD = 499;

const BASE_URL = import.meta.env?.BASE_URL ?? '/';

export const FRAGRANCE_PRODUCTS: FragranceProduct[] = [
  {
    id: 'mogra',
    name: 'Mogra',
    subtitle: 'Fresh Jasmine Blossoms',
    row: 'primary',
    category: 'Floral',
    image: `${BASE_URL}assets/products/mogra.png`,
    mobileImage: `${BASE_URL}assets/mobile/mogra.png`,
    accentColor: '#5B8A2E',
    price500g: 279,
    mrp500g: 360,
    burnTimeMinutes: 50,
    sticksCount500g: 240,
    notes: ['White Jasmine', 'Morning Dew', 'Soft Musk'],
    description:
      'Hand-rolled masala incense capturing the serene sweetness of freshly plucked mogra blossoms at dawn. Ideal for daily prayers and peaceful evenings.',
    occasion: 'Morning Puja & Home Freshness',
  },
  {
    id: 'rose',
    name: 'Rose',
    subtitle: 'Soft Pink Rose',
    row: 'primary',
    category: 'Floral',
    image: `${BASE_URL}assets/products/rose.png`,
    mobileImage: `${BASE_URL}assets/mobile/rose.png`,
    accentColor: '#C52E4A',
    price500g: 289,
    mrp500g: 375,
    burnTimeMinutes: 55,
    sticksCount500g: 240,
    notes: ['Damask Rose', 'Honeyed Petals', 'Warm Resin'],
    description:
      'Our signature Pure Rose refill crafted with natural rose petal extracts and pure masala binder for a timeless, comforting floral trail.',
    occasion: 'Evening Aarti & Celebrations',
  },
  {
    id: 'chandan',
    name: 'Chandan',
    subtitle: 'Pure Sandalwood',
    row: 'primary',
    category: 'Sacred & Woody',
    image: `${BASE_URL}assets/products/chandan.png`,
    mobileImage: `${BASE_URL}assets/mobile/chandan.png`,
    accentColor: '#C47D1D',
    price500g: 319,
    mrp500g: 410,
    burnTimeMinutes: 55,
    sticksCount500g: 240,
    notes: ['Mysore Sandalwood', 'Warm Cedar', 'Sacred Camphor'],
    description:
      'Rich, grounding sandalwood aroma that transforms any space into a quiet sanctuary. Loved across Indian households since 1996.',
    occasion: 'Meditation & Temple Rituals',
  },
  {
    id: 'kasturi',
    name: 'Kasturi',
    subtitle: 'Divine Musk',
    row: 'primary',
    category: 'Sacred & Woody',
    image: `${BASE_URL}assets/products/kasturi.png`,
    mobileImage: `${BASE_URL}assets/mobile/kasturi.png`,
    accentColor: '#8B3A2B',
    price500g: 299,
    mrp500g: 385,
    burnTimeMinutes: 55,
    sticksCount500g: 240,
    notes: ['Botanical Musk', 'Amber Resin', 'Soft Spices'],
    description:
      'Deep, velvety botanical musk blended with subtle warm spices for a regal and long-lasting spiritual presence.',
    occasion: 'Festivals & Deep Meditation',
  },
  {
    id: 'lavender',
    name: 'Lavender',
    subtitle: 'Calming Lavender',
    row: 'primary',
    category: 'Floral',
    image: `${BASE_URL}assets/products/lavender.png`,
    accentColor: '#7A4FA0',
    price500g: 289,
    mrp500g: 375,
    burnTimeMinutes: 50,
    sticksCount500g: 240,
    notes: ['Himalayan Lavender', 'Herbal Leaf', 'Light Vanilla'],
    description:
      'Crisp, soothing herbal lavender crafted to unwind the mind after a busy day and bring restful calm into living spaces.',
    occasion: 'Evening Unwind & Yoga',
  },
  {
    id: 'loban',
    name: 'Loban',
    subtitle: 'Sacred Resin Smoke',
    row: 'secondary',
    category: 'Sacred & Woody',
    image: `${BASE_URL}assets/products/loban.png`,
    accentColor: '#5B8030',
    price500g: 269,
    mrp500g: 350,
    burnTimeMinutes: 50,
    sticksCount500g: 240,
    notes: ['Pure Benzoin', 'Frankincense', 'Earthy Wood'],
    description:
      'Traditional purifying loban resin infused into masala sticks for a crisp, cleansing fragrance rooted in temple heritage.',
    occasion: 'Space Cleansing & Evening Dhup',
  },
  {
    id: 'pineapple',
    name: 'Pineapple',
    subtitle: 'Sweet Tropical Citrus',
    row: 'secondary',
    category: 'Fruity & Exotic',
    image: `${BASE_URL}assets/products/pineapple.png`,
    accentColor: '#D4A017',
    price500g: 259,
    mrp500g: 340,
    burnTimeMinutes: 48,
    sticksCount500g: 240,
    notes: ['Ripe Pineapple', 'Sweet Nectar', 'Warm Citrus'],
    description:
      'Bright, joyful tropical pineapple notes that refresh every corner of the home with uplifting sweetness and zero harsh smoke.',
    occasion: 'Everyday Cheer & Gatherings',
  },
  {
    id: 'shivoham',
    name: 'Shivoham',
    subtitle: 'Devotional Temple Blend',
    row: 'secondary',
    category: 'Sacred & Woody',
    image: `${BASE_URL}assets/products/shivoham.png`,
    accentColor: '#CC5E2A',
    price500g: 309,
    mrp500g: 395,
    burnTimeMinutes: 60,
    sticksCount500g: 240,
    notes: ['Sacred Bilva', 'Sandalwood Ash', 'Natural Guggul'],
    description:
      'Our revered devotional blend combining sandalwood, guggul, and subtle temple herbs to inspire stillness and focus.',
    occasion: 'Rudrabhishek & Prayer Hours',
  },
  {
    id: 'radhe-radhe',
    name: 'Radhe Radhe',
    subtitle: 'Vrindavan Floral Bliss',
    row: 'secondary',
    category: 'Fruity & Exotic',
    image: `${BASE_URL}assets/products/radhe-radhe.png`,
    accentColor: '#C86D2E',
    price500g: 309,
    mrp500g: 395,
    burnTimeMinutes: 60,
    sticksCount500g: 240,
    notes: ['Kadamba Blossom', 'Kewra', 'Sweet Sandal'],
    description:
      'An enchanting Vrindavan-inspired composition of kadamba blossoms, soft kewra, and sweet sandalwood crafted with devotion.',
    occasion: 'Kirtan & Festive Hospitality',
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'why-refill-packs',
    title: 'Why Switching to Eco-Friendly Refill Packs Matters',
    excerpt:
      'Keep your favorite glass jar or tin on the altar and refill it with factory-fresh masala sticks—cutting single-use outer cartons by over 65%.',
    readTime: '3 min read',
    date: 'December 2026',
    content:
      'For nearly three decades, families have loved the richness of Madhu Kunj incense. By moving from heavy decorative outer boxes to resealable aroma-lock refill pouches, you lock in essential oils longer, reduce paper waste, and enjoy honest factory-direct value in every 500g pack.',
  },
  {
    id: 'morning-vs-evening-scents',
    title: 'Choosing the Right Fragrance for Morning and Evening Rituals',
    excerpt:
      'From invigorating Mogra at sunrise to grounding Loban and Chandan at dusk—a simple guide to scenting your home across the day.',
    readTime: '4 min read',
    date: 'November 2026',
    content:
      'Floral blends like Mogra and Pure Rose gently brighten morning spaces and awaken clarity. As evening settles, resinous and woody notes such as Loban, Kasturi, and Chandan calm the senses and create a warm, meditative sanctuary for family prayers.',
  },
  {
    id: 'masala-craft-since-1996',
    title: 'Inside Our Hand-Rolled Masala Tradition Since 1996',
    excerpt:
      'How natural wood powders, aromatic resins, and pure flower extracts come together for a smooth, slow-burning incense stick.',
    readTime: '5 min read',
    date: 'October 2026',
    content:
      'Unlike charcoal-dipped sticks, authentic masala incense blends natural fragrant herbs, resins, and oils directly into the paste before hand-rolling onto fine bamboo splints. Each batch rests to mature before packing, giving you the signature lingering aroma of Madhu Kunj.',
  },
];
