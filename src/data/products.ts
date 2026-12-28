import {
  PRODUCTS as CATALOG,
  COLLECTION_ORDER,
  getRelatedProducts as getCatalogRelated,
  type Product as CatalogProduct,
  type ProductVariant,
} from './catalog';
import { HOME_TAB_COLLECTIONS } from './site';

export type { ProductVariant };

export type FragranceCategory = 'Floral' | 'Sacred & Woody' | 'Fruity & Exotic';

export type ProductRow = 'primary' | 'secondary' | 'catalog';

export interface FragranceProduct {
  /** Real Shopify product handle from madhukunj.com. */
  id: string;
  name: string;
  cardTitle: string;
  subtitle: string;
  row: ProductRow;
  /** Scent family mapped onto the storefront's three fragrance tabs. */
  category: FragranceCategory;
  /** Real product category from madhukunj.com (e.g. Large Zipper, Combo). */
  packFormat: string;
  productType: string;
  netQty: string;
  weightLabel: string;
  image: string;
  variants: ProductVariant[];
  /** Lowest real variant price (the Single pack). */
  priceFrom: number;
  /** Highest real variant price. */
  priceTo: number;
  description: string;
  notes: string[];
  occasion: string;
  collections: string[];
  facets: CatalogProduct['facets'];
  isCombo: boolean;
  isRefill: boolean;
  inStock: boolean;
  comboContents: string;
  homeRank: number;
}

export interface ShopCollectionLink {
  handle: string;
  label: string;
  title: string;
  description: string;
  image?: string;
  gradient: string;
  count: number;
}

/* ------------------------------------------------------------------ */
/* Live Madhukunj offers                                               */
/* ------------------------------------------------------------------ */

/** Free delivery at or above this value; otherwise ₹100 delivery. */
export const FREE_SHIPPING_THRESHOLD = 399;
export const DELIVERY_FEE = 100;
/** 10% off once the subtotal reaches this value. */
export const DISCOUNT_THRESHOLD = 499;
export const DISCOUNT_RATE = 0.1;
/** Minimum order value needed to check out. */
export const MIN_ORDER_VALUE = 299;

/* ------------------------------------------------------------------ */
/* Real catalogue → storefront product model                           */
/* ------------------------------------------------------------------ */

const FRAGRANCE_CATEGORY: Record<string, FragranceCategory> = {
  Floral: 'Floral',
  Woody: 'Sacred & Woody',
  Oriental: 'Sacred & Woody',
  Fresh: 'Fruity & Exotic',
};

const CATEGORY_OVERRIDES: Record<string, FragranceCategory> = {
  swaha: 'Sacred & Woody',
  'gold-4in1': 'Floral',

  // Combos
  'value-zipper-combo': 'Sacred & Woody',
  'gold-premium-zipper-combo': 'Floral',
  'urja-zipper-combo': 'Sacred & Woody',
  'mk-premium-large-zipper-combo': 'Floral',
  'premium-large-zipper-combo': 'Sacred & Woody',
  'dream-mega-combo': 'Floral',
  'mangalam-mega-combo': 'Sacred & Woody',
  'aura-mega-combo': 'Sacred & Woody',
  'radhe-radhe-festival-large-box-combo': 'Sacred & Woody',
  'dream-premium-combo': 'Floral',
  'nature-large-box-combo': 'Sacred & Woody',
  'urja-large-box-combo': 'Sacred & Woody',
  'sambrani-mix-combo': 'Sacred & Woody',
  'gold-eco-mix-combo': 'Floral',
  'real-eco-mix-combo': 'Sacred & Woody',
  'nature-fruits-combo': 'Fruity & Exotic',
  'nature-bases-combo': 'Sacred & Woody',
  'nature-floral-combo': 'Floral',
  'pure-luxury-combo': 'Sacred & Woody',
  'miracle-bambooless-combo': 'Sacred & Woody',

  // Refill packs
  'dream-denim-refill-pack': 'Fruity & Exotic',
  'festival-refill-pack': 'Sacred & Woody',
  'kesar-refill-pack': 'Sacred & Woody',
  'musk-refill-pack': 'Sacred & Woody',
  'woods-refill-pack': 'Sacred & Woody',
  'champa-refill-pack': 'Floral',
  'dream-flower-refill-pack': 'Floral',
  'shivoham-refill-pack': 'Sacred & Woody',
  'radhe-radhe-refill-pack': 'Sacred & Woody',
  'kasturi-refill-pack': 'Sacred & Woody',
  'pineapple-refill-pack': 'Fruity & Exotic',
  'tulsi-chandan-refill-pack': 'Sacred & Woody',
  'lavender-refill-pack': 'Fruity & Exotic',
  'rose-refill-pack': 'Floral',
  'mogra-refill-pack': 'Floral',
};

