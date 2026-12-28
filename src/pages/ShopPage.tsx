import { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  SHOP_TABS,
  getCollectionProducts,
  type FragranceProduct,
} from '../data/products';
import { FACET_GROUPS, getCollectionMeta } from '../data/site';
import {
  applyShopFilters,
  type PriceBand,
  type ShopSort,
} from '../utils/cart';
import { homeHash, shopHash } from '../utils/router';
import { ProductCard } from '../components/ProductCard';

interface ShopPageProps {
  collection: string;
  initialQuery: string;
  onAddToCart: (product: FragranceProduct) => void;
}

const PAGE_SIZE = 12;

const PRICE_BANDS: Array<{ value: PriceBand; label: string }> = [
  { value: 'all', label: 'Any price' },
  { value: 'under-50', label: 'Under ₹50' },
  { value: '50-150', label: '₹50 – ₹150' },
  { value: 'above-150', label: 'Above ₹150' },
];

const SORT_OPTIONS: Array<{ value: ShopSort; label: string }> = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name-asc', label: 'Name: A–Z' },
];

function getHeaderInfo(collection: string): { title: string; description: string } {
  if (collection === 'all') {
    return {
      title: 'All Products',
      description:
        'Browse our full catalogue — masala incense sticks, bambooless agarbatti, sambrani cups, combo packs and refill packs crafted in Odisha.',
    };
  }
  if (collection === 'refill-packs') {
    return {
      title: 'Refill Packs',
      description:
        'Simple eco-friendly refill pouches designed to reduce outer carton waste. Availability is shown on each pack.',
    };
  }
  const meta = getCollectionMeta(collection);
  if (meta) {
    return { title: meta.title, description: meta.description };
  }
  return {
    title: 'Shop Fragrances',
    description: 'Explore authentic Madhukunj incense crafted in Odisha since 1996.',
  };
}

