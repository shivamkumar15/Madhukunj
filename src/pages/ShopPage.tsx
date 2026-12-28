import { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import {
  SHOP_TABS,
  getCollectionProducts,
  type FragranceProduct,
} from '../data/products';
import { getCollectionMeta } from '../data/site';
import { applyShopFilters, type ShopSort } from '../utils/cart';
import { shopHash } from '../utils/router';
import { ProductCard } from '../components/ProductCard';

interface ShopPageProps {
  collection: string;
  initialQuery: string;
  onAddToCart: (product: FragranceProduct) => void;
}

const PAGE_SIZE = 12;

const SORT_OPTIONS: Array<{ value: ShopSort; label: string }> = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name-asc', label: 'Name: A–Z' },
];

function getTitle(collection: string): string {
  if (collection === 'all') return 'All Products';
  if (collection === 'refill-packs') return 'Refill Packs';
  return getCollectionMeta(collection)?.title ?? 'Shop';
}

export function ShopPage({ collection, initialQuery, onAddToCart }: ShopPageProps) {
  const [query, setQuery] = useState(initialQuery);
  const [sort, setSort] = useState<ShopSort>('featured');
  const [page, setPage] = useState(1);

  useEffect(() => {
    setQuery(initialQuery);
    setSort('featured');
    setPage(1);
  }, [collection, initialQuery]);

  const baseProducts = useMemo(() => getCollectionProducts(collection), [collection]);

  const filtered = useMemo(
    () =>
      applyShopFilters(baseProducts, {
        query,
        format: '',
        fragrance: '',
        incense: '',
        occasion: '',
        priceBand: 'all',
        inStockOnly: false,
        sort,
      }),
    [baseProducts, query, sort],
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const startIdx = (safePage - 1) * PAGE_SIZE;
  const pageItems = filtered.slice(startIdx, startIdx + PAGE_SIZE);

  const goToPage = (nextPage: number) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="mx-auto max-w-[1240px] px-4 py-8 sm:px-6">
      {/* Heading */}
      <h1 className="font-editorial text-[28px] font-bold text-[#011E50] sm:text-[36px]">
        {getTitle(collection)}
      </h1>
      <p className="mt-1 text-sm text-[#4D5C76]">
        {filtered.length} {filtered.length === 1 ? 'product' : 'products'}
      </p>

      {/* Search + Sort */}
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C6A2A]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search products..."
            aria-label="Search products"
            className="w-full rounded-lg border border-[#DEC9A0] bg-white py-2 pl-9 pr-3 text-sm text-[#011E50] placeholder:text-[#8E7F65] focus:border-[#011E50] focus:outline-none"
          />
        </div>
        <select
          aria-label="Sort products"
          value={sort}
          onChange={(e) => {
            setSort(e.target.value as ShopSort);
            setPage(1);
          }}
          className="cursor-pointer rounded-lg border border-[#DEC9A0] bg-white px-3 py-2 text-sm font-medium text-[#011E50] focus:border-[#011E50] focus:outline-none"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* Collection links */}
      <nav aria-label="Collections" className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
        {SHOP_TABS.map((tab) => {
          const active = collection === tab.handle;
          return (
            <a
              key={tab.handle}
              href={shopHash(tab.handle)}
              aria-current={active ? 'page' : undefined}
              className={
                active
                  ? 'font-semibold text-[#011E50] underline underline-offset-4'
                  : 'text-[#4D5C76] hover:text-[#011E50]'
              }
            >
              {tab.label} ({tab.count})
            </a>
          );
        })}
      </nav>

      {/* Products */}
      {pageItems.length === 0 ? (
        <p className="mt-10 rounded-lg border border-[#EAD9B8] bg-white px-4 py-12 text-center text-sm text-[#4D5C76]">
          No products found.
        </p>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-5 xl:grid-cols-4">
          {pageItems.map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              eager={idx < 4}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <nav
          aria-label="Pagination"
          className="mt-8 flex items-center justify-center gap-4 text-sm"
        >
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => goToPage(safePage - 1)}
            className="cursor-pointer rounded-lg border border-[#DEC9A0] bg-white px-4 py-2 font-medium text-[#011E50] hover:bg-[#F5E7CC] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Previous
          </button>
          <span className="text-[#4D5C76]">
            Page {safePage} of {totalPages}
          </span>
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => goToPage(safePage + 1)}
            className="cursor-pointer rounded-lg border border-[#DEC9A0] bg-white px-4 py-2 font-medium text-[#011E50] hover:bg-[#F5E7CC] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
          </button>
        </nav>
      )}
    </div>
  );
}
