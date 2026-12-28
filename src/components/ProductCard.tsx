import { ShoppingCart } from 'lucide-react';
import type { FragranceProduct } from '../data/products';
import { formatINR } from '../utils/cart';
import { productHash } from '../utils/router';

interface ProductCardProps {
  product: FragranceProduct;
  eager?: boolean;
  onAddToCart: (product: FragranceProduct) => void;
}

export function ProductCard({ product, eager = false, onAddToCart }: ProductCardProps) {
  const soldOut = !product.inStock || !product.variants.some((v) => v.available);
  const hasMultiplePacks = product.variants.length > 1;
  const metaLine = product.isCombo
    ? product.comboContents || 'Curated Combo Pack'
    : product.netQty || product.weightLabel || product.packFormat;

  return (
    <article
      className="product-card-bg product-card-border group flex h-full flex-col overflow-hidden rounded-[14px] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_12px_26px_-10px_rgba(1,30,80,0.18)]"
      data-testid={`product-card-${product.id}`}
    >
      {/* Product image linking to dedicated PDP */}
      <a
        href={productHash(product.id)}
        aria-label={`View ${product.name}`}
        className={`relative block w-full overflow-hidden focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#01205A] ${
          product.isCombo ? 'aspect-[4/3] bg-[#FFF8EB]' : 'aspect-[4/4] bg-[#FDEBD0]'
        }`}
      >
        <img
          src={product.image}
          alt={`${product.name} — ${product.subtitle}`}
          className={`h-full w-full transition-transform duration-200 group-hover:scale-[1.03] ${
            product.isCombo ? 'object-contain p-2' : 'object-cover object-center'
          }`}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
        />

        {soldOut && (
          <span className="absolute left-2.5 top-2.5 rounded-full bg-[#3A4457]/90 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.04em] text-[#FDF6E9] uppercase">
            Out of Stock
          </span>
        )}
        {!soldOut && product.isCombo && (
          <span className="absolute left-2.5 top-2.5 rounded-full bg-[#C69841] px-2.5 py-0.5 text-[10px] font-bold tracking-[0.04em] text-[#011E50] uppercase">
            Combo
          </span>
        )}
      </a>

      {/* Card body */}
      <div className="flex flex-1 flex-col px-3.5 pb-4 pt-3 text-center sm:px-4">
        <a
          href={productHash(product.id)}
          className="focus-visible:outline-2 focus-visible:outline-[#01205A]"
        >
          <h3 className="font-editorial line-clamp-2 text-[16px] font-bold leading-snug text-[#011E50] transition-colors group-hover:text-[#0B2D6D] sm:text-[18px]">
            {product.name}
          </h3>
        </a>

        <p className="mt-1 line-clamp-2 text-[11.5px] leading-snug text-[#4D5C76] sm:text-[12.5px]">
          {metaLine}
        </p>

        <div className="mt-auto pt-3">
          <div className="mb-2.5 flex items-baseline justify-center gap-1.5">
            {hasMultiplePacks && !soldOut && (
              <span className="text-[11px] font-medium text-[#6C5E44]">From</span>
            )}
            <span className="text-[16px] font-bold tabular-nums text-[#011E50]">
              {formatINR(product.priceFrom)}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onAddToCart(product)}
            disabled={soldOut}
            aria-label={
              soldOut ? `${product.name} is out of stock` : `Add ${product.name} to cart`
            }
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#011E50] px-3 py-2 text-[12.5px] font-semibold text-[#FDF6E9] transition-colors duration-150 hover:bg-[#0B2D6D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C69841] disabled:cursor-not-allowed disabled:opacity-55 whitespace-nowrap sm:text-[13px]"
          >
            <ShoppingCart className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>{soldOut ? 'Out of Stock' : 'Add to Cart'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
