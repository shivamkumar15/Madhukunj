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

interface HeroSectionProps {
  onExplore: () => void;
}

const HERO_FEATURES = [
  { label: 'Factory Fresh', Icon: HeroFactoryFreshIcon },
  { label: 'Less Packaging', Icon: HeroLessPackagingIcon },
  { label: 'Honest Price', Icon: HeroHonestPriceIcon },
  { label: 'More Value for You', Icon: HeroMoreValueIcon },
];

const TRUST_ITEMS = [
  { label: 'Trusted Since 1996', Icon: TrustTrophyIcon },
  { label: 'Premium Quality', Icon: TrustShieldIcon },
  { label: 'Brings Peace & Positivity', Icon: null },
  { label: 'Perfect for Every Occasion', Icon: TrustGiftIcon },
];

export function HeroSection({ onExplore }: HeroSectionProps) {
  return (
    <section id="home" className="relative bg-[#FDF3E3]">
      {/* ===== MOBILE HERO (< lg) matching mobile mockup ===== */}
      <div className="relative overflow-hidden bg-[#F9F0DA] lg:hidden">
        {/* Right Mogra refill pouch with stick window & jasmine */}
        <div className="pointer-events-none absolute inset-y-0 right-0 h-full w-[52%]">
          <img
            src={`${import.meta.env.BASE_URL}assets/mobile/hero-mogra.png`}
            alt="Madhu Kunj Mogra 500 g masala incense refill pack with viewing window"
            className="hero-image-mask h-full w-full object-cover object-right"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Soft warm sunlit left wash ensuring crisp contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(to right, #FCF5E6 0%, #FAF1DC 44%, rgba(250,241,220,0.65) 56%, rgba(250,241,220,0) 74%)',
          }}
        />

        <div className="relative z-10 flex min-h-[268px] flex-col items-start justify-center px-4 pb-6 pt-5 sm:min-h-[340px] sm:px-8">
          <span className="inline-block rounded-full bg-[#E5C270] px-3 py-1 text-[10px] font-bold tracking-[0.06em] text-[#011E50] uppercase sm:text-[11px]">
            NEW · 500 g REFILL
          </span>

          <p className="font-editorial mt-2.5 text-[15px] font-medium leading-[1.2] text-[#011E50] sm:text-[20px]">
            Your favourite
            <br />
            Madhukunj fragrance.
          </p>

          <h1 className="font-editorial mt-1 text-[27px] font-bold leading-[1.05] tracking-[-0.015em] text-[#011E50] sm:text-[38px]">
            Now in a
            <br />
            500 g refill.
          </h1>

          <p className="mt-2 max-w-[195px] font-editorial text-[11.5px] leading-[1.35] text-[#1A2B4B] sm:max-w-[260px] sm:text-[14px]">
            Less spent on the box.
            <br />
            More incense in the pack.
          </p>

          <button
            type="button"
            onClick={onExplore}
            className="mt-3.5 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#D9B45F] px-4 py-2 text-[12px] font-semibold text-[#011E50] shadow-[0_3px_10px_rgba(140,106,42,0.22)] transition-colors hover:bg-[#CCA44B] whitespace-nowrap sm:px-5 sm:py-2.5 sm:text-[13px]"
          >
            <span>Choose your fragrance</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
          </button>
        </div>
      </div>

      {/* ===== DESKTOP HERO (lg+) unchanged ===== */}
      <div className="relative hidden overflow-hidden bg-[#FBF2DC] lg:block">
        {/* Decorative sunlit foliage on the far left */}
        <img
          src={`${import.meta.env.BASE_URL}assets/products/hero-leaves.png`}
          alt=""
          aria-hidden="true"
          className="hero-leaves-mask pointer-events-none absolute inset-y-0 left-0 h-full w-32 object-cover object-left opacity-90"
          referrerPolicy="no-referrer"
        />

        {/* Soft warm glow across hero */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 80% at 28% 35%, rgba(255,250,235,0.95) 0%, rgba(251,242,220,0.6) 60%, rgba(244,230,198,0.2) 100%)',
          }}
        />

        {/* Right Hero Photograph blended seamlessly on desktop */}
        <div className="pointer-events-none absolute inset-0 mx-auto max-w-[1440px]">
          <div className="absolute inset-y-0 right-0 h-full w-[52%] overflow-hidden">
            <img
              src={`${import.meta.env.BASE_URL}assets/products/hero-scene.png`}
              alt="Madhu Kunj Pure Rose masala incense refill pack beside glowing incense sticks and red roses"
              className="hero-image-mask h-full w-full object-cover object-[center_52%]"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Main Hero Grid Container */}
        <div className="relative z-10 mx-auto grid min-h-[520px] max-w-[1200px] grid-cols-12 items-center gap-8 px-6 pb-20 pt-8">
          {/* Left Copy Column */}
          <div className="col-span-6 flex flex-col items-center text-center">
            <div className="mb-2 flex w-full max-w-[410px] items-center justify-center gap-3">
              <span aria-hidden="true" className="h-px flex-1 bg-[#D5B56E]" />
              <span className="text-[13px] font-semibold tracking-[0.14em] text-[#6E5324] uppercase whitespace-nowrap">
                Premium Masala Incense
              </span>
              <span aria-hidden="true" className="h-px flex-1 bg-[#D5B56E]" />
            </div>

            <h1 className="font-editorial text-[clamp(2.8rem,5.4vw,4.7rem)] font-bold leading-[1.03] tracking-[-0.015em] text-[#011E50] [text-wrap:balance]">
              Refill Packs
            </h1>

            <p className="mt-3 max-w-[440px] text-[18px] font-medium leading-[1.45] text-[#1A2B4B]">
              Same pure Madhukunj fragrance.
              <br />
              Now in a simple, eco-friendly refill pack.
            </p>

            {/* 4 Hero Value Icons */}
            <div className="mt-6 grid w-full max-w-[490px] grid-cols-4">
              {HERO_FEATURES.map((feat, idx) => (
                <div
                  key={feat.label}
                  className={`flex flex-col items-center px-2 ${
                    idx > 0 ? 'border-l border-[#DFC58B]' : ''
                  }`}
                >
                  <feat.Icon className="h-14 w-14" />
                  <span className="mt-2 max-w-[92px] text-[13px] font-semibold leading-[1.25] text-[#1A2B4B]">
                    {feat.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Primary CTA */}
            <div className="mt-7">
              <button
                type="button"
                onClick={onExplore}
                className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#011E50] px-7 py-3 text-[15px] font-semibold text-[#FDF6E9] shadow-[0_6px_18px_rgba(1,30,80,0.22)] transition-all duration-150 hover:bg-[#0B2D6D] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C69841] whitespace-nowrap"
              >
                <span>Explore Refill Packs</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>

          <div className="col-span-6" aria-hidden="true" />
        </div>
      </div>

      {/* Overlapping Trust Strip Card (Desktop) */}
      <div className="relative z-20 mx-auto -mt-7 hidden max-w-[1160px] px-6 lg:block">
        <div className="trust-strip-shadow rounded-xl border border-[#EDDDBA] bg-[#FDF5E6] px-6 py-5">
          <div className="grid grid-cols-4">
            {TRUST_ITEMS.map((item, idx) => (
              <div
                key={item.label}
                className={`flex items-center justify-center gap-3 px-4 ${
                  idx > 0 ? 'border-l border-[#E2CC9A]' : ''
                }`}
              >
                <span className="shrink-0">
                  {item.Icon ? (
                    <item.Icon className="h-9 w-9" />
                  ) : (
                    <LotusMotifIcon className="h-7 w-9 text-[#9D6F22]" />
                  )}
                </span>
                <span className="text-[14px] font-semibold leading-[1.25] text-[#011E50]">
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
