// Real Madhukunj site content — offers, collections, reviews, refill tabs,
// about/support/contact copy and policies extracted from madhukunj.com.

const BASE_URL = import.meta.env?.BASE_URL ?? '/';
const asset = (relPath: string) => `${BASE_URL}${relPath}`;
export const BRAND = {
  name: 'Madhukunj',
  tagline: 'Agarbatti Ho Toh Madhukunj',
  company: 'M/S Shri Balaji Incense Industries',
  gstin: '21ABMPA5266D1Z5',
  founded: 1996,
  factory:
    '502/1156, Ogalpada, Janla Industrial Estate, At/Po Janla, Dist. Khordha, Odisha – 752054, India',
    office:
    '502/1156, Ogalpada, Janla Industrial Estate, At/Po Janla, Dist. Khordha, Odisha – 752054, India',
  
  phone: '+91 90400 08686',
  phoneHref: 'tel:+919040008686',
  email: 'info@madhukunj.com',
  whatsappUrl: 'https://wa.me/919040008686',
  whatsappNumber: '919040008686',
  instagram: 'https://www.instagram.com/madhukunj_agarbatti/',
  facebook: 'https://www.facebook.com/madhukunjagarbatti/',
  grievance: {
    officer: 'Priyanka Patnaik',
    phone: '+91 99379 64008',
    phoneHref: 'tel:+919937964008',
    email: 'info@madhukunj.com',
    note: 'Complaints are acknowledged within 48 hours and resolved within one month.',
  },
  craftedBy: 'Solus',
  copyrightYear: 2026,
} as const;

export const SITE_LOGO = asset('assets/site/logo.png');
export const SITE_FAVICON = asset('assets/site/favicon.jpg');

/* ------------------------------------------------------------------ */
/* Live offers (as shown in the trust strip & product pages)           */
/* ------------------------------------------------------------------ */

export const FREE_SHIPPING_THRESHOLD = 399;
export const DELIVERY_FEE = 100;
export const DISCOUNT_THRESHOLD = 499;
export const DISCOUNT_RATE = 0.1;
export const MIN_ORDER_VALUE = 299;

export interface TrustItem {
  title: string;
  sub: string;
  icon: 'truck' | 'percent' | 'map' | 'shield';
}

export const TRUST_ITEMS: TrustItem[] = [
  { title: 'Free delivery', sub: 'Above ₹399 · ₹100 below that', icon: 'truck' },
  { title: '10% off', sub: 'On orders above ₹499', icon: 'percent' },
  { title: 'Shipping all over India', sub: 'Delivered to your doorstep', icon: 'map' },
  { title: 'Secure payments', sub: 'Secured by Razorpay', icon: 'shield' },
];

export const PRODUCT_OFFER_NOTES = [
  'Secured by Razorpay · UPI, cards, net banking and wallets',
  'Delivery ₹100 · Free on orders above ₹399',
  '10% off on orders above ₹499',
  'Minimum order ₹299',
];

/* ------------------------------------------------------------------ */
/* Collections                                                         */
/* ------------------------------------------------------------------ */

export interface CollectionMeta {
  handle: string;
  label: string;
  title: string;
  eyebrow: string;
  description: string;
  /** Tile image used in the "Shop all products" collection tabs on the home page. */
  tabImage: string;
  /** Dark gradient used as tile/panel backdrop. */
  gradient: string;
  /** Whether the collection appears as a tab in the home catalog browser. */
  inHomeTabs: boolean;
}

