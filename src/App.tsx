import { useEffect, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  FRAGRANCE_PRODUCTS,
  type FragranceCategory,
  type FragranceProduct,
  type PackWeight,
  type StickType,
} from './data/products';
import {
  addToCartItems,
  computeCartSummary,
  filterProducts,
  removeFromCartItems,
  updateCartQuantity,
  type CartItem,
} from './utils/cart';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProductCard } from './components/ProductCard';
import { WhyChooseBanner } from './components/WhyChooseBanner';
import { BottomCtaBanner } from './components/BottomCtaBanner';
import { LotusMotifIcon } from './components/Icons';
import { CartDrawer, type SavedOrder } from './components/CartDrawer';
import { ProductModal } from './components/ProductModal';
import { SearchModal } from './components/SearchModal';
import { InfoModal, type InfoModalType } from './components/InfoModal';

const CART_STORAGE_KEY = 'madhukunj_cart_v1';
const ORDERS_STORAGE_KEY = 'madhukunj_orders_v1';

// Seed 2 signature items on first visit so the header cart badge starts at 2, matching the design
const INITIAL_CART: CartItem[] = [
  { productId: 'rose', weight: '500g', quantity: 1, stickType: 'Masala' },
  { productId: 'chandan', weight: '500g', quantity: 1, stickType: 'Masala' },
];

