import { Star } from 'lucide-react';
import { REVIEWS } from '../data/site';

const FEATURED_REVIEWS = REVIEWS.filter((r) => r.name !== 'Verified Buyer').slice(0, 6);

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="mx-auto max-w-[1240px] px-4 py-12 sm:px-6 lg:py-14"
    >
      <div className="mb-8 flex flex-col items-center text-center">
        <div className="flex w-full items-center justify-center gap-4">
          <span aria-hidden="true" className="h-px flex-1 max-w-[140px] bg-[#DFC385]" />
          <h2
            id="reviews-heading"
            className="font-editorial text-[28px] font-bold leading-tight text-[#011E50] sm:text-[34px]"
          >
            Loved in Indian Homes
          </h2>
          <span aria-hidden="true" className="h-px flex-1 max-w-[140px] bg-[#DFC385]" />
        </div>
        <p className="mt-1.5 text-[14px] font-medium text-[#374661] sm:text-[15px]">
          Verified feedback from customers across India.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURED_REVIEWS.map((review, index) => (
          <figure
            key={`${review.name}-${index}`}
            className="flex h-full flex-col justify-between rounded-2xl border border-[#EAD9B8] bg-[#FFFBF2] p-5 shadow-[0_6px_18px_-12px_rgba(1,30,80,0.14)]"
          >
            <div>
              <div className="flex items-center gap-0.5 text-[#C69841]" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                ))}
              </div>
              <blockquote className="mt-3 text-[13.5px] leading-relaxed text-[#2A3954]">
                &ldquo;{review.quote}&rdquo;
              </blockquote>
            </div>
            <figcaption className="mt-4 border-t border-[#F0E2C6] pt-3">
              <p className="font-editorial text-[15px] font-bold text-[#011E50]">{review.name}</p>
              <p className="text-[11px] font-medium tracking-[0.06em] text-[#8C6A2A] uppercase">
                {review.role}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
