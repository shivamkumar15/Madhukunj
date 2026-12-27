import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MapPin, Package, Phone, X } from 'lucide-react';
import { BLOG_ARTICLES } from '../data/products';
import { formatINR } from '../utils/cart';
import type { SavedOrder } from './CartDrawer';

export type InfoModalType = 'about' | 'blog' | 'contact' | 'account' | null;

interface InfoModalProps {
  active: InfoModalType;
  orders: SavedOrder[];
  onClose: () => void;
}

export function InfoModal({ active, orders, onClose }: InfoModalProps) {
  const [contactSent, setContactSent] = useState(false);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [selectedArticleId, setSelectedArticleId] = useState<string>(BLOG_ARTICLES[0].id);

  if (!active) return null;

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMsg.trim()) return;
    setContactSent(true);
    setContactName('');
    setContactEmail('');
    setContactMsg('');
  };

  const titleMap: Record<Exclude<InfoModalType, null>, string> = {
    about: 'Our Heritage Since 1996',
    blog: 'Fragrance Journal',
    contact: 'Contact Madhu Kunj',
    account: 'Your Orders',
  };

  const selectedArticle =
    BLOG_ARTICLES.find((a) => a.id === selectedArticleId) ?? BLOG_ARTICLES[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#011E50]/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={titleMap[active]}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          setContactSent(false);
          onClose();
        }
      }}
    >
      <div className="relative max-h-[85vh] w-full max-w-[640px] overflow-y-auto rounded-2xl border border-[#E5D3B0] bg-[#FDF5E6] p-6 shadow-2xl sm:p-7">
        <button
          type="button"
          onClick={() => {
            setContactSent(false);
            onClose();
          }}
          aria-label={`Close ${titleMap[active]}`}
          className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#011E50] hover:bg-[#F3E5C8]"
        >
          <X className="h-5 w-5" />
        </button>

        <h2 className="font-editorial pr-10 text-2xl font-bold text-[#011E50] sm:text-3xl">
          {titleMap[active]}
        </h2>

        {active === 'about' && (
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#374661]">
            <p>
              Founded in 1996, <strong>Madhu Kunj</strong> has been devoted to crafting authentic,
              slow-burning masala incense sticks that bring calm, positivity, and heritage into
              Indian homes.
            </p>
            <p>
              Our new eco-friendly refill packs seal in factory-fresh botanical oils while reducing
              excess carton packaging—offering honest pricing and more value in every 500g pouch.
            </p>
            <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
              <div className="rounded-xl border border-[#E5D3B0] bg-[#FDF8EC] p-4 text-center">
                <p className="font-editorial text-2xl font-bold tabular-nums text-[#011E50]">
                  1996
                </p>
                <p className="mt-0.5 text-xs text-[#54637C]">Year Founded</p>
              </div>
              <div className="rounded-xl border border-[#E5D3B0] bg-[#FDF8EC] p-4 text-center">
                <p className="font-editorial text-2xl font-bold text-[#011E50]">9</p>
                <p className="mt-0.5 text-xs text-[#54637C]">Signature Refills</p>
              </div>
              <div className="rounded-xl border border-[#E5D3B0] bg-[#FDF8EC] p-4 text-center">
                <p className="font-editorial text-2xl font-bold text-[#011E50]">500g</p>
                <p className="mt-0.5 text-xs text-[#54637C]">Value Pouch Size</p>
              </div>
            </div>
          </div>
        )}

        {active === 'blog' && (
          <div className="mt-4 space-y-4">
            <div className="flex flex-wrap gap-2">
              {BLOG_ARTICLES.map((article) => (
                <button
                  key={article.id}
                  type="button"
                  onClick={() => setSelectedArticleId(article.id)}
                  className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    selectedArticle.id === article.id
                      ? 'border-[#011E50] bg-[#011E50] text-[#FDF6E9]'
                      : 'border-[#D8C297] bg-white/70 text-[#011E50] hover:bg-[#F3E5C8]'
                  }`}
                >
                  {article.title.split(' ').slice(0, 3).join(' ')}...
                </button>
              ))}
            </div>
            <article className="rounded-xl border border-[#E5D3B0] bg-[#FDF8EC] p-5">
              <div className="text-xs font-medium text-[#8C6A2A]">
                {selectedArticle.date}
                <span className="mx-1.5" aria-hidden="true">
                  ·
                </span>
                {selectedArticle.readTime}
              </div>
              <h3 className="mt-1.5 font-editorial text-xl font-bold text-[#011E50]">
                {selectedArticle.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#374661]">
                {selectedArticle.excerpt}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#374661]">
                {selectedArticle.content}
              </p>
            </article>
          </div>
        )}

        {active === 'contact' && (
          <div className="mt-4">
            <div className="mb-5 grid gap-3 text-xs text-[#374661] sm:grid-cols-3">
              <div className="flex items-center gap-2 rounded-lg border border-[#E5D3B0] bg-[#FDF8EC] p-3">
                <Phone className="h-4 w-4 shrink-0 text-[#9D6F22]" />
                <span>+91 98000 19960</span>
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-[#E5D3B0] bg-[#FDF8EC] p-3">
                <Mail className="h-4 w-4 shrink-0 text-[#9D6F22]" />
                <span>care@madhukunj.in</span>
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-[#E5D3B0] bg-[#FDF8EC] p-3">
                <MapPin className="h-4 w-4 shrink-0 text-[#9D6F22]" />
                <span>Kanpur &amp; Lucknow, India</span>
              </div>
            </div>

            {contactSent ? (
              <div className="flex flex-col items-center rounded-xl border border-[#C6DEC0] bg-[#EEF6EC] p-6 text-center">
                <CheckCircle2 className="h-9 w-9 text-[#2F6A23]" />
                <p className="mt-2 font-editorial text-lg font-bold text-[#011E50]">
                  Message Received
                </p>
                <p className="mt-1 text-sm text-[#374661]">
                  Our fragrance team will respond within one business day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-3">
                <div>
                  <label htmlFor="c-name" className="block text-xs font-semibold text-[#011E50]">
                    Your Name
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#D8C297] bg-white px-3.5 py-2 text-sm text-[#011E50] focus:border-[#01205A] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="c-email" className="block text-xs font-semibold text-[#011E50]">
                    Email or Phone
                  </label>
                  <input
                    id="c-email"
                    type="text"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#D8C297] bg-white px-3.5 py-2 text-sm text-[#011E50] focus:border-[#01205A] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="c-msg" className="block text-xs font-semibold text-[#011E50]">
                    Message (Wholesale / Order Inquiry)
                  </label>
                  <textarea
                    id="c-msg"
                    rows={3}
                    required
                    value={contactMsg}
                    onChange={(e) => setContactMsg(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#D8C297] bg-white px-3.5 py-2 text-sm text-[#011E50] focus:border-[#01205A] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="cursor-pointer rounded-full bg-[#011E50] px-6 py-2.5 text-sm font-semibold text-[#FDF6E9] hover:bg-[#0B2D6D]"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        )}

        {active === 'account' && (
          <div className="mt-4">
            {orders.length === 0 ? (
              <div className="rounded-xl border border-[#E5D3B0] bg-[#FDF8EC] p-6 text-center">
                <Package className="mx-auto h-8 w-8 text-[#9D6F22]" />
                <p className="mt-2 font-editorial text-lg font-bold text-[#011E50]">
                  No orders yet
                </p>
                <p className="mt-1 text-sm text-[#54637C]">
                  Orders placed from your cart will appear right here for quick tracking.
                </p>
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
                      <span className="text-xs font-medium text-[#3D6E29]">Confirmed</span>
                    </div>
                    <p className="mt-1 text-xs text-[#54637C]">
                      {order.date} · {order.itemsCount} packs · {order.paymentMethod}
                    </p>
                    <div className="mt-2 flex items-center justify-between border-t border-[#E5D3B0] pt-2 text-xs">
                      <span className="truncate pr-3 text-[#495772]">{order.address}</span>
                      <strong className="shrink-0 tabular-nums text-[#011E50]">
                        {formatINR(order.total)}
                      </strong>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
