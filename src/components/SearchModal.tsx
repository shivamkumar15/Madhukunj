import { useEffect, useRef, useState } from 'react';
import { Search, ShoppingCart, X } from 'lucide-react';
import type { FragranceProduct } from '../data/products';
import { filterProducts, formatINR } from '../utils/cart';

interface SearchModalProps {
  open: boolean;
  products: FragranceProduct[];
  onClose: () => void;
  onSelectProduct: (product: FragranceProduct) => void;
  onAddToCart: (product: FragranceProduct) => void;
}

export function SearchModal({
  open,
  products,
  onClose,
  onSelectProduct,
  onAddToCart,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [open]);

  if (!open) return null;

  const matches = filterProducts(products, query);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#011E50]/45 px-4 pt-16 backdrop-blur-[2px] sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Search Madhu Kunj fragrances"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[600px] overflow-hidden rounded-2xl border border-[#E5D3B0] bg-[#FDF6E9] shadow-2xl">
        <div className="flex items-center gap-3 border-b border-[#E5D3B0] px-4 py-3">
          <Search className="h-5 w-5 shrink-0 text-[#8C6A2A]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Rose, Chandan, jasmine, meditation..."
            aria-label="Search fragrances by name, note, or occasion"
            className="w-full bg-transparent text-sm text-[#011E50] placeholder:text-[#8E7F65] focus:outline-none sm:text-base"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#011E50] hover:bg-[#F3E5C8]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3">
          {matches.length === 0 ? (
            <p className="py-10 text-center text-sm text-[#5B6880]">
              No fragrances matched &ldquo;{query}&rdquo;. Try Rose, Sandalwood, or Loban.
            </p>
          ) : (
            <ul className="space-y-1.5">
              {matches.map((product) => (
                <li
                  key={product.id}
                  className="flex items-center justify-between gap-3 rounded-xl px-2.5 py-2 transition-colors hover:bg-[#F5E8CE]"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onSelectProduct(product);
                      onClose();
                    }}
                    className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-left"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-12 w-12 shrink-0 rounded-lg bg-[#FAE8C9] object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="min-w-0">
                      <p className="truncate font-editorial text-base font-bold text-[#011E50]">
                        {product.name}
                      </p>
                      <p className="truncate text-xs text-[#4D5C76]">
                        {product.subtitle} · {formatINR(product.price500g)}
                      </p>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => onAddToCart(product)}
                    aria-label={`Add ${product.name} to cart`}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-[#011E50] px-3.5 py-1.5 text-xs font-semibold text-[#FDF6E9] hover:bg-[#0B2D6D] whitespace-nowrap"
                  >
                    <ShoppingCart className="h-3 w-3" />
                    <span>Add</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
