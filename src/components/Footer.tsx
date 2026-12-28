import { Mail, MapPin, Phone } from 'lucide-react';
import { BRAND, POLICIES, POLICY_ORDER } from '../data/site';
import { FEATURED_COLLECTIONS } from '../data/products';
import { aboutHash, contactHash, homeHash, policyHash, shopHash } from '../utils/router';

export function Footer() {
  return (
    <footer className="mt-8 bg-[#011E50] text-[#E9DFC9]">
      <div className="mx-auto max-w-[1240px] px-5 pb-10 pt-14 sm:px-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <a href={homeHash()} aria-label="Madhu Kunj Home" className="inline-block">
              <img
                src={`${import.meta.env.BASE_URL}assets/products/logo.png`}
                alt="Madhu Kunj — Since 1996"
                className="h-14 w-auto object-contain"
              />
            </a>
            <p className="max-w-[260px] text-sm leading-relaxed text-[#CBD5E6]">
              Authentic masala incense, bambooless agarbatti, sambrani cups and combo packs — crafted in Odisha since {BRAND.founded}.
            </p>
            <div className="flex items-center gap-3 pt-1 text-xs font-medium text-[#DFBC6E]">
              <a
                href={BRAND.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                Instagram
              </a>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <a
                href={BRAND.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                Facebook
              </a>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                WhatsApp
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-xs font-bold tracking-[0.16em] text-[#DFBC6E] uppercase">
              Shop
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D7DFEE]">
              <li>
                <a href={shopHash('all')} className="transition-colors hover:text-white">
                  All Products
                </a>
              </li>
              {FEATURED_COLLECTIONS.slice(0, 5).map((col) => (
                <li key={col.handle}>
                  <a href={shopHash(col.handle)} className="transition-colors hover:text-white">
                    {col.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={shopHash('combo-packs')} className="transition-colors hover:text-white">
                  Combo Packs
                </a>
              </li>
            </ul>
          </div>

          {/* Company & Policies */}
          <div>
            <h3 className="text-xs font-bold tracking-[0.16em] text-[#DFBC6E] uppercase">
              Company &amp; Help
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D7DFEE]">
              <li>
                <a href={aboutHash()} className="transition-colors hover:text-white">
                  About Us
                </a>
              </li>
              <li>
                <a href={contactHash()} className="transition-colors hover:text-white">
                  Contact &amp; Wholesale
                </a>
              </li>
              {POLICY_ORDER.map((slug) => (
                <li key={slug}>
                  <a href={policyHash(slug)} className="transition-colors hover:text-white">
                    {POLICIES[slug].navLabel}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-bold tracking-[0.16em] text-[#DFBC6E] uppercase">
              Reach Us
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#D7DFEE]">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#DFBC6E]" aria-hidden="true" />
                <a href={BRAND.phoneHref} className="transition-colors hover:text-white">
                  {BRAND.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#DFBC6E]" aria-hidden="true" />
                <a href={`mailto:${BRAND.email}`} className="transition-colors hover:text-white">
                  {BRAND.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#DFBC6E]" aria-hidden="true" />
                <span className="text-xs leading-relaxed text-[#CBD5E6]">{BRAND.office}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/15 pt-6 text-center text-xs text-[#A9B8D4] sm:flex-row sm:text-left">
          <p>
            © {BRAND.copyrightYear} {BRAND.company} · All rights reserved.
          </p>
          <p className="tabular-nums">GSTIN: {BRAND.gstin}</p>
        </div>
      </div>
    </footer>
  );
}
