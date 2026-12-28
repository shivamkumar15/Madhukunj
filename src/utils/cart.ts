import {
  DELIVERY_FEE,
  DISCOUNT_RATE,
  DISCOUNT_THRESHOLD,
  FREE_SHIPPING_THRESHOLD,
  MIN_ORDER_VALUE,
  type FragranceCategory,
  type FragranceProduct,
  type ProductVariant,
} from '../data/products';

export interface CartItem {
  /** Real product handle from madhukunj.com. */
  productId: string;
  /** Real variant title: Single, 3-Pack, 6-Pack or 12-Pack. */
  variantTitle: string;
  quantity: number;
}

export interface CartSummary {
  totalItems: number;
  subtotal: number;
  /** 10% off once the subtotal reaches ₹499. */
  discount: number;
  /** ₹100 delivery below ₹399; free at or above ₹399 (₹0 on an empty cart). */
  shippingFee: number;
  grandTotal: number;
  freeShippingUnlocked: boolean;
  amountToFreeShipping: number;
  discountUnlocked: boolean;
  amountToDiscount: number;
  meetsMinimumOrder: boolean;
  minOrderShortfall: number;
  /** True when a non-empty cart is under the ₹299 minimum order value. */
  belowMinimumOrder: boolean;
}

export const MAX_LINE_QUANTITY = 99;

export function clampQuantity(qty: number): number {
  const floored = Math.floor(Number.isFinite(qty) ? qty : 0);
  return Math.max(1, Math.min(MAX_LINE_QUANTITY, floored));
}

export function getVariant(
  product: FragranceProduct | undefined,
  variantTitle: string,
): ProductVariant | undefined {
  return product?.variants.find((variant) => variant.title === variantTitle);
}

/**
 * Variant used by the quick "Add to Cart" actions on product cards — the
 * Single pack, falling back to the first available variant.
 */
export function getCardVariant(product: FragranceProduct): ProductVariant | undefined {
  const single = product.variants.find((v) => v.title === 'Single' && v.available);
  if (single) return single;
  return product.variants.find((v) => v.available) ?? product.variants[0];
}

export function getVariantPrice(product: FragranceProduct, variantTitle: string): number {
  return getVariant(product, variantTitle)?.price ?? product.priceFrom;
}

function matchesItem(item: CartItem, productId: string, variantTitle: string): boolean {
  return item.productId === productId && item.variantTitle === variantTitle;
}

export function addToCartItems(
  items: CartItem[],
  productId: string,
  variantTitle: string,
  qty: number = 1,
): CartItem[] {
  const safeQty = clampQuantity(qty);
  const index = items.findIndex((item) => matchesItem(item, productId, variantTitle));
  if (index >= 0) {
    return items.map((item, idx) =>
      idx === index
        ? { ...item, quantity: Math.min(MAX_LINE_QUANTITY, item.quantity + safeQty) }
        : item,
    );
  }
  return [...items, { productId, variantTitle, quantity: safeQty }];
}

export function updateCartQuantity(
  items: CartItem[],
  productId: string,
  variantTitle: string,
  nextQuantity: number,
): CartItem[] {
  if (nextQuantity <= 0) {
    return removeFromCartItems(items, productId, variantTitle);
  }
  const safeQty = clampQuantity(nextQuantity);
  return items.map((item) =>
    matchesItem(item, productId, variantTitle) ? { ...item, quantity: safeQty } : item,
  );
}

export function removeFromCartItems(
  items: CartItem[],
  productId: string,
  variantTitle: string,
): CartItem[] {
  return items.filter((item) => !matchesItem(item, productId, variantTitle));
}

/**
 * Drops persisted cart lines whose product or variant no longer exists in the
 * real catalogue, merging duplicates along the way.
 */
export function sanitizeCartItems(items: unknown, products: FragranceProduct[]): CartItem[] {
  if (!Array.isArray(items)) return [];
  const byId = new Map(products.map((product) => [product.id, product]));
  const out: CartItem[] = [];
  for (const raw of items) {
    if (!raw || typeof raw !== 'object') continue;
    const record = raw as Partial<CartItem>;
    const productId = String(record.productId ?? '');
    const variantTitle = String(record.variantTitle ?? '');
    const quantity = Number(record.quantity ?? 0);
    if (!productId || !variantTitle || !Number.isFinite(quantity) || quantity <= 0) continue;
    const product = byId.get(productId);
    if (!product || !getVariant(product, variantTitle)) continue;
    const merged = addToCartItems(out, productId, variantTitle, clampQuantity(quantity));
    out.length = 0;
    out.push(...merged);
  }
  return out;
}

/**
 * Live Madhukunj offers:
 *  - Free delivery above ₹399, otherwise ₹100 delivery
 *  - 10% off on orders above ₹499
 *  - Minimum order value ₹299
 */
