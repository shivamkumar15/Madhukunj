import { useState } from 'react';
import { Clock, Flame, ShoppingCart, X } from 'lucide-react';
import type { FragranceProduct, PackWeight, StickType } from '../data/products';
import { formatINR, getPackMrp, getPackPrice } from '../utils/cart';

interface ProductModalProps {
  product: FragranceProduct | null;
  defaultStickType?: StickType;
  onClose: () => void;
  onAddToCart: (
    product: FragranceProduct,
    weight: PackWeight,
    quantity: number,
    stickType: StickType,
  ) => void;
}

export function ProductModal({
  product,
  defaultStickType = 'Masala',
  onClose,
  onAddToCart,
}: ProductModalProps) {
  const [weight, setWeight] = useState<PackWeight>('500g');
  const [stickType, setStickType] = useState<StickType>(defaultStickType);

  if (!product) return null;

  const price = getPackPrice(product, weight);
  const mrp = getPackMrp(product, weight);
  const sticksCount =
    weight === '500g' ? product.sticksCount500g : Math.round(product.sticksCount500g / 2);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#011E50]/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={`${product.name} Refill Pack details`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative grid w-full max-w-[740px] overflow-hidden rounded-2xl border border-[#E5D3B0] bg-[#FDF5E6] shadow-2xl md:grid-cols-2">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-3 top-3 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#FDF4E4]/90 text-[#011E50] hover:bg-[#F3E5C8]"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Product visual */}
        <div className="flex items-center justify-center bg-gradient-to-b from-[#FAE8C9] to-[#FDF4E4] p-6">
          <img
            src={product.mobileImage ?? product.image}
            alt={`${product.name} — ${product.subtitle} Refill Pack`}
            className="max-h-[290px] w-auto rounded-lg object-contain"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Details & contiguous purchase module */}
        <div className="flex flex-col p-6">
          <div className="text-xs font-medium text-[#8C6A2A]">
            {product.category}
            <span className="mx-1.5" aria-hidden="true">
              ·
            </span>
            Refill Pack
          </div>

          <h2 className="mt-1 font-editorial text-3xl font-bold text-[#011E50]">
            {product.name}
          </h2>
          <p className="text-sm font-medium text-[#4A5975]">{product.subtitle}</p>

          <div className="mt-4 flex items-baseline gap-2.5">
            <span className="text-2xl font-bold tabular-nums text-[#011E50]">
              {formatINR(price)}
            </span>
            <span className="text-sm text-[#7D7058] line-through tabular-nums">
              {formatINR(mrp)}
            </span>
            <span className="text-xs font-semibold text-[#3D6E29]">
              Save {formatINR(mrp - price)}
            </span>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-[#374661]">
            {product.description}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-[#4B5B77]">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#9D6F22]" />
              {product.burnTimeMinutes} min burn
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Flame className="h-3.5 w-3.5 text-[#9D6F22]" />
              ~{sticksCount} {stickType.toLowerCase()} sticks
            </span>
          </div>

          <div className="mt-3 text-xs text-[#4B5B77]">
            <span className="font-semibold text-[#011E50]">Notes:</span>{' '}
            {product.notes.join(' · ')}
          </div>

          {/* Stick type selector */}
          <div className="mt-4">
            <span className="block text-xs font-semibold text-[#011E50]">Stick Type</span>
            <div className="mt-1.5 grid grid-cols-2 gap-2.5">
              {(['Masala', 'White'] as StickType[]).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setStickType(type)}
                  className={`cursor-pointer rounded-lg border px-3 py-2 text-center text-xs font-semibold transition-colors ${
                    stickType === type
                      ? 'border-[#011E50] bg-[#011E50] text-[#FDF6E9]'
                      : 'border-[#D8C297] bg-white/80 text-[#011E50] hover:bg-[#F5E7CC]'
                  }`}
                >
                  {type} Sticks
                </button>
              ))}
            </div>
          </div>

          {/* Pack weight selector */}
          <div className="mt-3.5">
            <span className="block text-xs font-semibold text-[#011E50]">Pack Weight</span>
            <div className="mt-1.5 grid grid-cols-2 gap-2.5">
              {(['250g', '500g'] as PackWeight[]).map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setWeight(size)}
                  className={`cursor-pointer rounded-lg border px-3 py-2 text-center text-xs font-semibold transition-colors ${
                    weight === size
                      ? 'border-[#011E50] bg-[#011E50] text-[#FDF6E9]'
                      : 'border-[#D8C297] bg-white/80 text-[#011E50] hover:bg-[#F5E7CC]'
                  }`}
                >
                  {size} · <span className="tabular-nums">{formatINR(getPackPrice(product, size))}</span>
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onAddToCart(product, weight, 1, stickType);
              onClose();
            }}
            className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#011E50] py-3 text-sm font-semibold text-[#FDF6E9] transition-colors hover:bg-[#0B2D6D]"
          >
            <ShoppingCart className="h-4 w-4" />
            <span>Add to Cart · {formatINR(price)}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