export const COLLECTIONS: CollectionMeta[] = [
  {
    handle: 'nature',
    label: 'Nature',
    title: 'Nature',
    eyebrow: 'The Collection',
    description:
      'Shop Madhukunj Nature agarbatti – mogra, sandal, lavender, musk, woods, champa, mango and pineapple incense sticks in boxes and zippers. Delivered across India.',
    tabImage: asset('assets/site/nature-bg.jpg'),
    gradient: 'linear-gradient(135deg, #0a2417 0%, #1f4d34 100%)',
    inHomeTabs: true,
  },
  {
    handle: 'devotion-divine',
    label: 'Devotion & Divine',
    title: 'Devotion & Divine',
    eyebrow: 'The Collection',
    description:
      'Madhukunj devotional agarbatti for daily puja and festivals – Radhe Radhe, Shivoham, Festival, Aum, Vedam and more incense sticks. Delivered across India.',
    tabImage: asset('assets/site/devotion-bg.jpg'),
    gradient: 'linear-gradient(135deg, #2a1408 0%, #4a230f 100%)',
    inHomeTabs: true,
  },
  {
    handle: 'urja-aromatherapy',
    label: 'Urja Aromatherapy',
    title: 'Urja Aromatherapy',
    eyebrow: 'The Collection',
    description:
      'Madhukunj Urja aromatherapy incense sticks – tulsi chandan, kesar, amber and loban agarbatti for a calm, grounding home. Delivered across India.',
    tabImage: asset('assets/site/aroma-prac.jpg'),
    gradient: 'linear-gradient(135deg, #08111e 0%, #13253d 100%)',
    inHomeTabs: true,
  },
  {
    handle: 'royal',
    label: 'Royal',
    title: 'Royal Heritage',
    eyebrow: 'The Collection',
    description:
      'Madhukunj Royal range – premium 4in1 and 5in1 mega zipper packs and Pure Oudh, Rose and Chandan masala agarbatti in luxury boxes. Delivered across India.',
    tabImage: asset('assets/site/aromatherapy-bg.jpg'),
    gradient: 'linear-gradient(135deg, #1c1308 0%, #4a3113 100%)',
    inHomeTabs: true,
  },
  {
    handle: 'ritual-essentials',
    label: 'Ritual Essentials',
    title: 'Ritual Essentials',
    eyebrow: 'The Collection',
    description:
      'Madhukunj ritual essentials – sambrani dhoop cups and Gold, Real and MK everyday agarbatti for daily puja at honest prices. Delivered across India.',
    tabImage: asset('assets/site/ritual-bg.jpg'),
    gradient: 'linear-gradient(135deg, #14110c 0%, #3a2b1c 100%)',
    inHomeTabs: true,
  },
  {
    handle: 'the-everyday',
    label: 'Modern',
    title: 'Modern',
    eyebrow: 'The Collection',
    description:
      'Madhukunj Modern collection – bambooless, charcoal-free agarbatti: Dream, Miracle, Signature and Classic incense sticks with clean fragrances. Delivered across India.',
    tabImage: asset('assets/site/everyday-bg.jpg'),
    gradient: 'linear-gradient(135deg, #0d1117 0%, #232c3a 100%)',
    inHomeTabs: true,
  },
  {
    handle: 'individual-products',
    label: 'Individual Products',
    title: 'Individual Products',
    eyebrow: 'The Collection',
    description:
      'Every Madhukunj pack on its own — agarbatti boxes, large boxes, zippers, mega zippers, luxury boxes, sambrani cups and refill packs.',
    tabImage: '',
    gradient: 'linear-gradient(135deg, #101a2c 0%, #1e3355 100%)',
    inHomeTabs: false,
  },
  {
    handle: 'combo-packs',
    label: 'Combo Packs',
    title: 'Combo Packs',
    eyebrow: 'Madhukunj · Curated Together',
    description:
      'Madhukunj agarbatti combo packs – try several fragrances together: Nature, Urja, Dream, Pure Luxury, Miracle bambooless and sambrani combos. Delivered across India.',
    tabImage: '',
    gradient: 'linear-gradient(135deg, #17100a 0%, #3d2a14 100%)',
    inHomeTabs: false,
  },
];

export const HOME_TAB_COLLECTIONS = COLLECTIONS.filter((c) => c.inHomeTabs);
export const ALL_COLLECTION_HANDLES = COLLECTIONS.map((c) => c.handle);

export function getCollectionMeta(handle: string): CollectionMeta | undefined {
  return COLLECTIONS.find((c) => c.handle === handle);
}

/* ------------------------------------------------------------------ */
/* Catalog facets                                                      */
/* ------------------------------------------------------------------ */

