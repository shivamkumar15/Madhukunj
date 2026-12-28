import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Search, ShoppingBag, Truck, User, X } from 'lucide-react';
import { FEATURED_COLLECTIONS, FRAGRANCE_PRODUCTS, COMBO_PRODUCTS, REFILL_PRODUCTS } from '../data/products';
import {
  aboutHash,
  contactHash,
  homeHash,
  shopHash,
  type Route,
} from '../utils/router';
import { LeafSprigIcon } from './Icons';

interface HeaderProps {
  route: Route;
  cartCount: number;
  onOpenSearch: () => void;
  onOpenAccount: () => void;
  onOpenCart: () => void;
}

export function Header({
  route,
  cartCount,
  onOpenSearch,
  onOpenAccount,
  onOpenCart,
}: HeaderProps) {
  const [shopOpen, setShopOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setShopOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShopOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const isHome = route.name === 'home';
  const isCombos = route.name === 'shop' && route.collection === 'combo-packs';
  const isShop = (route.name === 'shop' && !isCombos) || route.name === 'product';
  const isAbout = route.name === 'about';
  const isContact = route.name === 'contact';

  const navLinkClass = (active: boolean) =>
    `relative py-1 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors ${
      active
        ? 'text-[#011E50] font-semibold after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:bg-[#C69841]'
        : 'text-[#23324E] hover:text-[#011E50]'
    }`;

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Slim navy announcement bar */}
      <div className="bg-[#01205A] text-[#FDF4E4]">
        <div className="mx-auto flex max-w-[1240px] items-center justify-center gap-3 px-4 py-1.5 text-[11px] font-medium tracking-[0.01em] sm:justify-between sm:px-6 sm:text-xs">
          <div className="hidden min-w-0 items-center gap-2.5 whitespace-nowrap sm:flex">
            <span className="inline-flex items-center gap-1.5">
              <LeafSprigIcon className="h-3.5 w-3.5 text-[#D8B465]" />
              <span>Crafted in Odisha Since 1996</span>
            </span>
            <span aria-hidden="true" className="text-[#9FB2D6]">
              |
            </span>
            <span>10% off orders above ₹499</span>
          </div>
          <div className="flex shrink-0 items-center gap-1.5 whitespace-nowrap">
            <Truck className="h-3.5 w-3.5 text-[#D8B465]" aria-hidden="true" />
            <span>
              Free Delivery above <span className="font-semibold tabular-nums">₹399</span>
              <span className="ml-2 hidden text-[#C8D4EA] md:inline">· Min. order ₹299</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main cream navigation bar */}
      <div className="border-b border-[#EDE1C9] bg-[#FDF4E4]/98 backdrop-blur-sm">
        {/* Mobile header */}
        <div className="flex items-center justify-between px-3 py-2 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#011E50] transition-colors hover:bg-[#F3E5C8]"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" strokeWidth={1.8} />
            ) : (
              <Menu className="h-6 w-6" strokeWidth={1.8} />
            )}
          </button>

          <a
            href={homeHash()}
            onClick={() => setMobileMenuOpen(false)}
            className="shrink-0 pl-8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#01205A]"
            aria-label="Madhu Kunj Home"
          >
            <img
              src={`${import.meta.env.BASE_URL}assets/products/logo.png`}
              alt="Madhu Kunj — Since 1996"
              className="h-11 w-auto object-contain"
            />
          </a>

          <div className="flex shrink-0 items-center gap-0.5">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search fragrances"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#011E50] transition-colors hover:bg-[#F3E5C8]"
            >
              <Search className="h-[20px] w-[20px]" strokeWidth={1.8} />
            </button>
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping cart with ${cartCount} items`}
              className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#011E50] transition-colors hover:bg-[#F3E5C8]"
            >
              <ShoppingBag className="h-[20px] w-[20px]" strokeWidth={1.8} />
              {cartCount > 0 && (
                <span className="absolute right-0.5 top-1 flex h-[16px] min-w-[16px] items-center justify-center rounded-full bg-[#C69841] px-1 text-[10px] font-bold leading-none text-[#011E50] tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Desktop header */}
        <div className="mx-auto hidden max-w-[1240px] items-center justify-between gap-8 px-6 py-2 lg:flex">
          <a
            href={homeHash()}
            className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#01205A]"
            aria-label="Madhu Kunj Home"
          >
            <img
              src={`${import.meta.env.BASE_URL}assets/products/logo.png`}
              alt="Madhu Kunj — Since 1996"
              className="h-14 w-auto object-contain"
            />
          </a>

          <nav aria-label="Primary navigation" className="flex items-center gap-7">
            <a href={homeHash()} className={navLinkClass(isHome)}>
              Home
            </a>

            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setShopOpen((prev) => !prev)}
                aria-expanded={shopOpen}
                aria-haspopup="menu"
                className={`inline-flex cursor-pointer items-center gap-1 ${navLinkClass(isShop || shopOpen)}`}
              >
                Shop
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${shopOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
              {shopOpen && (
                <div
                  role="menu"
                  className="animate-toast absolute left-0 top-full mt-2.5 w-64 rounded-xl border border-[#E6D3B0] bg-[#FDF6E9] p-2 shadow-xl"
                >
                  <a
                    href={shopHash('all')}
                    role="menuitem"
                    onClick={() => setShopOpen(false)}
                    className="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-semibold text-[#011E50] transition-colors hover:bg-[#F5E7CC]"
                  >
                    <span>All Products</span>
                    <span className="text-xs font-normal tabular-nums text-[#6F6248]">
                      {FRAGRANCE_PRODUCTS.length}
                    </span>
                  </a>
                  <div className="my-1 h-px bg-[#E8D5B0]" aria-hidden="true" />
                  {FEATURED_COLLECTIONS.map((col) => (
                    <a
                      key={col.handle}
                      href={shopHash(col.handle)}
                      role="menuitem"
                      onClick={() => setShopOpen(false)}
                      className="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-[#23324E] transition-colors hover:bg-[#F5E7CC] hover:text-[#011E50]"
                    >
                      <span>{col.label}</span>
                      <span className="text-xs tabular-nums text-[#7B6D52]">{col.count}</span>
                    </a>
                  ))}
                  <div className="my-1 h-px bg-[#E8D5B0]" aria-hidden="true" />
                  <a
                    href={shopHash('combo-packs')}
                    role="menuitem"
                    onClick={() => setShopOpen(false)}
                    className="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-[#23324E] transition-colors hover:bg-[#F5E7CC] hover:text-[#011E50]"
                  >
                    <span>Combo Packs</span>
                    <span className="text-xs tabular-nums text-[#7B6D52]">
                      {COMBO_PRODUCTS.length}
                    </span>
                  </a>
                  <a
                    href={shopHash('refill-packs')}
                    role="menuitem"
                    onClick={() => setShopOpen(false)}
                    className="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-[#23324E] transition-colors hover:bg-[#F5E7CC] hover:text-[#011E50]"
                  >
                    <span>Refill Packs</span>
                    <span className="text-xs tabular-nums text-[#7B6D52]">
                      {REFILL_PRODUCTS.length}
                    </span>
                  </a>
                </div>
              )}
            </div>

            <a href={shopHash('combo-packs')} className={navLinkClass(isCombos)}>
              Combos
            </a>
            <a href={aboutHash()} className={navLinkClass(isAbout)}>
              About Us
            </a>
            <a href={contactHash()} className={navLinkClass(isContact)}>
              Contact
            </a>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search fragrances (Ctrl+K)"
              title="Search (Ctrl+K)"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#011E50] transition-colors hover:bg-[#F3E5C8] focus-visible:outline-2 focus-visible:outline-[#01205A]"
            >
              <Search className="h-[19px] w-[19px]" strokeWidth={1.8} />
            </button>
            <button
              type="button"
              onClick={onOpenAccount}
              aria-label="Your orders"
              title="Your Orders"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#011E50] transition-colors hover:bg-[#F3E5C8] focus-visible:outline-2 focus-visible:outline-[#01205A]"
            >
              <User className="h-[19px] w-[19px]" strokeWidth={1.8} />
            </button>
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping cart with ${cartCount} items`}
              className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#011E50] transition-colors hover:bg-[#F3E5C8] focus-visible:outline-2 focus-visible:outline-[#01205A]"
            >
              <ShoppingBag className="h-[19px] w-[19px]" strokeWidth={1.8} />
              {cartCount > 0 && (
                <span
                  data-testid="cart-badge"
                  className="absolute right-0.5 top-0.5 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#C69841] px-1 text-[10px] font-bold leading-none text-[#011E50] tabular-nums"
                >
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-[#E8D8BC] bg-[#FDF6E9] px-4 py-3 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              <a
                href={homeHash()}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm font-semibold text-[#011E50] hover:bg-[#F3E5C8]"
              >
                Home
              </a>
              <a
                href={shopHash('all')}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-semibold text-[#011E50] hover:bg-[#F3E5C8]"
              >
                <span>Shop All Products</span>
                <span className="text-xs font-normal tabular-nums text-[#6E5E42]">
                  {FRAGRANCE_PRODUCTS.length}
                </span>
              </a>

              <div className="px-3 pb-1 pt-2 text-[11px] font-semibold tracking-wider text-[#8C6A2A] uppercase">
                Collections
              </div>
              <div className="grid grid-cols-2 gap-1.5 px-2 pb-2">
                {FEATURED_COLLECTIONS.map((col) => (
                  <a
                    key={col.handle}
                    href={shopHash(col.handle)}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-md border border-[#E6D3B0] bg-[#FDF3E3] px-3 py-2 text-xs font-medium text-[#011E50] hover:bg-[#F3E5C8]"
                  >
                    {col.label}
                  </a>
                ))}
                <a
                  href={shopHash('combo-packs')}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-md border border-[#E6D3B0] bg-[#FDF3E3] px-3 py-2 text-xs font-medium text-[#011E50] hover:bg-[#F3E5C8]"
                >
                  Combo Packs
                </a>
                <a
                  href={shopHash('refill-packs')}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-md border border-[#E6D3B0] bg-[#FDF3E3] px-3 py-2 text-xs font-medium text-[#011E50] hover:bg-[#F3E5C8]"
                >
                  Refill Packs
                </a>
              </div>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAccount();
                }}
                className="w-full cursor-pointer rounded-md px-3 py-2.5 text-left text-sm font-medium text-[#011E50] hover:bg-[#F3E5C8]"
              >
                Your Orders
              </button>
              <a
                href={aboutHash()}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-[#011E50] hover:bg-[#F3E5C8]"
              >
                About Us
              </a>
              <a
                href={contactHash()}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-[#011E50] hover:bg-[#F3E5C8]"
              >
                Contact
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
