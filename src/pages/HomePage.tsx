import { ArrowRight } from 'lucide-react';
import {
  BESTSELLER_PRODUCTS,
  COMBO_PRODUCTS,
  FEATURED_COLLECTIONS,
  FEATURED_COMBOS,
  FRAGRANCE_PRODUCTS,
  type FragranceProduct,
} from '../data/products';
import { HeroSection } from '../components/HeroSection';
import { ProductCard } from '../components/ProductCard';
import { WhyChooseBanner } from '../components/WhyChooseBanner';
import { ReviewsSection } from '../components/ReviewsSection';
import { BottomCtaBanner } from '../components/BottomCtaBanner';
import { LotusMotifIcon } from '../components/Icons';
import { shopHash } from '../utils/router';

interface HomePageProps {
  onAddToCart: (product: FragranceProduct) => void;
}

export function HomePage({ onAddToCart }: HomePageProps) {
  return (
    <>
      <HeroSection />

      {/* 1. Shop by Collection (6 real collections — NO product dump!) */}
      <section
        aria-labelledby="collections-heading"
        className="mx-auto max-w-[1240px] px-4 pt-12 sm:px-6 lg:pt-14"
      >
        <div className="mb-7 flex flex-col items-center text-center">
          <div className="flex w-full items-center justify-center gap-4">
            <span aria-hidden="true" className="h-px flex-1 max-w-[140px] bg-[#DFC385]" />
            <h2
              id="collections-heading"
              className="font-editorial text-[28px] font-bold leading-tight text-[#011E50] sm:text-[34px]"
            >
              Shop by Collection
            </h2>
            <span aria-hidden="true" className="h-px flex-1 max-w-[140px] bg-[#DFC385]" />
          </div>
          <p className="mt-1.5 text-[14px] font-medium text-[#374661] sm:text-[15px]">
            Explore our six signature fragrance families — plus value combo packs.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
          {FEATURED_COLLECTIONS.map((col) => (
            <a
              key={col.handle}
              href={shopHash(col.handle)}
              className="group relative flex aspect-[4/3] items-end overflow-hidden rounded-xl border border-[#E5D3B0] shadow-[0_8px_20px_-14px_rgba(1,30,80,0.4)] transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#01205A]"
              style={{
                background: col.gradient,
              }}
            >
              {col.image && (
                <img
                  src={col.image}
                  alt={col.title}
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                  decoding="async"
                />
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#08152C]/82 via-[#08152C]/18 to-transparent"
              />
              <div className="relative z-10 w-full p-3 text-left">
                <h3 className="font-editorial text-[16px] font-bold leading-tight text-[#FDF6E9]">
                  {col.label}
                </h3>
                <p className="mt-0.5 text-[11px] font-medium text-[#E5C983]">
                  {col.count} products
                </p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* 2. Bestsellers (4 curated in-stock items) */}
      <section
        aria-labelledby="bestsellers-heading"
        className="mx-auto max-w-[1240px] px-4 pt-12 sm:px-6 lg:pt-14"
      >
        <div className="mb-7 flex flex-col items-center justify-between gap-4 sm:flex-row sm:items-end">
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center gap-2 text-[#9D6F22] sm:justify-start">
              <LotusMotifIcon className="h-4 w-6" aria-hidden="true" />
              <span className="text-[11px] font-bold tracking-[0.16em] uppercase">
                Customer Favourites
              </span>
            </div>
            <h2
              id="bestsellers-heading"
              className="mt-1 font-editorial text-[28px] font-bold leading-tight text-[#011E50] sm:text-[34px]"
            >
              Signature Bestsellers
            </h2>
          </div>

          <a
            href={shopHash('all')}
            className="group inline-flex items-center gap-2 rounded-full bg-[#011E50] px-5 py-2.5 text-[13px] font-semibold text-[#FDF6E9] transition-colors hover:bg-[#0B2D6D] whitespace-nowrap"
          >
            <span>View All {FRAGRANCE_PRODUCTS.length} Products</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
          </a>
        </div>

        <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
          {BESTSELLER_PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} eager onAddToCart={onAddToCart} />
          ))}
        </div>
      </section>

      {/* 3. Heritage Brand Banner */}
      <WhyChooseBanner />

      {/* 4. Curated Combo Packs (4 value combos) */}
      <section
        aria-labelledby="combos-heading"
        className="mx-auto max-w-[1240px] px-4 pt-2 sm:px-6 lg:pt-4"
      >
        <div className="mb-7 flex flex-col items-center justify-between gap-4 sm:flex-row sm:items-end">
          <div className="text-center sm:text-left">
            <span className="text-[11px] font-bold tracking-[0.16em] text-[#9D6F22] uppercase">
              Curated Value Bundles
            </span>
            <h2
              id="combos-heading"
              className="mt-1 font-editorial text-[28px] font-bold leading-tight text-[#011E50] sm:text-[34px]"
            >
              Popular Combo Packs
            </h2>
          </div>

          <a
            href={shopHash('combo-packs')}
            className="group inline-flex items-center gap-2 rounded-full border border-[#011E50] bg-transparent px-5 py-2.5 text-[13px] font-semibold text-[#011E50] transition-colors hover:bg-[#011E50] hover:text-[#FDF6E9] whitespace-nowrap"
          >
            <span>All {COMBO_PRODUCTS.length} Combo Packs</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
          </a>
        </div>

        <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
          {FEATURED_COMBOS.map((product) => (
            <ProductCard key={product.id} product={product} eager onAddToCart={onAddToCart} />
          ))}
        </div>
      </section>

      {/* 5. Real Verified Reviews */}
      <ReviewsSection />

      {/* 6. Final CTA Banner */}
      <BottomCtaBanner />
    </>
  );
}