const CATEGORY_TABS: Array<FragranceCategory | 'All'> = [
  'All',
  'Floral',
  'Sacred & Woody',
  'Fruity & Exotic',
];

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() =>
    loadFromStorage<CartItem[]>(CART_STORAGE_KEY, INITIAL_CART),
  );
  const [orders, setOrders] = useState<SavedOrder[]>(() =>
    loadFromStorage<SavedOrder[]>(ORDERS_STORAGE_KEY, []),
  );
  const [activeNav, setActiveNav] = useState('home');
  const [stickType, setStickType] = useState<StickType>('Masala');
  const [showAllFiltered, setShowAllFiltered] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<FragranceCategory | 'All'>('All');

  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<FragranceProduct | null>(null);
  const [infoModal, setInfoModal] = useState<InfoModalType>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const cartSummary = computeCartSummary(cart, FRAGRANCE_PRODUCTS);
  const primaryFragrances = FRAGRANCE_PRODUCTS.filter((p) => p.row === 'primary');
  const secondaryFragrances = FRAGRANCE_PRODUCTS.filter((p) => p.row === 'secondary');
  const filteredCatalog = filterProducts(FRAGRANCE_PRODUCTS, '', selectedCategory);

  const handleAddToCart = (
    product: FragranceProduct,
    weight: PackWeight = '500g',
    qty: number = 1,
    nextStickType: StickType = stickType,
  ) => {
    setCart((prev) => addToCartItems(prev, product.id, weight, qty, nextStickType));
    setToast(`Added ${product.name} (${nextStickType}, ${weight}) to cart`);
  };

  const handleUpdateQty = (
    productId: string,
    weight: PackWeight,
    nextQty: number,
    nextStickType: StickType = 'Masala',
  ) => {
    setCart((prev) => updateCartQuantity(prev, productId, weight, nextQty, nextStickType));
  };

  const handleRemoveItem = (
    productId: string,
    weight: PackWeight,
    nextStickType: StickType = 'Masala',
  ) => {
    setCart((prev) => removeFromCartItems(prev, productId, weight, nextStickType));
  };

  const handlePlaceOrder = (order: SavedOrder) => {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
  };

  const scrollToSection = (id: string) => {
    setActiveNav(id);
    if (id === 'home') {
      setShowAllFiltered(false);
      setSelectedCategory('All');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (id === 'fragrances') {
      const mobileEl = document.getElementById('mobile-fragrances');
      const desktopEl = document.getElementById('fragrances');
      const target = window.innerWidth < 1024 ? mobileEl : desktopEl;
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectCategory = (category: FragranceCategory | 'All') => {
    setSelectedCategory(category);
    setShowAllFiltered(true);
    setActiveNav('fragrances');
    setTimeout(() => {
      document.getElementById('fragrances')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 30);
  };

  return (
    <div className="min-h-screen bg-[#FDF8EE] text-[#011E50] lg:bg-[#FDF3E3]">
      <Header
        cartCount={cartSummary.totalItems}
        activeNav={activeNav}
        onNavigate={scrollToSection}
        onSelectCategory={handleSelectCategory}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenAccount={() => setInfoModal('account')}
        onOpenCart={() => setCartOpen(true)}
        onOpenInfo={(tab) => setInfoModal(tab)}
      />

      <main>
        <HeroSection onExplore={() => scrollToSection('fragrances')} />

        {/* ===== MOBILE STOREFRONT SECTION (< lg) matching mobile mockup ===== */}
        <section
          id="mobile-fragrances"
          aria-label="Mobile fragrance catalog"
          className="scroll-mt-16 px-3.5 pb-6 pt-4 lg:hidden"
        >
          {/* Masala Sticks | White Sticks segmented toggle */}
          <div className="mx-auto mb-4 flex max-w-[330px] items-center rounded-full border border-[#E5D9C3] bg-[#FFFDF8] p-1 shadow-[0_2px_8px_-4px_rgba(1,30,80,0.12)]">
            <button
              type="button"
              onClick={() => setStickType('Masala')}
              aria-pressed={stickType === 'Masala'}
              className={`flex-1 cursor-pointer rounded-full py-2 text-[13px] font-semibold transition-colors whitespace-nowrap ${
                stickType === 'Masala'
                  ? 'bg-[#061D49] text-[#FDF6E9] shadow-sm'
                  : 'text-[#011E50] hover:bg-[#F5ECD9]'
              }`}
            >
              Masala Sticks
            </button>
            <span
              aria-hidden="true"
              className="mx-1 h-4 w-px bg-[#D7C8AC]"
            />
            <button
              type="button"
              onClick={() => setStickType('White')}
              aria-pressed={stickType === 'White'}
              className={`flex-1 cursor-pointer rounded-full py-2 text-[13px] font-semibold transition-colors whitespace-nowrap ${
                stickType === 'White'
                  ? 'bg-[#061D49] text-[#FDF6E9] shadow-sm'
                  : 'text-[#011E50] hover:bg-[#F5ECD9]'
              }`}
            >
              White Sticks
            </button>
          </div>

          {showAllFiltered && (
            <div className="mb-3 flex flex-wrap items-center justify-center gap-1.5">
              {CATEGORY_TABS.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`cursor-pointer rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap ${
                    selectedCategory === category
                      ? 'border-[#061D49] bg-[#061D49] text-[#FDF6E9]'
                      : 'border-[#E2D3B5] bg-[#FFFDF8] text-[#011E50]'
                  }`}
                >
                  {category === 'All' ? 'All' : category}
                </button>
              ))}
            </div>
          )}

          {/* Crisp 2-Column Mobile Grid (leads with Mogra, Rose, Chandan, Kasturi) */}
          <div className="grid grid-cols-2 gap-3">
            {(showAllFiltered ? filteredCatalog : FRAGRANCE_PRODUCTS.slice(0, 4)).map(
              (product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  variant="mobile"
                  activeStickType={stickType}
                  onChangeStickType={setStickType}
                  onAddToCart={(p, chosenType) =>
                    handleAddToCart(p, '500g', 1, chosenType ?? stickType)
                  }
                  onQuickView={setSelectedProduct}
                />
              ),
            )}
          </div>

          {!showAllFiltered && (
            <>
              <div className="mb-3 mt-7 flex items-center justify-center gap-3">
                <span aria-hidden="true" className="h-px flex-1 max-w-[60px] bg-[#DFC385]" />
                <h2 className="font-editorial text-[22px] font-bold text-[#011E50]">
                  More Fragrances
                </h2>
                <span aria-hidden="true" className="h-px flex-1 max-w-[60px] bg-[#DFC385]" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                {FRAGRANCE_PRODUCTS.slice(4).map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    variant="mobile"
                    activeStickType={stickType}
                    onChangeStickType={setStickType}
                    onAddToCart={(p, chosenType) =>
                      handleAddToCart(p, '500g', 1, chosenType ?? stickType)
                    }
                    onQuickView={setSelectedProduct}
                  />
                ))}
              </div>
            </>
          )}
        </section>

        {/* ===== DESKTOP CHOOSE YOUR FRAGRANCE (lg+) unchanged ===== */}
        <section
          id="fragrances"
          className="mx-auto hidden max-w-[1200px] scroll-mt-24 px-6 pt-12 lg:block"
        >
          <div className="relative flex flex-col items-center text-center">
            {/* Heading flanked by antique gold lines */}
            <div className="flex w-full items-center justify-center gap-4">
              <span aria-hidden="true" className="h-px flex-1 max-w-[150px] bg-[#DFC385]" />
              <h2 className="font-editorial text-[36px] font-bold leading-tight text-[#011E50] [text-wrap:balance]">
                Choose Your Fragrance
              </h2>
              <span aria-hidden="true" className="h-px flex-1 max-w-[150px] bg-[#DFC385]" />
            </div>

            <p className="mt-1.5 text-[16px] font-medium text-[#2A3954]">
              One pack. Many fragrances. Same trusted Madhukunj quality.
            </p>

            {/* View All button positioned right on desktop */}
            <button
              type="button"
              onClick={() => {
                setShowAllFiltered((prev) => !prev);
                setSelectedCategory('All');
              }}
              className="group absolute right-0 top-2 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#011E50] px-6 py-2.5 text-[13px] font-semibold text-[#FDF6E9] transition-colors hover:bg-[#0B2D6D] whitespace-nowrap"
            >
              <span>{showAllFiltered ? 'Show Featured' : 'View All'}</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
            </button>

            {/* Small ornamental gold lotus motif right above center card */}
            <div className="mt-3 text-[#D5AC59]" aria-hidden="true">
              <LotusMotifIcon className="h-5 w-8" />
            </div>
          </div>

          {/* Optional interactive category bar when viewing all / filtering */}
          {showAllFiltered && (
            <div
              className="mb-5 mt-3 flex flex-wrap items-center justify-center gap-2"
              role="tablist"
              aria-label="Filter fragrances by category"
            >
              {CATEGORY_TABS.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === category}
                  onClick={() => setSelectedCategory(category)}
                  className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    selectedCategory === category
                      ? 'border-[#011E50] bg-[#011E50] text-[#FDF6E9]'
                      : 'border-[#DFC99B] bg-[#FDF7EC] text-[#011E50] hover:bg-[#F4E6C8]'
                  }`}
                >
                  {category === 'All' ? 'All 9 Fragrances' : category}
                </button>
              ))}
            </div>
          )}

          {/* Product Grid */}
          {showAllFiltered ? (
            <div className="mt-3 grid grid-cols-4 gap-5">
              {filteredCatalog.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={(p) => handleAddToCart(p, '500g', 1, 'Masala')}
                  onQuickView={setSelectedProduct}
                />
              ))}
            </div>
          ) : (
            <div className="mt-2 grid grid-cols-5 gap-4">
              {primaryFragrances.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={(p) => handleAddToCart(p, '500g', 1, 'Masala')}
                  onQuickView={setSelectedProduct}
                />
              ))}
            </div>
          )}
        </section>

        {/* Curved Deep Navy Why Choose Banner */}
        <WhyChooseBanner />

        {/* Explore More Fragrances Section (Desktop) */}
        <section
          aria-labelledby="explore-more-heading"
          className="mx-auto hidden max-w-[1200px] px-6 pb-8 pt-1 lg:block"
        >
          <div className="mb-6 flex w-full items-center justify-center gap-4 text-center">
            <span aria-hidden="true" className="h-px flex-1 max-w-[150px] bg-[#DFC385]" />
            <h2
              id="explore-more-heading"
              className="font-editorial text-[32px] font-bold leading-tight text-[#011E50] [text-wrap:balance]"
            >
              Explore More Fragrances
            </h2>
            <span aria-hidden="true" className="h-px flex-1 max-w-[150px] bg-[#DFC385]" />
          </div>

          <div className="grid grid-cols-4 gap-5">
            {secondaryFragrances.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                compact
                onAddToCart={(p) => handleAddToCart(p, '500g', 1, 'Masala')}
                onQuickView={setSelectedProduct}
              />
            ))}
          </div>
        </section>

        {/* Final Rounded Navy Call-to-Action Banner */}
        <BottomCtaBanner
          onShopNow={() => {
            setSelectedCategory('All');
            setShowAllFiltered(true);
            scrollToSection('fragrances');
          }}
        />
      </main>

      {/* Quiet minimal footer */}
      <footer className="border-t border-[#EAD9B8] bg-[#FAF0DC] px-4 py-5 text-center text-xs text-[#54637C]">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-2 sm:flex-row">
          <p>© {new Date().getFullYear()} Madhu Kunj · Pure Masala Incense Since 1996</p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setInfoModal('about')}
              className="cursor-pointer hover:text-[#011E50]"
            >
              About Us
            </button>
            <button
              type="button"
              onClick={() => setInfoModal('blog')}
              className="cursor-pointer hover:text-[#011E50]"
            >
              Blog
            </button>
            <button
              type="button"
              onClick={() => setInfoModal('contact')}
              className="cursor-pointer hover:text-[#011E50]"
            >
              Contact
            </button>
          </div>
        </div>
      </footer>

      {/* Live Toast Feedback */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="animate-toast fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#011E50] px-5 py-2.5 text-sm font-medium text-[#FDF6E9] shadow-xl whitespace-nowrap"
        >
          <Check className="h-4 w-4 text-[#DFBC6E]" />
          <span>{toast}</span>
        </div>
      )}

      {/* Interactive Drawers & Modals */}
      <CartDrawer
        open={cartOpen}
        items={cart}
        products={FRAGRANCE_PRODUCTS}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onPlaceOrder={handlePlaceOrder}
      />
      <ProductModal
        key={`${selectedProduct?.id ?? 'none'}-${stickType}`}
        product={selectedProduct}
        defaultStickType={stickType}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />
      <SearchModal
        open={searchOpen}
        products={FRAGRANCE_PRODUCTS}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={setSelectedProduct}
        onAddToCart={(p) => handleAddToCart(p, '500g', 1, stickType)}
      />
      <InfoModal
        active={infoModal}
        orders={orders}
        onClose={() => setInfoModal(null)}
      />
    </div>
  );
}