function getScentCategory(product: CatalogProduct): FragranceCategory {
  const override = CATEGORY_OVERRIDES[product.handle];
  if (override) return override;
  for (const tag of product.facets.fragrance) {
    const mapped = FRAGRANCE_CATEGORY[tag];
    if (mapped) return mapped;
  }
  return 'Sacred & Woody';
}

function buildSubtitle(product: CatalogProduct): string {
  if (product.isCombo) return 'Incense Combo Pack';
  const qty = product.netQty.trim();
  if (qty) return qty;
  if (product.weightLabel) return `${product.weightLabel} pack`;
  return `${product.category} Pack`;
}

function buildNotes(product: CatalogProduct): string[] {
  const tags = [
    ...product.facets.fragrance,
    ...product.facets.incense,
    ...product.facets.occasions,
  ].filter(Boolean);
  const unique = Array.from(new Set(tags));
  if (unique.length > 0) return unique;
  if (product.isCombo) return ['Incense Combo Pack'];
  if (product.isRefill) {
    return ['Refill Pack', product.weightLabel || product.netQty].filter(Boolean);
  }
  return [product.productType, product.category].filter(Boolean);
}

const FEATURED_PRIMARY = [
  'mogra',
  'pure-rose',
  'pure-chandan',
  'real-kasturi-eco',
  'nature-lavender',
] as const;

const FEATURED_SECONDARY = [
  'urja-loban',
  'nature-pineapple',
  'shivoham-large-zipper',
  'radhe-radhe',
] as const;

const FEATURED_COMBO_HANDLES = [
  'value-zipper-combo',
  'gold-premium-zipper-combo',
  'urja-zipper-combo',
  'mk-premium-large-zipper-combo',
] as const;

const PRIMARY_SET = new Set<string>(FEATURED_PRIMARY);
const SECONDARY_SET = new Set<string>(FEATURED_SECONDARY);
const FEATURED_HANDLES: string[] = [...FEATURED_PRIMARY, ...FEATURED_SECONDARY];
const FEATURED_SET = new Set<string>(FEATURED_HANDLES);

function mapProduct(product: CatalogProduct): FragranceProduct {
  const row: ProductRow = PRIMARY_SET.has(product.handle)
    ? 'primary'
    : SECONDARY_SET.has(product.handle)
      ? 'secondary'
      : 'catalog';

  return {
    id: product.handle,
    name: product.name,
    cardTitle: product.cardTitle,
    subtitle: buildSubtitle(product),
    row,
    category: getScentCategory(product),
    packFormat: product.category,
    productType: product.productType,
    netQty: product.netQty,
    weightLabel: product.weightLabel,
    image: product.image,
    variants: product.variants,
    priceFrom: product.minPrice,
    priceTo: product.maxPrice,
    description: product.description,
    notes: buildNotes(product),
    occasion: product.facets.occasions.join(' · '),
    collections: product.collections,
    facets: product.facets,
    isCombo: product.isCombo,
    isRefill: product.isRefill,
    inStock: product.inStock,
    comboContents: product.comboContents,
    homeRank: product.homeRank,
  };
}

