import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Search, ShoppingCart, Truck, User, X } from 'lucide-react';
import type { FragranceCategory } from '../data/products';
import { LeafSprigIcon } from './Icons';

interface HeaderProps {
  cartCount: number;
  activeNav: string;
  onNavigate: (section: string) => void;
  onSelectCategory: (cat: FragranceCategory | 'All') => void;
  onOpenSearch: () => void;
  onOpenAccount: () => void;
  onOpenCart: () => void;
  onOpenInfo: (tab: 'about' | 'blog' | 'contact') => void;
}

const CATEGORIES: Array<FragranceCategory | 'All'> = [
  'All',
  'Floral',
  'Sacred & Woody',
  'Fruity & Exotic',
];

export function Header({
  cartCount,
  activeNav,
  onNavigate,
  onSelectCategory,
  onOpenSearch,
  onOpenAccount,
  onOpenCart,
  onOpenInfo,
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
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleLinkClick = (key: string) => {
    setMobileMenuOpen(false);
    setShopOpen(false);
    if (key === 'about' || key === 'blog' || key === 'contact') {
      onOpenInfo(key);
    } else {
      onNavigate(key);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Slim navy announcement bar (desktop only to match mobile reference) */}
      <div className="hidden bg-[#01205A] text-[#FDF4E4] lg:block">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-3 px-4 py-1.5 text-[11px] font-medium tracking-[0.01em] sm:px-6 sm:text-xs">
          <div className="flex min-w-0 items-center gap-2 whitespace-nowrap sm:gap-3">
            <span className="inline-flex items-center gap-1.5">
              <LeafSprigIcon className="h-3.5 w-3.5 text-[#D8B465]" />
              <span>Pure Fragrance</span>
            </span>
            <span aria-hidden="true" className="text-[#9FB2D6]">
              |
            </span>
            <span>Positive Vibes</span>
            <span aria-hidden="true" className="text-[#9FB2D6]">
              |
            </span>
            <span>Since 1996</span>
          </div>
          <div className="flex shrink-0 items-center gap-1.5 whitespace-nowrap">
            <Truck className="h-3.5 w-3.5 text-[#D8B465]" aria-hidden="true" />
            <span>
              Free Shipping on orders above <span className="font-semibold tabular-nums">₹499</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main cream navigation bar */}
      <div className="border-b border-[#EDE1C9] bg-[#FDF4E4]/98 backdrop-blur-sm">
        {/* Mobile Header: Hamburger Left | Centered Crest Logo | Search + Cart Right */}
        <div className="flex items-center justify-between px-3 py-2 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#011E50] transition-colors hover:bg-[#F3E5C8]"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" strokeWidth={1.8} /> : <Menu className="h-6 w-6" strokeWidth={1.8} />}
          </button>

          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className="shrink-0 pl-8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#01205A]"
            aria-label="Madhu Kunj Home"
          >
            <img
              src={`${import.meta.env.BASE_URL}assets/products/logo.png`}
              alt="Madhu Kunj — Since 1996"
              className="h-12 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </a>

          <div className="flex shrink-0 items-center gap-0.5">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search fragrances"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#011E50] transition-colors hover:bg-[#F3E5C8]"
            >
              <Search className="h-[21px] w-[21px]" strokeWidth={1.8} />
            </button>
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping cart with ${cartCount} items`}
              className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#011E50] transition-colors hover:bg-[#F3E5C8]"
            >
              <ShoppingCart className="h-[21px] w-[21px]" strokeWidth={1.8} />
              {cartCount > 0 && (
                <span className="absolute right-0.5 top-1 flex h-[16px] min-w-[16px] items-center justify-center rounded-full bg-[#C69841] px-1 text-[10px] font-bold leading-none text-[#011E50] tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Desktop Header */}
        <div className="mx-auto hidden max-w-[1200px] items-center justify-between gap-8 px-6 py-2 lg:flex">
          {/* Brand Crest Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#01205A]"
            aria-label="Madhu Kunj Home"
          >
            <img
              src={`${import.meta.env.BASE_URL}assets/products/logo.png`}
              alt="Madhu Kunj — Since 1996"
              className="h-14 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </a>

          {/* Desktop Navigation Links */}
          <nav aria-label="Primary navigation" className="flex items-center gap-6 xl:gap-7">
            <button
              type="button"
              onClick={() => handleLinkClick('home')}
              className={`relative cursor-pointer py-1 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                activeNav === 'home'
                  ? 'text-[#011E50] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:bg-[#011E50]'
                  : 'text-[#23324E] hover:text-[#011E50]'
              }`}
            >
              Home
            </button>

            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setShopOpen((prev) => !prev)}
                aria-expanded={shopOpen}
                aria-haspopup="menu"
                className="inline-flex cursor-pointer items-center gap-1 py-1 text-[14px] font-medium whitespace-nowrap shrink-0 text-[#23324E] transition-colors hover:text-[#011E50]"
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
                  className="animate-toast absolute left-0 top-full mt-2 w-48 rounded-lg border border-[#E6D3B0] bg-[#FDF6E9] py-1.5 shadow-lg"
                >
                  {CATEGORIES.map((category) => (
                    <button
                      key={category}
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setShopOpen(false);
                        onSelectCategory(category);
                      }}
                      className="flex w-full cursor-pointer items-center justify-between px-4 py-2 text-left text-sm font-medium text-[#011E50] transition-colors hover:bg-[#F5E7CC]"
                    >
                      <span>{category === 'All' ? 'All Refill Packs' : category}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleLinkClick('about')}
              className="cursor-pointer py-1 text-[14px] font-medium whitespace-nowrap shrink-0 text-[#23324E] transition-colors hover:text-[#011E50]"
            >
              About Us
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('fragrances')}
              className="cursor-pointer py-1 text-[14px] font-medium whitespace-nowrap shrink-0 text-[#23324E] transition-colors hover:text-[#011E50]"
            >
              Our Fragrances
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('blog')}
              className="cursor-pointer py-1 text-[14px] font-medium whitespace-nowrap shrink-0 text-[#23324E] transition-colors hover:text-[#011E50]"
            >
              Blog
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="cursor-pointer py-1 text-[14px] font-medium whitespace-nowrap shrink-0 text-[#23324E] transition-colors hover:text-[#011E50]"
            >
              Contact
            </button>
          </nav>

          {/* Utility Icons */}
          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search fragrances"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#011E50] transition-colors hover:bg-[#F3E5C8] focus-visible:outline-2 focus-visible:outline-[#01205A]"
            >
              <Search className="h-[19px] w-[19px]" strokeWidth={1.8} />
            </button>
            <button
              type="button"
              onClick={onOpenAccount}
              aria-label="Account and orders"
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
              <ShoppingCart className="h-[19px] w-[19px]" strokeWidth={1.8} />
              <span
                data-testid="cart-badge"
                className="absolute right-1 top-1 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#C69841] px-1 text-[10px] font-bold leading-none text-[#011E50] tabular-nums"
              >
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-[#E8D8BC] bg-[#FDF6E9] px-4 py-3 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              <button
                type="button"
                onClick={() => handleLinkClick('home')}
                className="w-full cursor-pointer rounded-md px-3 py-2.5 text-left text-sm font-semibold text-[#011E50] hover:bg-[#F3E5C8]"
              >
                Home
              </button>
              <div className="px-3 pb-1 pt-2 text-[11px] font-semibold tracking-wider text-[#8C6A2A] uppercase">
                Shop Categories
              </div>
              <div className="grid grid-cols-2 gap-1.5 px-2 pb-2">
                {CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onSelectCategory(category);
                    }}
                    className="cursor-pointer rounded-md border border-[#E6D3B0] bg-[#FDF3E3] px-3 py-2 text-left text-xs font-medium text-[#011E50] hover:bg-[#F3E5C8]"
                  >
                    {category === 'All' ? 'All Refill Packs' : category}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => handleLinkClick('fragrances')}
                className="w-full cursor-pointer rounded-md px-3 py-2.5 text-left text-sm font-medium text-[#011E50] hover:bg-[#F3E5C8]"
              >
                Our Fragrances
              </button>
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
              <button
                type="button"
                onClick={() => handleLinkClick('about')}
                className="w-full cursor-pointer rounded-md px-3 py-2.5 text-left text-sm font-medium text-[#011E50] hover:bg-[#F3E5C8]"
              >
                About Us
              </button>
              <button
                type="button"
                onClick={() => handleLinkClick('blog')}
                className="w-full cursor-pointer rounded-md px-3 py-2.5 text-left text-sm font-medium text-[#011E50] hover:bg-[#F3E5C8]"
              >
                Blog
              </button>
              <button
                type="button"
                onClick={() => handleLinkClick('contact')}
                className="w-full cursor-pointer rounded-md px-3 py-2.5 text-left text-sm font-medium text-[#011E50] hover:bg-[#F3E5C8]"
              >
                Contact
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
