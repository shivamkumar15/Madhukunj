import { BRAND } from '../data/site';

export interface SavedOrderLine {
  handle: string;
  name: string;
  variantTitle: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
  image: string;
}

export interface SavedOrder {
  orderId: string;
  date: string;
  customerName: string;
  phone: string;
  address: string;
  paymentMethod: 'COD' | 'UPI';
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
  itemsCount: number;
  lines: SavedOrderLine[];
}

export function generateOrderId(): string {
  const stamp = Date.now().toString(36).slice(-5).toUpperCase();
  const rand = Math.floor(Math.random() * 36 ** 2)
    .toString(36)
    .toUpperCase()
    .padStart(2, '0');
  return `MK-${stamp}${rand}`;
}

/**
 * Pre-fills a WhatsApp chat with the order summary so the customer can hand
 * the order to the Madhukunj team for confirmation and payment on delivery.
 */
export function buildOrderWhatsAppUrl(order: SavedOrder): string {
  const lines = order.lines.map(
    (line) =>
      `• ${line.quantity} × ${line.name} (${line.variantTitle}) — ${formatRupees(line.lineTotal)}`,
  );
  const message = [
    `Hello Madhukunj, I'd like to place this order:`,
    ``,
    `Order ID: ${order.orderId}`,
    `Name: ${order.customerName}`,
    `Phone: ${order.phone}`,
    `Address: ${order.address}`,
    ``,
    `Items:`,
    ...lines,
    ``,
    `Subtotal: ${formatRupees(order.subtotal)}`,
    ...(order.discount > 0 ? [`Discount (10% off): −${formatRupees(order.discount)}`] : []),
    `Delivery: ${order.shippingFee === 0 ? 'Free' : formatRupees(order.shippingFee)}`,
    `Total: ${formatRupees(order.total)}`,
    `Payment: ${order.paymentMethod === 'COD' ? 'Cash on Delivery' : 'UPI on Delivery'}`,
  ].join('\n');

  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function formatRupees(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export function loadOrdersFromStorage(raw: string | null): SavedOrder[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (entry): entry is SavedOrder =>
          Boolean(entry) &&
          typeof entry === 'object' &&
          typeof (entry as SavedOrder).orderId === 'string' &&
          typeof (entry as SavedOrder).total === 'number' &&
          Array.isArray((entry as SavedOrder).lines),
      )
      .slice(0, 30);
  } catch {
    return [];
  }
}
