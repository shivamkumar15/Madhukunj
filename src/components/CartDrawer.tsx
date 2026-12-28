import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  MessageCircle,
  Minus,
  Percent,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import {
  FREE_SHIPPING_THRESHOLD,
  MIN_ORDER_VALUE,
  type FragranceProduct,
} from '../data/products';
import {
  computeCartSummary,
  formatINR,
  getVariant,
  type CartItem,
} from '../utils/cart';
import {
  buildOrderWhatsAppUrl,
  generateOrderId,
  type SavedOrder,
  type SavedOrderLine,
} from '../utils/orders';
import { navigate, shopHash } from '../utils/router';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  products: FragranceProduct[];
  onClose: () => void;
  onUpdateQty: (productId: string, variantTitle: string, nextQty: number) => void;
  onRemoveItem: (productId: string, variantTitle: string) => void;
  onPlaceOrder: (order: SavedOrder) => void;
}

export function CartDrawer({
  open,
  items,
  products,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onPlaceOrder,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [pincode, setPincode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'UPI'>('COD');
  const [error, setError] = useState('');
  const [lastOrder, setLastOrder] = useState<SavedOrder | null>(null);

  if (!open) return null;

  const summary = computeCartSummary(items, products);
  const progressPct = Math.min(
    100,
    Math.round((summary.subtotal / FREE_SHIPPING_THRESHOLD) * 100),
  );

  const handleClose = () => {
    setStep('cart');
    setError('');
    onClose();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !address.trim() || !pincode.trim()) {
      setError('Please complete all delivery fields to place your order.');
      return;
    }
    if (!/^\d{10}$/.test(phone.trim())) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!/^\d{6}$/.test(pincode.trim())) {
      setError('Please enter a valid 6-digit PIN code.');
      return;
    }
    setError('');

    const lines: SavedOrderLine[] = items
      .map((item) => {
        const product = products.find((p) => p.id === item.productId);
        if (!product) return null;
        const variant = getVariant(product, item.variantTitle);
        const unitPrice = variant?.price ?? product.priceFrom;
        return {
          handle: product.id,
          name: product.name,
          variantTitle: item.variantTitle,
          quantity: item.quantity,
          unitPrice,
          lineTotal: unitPrice * item.quantity,
          image: product.image,
        };
      })
      .filter((line): line is SavedOrderLine => Boolean(line));

    const order: SavedOrder = {
      orderId: generateOrderId(),
      date: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      customerName: name.trim(),
      phone: phone.trim(),
      address: `${address.trim()}, PIN ${pincode.trim()}`,
      paymentMethod,
      subtotal: summary.subtotal,
      discount: summary.discount,
      shippingFee: summary.shippingFee,
      total: summary.grandTotal,
      itemsCount: summary.totalItems,
      lines,
    };

    setLastOrder(order);
    onPlaceOrder(order);
    setStep('confirmed');
    setName('');
    setPhone('');
    setAddress('');
    setPincode('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#011E50]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="flex h-full w-full max-w-[430px] flex-col bg-[#FDF5E6] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E5D3B0] bg-[#FDF4E4] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#011E50]" />
            <h2 className="font-editorial text-xl font-bold text-[#011E50]">
              {step === 'cart' && `Your Cart (${summary.totalItems})`}
              {step === 'checkout' && 'Delivery Details'}
              {step === 'confirmed' && 'Order Confirmed'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close shopping cart"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#011E50] hover:bg-[#F3E5C8]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Cart step */}
        {step === 'cart' && (
          <>
            {items.length > 0 && (
              <div className="border-b border-[#EAD9B7] bg-[#FAF0DC] px-5 py-3">
                <div className="flex items-center gap-2 text-xs font-medium text-[#011E50]">
                  <Truck className="h-4 w-4 shrink-0 text-[#9D6F22]" />
                  {summary.freeShippingUnlocked ? (
                    <span>Free delivery unlocked on your order.</span>
                  ) : (
                    <span>
                      Add{' '}
                      <strong className="tabular-nums">
                        {formatINR(summary.amountToFreeShipping)}
                      </strong>{' '}
                      more for free delivery.
                    </span>
                  )}
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E6D4B2]">
                  <div
                    className="h-full rounded-full bg-[#011E50] transition-all duration-200"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
                <div className="mt-1.5 flex items-center gap-1.5 text-[11px] font-medium text-[#54637C]">
                  <Percent className="h-3 w-3 shrink-0 text-[#9D6F22]" />
                  {summary.discountUnlocked ? (
                    <span className="text-[#3D6E29]">
                      10% off applied — you saved {formatINR(summary.discount)}.
                    </span>
                  ) : (
                    <span>
                      Add{' '}
                      <strong className="tabular-nums">
                        {formatINR(summary.amountToDiscount)}
                      </strong>{' '}
                      more for 10% off above ₹499.
                    </span>
                  )}
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F5E6C8] text-[#9D6F22]">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <p className="mt-4 font-editorial text-lg font-bold text-[#011E50]">
                    Your cart is empty
                  </p>
                  <p className="mt-1 max-w-[240px] text-sm text-[#495772]">
                    Browse our incense sticks, sambrani cups and combo packs to begin.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      handleClose();
                      navigate(shopHash('all'));
                    }}
                    className="mt-5 cursor-pointer rounded-full bg-[#011E50] px-6 py-2.5 text-sm font-semibold text-[#FDF6E9] hover:bg-[#0B2D6D]"
                  >
                    Browse All Products
                  </button>
                </div>
              ) : (
                <ul className="space-y-3.5">
                  {items.map((item) => {
                    const product = products.find((p) => p.id === item.productId);
                    if (!product) return null;
                    const variant = getVariant(product, item.variantTitle);
                    const unitPrice = variant?.price ?? product.priceFrom;
                    const packDetail =
                      product.weightLabel || product.netQty || product.packFormat;
                    return (
                      <li
                        key={`${item.productId}-${item.variantTitle}`}
                        className="flex gap-3.5 rounded-xl border border-[#E8D5B0] bg-[#FDF8EC] p-3"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className={`h-20 w-20 shrink-0 rounded-lg ${
                            product.isCombo
                              ? 'bg-[#FFF8EB] object-contain p-1'
                              : 'bg-[#FAE8C9] object-cover'
                          }`}
                        />
                        <div className="flex min-w-0 flex-1 flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <h3 className="truncate font-editorial text-base font-bold text-[#011E50]">
                                {product.name}
                              </h3>
                              <p className="text-xs text-[#54637C]">
                                {item.variantTitle}
                                {packDetail ? ` · ${packDetail}` : ''}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.productId, item.variantTitle)}
                              aria-label={`Remove ${product.name} ${item.variantTitle} from cart`}
                              className="cursor-pointer rounded p-1 text-[#7B6947] hover:bg-[#F3E5C8] hover:text-[#BE1E2D]"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          <div className="mt-2 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-full border border-[#DEC9A0] bg-white/80">
                              <button
                                type="button"
                                onClick={() =>
                                  onUpdateQty(
                                    item.productId,
                                    item.variantTitle,
                                    item.quantity - 1,
                                  )
                                }
                                aria-label={`Decrease quantity of ${product.name}`}
                                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-l-full text-[#011E50] hover:bg-[#F3E5C8]"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span
                                className="min-w-[26px] text-center text-xs font-semibold tabular-nums text-[#011E50]"
                                data-testid={`qty-${item.productId}-${item.variantTitle}`}
                              >
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  onUpdateQty(
                                    item.productId,
                                    item.variantTitle,
                                    item.quantity + 1,
                                  )
                                }
                                aria-label={`Increase quantity of ${product.name}`}
                                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-r-full text-[#011E50] hover:bg-[#F3E5C8]"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            <span className="text-sm font-bold tabular-nums text-[#011E50]">
                              {formatINR(unitPrice * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-[#E5D3B0] bg-[#FDF4E4] px-5 py-4">
                <dl className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#374661]">
                    <dt>Subtotal</dt>
                    <dd className="font-semibold tabular-nums text-[#011E50]">
                      {formatINR(summary.subtotal)}
                    </dd>
                  </div>
                  {summary.discount > 0 && (
                    <div className="flex justify-between text-xs font-medium text-[#3D6E29]">
                      <dt>10% discount</dt>
                      <dd className="tabular-nums">−{formatINR(summary.discount)}</dd>
                    </div>
                  )}
                  <div className="flex justify-between text-[#374661]">
                    <dt>Delivery</dt>
                    <dd className="font-semibold tabular-nums text-[#011E50]">
                      {summary.shippingFee === 0 ? 'Free' : formatINR(summary.shippingFee)}
                    </dd>
                  </div>
                  <div className="flex justify-between border-t border-[#E5D3B0] pt-2 text-base font-bold text-[#011E50]">
                    <dt>Total</dt>
                    <dd className="tabular-nums" data-testid="cart-total">
                      {formatINR(summary.grandTotal)}
                    </dd>
                  </div>
                </dl>

                {summary.belowMinimumOrder && (
                  <p
                    role="status"
                    className="mt-2.5 rounded-lg bg-[#FDF0D8] px-3 py-2 text-center text-xs font-medium text-[#8A5A12]"
                  >
                    Minimum order is {formatINR(MIN_ORDER_VALUE)}. Add{' '}
                    {formatINR(summary.minOrderShortfall)} more to proceed to checkout.
                  </p>
                )}

                <button
                  type="button"
                  disabled={summary.belowMinimumOrder}
                  onClick={() => setStep('checkout')}
                  className="mt-4 w-full cursor-pointer rounded-full bg-[#011E50] py-3 text-sm font-semibold text-[#FDF6E9] transition-colors hover:bg-[#0B2D6D] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </>
        )}

        {/* Checkout step */}
        {step === 'checkout' && (
          <form onSubmit={handleSubmit} className="flex flex-1 flex-col overflow-y-auto px-5 py-4">
            <div className="space-y-3.5">
              <div>
                <label htmlFor="chk-name" className="block text-xs font-semibold text-[#011E50]">
                  Full Name
                </label>
                <input
                  id="chk-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ananya Sharma"
                  className="mt-1 w-full rounded-lg border border-[#D8C297] bg-white px-3.5 py-2.5 text-sm text-[#011E50] placeholder:text-[#988A71] focus:border-[#01205A] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="chk-phone" className="block text-xs font-semibold text-[#011E50]">
                  Mobile Number
                </label>
                <input
                  id="chk-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="mt-1 w-full rounded-lg border border-[#D8C297] bg-white px-3.5 py-2.5 text-sm text-[#011E50] placeholder:text-[#988A71] focus:border-[#01205A] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="chk-address" className="block text-xs font-semibold text-[#011E50]">
                  Delivery Address
                </label>
                <textarea
                  id="chk-address"
                  rows={3}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House/Flat, Street, Landmark, City, State"
                  className="mt-1 w-full rounded-lg border border-[#D8C297] bg-white px-3.5 py-2.5 text-sm text-[#011E50] placeholder:text-[#988A71] focus:border-[#01205A] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="chk-pin" className="block text-xs font-semibold text-[#011E50]">
                  PIN Code
                </label>
                <input
                  id="chk-pin"
                  type="text"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                  placeholder="e.g. 751003"
                  className="mt-1 w-full rounded-lg border border-[#D8C297] bg-white px-3.5 py-2.5 text-sm tabular-nums text-[#011E50] placeholder:text-[#988A71] focus:border-[#01205A] focus:outline-none"
                />
              </div>

              <div>
                <span className="block text-xs font-semibold text-[#011E50]">Payment Method</span>
                <div className="mt-1.5 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('COD')}
                    className={`cursor-pointer rounded-lg border px-3 py-2.5 text-xs font-semibold transition-colors ${
                      paymentMethod === 'COD'
                        ? 'border-[#011E50] bg-[#011E50] text-[#FDF6E9]'
                        : 'border-[#D8C297] bg-white text-[#011E50]'
                    }`}
                  >
                    Cash on Delivery
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('UPI')}
                    className={`cursor-pointer rounded-lg border px-3 py-2.5 text-xs font-semibold transition-colors ${
                      paymentMethod === 'UPI'
                        ? 'border-[#011E50] bg-[#011E50] text-[#FDF6E9]'
                        : 'border-[#D8C297] bg-white text-[#011E50]'
                    }`}
                  >
                    UPI on Delivery
                  </button>
                </div>
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-lg bg-[#FCE8E8] px-3 py-2 text-xs font-medium text-[#9A1B25]"
                >
                  {error}
                </p>
              )}
            </div>

            <div className="mt-auto pt-5">
              <div className="mb-3 rounded-xl border border-[#E5D3B0] bg-[#FAF0DC] px-3.5 py-2.5 text-xs text-[#374661]">
                <div className="flex justify-between">
                  <span>Subtotal ({summary.totalItems} packs)</span>
                  <span className="tabular-nums font-medium">{formatINR(summary.subtotal)}</span>
                </div>
                {summary.discount > 0 && (
                  <div className="mt-1 flex justify-between text-[#3D6E29]">
                    <span>10% discount</span>
                    <span className="tabular-nums">−{formatINR(summary.discount)}</span>
                  </div>
                )}
                <div className="mt-1 flex justify-between">
                  <span>Delivery</span>
                  <span className="tabular-nums">
                    {summary.shippingFee === 0 ? 'Free' : formatINR(summary.shippingFee)}
                  </span>
                </div>
                <div className="mt-1.5 flex justify-between border-t border-[#E5D3B0] pt-1.5 text-sm font-bold text-[#011E50]">
                  <span>Amount Payable</span>
                  <span className="tabular-nums">{formatINR(summary.grandTotal)}</span>
                </div>
              </div>
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setStep('cart');
                    setError('');
                  }}
                  className="cursor-pointer rounded-full border border-[#011E50] px-5 py-2.5 text-sm font-semibold text-[#011E50] hover:bg-[#F3E5C8]"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 cursor-pointer rounded-full bg-[#011E50] py-2.5 text-sm font-semibold text-[#FDF6E9] hover:bg-[#0B2D6D]"
                >
                  Place Order
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Confirmation step */}
        {step === 'confirmed' && lastOrder && (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#E6F1E2] text-[#2F6A23]">
              <CheckCircle2 className="h-9 w-9" />
            </div>
            <h3 className="mt-4 font-editorial text-2xl font-bold text-[#011E50]">
              Thank you, {lastOrder.customerName}
            </h3>
            <p className="mt-1.5 text-sm text-[#495772]">
              Order <strong className="tabular-nums">{lastOrder.orderId}</strong> is saved. Send it
              on WhatsApp to confirm dispatch with our team.
            </p>
            <div className="mt-5 w-full rounded-xl border border-[#E5D3B0] bg-[#FDF8EC] p-4 text-left text-xs text-[#374661]">
              <div className="flex justify-between py-1">
                <span>Packs ordered</span>
                <strong className="tabular-nums text-[#011E50]">{lastOrder.itemsCount}</strong>
              </div>
              <div className="flex justify-between py-1">
                <span>Payment</span>
                <strong className="text-[#011E50]">
                  {lastOrder.paymentMethod === 'COD' ? 'Cash on Delivery' : 'UPI on Delivery'}
                </strong>
              </div>
              <div className="flex justify-between border-t border-[#E5D3B0] pt-2 text-sm">
                <span className="font-semibold text-[#011E50]">Total</span>
                <strong className="tabular-nums text-[#011E50]">
                  {formatINR(lastOrder.total)}
                </strong>
              </div>
              <p className="mt-2.5 text-[11px] text-[#665C47]">
                Delivering to: {lastOrder.address}
              </p>
            </div>
            <a
              href={buildOrderWhatsAppUrl(lastOrder)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1F9D55] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#198346]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Confirm Order on WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={handleClose}
              className="mt-2.5 w-full cursor-pointer rounded-full border border-[#011E50] px-7 py-2.5 text-sm font-semibold text-[#011E50] hover:bg-[#F3E5C8]"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
