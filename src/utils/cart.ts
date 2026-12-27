import {
  FREE_SHIPPING_THRESHOLD,
  type FragranceCategory,
  type FragranceProduct,
  type PackWeight,
  type StickType,
} from '../data/products';

export interface CartItem {
  productId: string;
  weight: PackWeight;
  quantity: number;
  stickType?: StickType;
}

export interface CartSummary {
  totalItems: number;
  subtotal: number;
  savings: number;
  shippingFee: number;
  grandTotal: number;
  freeShippingUnlocked: boolean;
  amountToFreeShipping: number;
}

function matchesItem(
  item: CartItem,
  productId: string,
  weight: PackWeight,
  stickType: StickType = 'Masala',
): boolean {
  return (
    item.productId === productId &&
    item.weight === weight &&
    (item.stickType ?? 'Masala') === stickType
  );
}

export function getPackPrice(product: FragranceProduct, weight: PackWeight): number {
  if (weight === '250g') {
    return Math.round(product.price500g * 0.56);
  }
  return product.price500g;
}

export function getPackMrp(product: FragranceProduct, weight: PackWeight): number {
  if (weight === '250g') {
    return Math.round(product.mrp500g * 0.56);
  }
  return product.mrp500g;
}

export function addToCartItems(
  items: CartItem[],
  productId: string,
  weight: PackWeight = '500g',
  qty: number = 1,
  stickType: StickType = 'Masala',
): CartItem[] {
  const safeQty = Math.max(1, Math.floor(qty));
  const index = items.findIndex((i) => matchesItem(i, productId, weight, stickType));
  if (index >= 0) {
    return items.map((item, idx) =>
      idx === index ? { ...item, quantity: item.quantity + safeQty } : item,
    );
  }
  return [...items, { productId, weight, quantity: safeQty, stickType }];
}

export function updateCartQuantity(
  items: CartItem[],
  productId: string,
  weight: PackWeight,
  nextQuantity: number,
  stickType: StickType = 'Masala',
): CartItem[] {
  if (nextQuantity <= 0) {
    return items.filter((i) => !matchesItem(i, productId, weight, stickType));
  }
  return items.map((i) =>
    matchesItem(i, productId, weight, stickType)
      ? { ...i, quantity: Math.min(99, Math.floor(nextQuantity)) }
      : i,
  );
}

export function removeFromCartItems(
  items: CartItem[],
  productId: string,
  weight: PackWeight,
  stickType: StickType = 'Masala',
): CartItem[] {
  return items.filter((i) => !matchesItem(i, productId, weight, stickType));
}

export function computeCartSummary(
  items: CartItem[],
  products: FragranceProduct[],
  shippingThreshold: number = FREE_SHIPPING_THRESHOLD,
): CartSummary {
  let totalItems = 0;
  let subtotal = 0;
  let totalMrp = 0;

  for (const item of items) {
    const product = products.find((p) => p.id === item.productId);
    if (!product || item.quantity <= 0) continue;
    const price = getPackPrice(product, item.weight);
    const mrp = getPackMrp(product, item.weight);
    totalItems += item.quantity;
    subtotal += price * item.quantity;
    totalMrp += mrp * item.quantity;
  }

  const freeShippingUnlocked = subtotal >= shippingThreshold || subtotal === 0;
  const shippingFee = subtotal === 0 || subtotal >= shippingThreshold ? 0 : 49;
  const amountToFreeShipping =
    subtotal >= shippingThreshold ? 0 : Math.max(0, shippingThreshold - subtotal);

  return {
    totalItems,
    subtotal,
    savings: Math.max(0, totalMrp - subtotal),
    shippingFee,
    grandTotal: subtotal + shippingFee,
    freeShippingUnlocked,
    amountToFreeShipping,
  };
}

export function filterProducts(
  products: FragranceProduct[],
  query: string,
  category: FragranceCategory | 'All' = 'All',
): FragranceProduct[] {
  const normalized = query.trim().toLowerCase();
  return products.filter((product) => {
    const matchesCategory = category === 'All' || product.category === category;
    if (!matchesCategory) return false;
    if (!normalized) return true;
    const haystack = [
      product.name,
      product.subtitle,
      product.category,
      product.occasion,
      ...product.notes,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalized);
  });
}

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
