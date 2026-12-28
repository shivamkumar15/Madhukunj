import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BESTSELLER_PRODUCTS,
  COMBO_PRODUCTS,
  DELIVERY_FEE,
  DISCOUNT_THRESHOLD,
  FEATURED_COLLECTIONS,
  FEATURED_COMBOS,
  FRAGRANCE_PRODUCTS,
  FREE_SHIPPING_THRESHOLD,
  MIN_ORDER_VALUE,
  REFILL_PRODUCTS,
  getCollectionProducts,
  getRelatedProducts,
  type FragranceProduct,
} from '../data/products';
import {
  addToCartItems,
  applyShopFilters,
  computeCartSummary,
  filterProducts,
  formatINR,
  getCardVariant,
  getVariant,
  getVariantPrice,
  removeFromCartItems,
  sanitizeCartItems,
  updateCartQuantity,
} from './cart';
import { parseHash } from './router';

function product(id: string): FragranceProduct {
  const found = FRAGRANCE_PRODUCTS.find((p) => p.id === id);
  assert.ok(found, `missing product ${id}`);
  return found;
}

test('real Madhukunj catalogue: 107 products with local images, curated home highlights and collections', () => {
  assert.equal(FRAGRANCE_PRODUCTS.length, 107);
  assert.equal(new Set(FRAGRANCE_PRODUCTS.map((p) => p.id)).size, 107);
  assert.equal(BESTSELLER_PRODUCTS.length, 4);
  assert.equal(FEATURED_COMBOS.length, 4);
  assert.equal(FEATURED_COLLECTIONS.length, 6);
  assert.ok(BESTSELLER_PRODUCTS.every((p) => p.inStock));
  assert.ok(FEATURED_COMBOS.every((p) => p.isCombo && p.inStock));
  assert.equal(COMBO_PRODUCTS.length, 20);
  assert.equal(REFILL_PRODUCTS.length, 15);
  assert.equal(FRAGRANCE_PRODUCTS.filter((p) => !p.inStock).length, 15);

  for (const p of FRAGRANCE_PRODUCTS) {
    assert.ok(p.variants.length >= 1, `${p.id} has variants`);
    assert.ok(
      p.variants.every((v) => Number.isFinite(v.price) && v.price > 0),
      `${p.id} prices are positive`,
    );
    assert.ok(p.image.includes('/assets/products/'), `${p.id} uses local asset ${p.image}`);
    assert.ok(p.description.length > 20, `${p.id} has a real description`);
  }

  assert.equal(getCollectionProducts('all').length, 107);
  assert.equal(getCollectionProducts('combo-packs').length, 20);
  assert.equal(getCollectionProducts('refill-packs').length, 15);
  assert.equal(getCollectionProducts('nature').length, 17);
  assert.equal(getRelatedProducts(product('mogra'), 4).length, 4);
});

test('addToCartItems adds and merges matching product+variant, keeping pack sizes separate', () => {
  const step1 = addToCartItems([], 'mogra', 'Single', 1);
  assert.equal(step1.length, 1);
  assert.equal(step1[0].quantity, 1);

  const step2 = addToCartItems(step1, 'mogra', 'Single', 2);
  assert.equal(step2.length, 1);
  assert.equal(step2[0].quantity, 3);

  const step3 = addToCartItems(step2, 'mogra', '3-Pack', 1);
  assert.equal(step3.length, 2);
  assert.equal(step3[1].variantTitle, '3-Pack');
});

test('updateCartQuantity updates and removes when reaching zero', () => {
  const initial = addToCartItems([], 'gold-mogra', '6-Pack', 2);
  const updated = updateCartQuantity(initial, 'gold-mogra', '6-Pack', 4);
  assert.equal(updated[0].quantity, 4);

  const removed = updateCartQuantity(updated, 'gold-mogra', '6-Pack', 0);
  assert.equal(removed.length, 0);
});

test('removeFromCartItems removes only the targeted variant', () => {
  let cart = addToCartItems([], 'champa', 'Single', 1);
  cart = addToCartItems(cart, 'champa', '3-Pack', 1);
  const next = removeFromCartItems(cart, 'champa', 'Single');
  assert.equal(next.length, 1);
  assert.equal(next[0].variantTitle, '3-Pack');
});

test('variant helpers resolve real prices (Single, 3-Pack, 6-Pack, 12-Pack)', () => {
  const mogra = product('mogra');
  const cardVariant = getCardVariant(mogra);
  assert.equal(cardVariant?.title, 'Single');
  assert.equal(cardVariant?.price, 70);
  assert.equal(getVariantPrice(mogra, '6-Pack'), 420);
  assert.equal(getVariant(mogra, '12-Pack'), undefined);

  const goldMogra = product('gold-mogra');
  assert.equal(getVariantPrice(goldMogra, '12-Pack'), 300);
});

