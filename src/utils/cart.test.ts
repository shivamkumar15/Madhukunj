import test from 'node:test';
import assert from 'node:assert/strict';
import { FRAGRANCE_PRODUCTS, FREE_SHIPPING_THRESHOLD } from '../data/products';
import {
  addToCartItems,
  computeCartSummary,
  filterProducts,
  formatINR,
  getPackPrice,
  removeFromCartItems,
  updateCartQuantity,
} from './cart';

test('addToCartItems adds new item and merges matching product+weight', () => {
  const step1 = addToCartItems([], 'rose', '500g', 1);
  assert.equal(step1.length, 1);
  assert.equal(step1[0].quantity, 1);

  const step2 = addToCartItems(step1, 'rose', '500g', 2);
  assert.equal(step2.length, 1);
  assert.equal(step2[0].quantity, 3);

  const step3 = addToCartItems(step2, 'rose', '250g', 1);
  assert.equal(step3.length, 2);
});

test('updateCartQuantity updates and removes when reaching zero', () => {
  const initial = addToCartItems([], 'mogra', '500g', 2);
  const updated = updateCartQuantity(initial, 'mogra', '500g', 4);
  assert.equal(updated[0].quantity, 4);

  const removed = updateCartQuantity(updated, 'mogra', '500g', 0);
  assert.equal(removed.length, 0);
});

test('removeFromCartItems removes only targeted weight variant', () => {
  let cart = addToCartItems([], 'chandan', '500g', 1);
  cart = addToCartItems(cart, 'chandan', '250g', 1);
  const next = removeFromCartItems(cart, 'chandan', '500g');
  assert.equal(next.length, 1);
  assert.equal(next[0].weight, '250g');
});

test('computeCartSummary calculates shipping threshold and savings accurately', () => {
  const emptySummary = computeCartSummary([], FRAGRANCE_PRODUCTS);
  assert.equal(emptySummary.totalItems, 0);
  assert.equal(emptySummary.shippingFee, 0);
  assert.equal(emptySummary.grandTotal, 0);

  const belowThreshold = addToCartItems([], 'pineapple', '500g', 1);
  const belowSummary = computeCartSummary(belowThreshold, FRAGRANCE_PRODUCTS);
  assert.equal(belowSummary.subtotal, 259);
  assert.equal(belowSummary.freeShippingUnlocked, false);
  assert.equal(belowSummary.shippingFee, 49);
  assert.equal(belowSummary.amountToFreeShipping, FREE_SHIPPING_THRESHOLD - 259);
  assert.equal(belowSummary.grandTotal, 308);

  const aboveThreshold = addToCartItems(belowThreshold, 'rose', '500g', 1);
  const aboveSummary = computeCartSummary(aboveThreshold, FRAGRANCE_PRODUCTS);
  assert.equal(aboveSummary.subtotal, 548);
  assert.equal(aboveSummary.freeShippingUnlocked, true);
  assert.equal(aboveSummary.shippingFee, 0);
  assert.equal(aboveSummary.amountToFreeShipping, 0);
  assert.ok(aboveSummary.savings > 0);
});

test('filterProducts filters by category and search query across notes', () => {
  const floral = filterProducts(FRAGRANCE_PRODUCTS, '', 'Floral');
  assert.equal(floral.length, 3);

  const sandal = filterProducts(FRAGRANCE_PRODUCTS, 'sandalwood');
  assert.ok(sandal.some((p) => p.id === 'chandan'));

  const none = filterProducts(FRAGRANCE_PRODUCTS, 'nonexistent-scent-xyz');
  assert.equal(none.length, 0);
});

test('getPackPrice scales 250g pack appropriately and formatINR formats rupee currency', () => {
  const rose = FRAGRANCE_PRODUCTS.find((p) => p.id === 'rose')!;
  assert.equal(getPackPrice(rose, '500g'), 289);
  assert.equal(getPackPrice(rose, '250g'), Math.round(289 * 0.56));
  assert.equal(formatINR(1250), '₹1,250');
});

test('addToCartItems keeps Masala and White stick variants separate', () => {
  const a = addToCartItems([], 'mogra', '500g', 1, 'Masala');
  const b = addToCartItems(a, 'mogra', '500g', 1, 'White');
  assert.equal(b.length, 2);
  const removed = removeFromCartItems(b, 'mogra', '500g', 'White');
  assert.equal(removed.length, 1);
  assert.equal(removed[0].stickType, 'Masala');
});
