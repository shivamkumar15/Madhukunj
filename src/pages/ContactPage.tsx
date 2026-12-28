import { useState, type FormEvent } from 'react';
import { CheckCircle2, Factory, Mail, MapPin, MessageCircle, Phone, Shield } from 'lucide-react';
import { BRAND, CONTACT_PAGE } from '../data/site';
import { homeHash } from '../utils/router';

export function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Order Support');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) return;
    const text = [
      `Hello Madhukunj,`,
      `Name: ${name.trim()}`,
      `Contact: ${phone.trim()}`,
      `Topic: ${topic}`,
      `Message: ${message.trim()}`,
    ].join('\n');
    const url = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
    setName('');
    setPhone('');
    setMessage('');
  };

  return (
    <div className="bg-[#FDF3E3]">
      <section className="bg-[#011E50] text-[#FDF6E9]">
        <div className="mx-auto max-w-[1240px] px-4 py-10 sm:px-6 sm:py-12">
          <nav aria-label="Breadcrumb" className="text-xs text-[#C7D3E8]">
            <a href={homeHash()} className="hover:text-white">
              Home
            </a>
            <span className="mx-2 text-[#DFBC6E]" aria-hidden="true">
              /
            </span>
            <span className="text-white">Contact</span>
          </nav>
          <h1 className="mt-2 font-editorial text-[34px] font-bold leading-tight sm:text-[44px]">
            Contact {BRAND.name}
          </h1>
          <p className="mt-2 max-w-[640px] text-sm leading-relaxed text-[#D7E0F0] sm:text-[15px]">
            {CONTACT_PAGE.intro}
          </p>
        </div>
      </section>

      <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:py-14">
        {/* Direct Contact Details */}
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-[#E5D3B0] bg-[#FFFBF2] p-5">
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#9D6F22]" aria-hidden="true" />
              <div>
                <h2 className="text-xs font-bold tracking-[0.12em] text-[#8C6A2A] uppercase">
                  Phone &amp; WhatsApp
                </h2>
                <a
                  href={BRAND.phoneHref}
                  className="mt-1 block text-base font-bold text-[#011E50] hover:underline"
                >
                  {BRAND.phone}
                </a>
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#1F9D55] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#198346]"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E5D3B0] bg-[#FFFBF2] p-5">
            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#9D6F22]" aria-hidden="true" />
              <div>
                <h2 className="text-xs font-bold tracking-[0.12em] text-[#8C6A2A] uppercase">
                  Email
                </h2>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="mt-1 block text-base font-bold text-[#011E50] hover:underline"
                >
                  {BRAND.email}
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E5D3B0] bg-[#FFFBF2] p-5 text-sm text-[#374661]">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#9D6F22]" aria-hidden="true" />
              <div>
                <h2 className="text-xs font-bold tracking-[0.12em] text-[#8C6A2A] uppercase">
                  Office Address
                </h2>
                <p className="mt-1 text-xs leading-relaxed">{BRAND.office}</p>
              </div>
            </div>
            <div className="mt-4 flex items-start gap-3 border-t border-[#EAD9B8] pt-4">
              <Factory className="mt-0.5 h-5 w-5 shrink-0 text-[#9D6F22]" aria-hidden="true" />
              <div>
                <h2 className="text-xs font-bold tracking-[0.12em] text-[#8C6A2A] uppercase">
                  Factory Address
                </h2>
                <p className="mt-1 text-xs leading-relaxed">{BRAND.factory}</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E5D3B0] bg-[#FAF0DC] p-5 text-xs text-[#374661]">
            <div className="flex items-start gap-3">
              <Shield className="mt-0.5 h-4 w-4 shrink-0 text-[#9D6F22]" aria-hidden="true" />
              <div>
                <h2 className="font-bold text-[#011E50]">Grievance Officer</h2>
                <p className="mt-1">
                  {BRAND.grievance.officer} ·{' '}
                  <a href={BRAND.grievance.phoneHref} className="underline">
                    {BRAND.grievance.phone}
                  </a>
                </p>
                <p className="mt-1 text-[#54637C]">{BRAND.grievance.note}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-[#E5D3B0] bg-[#FFFBF2] p-6 sm:p-8">
            <h2 className="font-editorial text-2xl font-bold text-[#011E50]">
              Send an Enquiry
            </h2>
            <p className="mt-1 text-xs text-[#54637C]">
              Submitting opens a pre-filled WhatsApp chat directly with our team — no waiting on email replies.
            </p>

            {submitted && (
              <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-[#C6DEC0] bg-[#EEF6EC] p-3.5 text-xs font-medium text-[#2F6A23]">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>WhatsApp chat prepared with your enquiry. Send the message there to reach us immediately.</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-name" className="block text-xs font-semibold text-[#011E50]">
                    Your Name
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="mt-1 w-full rounded-lg border border-[#D8C297] bg-white px-3.5 py-2.5 text-sm text-[#011E50] focus:border-[#01205A] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="c-phone" className="block text-xs font-semibold text-[#011E50]">
                    Phone or Email
                  </label>
                  <input
                    id="c-phone"
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 9876543210"
                    className="mt-1 w-full rounded-lg border border-[#D8C297] bg-white px-3.5 py-2.5 text-sm text-[#011E50] focus:border-[#01205A] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="c-topic" className="block text-xs font-semibold text-[#011E50]">
                  Topic
                </label>
                <select
                  id="c-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#D8C297] bg-white px-3.5 py-2.5 text-sm text-[#011E50] focus:border-[#01205A] focus:outline-none"
                >
                  <option>Order Support</option>
                  <option>Wholesale / Bulk Enquiry</option>
                  <option>Distributor / Retail Partnership</option>
                  <option>Product Question</option>
                </select>
              </div>

              <div>
                <label htmlFor="c-msg" className="block text-xs font-semibold text-[#011E50]">
                  Message
                </label>
                <textarea
                  id="c-msg"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we help?"
                  className="mt-1 w-full rounded-lg border border-[#D8C297] bg-white px-3.5 py-2.5 text-sm text-[#011E50] focus:border-[#01205A] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#011E50] px-7 py-3 text-sm font-semibold text-[#FDF6E9] transition-colors hover:bg-[#0B2D6D]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Send via WhatsApp</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
