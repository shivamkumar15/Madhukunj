import { Heart, Star } from 'lucide-react';
import { GoldBadgeOutline, GoldLeafIcon, LotusMotifIcon } from './Icons';

const PILLARS = [
  {
    label: 'Long-Lasting Fragrance',
    renderIcon: () => <GoldLeafIcon className="h-7 w-7" />,
  },
  {
    label: 'Spiritual Vibes',
    renderIcon: () => <LotusMotifIcon className="h-6 w-8 text-[#DFBC6E]" />,
  },
  {
    label: 'Premium Quality',
    renderIcon: () => <Star className="h-6 w-6" strokeWidth={1.6} />,
  },
  {
    label: 'Trusted by Millions',
    renderIcon: () => <Heart className="h-6 w-6" strokeWidth={1.6} />,
  },
];

export function WhyChooseBanner() {
  return (
    <section
      aria-labelledby="why-choose-heading"
      className="relative my-10 w-full overflow-hidden bg-[#011E50] lg:my-12"
    >
      {/* Subtle top flowing cream wave accent on desktop */}
      <svg
        viewBox="0 0 1440 34"
        preserveAspectRatio="none"
        className="pointer-events-none hidden h-7 w-full lg:block"
        aria-hidden="true"
      >
        <path
          d="M0 0h1440v34C1220 26 980 28 740 16 490 4 230 8 0 28V0Z"
          fill="#FDF3E3"
        />
      </svg>

      <div className="relative mx-auto max-w-[1440px] lg:min-h-[240px]">
        {/* Right-side brass incense burner photograph with single crisp curved gold seam */}
        <div className="pointer-events-none hidden lg:block lg:absolute lg:inset-y-0 lg:right-0 lg:w-[41%] lg:overflow-hidden">
          <img
            src={`${import.meta.env.BASE_URL}assets/products/why-burner.png`}
            alt="Smoking brass incense burner surrounded by white jasmine blossoms"
            className="h-full w-full object-cover object-[right_center]"
            referrerPolicy="no-referrer"
          />
          {/* Crisp navy + gold arc covering original left edge completely */}
          <svg
            viewBox="0 0 260 240"
            preserveAspectRatio="none"
            className="absolute inset-y-0 -left-1 h-full w-[54%]"
            aria-hidden="true"
          >
            <path d="M0 0h230C138 30 62 110 22 240H0V0Z" fill="#011E50" />
            <path
              d="M230 0C138 30 62 110 22 240"
              stroke="#D8B364"
              strokeWidth="4.5"
              fill="none"
            />
          </svg>
        </div>

        {/* Left Content Panel */}
        <div className="relative z-10 mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:py-11">
          <div className="lg:w-[66%]">
            <h2
              id="why-choose-heading"
              className="font-editorial text-center text-[28px] font-semibold leading-tight text-[#FBF0D6] sm:text-[34px]"
            >
              Why Choose Madhukunj?
            </h2>

            <div className="mt-8 grid grid-cols-2 gap-y-7 sm:grid-cols-4 sm:gap-y-0">
              {PILLARS.map((pillar, idx) => (
                <div
                  key={pillar.label}
                  className={`flex flex-col items-center px-3 text-center ${
                    idx > 0 ? 'sm:border-l sm:border-white/25' : ''
                  }`}
                >
                  <GoldBadgeOutline>{pillar.renderIcon()}</GoldBadgeOutline>
                  <span className="mt-3 max-w-[120px] text-[13px] font-semibold leading-[1.3] text-[#FDF6E9] sm:text-[14px]">
                    {pillar.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile/Tablet Brass Incense Burner Photo */}
        <div className="relative overflow-hidden border-t-2 border-[#D8B364] lg:hidden">
          <img
            src={`${import.meta.env.BASE_URL}assets/products/why-burner.png`}
            alt="Smoking brass incense burner surrounded by white jasmine blossoms"
            className="h-44 w-full scale-110 object-cover object-[86%_center] sm:h-52 sm:scale-100 sm:object-right"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* Subtle bottom flowing cream wave accent on desktop */}
      <svg
        viewBox="0 0 1440 28"
        preserveAspectRatio="none"
        className="pointer-events-none hidden h-6 w-full lg:block"
        aria-hidden="true"
      >
        <path
          d="M0 28h1440V6C1160 22 860 12 580 18 320 24 140 16 0 4v24Z"
          fill="#FDF3E3"
        />
      </svg>
    </section>
  );
}
