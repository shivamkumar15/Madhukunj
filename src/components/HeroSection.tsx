import { ArrowRight } from 'lucide-react';
import {
  HeroFactoryFreshIcon,
  HeroHonestPriceIcon,
  HeroLessPackagingIcon,
  HeroMoreValueIcon,
  LotusMotifIcon,
  TrustGiftIcon,
  TrustShieldIcon,
  TrustTrophyIcon,
} from './Icons';
import { shopHash } from '../utils/router';

const HERO_FEATURES = [
  { label: 'Factory Fresh', Icon: HeroFactoryFreshIcon },
  { label: 'Natural Blends', Icon: HeroLessPackagingIcon },
  { label: 'Honest Pricing', Icon: HeroHonestPriceIcon },
  { label: 'Pan-India Shipping', Icon: HeroMoreValueIcon },
];

const TRUST_ITEMS = [
  { label: 'Free Delivery ₹399+', Icon: TrustTrophyIcon },
  { label: '10% Off Above ₹499', Icon: TrustShieldIcon },
  { label: 'Trusted Since 1996', Icon: null },
  { label: '100+ Real Products', Icon: TrustGiftIcon },
];

export function HeroSection() {
  return (
    <section id="home" className="relative bg-[#FDF3E3]">
      {/* ===== MOBILE HERO (< lg) preserving original warm sunlit style ===== */}
      <div className="relative overflow-hidden bg-[#F9F0DA] lg:hidden">
        <div className="pointer-events-none absolute inset-y-0 right-0 h-full w-[52%]">
          <img
            src={`${import.meta.env.BASE_URL}assets/mobile/hero-mogra.png`}
            alt="Madhu Kunj Mogra masala incense pack beside jasmine blossoms"
            className="hero-image-mask h-full w-full object-cover object-right"
          />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(to right, #FCF5E6 0%, #FAF1DC 44%, rgba(250,241,220,0.68) 57%, rgba(250,241,220,0) 76%)',
          }}
        />

        <div className="relative z-10 flex min-h-[290px] flex-col items-start justify-center px-4 pb-6 pt-5 sm:min-h-[340px] sm:px-8">
          <span className="inline-block rounded-full bg-[#E5C270] px-3 py-1 text-[10px] font-bold tracking-[0.06em] text-[#011E50] uppercase sm:text-[11px]">
            Since 1996 · Odisha
          </span>

          <h1 className="font-editorial mt-2.5 text-[28px] font-bold leading-[1.06] tracking-[-0.015em] text-[#011E50] sm:text-[38px]">
            Pure fragrance
            <br />
            for every home.
          </h1>

          <p className="mt-2 max-w-[205px] text-[12px] leading-[1.4] text-[#2A3954] sm:max-w-[270px] sm:text-[14px]">
            Masala sticks, bambooless agarbatti, sambrani cups &amp; combo packs.
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <a
              href={shopHash('all')}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#011E50] px-4 py-2 text-[12px] font-semibold text-[#FDF6E9] shadow-[0_3px_10px_rgba(1,30,80,0.2)] transition-colors hover:bg-[#0B2D6D] whitespace-nowrap sm:px-5 sm:py-2.5 sm:text-[13px]"
            >
              <span>Shop Now</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
            </a>
            <a
              href={shopHash('combo-packs')}
              className="inline-flex items-center rounded-full border border-[#C69841] bg-[#FFFBF2]/90 px-3.5 py-2 text-[12px] font-semibold text-[#011E50] transition-colors hover:bg-[#F5E6C8] whitespace-nowrap"
            >
              Combos
            </a>
          </div>
        </div>
      </div>

      {/* ===== DESKTOP HERO (lg+) preserving original sunlit cream/navy/gold layout ===== */}
      <div className="relative hidden overflow-hidden bg-[#FBF2DC] lg:block">
        <img
          src={`${import.meta.env.BASE_URL}assets/products/hero-leaves.png`}
          alt=""
          aria-hidden="true"
          className="hero-leaves-mask pointer-events-none absolute inset-y-0 left-0 h-full w-32 object-cover object-left opacity-90"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 80% at 28% 35%, rgba(255,250,235,0.95) 0%, rgba(251,242,220,0.6) 60%, rgba(244,230,198,0.2) 100%)',
          }}
        />

        <div className="pointer-events-none absolute inset-0 mx-auto max-w-[1440px]">
          <div className="absolute inset-y-0 right-0 h-full w-[52%] overflow-hidden">
            <img
              src={`${import.meta.env.BASE_URL}assets/products/hero-scene.png`}
              alt="Madhu Kunj Pure Rose masala incense beside glowing incense sticks and red roses"
              className="hero-image-mask h-full w-full object-cover object-[center_52%]"
            />
          </div>
        </div>

        <div className="relative z-10 mx-auto grid min-h-[510px] max-w-[1240px] grid-cols-12 items-center gap-8 px-6 pb-20 pt-8">
          <div className="col-span-6 flex flex-col items-center text-center">
            <div className="mb-2 flex w-full max-w-[430px] items-center justify-center gap-3">
              <span aria-hidden="true" className="h-px flex-1 bg-[#D5B56E]" />
              <span className="text-[12px] font-semibold tracking-[0.16em] text-[#6E5324] uppercase whitespace-nowrap">
                Agarbatti Ho Toh Madhukunj
              </span>
              <span aria-hidden="true" className="h-px flex-1 bg-[#D5B56E]" />
            </div>

            <h1 className="font-editorial text-[clamp(2.8rem,4.8vw,4.3rem)] font-bold leading-[1.05] tracking-[-0.015em] text-[#011E50] [text-wrap:balance]">
              Pure Fragrance
              <br />
              for Every Home
            </h1>

            <p className="mt-3.5 max-w-[460px] text-[17px] font-medium leading-[1.5] text-[#223453]">
              Masala incense sticks, bambooless agarbatti, sambrani cups and curated combo packs — crafted in Odisha since 1996.
            </p>

            <div className="mt-6 grid w-full max-w-[490px] grid-cols-4">
              {HERO_FEATURES.map((feat, idx) => (
                <div
                  key={feat.label}
                  className={`flex flex-col items-center px-2 ${
                    idx > 0 ? 'border-l border-[#DFC58B]' : ''
                  }`}
                >
                  <feat.Icon className="h-12 w-12" />
                  <span className="mt-2 max-w-[96px] text-[12px] font-semibold leading-[1.25] text-[#1A2B4B]">
                    {feat.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-7 flex items-center gap-3.5">
              <a
                href={shopHash('all')}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#011E50] px-7 py-3 text-[15px] font-semibold text-[#FDF6E9] shadow-[0_6px_18px_rgba(1,30,80,0.22)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#0B2D6D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C69841] whitespace-nowrap"
              >
                <span>Shop All Fragrances</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </a>
              <a
                href={shopHash('combo-packs')}
                className="inline-flex items-center rounded-full border border-[#C69841] bg-[#FFFBF2]/90 px-6 py-3 text-[14px] font-semibold text-[#011E50] transition-colors hover:bg-[#F5E6C8] whitespace-nowrap"
              >
                Explore Combos
              </a>
            </div>
          </div>

          <div className="col-span-6" aria-hidden="true" />
        </div>
      </div>

      {/* Overlapping Trust Strip Card */}
      <div className="relative z-20 mx-auto -mt-3 max-w-[1160px] px-4 sm:px-6 lg:-mt-7">
        <div className="trust-strip-shadow rounded-xl border border-[#EDDDBA] bg-[#FDF5E6] px-3 py-3.5 sm:px-6 sm:py-5">
          <div className="grid grid-cols-2 gap-y-3 lg:grid-cols-4 lg:gap-y-0">
            {TRUST_ITEMS.map((item, idx) => (
              <div
                key={item.label}
                className={`flex items-center justify-center gap-2.5 px-2 sm:gap-3 sm:px-4 ${
                  idx > 0 ? 'lg:border-l lg:border-[#E2CC9A]' : ''
                }`}
              >
                <span className="shrink-0">
                  {item.Icon ? (
                    <item.Icon className="h-7 w-7 sm:h-8 sm:w-8" />
                  ) : (
                    <LotusMotifIcon className="h-6 w-8 text-[#9D6F22]" />
                  )}
                </span>
                <span className="text-[12px] font-semibold leading-[1.25] text-[#011E50] sm:text-[14px]">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
