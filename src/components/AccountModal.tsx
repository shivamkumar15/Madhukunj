import { MessageCircle, Package, X } from 'lucide-react';
import { formatINR } from '../utils/cart';
import { buildOrderWhatsAppUrl, type SavedOrder } from '../utils/orders';
import { navigate, shopHash } from '../utils/router';

interface AccountModalProps {
  open: boolean;
  orders: SavedOrder[];
  onClose: () => void;
}

export function AccountModal({ open, orders, onClose }: AccountModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#011E50]/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Your Orders"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[85vh] w-full max-w-[560px] overflow-y-auto rounded-2xl border border-[#E5D3B0] bg-[#FDF5E6] p-6 shadow-2xl sm:p-7">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Your Orders"
          className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#011E50] hover:bg-[#F3E5C8]"
        >
          <X className="h-5 w-5" />
        </button>

        <h2 className="font-editorial pr-10 text-2xl font-bold text-[#011E50] sm:text-3xl">
          Your Orders
        </h2>

        <div className="mt-4">
          {orders.length === 0 ? (
            <div className="rounded-xl border border-[#E5D3B0] bg-[#FDF8EC] p-6 text-center">
              <Package className="mx-auto h-8 w-8 text-[#9D6F22]" />
              <p className="mt-2 font-editorial text-lg font-bold text-[#011E50]">
                No orders yet
              </p>
              <p className="mt-1 text-sm text-[#54637C]">
                Orders placed from your cart are saved here on this device for quick reference.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  navigate(shopHash('all'));
                }}
                className="mt-5 cursor-pointer rounded-full bg-[#011E50] px-6 py-2.5 text-sm font-semibold text-[#FDF6E9] hover:bg-[#0B2D6D]"
              >
                Shop Fragrances
              </button>
            </div>
          ) : (
            <ul className="space-y-3">
              {orders.map((order) => (
                <li
                  key={order.orderId}
                  className="rounded-xl border border-[#E5D3B0] bg-[#FDF8EC] p-4 text-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold tabular-nums text-[#011E50]">
                      Order {order.orderId}
                    </span>
                    <span className="text-xs font-medium text-[#3D6E29]">Saved</span>
                  </div>
                  <p className="mt-1 text-xs text-[#54637C]">
                    {order.date} · {order.itemsCount} packs ·{' '}
                    {order.paymentMethod === 'COD' ? 'Cash on Delivery' : 'UPI on Delivery'}
                  </p>
                  <div className="mt-2 flex items-center justify-between border-t border-[#E5D3B0] pt-2 text-xs">
                    <span className="truncate pr-3 text-[#495772]">{order.address}</span>
                    <strong className="shrink-0 tabular-nums text-[#011E50]">
                      {formatINR(order.total)}
                    </strong>
                  </div>
                  <a
                    href={buildOrderWhatsAppUrl(order)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#198346] hover:underline"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open order on WhatsApp</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