export function computeCartSummary(
  items: CartItem[],
  products: FragranceProduct[],
): CartSummary {
  const byId = new Map(products.map((product) => [product.id, product]));
  let totalItems = 0;
  let subtotal = 0;

  for (const item of items) {
    if (item.quantity <= 0) continue;
    const product = byId.get(item.productId);
    const variant = getVariant(product, item.variantTitle);
    if (!product || !variant) continue;
    totalItems += item.quantity;
    subtotal += variant.price * item.quantity;
  }

  const freeShippingUnlocked = subtotal >= FREE_SHIPPING_THRESHOLD;
  const shippingFee = subtotal === 0 || freeShippingUnlocked ? 0 : DELIVERY_FEE;
  const discountUnlocked = subtotal >= DISCOUNT_THRESHOLD;
  const discount = discountUnlocked ? Math.round(subtotal * DISCOUNT_RATE) : 0;
  const amountToFreeShipping = freeShippingUnlocked
    ? 0
    : Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const amountToDiscount = discountUnlocked
    ? 0
    : Math.max(0, DISCOUNT_THRESHOLD - subtotal);
  const meetsMinimumOrder = subtotal >= MIN_ORDER_VALUE;
  const minOrderShortfall = meetsMinimumOrder ? 0 : Math.max(0, MIN_ORDER_VALUE - subtotal);

  return {
    totalItems,
    subtotal,
    discount,
    shippingFee,
    grandTotal: subtotal - discount + shippingFee,
    freeShippingUnlocked,
    amountToFreeShipping,
    discountUnlocked,
    amountToDiscount,
    meetsMinimumOrder,
    minOrderShortfall,
    belowMinimumOrder: subtotal > 0 && !meetsMinimumOrder,
  };
}

/** Full-text search across real product names, copy, categories, combos and facets. */
export function filterProducts(
  products: FragranceProduct[],
  query: string,
  category: FragranceCategory | 'All' = 'All',
): FragranceProduct[] {
  const normalized = query.trim().toLowerCase();
  const tokens = normalized.split(/\s+/).filter(Boolean);
  return products.filter((product) => {
    if (category !== 'All' && product.category !== category) return false;
    if (tokens.length === 0) return true;
    const haystack = [
      product.name,
      product.cardTitle,
      product.subtitle,
      product.category,
      product.packFormat,
      product.productType,
      product.description,
      product.netQty,
      product.weightLabel,
      product.comboContents,
      ...product.collections,
      ...product.notes,
      product.occasion,
      ...product.facets.fragrance,
      ...product.facets.incense,
      ...product.facets.occasions,
    ]
      .join(' ')
      .toLowerCase();
    return tokens.every((token) => haystack.includes(token));
  });
}

export function formatINR(amount: number): string {
  const rounded = Math.round(amount);
  return `₹${rounded.toLocaleString('en-IN')}`;
}

export type ShopSort = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';
export type PriceBand = 'all' | 'under-50' | '50-150' | 'above-150';

export interface ShopFilterOptions {
  query?: string;
  format?: string;
  fragrance?: string;
  incense?: string;
  occasion?: string;
  priceBand?: PriceBand;
  inStockOnly?: boolean;
  sort?: ShopSort;
}

/**
 * Full-catalogue filtering and sorting for the dedicated Shop page.
 * In `featured` sort, in-stock products appear ahead of out-of-stock refill
 * packs so shoppers always land on purchasable items on page 1.
 */
export function applyShopFilters(
  products: FragranceProduct[],
  options: ShopFilterOptions,
): FragranceProduct[] {
  const {
    query = '',
    format = '',
    fragrance = '',
    incense = '',
    occasion = '',
    priceBand = 'all',
    inStockOnly = false,
    sort = 'featured',
  } = options;

  const base = filterProducts(products, query);
  const filtered = base.filter((product) => {
    if (inStockOnly && !product.inStock) return false;
    if (format && !product.facets.formats.includes(format)) return false;
    if (fragrance && !product.facets.fragrance.includes(fragrance)) return false;
    if (incense && !product.facets.incense.includes(incense)) return false;
    if (occasion && !product.facets.occasions.includes(occasion)) return false;
    if (priceBand === 'under-50' && product.priceFrom >= 50) return false;
    if (priceBand === '50-150' && (product.priceFrom < 50 || product.priceFrom > 150)) return false;
    if (priceBand === 'above-150' && product.priceFrom <= 150) return false;
    return true;
  });

  const sorted = [...filtered];
  if (sort === 'price-asc') {
    sorted.sort((a, b) => a.priceFrom - b.priceFrom || a.name.localeCompare(b.name));
  } else if (sort === 'price-desc') {
    sorted.sort((a, b) => b.priceFrom - a.priceFrom || a.name.localeCompare(b.name));
  } else if (sort === 'name-asc') {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
  } else {
    sorted.sort((a, b) => {
      if (a.inStock !== b.inStock) return a.inStock ? -1 : 1;
      const ar = a.homeRank >= 0 ? a.homeRank : 999;
      const br = b.homeRank >= 0 ? b.homeRank : 999;
      if (ar !== br) return ar - br;
      return a.name.localeCompare(b.name);
    });
  }
  return sorted;
}