export type FacetKey = 'format' | 'fragrance' | 'incense' | 'occasion';
export type FacetField = 'formats' | 'fragrance' | 'incense' | 'occasions';

export interface FacetGroup {
  key: FacetKey;
  field: FacetField;
  label: string;
  allLabel: string;
  options: Array<{ value: string; label: string }>;
}

export const FACET_GROUPS: FacetGroup[] = [
  {
    key: 'format',
    field: 'formats',
    label: 'Browse Formats',
    allLabel: 'All Formats',
    options: [
      { value: 'cup-sambrani', label: 'Cup Sambrani' },
      { value: 'luxury-incense', label: 'Luxury Incense' },
      { value: 'zippers', label: 'Zippers' },
      { value: 'sticks-agarbatti', label: 'Sticks Agarbatti' },
    ],
  },
  {
    key: 'fragrance',
    field: 'fragrance',
    label: 'Fragrance Family',
    allLabel: 'All Fragrances',
    options: [
      { value: 'Floral', label: 'Floral' },
      { value: 'Fresh', label: 'Fresh' },
      { value: 'Oriental', label: 'Oriental' },
      { value: 'Woody', label: 'Woody' },
    ],
  },
  {
    key: 'incense',
    field: 'incense',
    label: 'Incense Type',
    allLabel: 'All Types',
    options: [
      { value: 'Black Incense', label: 'Black Incense' },
      { value: 'Brown Incense', label: 'Brown Incense' },
      { value: 'Sambrani', label: 'Sambrani' },
      { value: 'Masala Incense', label: 'Masala Incense' },
    ],
  },
  {
    key: 'occasion',
    field: 'occasions',
    label: 'Occasion',
    allLabel: 'All Occasions',
    options: [
      { value: 'Daily Pooja', label: 'Daily Pooja' },
      { value: 'Devotional', label: 'Devotional' },
      { value: 'Festival & Celebration', label: 'Festival & Celebration' },
      { value: 'Gifting', label: 'Gifting' },
      { value: 'Meditation', label: 'Meditation' },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Reviews (14 real customer testimonials)                             */
/* ------------------------------------------------------------------ */

export interface Review {
  quote: string;
  name: string;
  role: string;
}

export const REVIEWS: Review[] = [
  {
    quote:
      'Woods has a truly mesmerizing, soothing fragrance — I used it for my meditation and the experience was wonderful. The pineapple is fruity and awesome.',
    name: 'Punam',
    role: 'Verified Buyer',
  },
  {
    quote:
      'The product is really good with a lovely fragrance. I would definitely order it again — I especially love the zip-lock packing that keeps the scent intact.',
    name: 'Sandeep',
    role: 'Verified Buyer',
  },
  {
    quote:
      'The most important thing is that it is a product of Odisha, and it can stand comparison with any of the big brands.',
    name: 'Siba Prasad Nath',
    role: 'Verified Buyer',
  },
  {
    quote:
      'The fragrance of the cups is really good — the guggul and other herbal notes come through very clearly.',
    name: 'Gautam Gill',
    role: 'Verified Buyer',
  },
  {
    quote:
      'Super smell and pure notes — the natural loban and sambrani feel fresh and energetic, making the atmosphere calm and religious.',
    name: 'Verified Buyer',
    role: 'Madhukunj Customer',
  },
  {
    quote:
      'Pineapple and Festival notes are strong and soothing; Woods is a milder note that is best for my meditation and yoga time.',
    name: 'Verified Buyer',
    role: 'Madhukunj Customer',
  },
  {
    quote:
      'Wonderful product. Really good whenever we do yoga or pooja — my whole family loved it.',
    name: 'Verified Buyer',
    role: 'Madhukunj Customer',
  },
  {
    quote: 'Wonderful, heavenly fragrance — and great value for money too.',
    name: 'Debjani B.',
    role: 'Verified Buyer',
  },
  {
    quote:
      'We lit two pineapple sticks in our puja room and my sister thought a real pineapple was ripening — it smells exactly like fresh pineapple!',
    name: 'Verified Buyer',
    role: 'Madhukunj Customer',
  },
  {
    quote: 'Excellent product — dil khush ho gaya!',
    name: 'Sastipada Dutta',
    role: 'Verified Buyer',
  },
  {
    quote: 'The smells are awesome and the sticks are nice and long.',
    name: 'Debashis Roy',
    role: 'Verified Buyer',
  },
  {
    quote:
      'A good product, and the price is very good too. Genuinely value for money.',
    name: 'Priya',
    role: 'Verified Buyer',
  },
  {
    quote: 'Fantastic and genuine product — thank you so much.',
    name: 'Moumita',
    role: 'Verified Buyer',
  },
  {
    quote: 'Highly fragrant sticks — loved the scents.',
    name: 'Verified Buyer',
    role: 'Madhukunj Customer',
  },
];

/* ------------------------------------------------------------------ */
/* "Reorder the fragrance you love" scent tabs                         */
/* ------------------------------------------------------------------ */

export interface RefillScentItem {
  handle: string;
  defaultVariantId: string;
  defaultPriceLabel: string;
}

export interface RefillScent {
  id: string;
  label: string;
  /** Product whose image represents this scent in the tab strip. */
  imageHandle: string;
  items: RefillScentItem[];
}

export const REFILL_SCENTS: RefillScent[] = [
  {
    id: 'scent_1',
    label: 'Mogra',
    imageHandle: 'gold-mogra',
    items: [
      { handle: 'gold-mogra', defaultVariantId: '55200720683380', defaultPriceLabel: '₹300.00' },
      { handle: 'gold-mogra-zipper', defaultVariantId: '55200725041524', defaultPriceLabel: '₹390.00' },
      { handle: 'miracle-mogra', defaultVariantId: '56167084622196', defaultPriceLabel: '₹600.00' },
      { handle: 'mogra', defaultVariantId: '55200723468660', defaultPriceLabel: '₹420.00' },
      { handle: 'nature-mogra', defaultVariantId: '55200721404276', defaultPriceLabel: '₹180.00' },
    ],
  },
  {
    id: 'scent_2',
    label: 'Rose',
    imageHandle: 'dream-rose',
    items: [
      { handle: 'dream-rose', defaultVariantId: '55200725926260', defaultPriceLabel: '₹420.00' },
      { handle: 'gold-rose', defaultVariantId: '55200720847220', defaultPriceLabel: '₹300.00' },
      { handle: 'gold-rose-zipper', defaultVariantId: '55200725205364', defaultPriceLabel: '₹390.00' },
      { handle: 'pure-rose', defaultVariantId: '56167083409780', defaultPriceLabel: '₹600.00' },
    ],
  },
  {
    id: 'scent_3',
    label: 'Sandal / Chandan',
    imageHandle: 'miracle-sandal',
    items: [
      { handle: 'miracle-sandal', defaultVariantId: '56167085670772', defaultPriceLabel: '₹600.00' },
      { handle: 'nature-sandal', defaultVariantId: '55200721764724', defaultPriceLabel: '₹180.00' },
      { handle: 'pure-chandan', defaultVariantId: '56167083802996', defaultPriceLabel: '₹600.00' },
      { handle: 'real-chandan-eco', defaultVariantId: '55200725401972', defaultPriceLabel: '₹420.00' },
      { handle: 'real-economy-chandan', defaultVariantId: '55200722092404', defaultPriceLabel: '₹300.00' },
      { handle: 'tulsi-chandan', defaultVariantId: '55200722387316', defaultPriceLabel: '₹180.00' },
      { handle: 'urja-tulsi-chandan-large-box', defaultVariantId: '55200723075444', defaultPriceLabel: '₹360.00' },
      { handle: 'urja-tulsi-chandan-large-zipper', defaultVariantId: '55200723992948', defaultPriceLabel: '₹420.00' },
    ],
  },
  {
    id: 'scent_4',
    label: 'Lavender',
    imageHandle: 'nature-lavender',
    items: [
      { handle: 'nature-lavender', defaultVariantId: '55200721142132', defaultPriceLabel: '₹180.00' },
      { handle: 'nature-lavender-large-box', defaultVariantId: '55200722616692', defaultPriceLabel: '₹360.00' },
      { handle: 'real-economy-lavender', defaultVariantId: '55200722289012', defaultPriceLabel: '₹300.00' },
    ],
  },
  {
    id: 'scent_5',
    label: 'Musk / Kasturi',
    imageHandle: 'miracle-musk',
    items: [
      { handle: 'miracle-musk', defaultVariantId: '56167086653812', defaultPriceLabel: '₹600.00' },
      { handle: 'nature-musk', defaultVariantId: '55200721535348', defaultPriceLabel: '₹180.00' },
      { handle: 'nature-musk-large-box', defaultVariantId: '55200722682228', defaultPriceLabel: '₹360.00' },
      { handle: 'real-economy-kasturi', defaultVariantId: '55200722190708', defaultPriceLabel: '₹300.00' },
      { handle: 'real-kasturi-eco', defaultVariantId: '55200725467508', defaultPriceLabel: '₹420.00' },
    ],
  },
  {
    id: 'scent_6',
    label: 'Woods',
    imageHandle: 'nature-woods',
    items: [
      { handle: 'nature-woods', defaultVariantId: '55200721863028', defaultPriceLabel: '₹180.00' },
      { handle: 'nature-woods-large-box', defaultVariantId: '55200722747764', defaultPriceLabel: '₹360.00' },
      { handle: 'nature-woods-large-zipper', defaultVariantId: '55200723665268', defaultPriceLabel: '₹420.00' },
    ],
  },
  {
    id: 'scent_7',
    label: 'Pineapple',
    imageHandle: 'gold-pineapple',
    items: [
      { handle: 'gold-pineapple', defaultVariantId: '55200725139828', defaultPriceLabel: '₹420.00' },
      { handle: 'nature-pineapple', defaultVariantId: '55200721666420', defaultPriceLabel: '₹180.00' },
      { handle: 'nature-pineapple-large-zipper', defaultVariantId: '55200723599732', defaultPriceLabel: '₹420.00' },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* About Us                                                            */
/* ------------------------------------------------------------------ */

export interface Award {
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
}

export const ABOUT: {
  feeling: {
    eyebrow: string;
    headingLines: string[];
    lede: string;
    ctaLabel: string;
    image: string;
    imageAlt: string;
  };
  heritage: {
    headingLines: string[];
    paragraphs: string[];
  };
  recognized: {
    eyebrow: string;
    title: string;
    awards: Award[];
  };
} = {
  feeling: {
    eyebrow: 'The Feeling',
    headingLines: ['A thread of smoke,', 'and the morning', 'turns sacred.'],
    lede:
      'Before the day begins there is a small, deliberate quiet — a flame, a curl of fragrance, a moment that belongs to you. Ventured in incense manufacturing in the year 1996; Shri Balaji Incense Industries was founded in 2008. Our frontline brand Madhukunj is known for its quality and has become one of the most famous incense sticks brands in India.',
    ctaLabel: 'Find your fragrance →',
    image: asset('assets/site/lifestyle-ritual.jpg'),
    imageAlt: 'A serene morning puja setting with incense burning in warm light',
  },
  heritage: {
    headingLines: ['Rooted in the soil', 'of', 'Kalinga.'],
    paragraphs: [
      'Shri Ramawatar Agarwal started his career as incense sticks trader. He ventured in incense manufacturing in the year 1996; Shri Balaji Incense Industries was founded in 2008. His vision to achieve excellence in incense sticks making business has helped the firm grow every moment. His efforts have made Madhukunj agarbattis the number one incense stick brand of Odisha and amongst the top 10 in India.',
      'At Shri Balaji Incense Industries, our skilful team is committed to create the finest and best blend of incense sticks. Madhukunj agarbattis have a varied range of incense fragrances to suit your mood, occasion and purposes. Our perfect product mix for the incense sticks creation provides consumers with a wide range of fragrances to choose, to suit their needs of pooja, meditation and relaxation. Just light the agarbattis and the fragrances create a positive aura around you.',
      'Our wide range of incense stick fragrances has been highly appreciated by a large number of customers. We have always maintained optimum quality and the most reasonable price which has enabled healthy relationships with our esteemed customers. Madhukunj is a flagship product from Shri Balaji incense industries.',
      'Today, Madhukunj agarbattis have become a common name amongst many households. For many of its happy consumers, they associate quality Agarbatti with only Madhukunj. Hence the tagline "Agarbatti ho toh Madhukunj" was thought of to strengthen the relation of people where they can associate high-quality Agarbatti\'s as Madhukunj.',
    ],
  },
  recognized: {
    eyebrow: 'Recognized by',
    title: 'India.',
    awards: [
      {
        title: 'Emerging 100 Award',
        description:
          'Recognized as one of the 100 emerging companies contributing immensely to the growth of India.',
        image: asset('assets/site/award-2.jpg'),
        imageAlt: 'Madhukunj honoured at Emerging 100 with Shri Nitin Gadkari',
      },
      {
        title: 'India SME 100',
        description:
          'Recognized amongst the Top 100 SMEs of India by the India SME Forum.',
        image: asset('assets/site/award-3.jpg'),
        imageAlt: 'India SME 100 award announcement for Shri Balaji Incense Industries',
      },
      {
        title: 'MSME State Award',
        description:
          'was given by Sri Naveen Patnaik ji, Honorable CM of Odisha giving recognition as the best Entrepreneur in Micro Manufacturing category.',
        image: asset('assets/site/award-8.png'),
        imageAlt: 'Golden state award statuette with tricolour ribbon',
      },
      {
        title: 'Legendary Leader In Incense Sticks Industry',
        description:
          'Award was given by Bollywood celebrity Anil Kapoor in Times Business award event.',
        image: asset('assets/site/award-1.png'),
        imageAlt: 'Madhukunj receiving the Times Business Award with Anil Kapoor',
      },
      {
        title: 'Best Enterprise Award',
        description: 'was awarded by MSME for generating highest employment within Odisha.',
        image: asset('assets/site/award-5.png'),
        imageAlt: 'Brass and crystal excellence trophy',
      },
      {
        title: 'Best Entrepreneur Award',
        description: 'Best Entrepreneur Award was given by Andhra Bank.',
        image: asset('assets/site/award-7.png'),
        imageAlt: 'Gold medal with navy ribbon on a certificate folder',
      },
      {
        title: 'Brand of Odisha',
        description:
          'was awarded by marketing adguru Sri Prahlad Kakkar ji declaring Madhukunj as the best fragrance of Odisha.',
        image: asset('assets/site/award-4.png'),
        imageAlt: 'Golden award trophy with plaque',
      },
      {
        title: 'Best Brand Award',
        description: 'was given in an event organized by Brand Leadership Awards 2020.',
        image: asset('assets/site/award-6.png'),
        imageAlt: 'Glass and gold brand excellence trophy beside an incense holder',
      },
    ],
  },
};

/* ------------------------------------------------------------------ */
/* Support & Contact pages                                             */
/* ------------------------------------------------------------------ */

export const SUPPORT_PAGE = {
  eyebrow: 'Support',
  title: 'Get in touch',
  intro:
    "Share your name and number and we'll open a WhatsApp chat with Madhukunj, pre-filled and ready to send — for order help, bulk/wholesale queries, or anything else.",
  consent:
    'I agree that Madhukunj may contact me on this number via WhatsApp about my query. This form does not store your details on our servers — it only opens a WhatsApp message, addressed to Madhukunj, which you choose to send.',
};

export const CONTACT_PAGE = {
  eyebrow: 'Contact',
  title: 'Contact form',
  intro:
    'Questions about an order, our fragrances, or wholesale and bulk enquiries? Send us a note and our team will get back to you.',
};

/* ------------------------------------------------------------------ */
/* Policies                                                            */
/* ------------------------------------------------------------------ */

export type PolicySlug =
  | 'shipping-policy'
  | 'refund-policy'
  | 'privacy-policy'
  | 'terms-of-service';

export interface PolicySection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface PolicyPage {
  slug: PolicySlug;
  navLabel: string;
  title: string;
  intro?: string;
  sections: PolicySection[];
}

const POLICY_CONTACT_SECTION: PolicySection = {
  heading: 'Contact us',
  paragraphs: [
    'Madhukunj (M/S Shri Balaji Incense Industries)',
    `Factory: ${BRAND.factory}`,
    `Office: ${BRAND.office}`,
    `Email: ${BRAND.email}`,
    `Phone: ${BRAND.phone}`,
  ],
};

export const POLICIES: Record<PolicySlug, PolicyPage> = {
  'shipping-policy': {
    slug: 'shipping-policy',
    navLabel: 'Shipping Policy',
    title: 'Shipping policy',
    sections: [
      {
        heading: 'Processing time',
        paragraphs: [
          'Orders are packed and handed to our shipping partner within 1-2 business days of being placed. Orders placed on Sundays or public holidays are processed the next working day.',
        ],
      },
      {
        heading: 'Delivery',
        paragraphs: [
          'We ship across India through our logistics partner, Shiprocket. Delivery typically takes 3-7 business days depending on your location, with metro cities generally on the faster end and remote areas taking longer. A tracking link is sent by SMS/email once your order is dispatched.',
        ],
      },
      {
        heading: 'Shipping charges',
        paragraphs: [
          'Shipping charges, including any free-delivery threshold, are calculated at checkout based on your order value and delivery location.',
        ],
      },
      {
        heading: 'Delays',
        paragraphs: [
          "Occasionally, deliveries are delayed by courier volume, weather, or regional disruptions outside our control. If your order is significantly delayed, contact us and we'll look into it with our shipping partner.",
        ],
      },
      POLICY_CONTACT_SECTION,
    ],
  },
  'refund-policy': {
    slug: 'refund-policy',
    navLabel: 'Returns & Refunds',
    title: 'Refund policy',
    sections: [
      {
        heading: 'Returns and cancellations',
        paragraphs: [
          "Because incense sticks, dhoop, and camphor are opened and used directly, we're unable to accept returns or exchanges once a package has been opened, for hygiene reasons. Unopened, unused items in their original packaging can be returned within 7 days of delivery.",
        ],
      },
      {
        heading: 'Damaged or incorrect items',
        paragraphs: [
          "If your order arrives damaged, defective, or different from what you ordered, contact us within 48 hours of delivery at info@madhukunj.com or +91 90400 08686 with your order number and photos of the item received. We'll arrange a replacement or refund at no extra cost to you.",
        ],
      },
      {
        heading: 'Cancellations',
        paragraphs: [
          'Orders can be cancelled free of charge before they are dispatched. Once an order has been handed to our shipping partner, it can no longer be cancelled, and the standard return process above applies instead.',
        ],
      },
      {
        heading: 'Refunds',
        paragraphs: [
          'Approved refunds are issued to the original payment method within 5-7 business days. For Cash on Delivery orders, refunds are processed via bank transfer or UPI once the returned item is received and inspected.',
        ],
      },
      POLICY_CONTACT_SECTION,
    ],
  },
  'privacy-policy': {
    slug: 'privacy-policy',
    navLabel: 'Privacy Policy',
    title: 'Privacy Policy',
    intro:
      "Madhukunj (operated by M/S Shri Balaji Incense Industries) respects your privacy. This policy explains what personal data we collect, why, and how it's handled, in line with India's Digital Personal Data Protection Act, 2023.",
    sections: [
      {
        heading: 'Information we collect',
        paragraphs: [
          'When you browse or order from this site, we may collect: your name, phone number, email address, shipping and billing address, order history, and payment confirmation details. We do not collect or store your card, UPI, or bank details directly — payments are processed by Razorpay.',
        ],
      },
      {
        heading: 'How we use your information',
        paragraphs: [
          'To process and deliver your order, communicate order updates, respond to enquiries (including via WhatsApp), and improve the site. We do not sell your personal data.',
        ],
      },
      {
        heading: 'Who we share data with',
        paragraphs: ['Limited data is shared with the third parties needed to fulfil your order and run this store:'],
        bullets: [
          'Razorpay, to process payments and Cash on Delivery orders',
          'Shiprocket, to ship your order and provide tracking',
          'WhatsApp/Meta, only if you choose to contact us or place an order via our WhatsApp chat',
          'Shopify, our e-commerce platform provider, which processes data on our behalf to run this store',
        ],
      },
      {
        heading: 'Cookies',
        paragraphs: [
          'This site uses cookies for cart functionality, analytics, and to remember your preferences. You can control cookies through your browser settings; a consent banner on this site lets you manage non-essential cookies.',
        ],
      },
      {
        heading: 'Data retention',
        paragraphs: [
          'We retain order and account data for as long as needed to fulfil orders, meet tax and accounting obligations, and resolve disputes, after which it is deleted or anonymised.',
        ],
      },
      {
        heading: 'Your rights',
        paragraphs: [
          "Under the DPDP Act, 2023, you can request access to, correction of, or erasure of your personal data, and can withdraw consent for its processing (subject to what's needed to complete an existing order). To exercise these rights, contact our grievance officer below.",
        ],
      },
      {
        heading: 'Grievance officer / Data protection contact',
        paragraphs: [
          'Madhukunj (M/S Shri Balaji Incense Industries)',
          `Factory: ${BRAND.factory}`,
          `Office: ${BRAND.office}`,
          `Email: ${BRAND.email}`,
          `Phone: ${BRAND.phone}`,
        ],
      },
      {
        heading: 'Changes to this policy',
        paragraphs: ['We may update this policy from time to time; changes will be posted on this page.'],
      },
    ],
  },
  'terms-of-service': {
    slug: 'terms-of-service',
    navLabel: 'Terms of Service',
    title: 'Terms of Service',
    intro:
      'Welcome to Madhukunj, operated by M/S Shri Balaji Incense Industries ("we," "us," "our"). By accessing or ordering from this website, you agree to the terms below. If you do not agree, please do not use this site.',
    sections: [
      {
        heading: 'Products and pricing',
        paragraphs: [
          'All products are subject to availability. Prices are listed in INR and include applicable taxes unless stated otherwise. We reserve the right to correct pricing errors and to modify, discontinue, or limit quantities of any product without prior notice.',
        ],
      },
      {
        heading: 'Orders and payment',
        paragraphs: [
          'Orders are confirmed once payment is received or, for Cash on Delivery orders, once the order is placed. Payments are processed through Razorpay; we do not store your card or UPI credentials. We reserve the right to cancel any order suspected of fraud or error, with a full refund where payment has already been made.',
        ],
      },
      {
        heading: 'Shipping and delivery',
        paragraphs: [
          'Orders are shipped via our logistics partner (Shiprocket) to addresses within India. Delivery timelines shown at checkout are estimates and can vary due to courier delays, weather, or regional restrictions outside our control.',
        ],
      },
      {
        heading: 'Intellectual property',
        paragraphs: [
          'All content on this site — including product names, images, logos, and text — belongs to Madhukunj / Shri Balaji Incense Industries and may not be reproduced without written permission.',
        ],
      },
      {
        heading: 'Limitation of liability',
        paragraphs: [
          'We are not liable for indirect, incidental, or consequential damages arising from the use of this site or our products, to the extent permitted by Indian law.',
        ],
      },
      {
        heading: 'Governing law',
        paragraphs: [
          'These terms are governed by the laws of India, with courts in Odisha having jurisdiction over any dispute.',
        ],
      },
      {
        heading: 'Grievance officer',
        paragraphs: [
          'In accordance with the Consumer Protection (E-Commerce) Rules, 2020 and applicable Indian law, grievances may be addressed to:',
          `Grievance Redressal Officer: ${BRAND.grievance.officer}, ${BRAND.grievance.phone}`,
          'Madhukunj (M/S Shri Balaji Incense Industries)',
          `Factory: ${BRAND.factory}`,
          `Office: ${BRAND.office}`,
          `Email: ${BRAND.email}`,
          `Phone: ${BRAND.phone}`,
        ],
      },
    ],
  },
};

export const POLICY_ORDER: PolicySlug[] = [
  'shipping-policy',
  'refund-policy',
  'privacy-policy',
  'terms-of-service',
];
