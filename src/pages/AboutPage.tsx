import { ArrowRight, Award } from 'lucide-react';
import { ABOUT, BRAND } from '../data/site';
import { homeHash, shopHash } from '../utils/router';

export function AboutPage() {
  return (
    <div className="bg-[#FDF3E3]">
      {/* Hero Banner */}
      <section className="bg-[#011E50] text-[#FDF6E9]">
        <div className="mx-auto max-w-[1240px] px-4 py-10 sm:px-6 sm:py-14">
          <nav aria-label="Breadcrumb" className="text-xs text-[#C7D3E8]">
            <a href={homeHash()} className="hover:text-white">
              Home
            </a>
            <span className="mx-2 text-[#DFBC6E]" aria-hidden="true">
              /
            </span>
            <span className="text-white">About Us</span>
          </nav>
          <h1 className="mt-2 font-editorial text-[34px] font-bold leading-tight sm:text-[46px]">
            Our Heritage Since {BRAND.founded}
          </h1>
          <p className="mt-2.5 max-w-[650px] text-sm leading-relaxed text-[#D7E0F0] sm:text-[15px]">
            {ABOUT.feeling.lede}
          </p>
        </div>
      </section>

      {/* Story + Ritual photo */}
      <section className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-[#E5D3B0] bg-[#FFFBF2] shadow-[0_14px_30px_-18px_rgba(1,30,80,0.28)]">
            <img
              src={ABOUT.feeling.image}
              alt={ABOUT.feeling.imageAlt}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
        <div className="lg:col-span-6">
          <span className="text-xs font-bold tracking-[0.16em] text-[#9D6F22] uppercase">
            {ABOUT.feeling.eyebrow}
          </span>
          <h2 className="mt-2 font-editorial text-[30px] font-bold leading-tight text-[#011E50] sm:text-[36px]">
            {ABOUT.heritage.headingLines.join(' ')}
          </h2>
          <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-[#374661]">
            {ABOUT.heritage.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
          <a
            href={shopHash('all')}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#011E50] px-6 py-3 text-sm font-semibold text-[#FDF6E9] transition-colors hover:bg-[#0B2D6D]"
          >
            <span>Explore Our Fragrances</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Recognition & Awards */}
      <section className="border-t border-[#E8D5B0] bg-[#FAF0DC] px-4 py-12 sm:px-6 lg:py-14">
        <div className="mx-auto max-w-[1240px]">
          <div className="mb-8 text-center">
            <span className="text-xs font-bold tracking-[0.16em] text-[#9D6F22] uppercase">
              {ABOUT.recognized.eyebrow} {ABOUT.recognized.title}
            </span>
            <h2 className="mt-1 font-editorial text-[30px] font-bold text-[#011E50] sm:text-[36px]">
              Awards &amp; Recognition
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT.recognized.awards.map((award) => (
              <article
                key={award.title}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5D3B0] bg-[#FFFBF2]"
              >
                {award.image ? (
                  <img
                    src={award.image}
                    alt={award.imageAlt || award.title}
                    className="aspect-[4/3] w-full object-cover object-top"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex h-24 items-center justify-center bg-[#F5E8CE] text-[#9D6F22]">
                    <Award className="h-8 w-8" strokeWidth={1.6} aria-hidden="true" />
                  </div>
                )}
                <div className="p-4">
                  <h3 className="font-editorial text-lg font-bold leading-snug text-[#011E50]">
                    {award.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4A5975]">
                    {award.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
