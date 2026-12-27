import { ArrowRight, ShoppingCart } from 'lucide-react';
import type { FragranceProduct, StickType } from '../data/products';

interface ProductCardProps {
  product: FragranceProduct;
  compact?: boolean;
  variant?: 'desktop' | 'mobile';
  activeStickType?: StickType;
  onAddToCart: (product: FragranceProduct, stickType?: StickType) => void;
  onQuickView: (product: FragranceProduct) => void;
  onChangeStickType?: (stickType: StickType) => void;
}

export function ProductCard({
  product,
  compact = false,
  variant = 'desktop',
  activeStickType = 'Masala',
  onAddToCart,
  onQuickView,
  onChangeStickType,
}: ProductCardProps) {
  if (variant === 'mobile') {
    const imgSrc = product.mobileImage ?? product.image;
    return (
      <article
        className="flex h-full flex-col overflow-hidden rounded-[12px] border border-[#EDE2CC] bg-[#FFFDF9] shadow-[0_3px_12px_-6px_rgba(1,30,80,0.12)]"
        data-testid={`mobile-product-card-${product.id}`}
      >
        <button
          type="button"
          onClick={() => onQuickView(product)}
          aria-label={`View details for ${product.name} refill pack`}
          className="relative block aspect-[300/272] w-full cursor-pointer overflow-hidden bg-[#F7ECDA]"
        >
          <img
            src={imgSrc}
            alt={`${product.name} — ${product.subtitle} Refill Pack`}
            className="h-full w-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
        </button>

        <div className="flex flex-1 flex-col items-center px-2.5 pb-3 pt-2.5 text-center">
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="cursor-pointer"
          >
            <h3 className="font-editorial text-[16px] font-bold tracking-[0.04em] text-[#011E50] uppercase">
              {product.name}
            </h3>
          </button>

          {/* Subtle Masala | White selector strip matching mobile reference */}
          <div className="mt-1 inline-flex items-center rounded-full bg-[#F1E8D8] px-2.5 py-0.5 text-[11px] font-medium text-[#2A3954]">
            <button
              type="button"
              onClick={() => onChangeStickType?.('Masala')}
              className={`cursor-pointer px-1 transition-colors ${
                activeStickType === 'Masala' ? 'font-bold text-[#011E50]' : 'text-[#5C6679]'
              }`}
            >
              Masala
            </button>
            <span aria-hidden="true" className="px-0.5 text-[#8B7D63]">
              |
            </span>
            <button
              type="button"
              onClick={() => onChangeStickType?.('White')}
              className={`cursor-pointer px-1 transition-colors ${
                activeStickType === 'White' ? 'font-bold text-[#011E50]' : 'text-[#5C6679]'
              }`}
            >
              White
            </button>
          </div>

          <button
            type="button"
            onClick={() => onAddToCart(product, activeStickType)}
            aria-label={`Add ${product.name} ${activeStickType} to cart`}
            className="mt-2.5 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#061D49] px-3 py-2 text-[12px] font-semibold text-[#FDF6E9] transition-colors hover:bg-[#0B2D6D] whitespace-nowrap"
          >
            <span>Add to cart</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </article>
    );
  }

  return (
    <article
      className="product-card-bg product-card-border group flex h-full flex-col overflow-hidden rounded-[14px] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_12px_26px_-10px_rgba(1,30,80,0.18)]"
      data-testid={`product-card-${product.id}`}
    >
      {/* Clickable pouch image */}
      <button
        type="button"
        onClick={() => onQuickView(product)}
        aria-label={`View details for ${product.name} refill pack`}
        className={`relative block w-full cursor-pointer overflow-hidden bg-[#FDEBD0] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#01205A] ${
          compact ? 'aspect-[228/140]' : 'aspect-[182/192]'
        }`}
      >
        <img
          src={product.image}
          alt={`${product.name} — ${product.subtitle} Refill Pack`}
          className="h-full w-full object-cover object-center transition-transform duration-200 group-hover:scale-[1.03]"
          referrerPolicy="no-referrer"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-5 bg-gradient-to-t from-[#FBF0DC] to-transparent"
        />
      </button>

      {/* Card footer copy + CTA */}
      <div className="flex flex-1 flex-col items-center px-3 pb-4 pt-2.5 text-center sm:px-4">
        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="cursor-pointer focus-visible:outline-2 focus-visible:outline-[#01205A]"
        >
          <h3 className="font-editorial text-[17px] font-bold leading-snug text-[#011E50] transition-colors group-hover:text-[#0B2D6D] sm:text-[18px]">
            {product.name}
          </h3>
        </button>

        {!compact && (
          <p className="mt-0.5 text-[12px] font-medium text-[#374661] sm:text-[13px]">
            {product.subtitle}
          </p>
        )}

        <div className={`mt-auto w-full ${compact ? 'pt-3' : 'pt-3.5'}`}>
          <button
            type="button"
            onClick={() => onAddToCart(product, 'Masala')}
            aria-label={`Add ${product.name} to cart`}
            className="inline-flex w-full max-w-[164px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#011E50] px-4 py-2 text-[13px] font-semibold text-[#FDF6E9] transition-colors duration-150 hover:bg-[#0B2D6D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C69841] whitespace-nowrap"
          >
            <ShoppingCart className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    </article>
  );
}