export function ShopPage({ collection, initialQuery, onAddToCart }: ShopPageProps) {
  const [query, setQuery] = useState(initialQuery);
  const [format, setFormat] = useState('');
  const [fragrance, setFragrance] = useState('');
  const [incense, setIncense] = useState('');
  const [occasion, setOccasion] = useState('');
  const [priceBand, setPriceBand] = useState<PriceBand>('all');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState<ShopSort>('featured');
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Reset filters when navigating between collections or search queries
  useEffect(() => {
    setQuery(initialQuery);
    setFormat('');
    setFragrance('');
    setIncense('');
    setOccasion('');
    setPriceBand('all');
    setInStockOnly(false);
    setSort('featured');
    setPage(1);
    setMobileFiltersOpen(false);
  }, [collection, initialQuery]);

  const baseProducts = useMemo(() => getCollectionProducts(collection), [collection]);

  const filtered = useMemo(
    () =>
      applyShopFilters(baseProducts, {
        query,
        format,
        fragrance,
        incense,
        occasion,
        priceBand,
        inStockOnly,
        sort,
      }),
    [baseProducts, query, format, fragrance, incense, occasion, priceBand, inStockOnly, sort],
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const startIdx = (safePage - 1) * PAGE_SIZE;
  const pageItems = filtered.slice(startIdx, startIdx + PAGE_SIZE);

  const headerInfo = getHeaderInfo(collection);
  const activeFilterCount =
    (query.trim() ? 1 : 0) +
    (format ? 1 : 0) +
    (fragrance ? 1 : 0) +
    (incense ? 1 : 0) +
    (occasion ? 1 : 0) +
    (priceBand !== 'all' ? 1 : 0) +
    (inStockOnly ? 1 : 0);

  const clearFilters = () => {
    setQuery('');
    setFormat('');
    setFragrance('');
    setIncense('');
    setOccasion('');
    setPriceBand('all');
    setInStockOnly(false);
    setPage(1);
  };

  const goToPage = (nextPage: number) => {
    setPage(nextPage);
    document.getElementById('shop-results')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const facetState: Record<string, { value: string; setter: (val: string) => void }> = {
    format: { value: format, setter: (v) => { setFormat(v); setPage(1); } },
    fragrance: { value: fragrance, setter: (v) => { setFragrance(v); setPage(1); } },
    incense: { value: incense, setter: (v) => { setIncense(v); setPage(1); } },
    occasion: { value: occasion, setter: (v) => { setOccasion(v); setPage(1); } },
  };

  const filterPanel = (
    <div className="space-y-5">
      {/* Search within view */}
      <div className="relative">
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
          placeholder="Search in catalogue..."
          aria-label="Search products"
          className="w-full rounded-lg border border-[#DEC9A0] bg-white py-2 pl-9 pr-3 text-sm text-[#011E50] placeholder:text-[#8E7F65] focus:border-[#011E50] focus:outline-none"
        />
      </div>

      {/* Availability */}
      <label className="flex cursor-pointer items-center justify-between rounded-lg border border-[#EAD9B8] bg-[#FDF8EC] px-3 py-2.5 text-sm font-medium text-[#011E50]">
        <span>In stock only</span>
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={(e) => {
            setInStockOnly(e.target.checked);
            setPage(1);
          }}
          className="h-4 w-4 accent-[#011E50]"
        />
      </label>

      {/* Price */}
      <div className="border-t border-[#EAD9B8] pt-4">
        <h3 className="text-[11px] font-bold tracking-[0.14em] text-[#8C6A2A] uppercase">
          Price
        </h3>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {PRICE_BANDS.map((band) => {
            const active = priceBand === band.value;
            return (
              <button
                key={band.value}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setPriceBand(band.value);
                  setPage(1);
                }}
                className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                  active
                    ? 'border-[#011E50] bg-[#011E50] text-[#FDF6E9]'
                    : 'border-[#DEC9A0] bg-white text-[#2A3954] hover:bg-[#F5E7CC]'
                }`}
              >
                {band.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Facet groups */}
      {FACET_GROUPS.map((group) => {
        const current = facetState[group.key];
        return (
          <div key={group.key} className="border-t border-[#EAD9B8] pt-4">
            <h3 className="text-[11px] font-bold tracking-[0.14em] text-[#8C6A2A] uppercase">
              {group.label}
            </h3>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              <button
                type="button"
                aria-pressed={!current.value}
                onClick={() => current.setter('')}
                className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                  !current.value
                    ? 'border-[#011E50] bg-[#011E50] text-[#FDF6E9]'
                    : 'border-[#DEC9A0] bg-white text-[#2A3954] hover:bg-[#F5E7CC]'
                }`}
              >
                All
              </button>
              {group.options.map((option) => {
                const active = current.value === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => current.setter(active ? '' : option.value)}
                    className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                      active
                        ? 'border-[#011E50] bg-[#011E50] text-[#FDF6E9]'
                        : 'border-[#DEC9A0] bg-white text-[#2A3954] hover:bg-[#F5E7CC]'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={clearFilters}
          className="w-full cursor-pointer rounded-full border border-[#011E50] py-2 text-xs font-semibold text-[#011E50] hover:bg-[#F3E5C8]"
        >
          Clear All Filters ({activeFilterCount})
        </button>
      )}
    </div>
  );

  // Page number pills (compact window)
  const pageNumbers: number[] = [];
  for (let p = 1; p <= totalPages; p++) {
    if (p === 1 || p === totalPages || Math.abs(p - safePage) <= 1) {
      pageNumbers.push(p);
    }
  }

  return (
    <div className="bg-[#FDF3E3]">
      {/* Collection Banner */}
      <section className="border-b border-[#E8D5B0] bg-[#011E50] text-[#FDF6E9]">
        <div className="mx-auto max-w-[1240px] px-4 py-9 sm:px-6 sm:py-11">
          <nav aria-label="Breadcrumb" className="text-xs text-[#C7D3E8]">
            <a href={homeHash()} className="hover:text-white">
              Home
            </a>
            <span className="mx-2 text-[#DFBC6E]" aria-hidden="true">
              /
            </span>
            {collection === 'all' ? (
              <span className="text-white">Shop</span>
            ) : (
              <>
                <a href={shopHash('all')} className="hover:text-white">
                  Shop
                </a>
                <span className="mx-2 text-[#DFBC6E]" aria-hidden="true">
                  /
                </span>
                <span className="text-white">{headerInfo.title}</span>
              </>
            )}
          </nav>
          <h1 className="mt-2 font-editorial text-[32px] font-bold leading-tight text-[#FDF6E9] sm:text-[42px]">
            {headerInfo.title}
          </h1>
          <p className="mt-2 max-w-[680px] text-sm leading-relaxed text-[#D7E0F0] sm:text-[15px]">
            {headerInfo.description}
          </p>
        </div>
      </section>

      {/* Collection Pill Tabs */}
      <div className="border-b border-[#E8D5B0] bg-[#FDF8EC]">
        <div className="mx-auto flex max-w-[1240px] gap-2 overflow-x-auto px-4 py-3 sm:px-6">
          {SHOP_TABS.map((tab) => {
            const active = collection === tab.handle;
            return (
              <a
                key={tab.handle}
                href={shopHash(tab.handle)}
                aria-current={active ? 'page' : undefined}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  active
                    ? 'border-[#011E50] bg-[#011E50] text-[#FDF6E9]'
                    : 'border-[#E0C89B] bg-white text-[#23324E] hover:border-[#011E50] hover:text-[#011E50]'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`tabular-nums text-[11px] ${
                    active ? 'text-[#DFBC6E]' : 'text-[#8C7A5C]'
                  }`}
                >
                  {tab.count}
                </span>
              </a>
            );
          })}
        </div>
      </div>

      {/* Main Content: Sidebar + Paginated Grid */}
      <div
        id="shop-results"
        className="mx-auto max-w-[1240px] scroll-mt-24 px-4 py-8 sm:px-6 lg:py-10"
      >
        <div className="flex flex-col gap-7 lg:flex-row lg:items-start">
          {/* Desktop Sidebar */}
          <aside
            aria-label="Filter products"
            className="hidden w-[270px] shrink-0 rounded-2xl border border-[#E6D3B0] bg-[#FFFBF2] p-5 lg:sticky lg:top-28 lg:block"
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-editorial text-lg font-bold text-[#011E50]">Filters</h2>
              {activeFilterCount > 0 && (
                <span className="rounded-full bg-[#C69841]/25 px-2 py-0.5 text-[11px] font-bold text-[#7A571A]">
                  {activeFilterCount} active
                </span>
              )}
            </div>
            {filterPanel}
          </aside>

          {/* Products Area */}
          <div className="min-w-0 flex-1">
            {/* Toolbar */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#EAD9B8] bg-[#FFFBF2] px-4 py-3">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(true)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#DEC9A0] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#011E50] hover:bg-[#F5E7CC] lg:hidden"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
                  </span>
                </button>
                <p className="text-xs text-[#4D5C76] sm:text-sm">
                  {filtered.length === 0 ? (
                    '0 products'
                  ) : (
                    <>
                      Showing{' '}
                      <strong className="tabular-nums text-[#011E50]">
                        {startIdx + 1}–{Math.min(startIdx + PAGE_SIZE, filtered.length)}
                      </strong>{' '}
                      of{' '}
                      <strong className="tabular-nums text-[#011E50]">
                        {filtered.length}
                      </strong>
                      {query.trim() ? ` for “${query.trim()}”` : ''}
                    </>
                  )}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <label htmlFor="shop-sort" className="text-xs font-medium text-[#54637C]">
                  Sort
                </label>
                <select
                  id="shop-sort"
                  value={sort}
                  onChange={(e) => {
                    setSort(e.target.value as ShopSort);
                    setPage(1);
                  }}
                  className="cursor-pointer rounded-lg border border-[#DEC9A0] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#011E50] focus:border-[#011E50] focus:outline-none"
                >
                  {SORT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Active filter chips */}
            {activeFilterCount > 0 && (
              <div className="mb-5 flex flex-wrap items-center gap-2">
                {query.trim() && (
                  <button
                    type="button"
                    onClick={() => { setQuery(''); setPage(1); }}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#EFE0C3] px-3 py-1 text-xs font-medium text-[#011E50]"
                  >
                    <span>Search: {query.trim()}</span>
                    <X className="h-3 w-3" />
                  </button>
                )}
                {inStockOnly && (
                  <button
                    type="button"
                    onClick={() => { setInStockOnly(false); setPage(1); }}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#EFE0C3] px-3 py-1 text-xs font-medium text-[#011E50]"
                  >
                    <span>In stock</span>
                    <X className="h-3 w-3" />
                  </button>
                )}
                {priceBand !== 'all' && (
                  <button
                    type="button"
                    onClick={() => { setPriceBand('all'); setPage(1); }}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#EFE0C3] px-3 py-1 text-xs font-medium text-[#011E50]"
                  >
                    <span>{PRICE_BANDS.find((b) => b.value === priceBand)?.label}</span>
                    <X className="h-3 w-3" />
                  </button>
                )}
                {[
                  { val: format, clear: () => setFormat('') },
                  { val: fragrance, clear: () => setFragrance('') },
                  { val: incense, clear: () => setIncense('') },
                  { val: occasion, clear: () => setOccasion('') },
                ]
                  .filter((x) => x.val)
                  .map((chip) => (
                    <button
                      key={chip.val}
                      type="button"
                      onClick={() => { chip.clear(); setPage(1); }}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#EFE0C3] px-3 py-1 text-xs font-medium text-[#011E50]"
                    >
                      <span>{chip.val}</span>
                      <X className="h-3 w-3" />
                    </button>
                  ))}
                <button
                  type="button"
                  onClick={clearFilters}
                  className="cursor-pointer text-xs font-semibold text-[#8C6A2A] underline underline-offset-2 hover:text-[#011E50]"
                >
                  Clear all
                </button>
              </div>
            )}

            {/* Grid */}
            {pageItems.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#D8C297] bg-[#FFFBF2] px-6 py-16 text-center">
                <p className="font-editorial text-2xl font-bold text-[#011E50]">
                  No matching products
                </p>
                <p className="mt-2 text-sm text-[#54637C]">
                  Try removing one of your filters or searching a different fragrance name.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-5 cursor-pointer rounded-full bg-[#011E50] px-6 py-2.5 text-sm font-semibold text-[#FDF6E9] hover:bg-[#0B2D6D]"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-5 xl:grid-cols-4">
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
                aria-label="Catalogue pagination"
                className="mt-10 flex items-center justify-center gap-1.5"
              >
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => goToPage(safePage - 1)}
                  aria-label="Previous page"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#DEC9A0] bg-[#FFFBF2] text-[#011E50] transition-colors hover:bg-[#F3E5C8] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                {pageNumbers.map((num, idx) => {
                  const prev = pageNumbers[idx - 1];
                  const showGap = prev && num - prev > 1;
                  return (
                    <span key={num} className="inline-flex items-center gap-1.5">
                      {showGap && (
                        <span className="px-1 text-xs text-[#8C7A5C]" aria-hidden="true">
                          …
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => goToPage(num)}
                        aria-current={num === safePage ? 'page' : undefined}
                        className={`h-9 min-w-[36px] cursor-pointer rounded-full border px-3 text-xs font-semibold tabular-nums transition-colors ${
                          num === safePage
                            ? 'border-[#011E50] bg-[#011E50] text-[#FDF6E9]'
                            : 'border-[#DEC9A0] bg-[#FFFBF2] text-[#011E50] hover:bg-[#F3E5C8]'
                        }`}
                      >
                        {num}
                      </button>
                    </span>
                  );
                })}

                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => goToPage(safePage + 1)}
                  aria-label="Next page"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#DEC9A0] bg-[#FFFBF2] text-[#011E50] transition-colors hover:bg-[#F3E5C8] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </nav>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#011E50]/45 backdrop-blur-[2px] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Filter products"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileFiltersOpen(false);
          }}
        >
          <div className="flex h-full w-full max-w-[340px] flex-col bg-[#FDF5E6] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E5D3B0] px-5 py-4">
              <h2 className="font-editorial text-xl font-bold text-[#011E50]">Filters</h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#011E50] hover:bg-[#F3E5C8]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-4">{filterPanel}</div>
            <div className="border-t border-[#E5D3B0] bg-[#FDF4E4] p-4">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full cursor-pointer rounded-full bg-[#011E50] py-2.5 text-sm font-semibold text-[#FDF6E9]"
              >
                Show {filtered.length} {filtered.length === 1 ? 'Product' : 'Products'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