test('computeCartSummary applies real offers: ₹100 delivery, free above ₹399, 10% off above ₹499, ₹299 minimum', () => {
  assert.equal(FREE_SHIPPING_THRESHOLD, 399);
  assert.equal(DELIVERY_FEE, 100);
  assert.equal(DISCOUNT_THRESHOLD, 499);
  assert.equal(MIN_ORDER_VALUE, 299);

  const emptySummary = computeCartSummary([], FRAGRANCE_PRODUCTS);
  assert.equal(emptySummary.totalItems, 0);
  assert.equal(emptySummary.grandTotal, 0);
  assert.equal(emptySummary.belowMinimumOrder, false);

  const belowMin = computeCartSummary(
    addToCartItems([], 'mogra', 'Single', 1),
    FRAGRANCE_PRODUCTS,
  );
  assert.equal(belowMin.subtotal, 70);
  assert.equal(belowMin.shippingFee, 100);
  assert.equal(belowMin.grandTotal, 170);
  assert.equal(belowMin.belowMinimumOrder, true);
  assert.equal(belowMin.minOrderShortfall, 229);

  const freeDelivery = computeCartSummary(
    addToCartItems(addToCartItems([], 'pure-rose', 'Single', 1), 'pure-chandan', 'Single', 1),
    FRAGRANCE_PRODUCTS,
  );
  assert.equal(freeDelivery.subtotal, 400);
  assert.equal(freeDelivery.freeShippingUnlocked, true);
  assert.equal(freeDelivery.shippingFee, 0);
  assert.equal(freeDelivery.discount, 0);
  assert.equal(freeDelivery.grandTotal, 400);

  const discounted = computeCartSummary(
    addToCartItems([], 'value-zipper-combo', 'Single', 2),
    FRAGRANCE_PRODUCTS,
  );
  assert.equal(discounted.subtotal, 570);
  assert.equal(discounted.discount, 57);
  assert.equal(discounted.shippingFee, 0);
  assert.equal(discounted.grandTotal, 513);
});

test('applyShopFilters supports stock, price bands, facets, and sorting (in-stock first in featured)', () => {
  const featured = applyShopFilters(FRAGRANCE_PRODUCTS, { sort: 'featured' });
  assert.equal(featured.length, 107);
  assert.ok(featured.slice(0, 92).every((p) => p.inStock));
  assert.ok(featured.slice(92).every((p) => !p.inStock));

  const inStockOnly = applyShopFilters(FRAGRANCE_PRODUCTS, { inStockOnly: true });
  assert.equal(inStockOnly.length, 92);

  const under50 = applyShopFilters(FRAGRANCE_PRODUCTS, { priceBand: 'under-50', sort: 'price-asc' });
  assert.ok(under50.length > 0 && under50.every((p) => p.priceFrom < 50));
  assert.ok(under50[0].priceFrom <= under50[under50.length - 1].priceFrom);

  const floralZippers = applyShopFilters(FRAGRANCE_PRODUCTS, {
    format: 'zippers',
    fragrance: 'Floral',
  });
  assert.ok(floralZippers.length > 0);
  assert.ok(
    floralZippers.every(
      (p) => p.facets.formats.includes('zippers') && p.facets.fragrance.includes('Floral'),
    ),
  );

  const combos = filterProducts(FRAGRANCE_PRODUCTS, 'combo');
  assert.equal(combos.length, 20);
});

test('parseHash routes home, shop, collections, products, pages and policies', () => {
  assert.deepEqual(parseHash(''), { name: 'home' });
  assert.deepEqual(parseHash('#/'), { name: 'home' });
  assert.deepEqual(parseHash('#/shop'), { name: 'shop', collection: 'all', query: '' });
  assert.deepEqual(parseHash('#/shop?q=rose'), { name: 'shop', collection: 'all', query: 'rose' });
  assert.deepEqual(parseHash('#/shop/combo-packs'), {
    name: 'shop',
    collection: 'combo-packs',
    query: '',
  });
  assert.deepEqual(parseHash('#/products/mogra'), { name: 'product', handle: 'mogra' });
  assert.deepEqual(parseHash('#/about'), { name: 'about' });
  assert.deepEqual(parseHash('#/contact'), { name: 'contact' });
  assert.deepEqual(parseHash('#/policies/shipping-policy'), {
    name: 'policy',
    slug: 'shipping-policy',
  });
  assert.equal(parseHash('#/does-not-exist').name, 'not-found');
});

test('formatINR formats Indian rupee amounts and sanitizeCartItems drops invalid lines', () => {
  assert.equal(formatINR(1250), '₹1,250');
  const cleaned = sanitizeCartItems(
    [
      { productId: 'mogra', variantTitle: 'Single', quantity: 1 },
      { productId: 'mogra', variantTitle: 'Single', quantity: 2 },
      { productId: 'rose', weight: '500g', quantity: 1 },
      null,
    ],
    FRAGRANCE_PRODUCTS,
  );
  assert.equal(cleaned.length, 1);
  assert.equal(cleaned[0].quantity, 3);
});
