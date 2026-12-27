import { ArrowRight } from 'lucide-react';
import { CornerLotusArt, LeafSprigIcon } from './Icons';

interface BottomCtaBannerProps {
  onShopNow: () => void;
}

export function BottomCtaBanner({ onShopNow }: BottomCtaBannerProps) {
  return (
    <section className="mx-auto max-w-[1200px] px-4 pb-10 pt-2 sm:px-6">
      <div className="relative overflow-hidden rounded-[18px] bg-[#011E50] px-6 py-8 shadow-[0_14px_30px_-14px_rgba(1,30,80,0.45)] sm:px-10 sm:py-9 lg:px-14">
        {/* Delicate lotus line art corners */}
        <CornerLotusArt className="pointer-events-none absolute -bottom-2 left-0 hidden h-32 w-40 sm:block" />
        <CornerLotusArt className="pointer-events-none absolute -bottom-2 right-0 hidden h-32 w-40 sm:block" />

        <div className="relative z-10 flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
          <div className="flex flex-col items-center gap-3 md:flex-1 md:flex-row md:justify-center md:gap-5">
            <span className="shrink-0 text-[#DFBC6E]">
              <LeafSprigIcon className="h-9 w-9 sm:h-10 sm:w-10" />
            </span>
            <div className="text-center">
              <h2 className="font-editorial text-[22px] font-medium italic leading-snug text-[#FDF6E9] sm:text-[28px] lg:text-[31px] [text-wrap:balance]">
                Bring home the divine fragrance of Madhukunj
              </h2>
              <p className="mt-1.5 text-[14px] font-medium tracking-[0.04em] text-[#E6D6B4] sm:text-[15px]">
                — Pure. Peaceful. Always. —
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onShopNow}
            className="group inline-flex shrink-0 cursor-pointer items-center gap-2.5 rounded-full bg-[#FDF5E6] px-7 py-3 text-[15px] font-semibold text-[#011E50] shadow-sm transition-all duration-150 hover:bg-white hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DFBC6E] whitespace-nowrap"
          >
            <span>Shop Now</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