const MAPPED_BY_HANDLE = new Map<string, FragranceProduct>(
  CATALOG.map((product) => [product.handle, mapProduct(product)]),
);

/** Full real Madhukunj catalogue (107 products). */
export const FRAGRANCE_PRODUCTS: FragranceProduct[] = [
  ...FEATURED_HANDLES.map((handle) => MAPPED_BY_HANDLE.get(handle)).filter(
    (product): product is FragranceProduct => Boolean(product),
  ),
  ...CATALOG.filter((product) => !FEATURED_SET.has(product.handle)).map(mapProduct),
];

export const FRAGRANCE_PRODUCTS_BY_ID = new Map<string, FragranceProduct>(
  FRAGRANCE_PRODUCTS.map((product) => [product.id, product]),
);

/** Curated 4 bestsellers displayed on the editorial home page. */
export const BESTSELLER_PRODUCTS: FragranceProduct[] = [
  'mogra',
  'pure-rose',
  'pure-chandan',
  'real-kasturi-eco',
]
  .map((handle) => MAPPED_BY_HANDLE.get(handle))
  .filter((product): product is FragranceProduct => Boolean(product));

/** Curated 4 combo packs displayed on the editorial home page. */
export const FEATURED_COMBOS: FragranceProduct[] = FEATURED_COMBO_HANDLES.map((handle) =>
  MAPPED_BY_HANDLE.get(handle),
).filter((product): product is FragranceProduct => Boolean(product));

export const COMBO_PRODUCTS: FragranceProduct[] = FRAGRANCE_PRODUCTS.filter((p) => p.isCombo);
export const REFILL_PRODUCTS: FragranceProduct[] = FRAGRANCE_PRODUCTS.filter((p) => p.isRefill);

export function getProductById(handle: string): FragranceProduct | undefined {
  return FRAGRANCE_PRODUCTS_BY_ID.get(handle);
}

export function getCollectionProducts(collection: string): FragranceProduct[] {
  if (!collection || collection === 'all') return FRAGRANCE_PRODUCTS;
  if (collection === 'refill-packs') return REFILL_PRODUCTS;
  const ordered = COLLECTION_ORDER[collection];
  if (ordered) {
    return ordered
      .map((handle) => MAPPED_BY_HANDLE.get(handle))
      .filter((product): product is FragranceProduct => Boolean(product));
  }
  return FRAGRANCE_PRODUCTS.filter((p) => p.collections.includes(collection));
}

export function getRelatedProducts(product: FragranceProduct, limit = 4): FragranceProduct[] {
  const source = CATALOG.find((item) => item.handle === product.id);
  if (!source) {
    return FRAGRANCE_PRODUCTS.filter((p) => p.id !== product.id && p.inStock).slice(0, limit);
  }
  return getCatalogRelated(source, limit)
    .map((item) => MAPPED_BY_HANDLE.get(item.handle))
    .filter((item): item is FragranceProduct => Boolean(item));
}

/** 6 signature collections showcased on the home page & navigation. */
export const FEATURED_COLLECTIONS: ShopCollectionLink[] = HOME_TAB_COLLECTIONS.map((col) => ({
  handle: col.handle,
  label: col.label,
  title: col.title,
  description: col.description,
  image: col.tabImage,
  gradient: col.gradient,
  count: getCollectionProducts(col.handle).length,
}));

/** Complete collection list used as filter tabs on the Shop page. */
export const SHOP_TABS: Array<{ handle: string; label: string; count: number }> = [
  { handle: 'all', label: 'All Products', count: FRAGRANCE_PRODUCTS.length },
  ...HOME_TAB_COLLECTIONS.map((col) => ({
    handle: col.handle,
    label: col.label,
    count: getCollectionProducts(col.handle).length,
  })),
  { handle: 'combo-packs', label: 'Combo Packs', count: COMBO_PRODUCTS.length },
  { handle: 'refill-packs', label: 'Refill Packs', count: REFILL_PRODUCTS.length },
];
