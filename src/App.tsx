import { useCallback, useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import {
  FRAGRANCE_PRODUCTS,
  getProductById,
  type FragranceProduct,
} from './data/products';
import { POLICIES, getCollectionMeta } from './data/site';
import {
  addToCartItems,
  computeCartSummary,
  getCardVariant,
  removeFromCartItems,
  sanitizeCartItems,
  updateCartQuantity,
  type CartItem,
} from './utils/cart';
import { loadOrdersFromStorage, type SavedOrder } from './utils/orders';
import { routeKey, useRoute, type Route } from './utils/router';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { SearchModal } from './components/SearchModal';
import { AccountModal } from './components/AccountModal';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductPage } from './pages/ProductPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { PolicyPage } from './pages/PolicyPage';
import { NotFoundPage } from './pages/NotFoundPage';

const CART_STORAGE_KEY = 'madhukunj_cart_v3';
const ORDERS_STORAGE_KEY = 'madhukunj_orders_v1';
const DEFAULT_TITLE = 'Madhu Kunj — Pure Masala Incense, Combos & Sambrani Cups';

function loadCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    return sanitizeCartItems(JSON.parse(raw), FRAGRANCE_PRODUCTS);
  } catch {
    return [];
  }
}

function loadOrders(): SavedOrder[] {
  try {
    return loadOrdersFromStorage(window.localStorage.getItem(ORDERS_STORAGE_KEY));
  } catch {
    return [];
  }
}

function titleForRoute(route: Route): string {
  switch (route.name) {
    case 'shop': {
      if (route.collection === 'all') return 'Shop All Products — Madhu Kunj';
      if (route.collection === 'refill-packs') return 'Refill Packs — Madhu Kunj';
      const meta = getCollectionMeta(route.collection);
      return meta ? `${meta.title} — Madhu Kunj` : 'Shop — Madhu Kunj';
    }
    case 'product': {
      const product = getProductById(route.handle);
      return product ? `${product.name} — Madhu Kunj` : 'Product not found — Madhu Kunj';
    }
    case 'about':
      return 'About Us — Madhu Kunj';
    case 'contact':
      return 'Contact Us — Madhu Kunj';
    case 'policy':
      return `${POLICIES[route.slug].navLabel} — Madhu Kunj`;
    case 'not-found':
      return 'Page not found — Madhu Kunj';
    default:
      return DEFAULT_TITLE;
  }
}

export default function App() {
  const route = useRoute();
  const key = routeKey(route);

  const [cart, setCart] = useState<CartItem[]>(loadCart);
  const [orders, setOrders] = useState<SavedOrder[]>(loadOrders);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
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
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  // Reset overlays and scroll to top on navigation
  useEffect(() => {
    setSearchOpen(false);
    setAccountOpen(false);
    setCartOpen(false);
    document.title = titleForRoute(route);
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [route, key]);

  // Keyboard shortcut: Ctrl/Cmd + K opens search
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen(true);
      }
      if (event.key === 'Escape') {
        setSearchOpen(false);
        setAccountOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const cartSummary = computeCartSummary(cart, FRAGRANCE_PRODUCTS);

  const handleAddToCart = useCallback(
    (product: FragranceProduct, variantTitle?: string, qty: number = 1) => {
      const variant = variantTitle
        ? product.variants.find((v) => v.title === variantTitle)
        : getCardVariant(product);
      if (!variant || !variant.available) {
        setToast(`${product.name} is currently out of stock`);
        return;
      }
      setCart((prev) => addToCartItems(prev, product.id, variant.title, qty));
      const qtyPrefix = qty > 1 ? `${qty} × ` : '';
      setToast(`Added ${qtyPrefix}${product.name} (${variant.title}) to cart`);
    },
    [],
  );

  const handleUpdateQty = useCallback(
    (productId: string, variantTitle: string, nextQty: number) => {
      setCart((prev) => updateCartQuantity(prev, productId, variantTitle, nextQty));
    },
    [],
  );

  const handleRemoveItem = useCallback((productId: string, variantTitle: string) => {
    setCart((prev) => removeFromCartItems(prev, productId, variantTitle));
  }, []);

  const handlePlaceOrder = useCallback((order: SavedOrder) => {
    setOrders((prev) => [order, ...prev].slice(0, 30));
    setCart([]);
  }, []);

  let page: React.ReactNode;
  switch (route.name) {
    case 'home':
      page = <HomePage onAddToCart={(p) => handleAddToCart(p)} />;
      break;
    case 'shop':
      page = (
        <ShopPage
          collection={route.collection}
          initialQuery={route.query}
          onAddToCart={(p) => handleAddToCart(p)}
        />
      );
      break;
    case 'product':
      page = <ProductPage handle={route.handle} onAddToCart={handleAddToCart} />;
      break;
    case 'about':
      page = <AboutPage />;
      break;
    case 'contact':
      page = <ContactPage />;
      break;
    case 'policy':
      page = <PolicyPage slug={route.slug} />;
      break;
    default:
      page = <NotFoundPage />;
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#FDF3E3] text-[#011E50]">
      <Header
        route={route}
        cartCount={cartSummary.totalItems}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="flex-1">{page}</main>

      <Footer />

      <WhatsAppFloat />

      {/* Live Toast Feedback */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="animate-toast fixed bottom-5 left-1/2 z-50 flex max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-3 rounded-full bg-[#011E50] px-5 py-2.5 text-sm font-medium text-[#FDF6E9] shadow-xl"
        >
          <Check className="h-4 w-4 shrink-0 text-[#DFBC6E]" />
          <span className="truncate">{toast}</span>
          <button
            type="button"
            onClick={() => {
              setToast(null);
              setCartOpen(true);
            }}
            className="shrink-0 cursor-pointer border-l border-white/25 pl-3 text-xs font-bold text-[#DFBC6E] hover:text-white whitespace-nowrap"
          >
            View Cart
          </button>
        </div>
      )}

      {/* Drawers & Modals */}
      <CartDrawer
        open={cartOpen}
        items={cart}
        products={FRAGRANCE_PRODUCTS}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onPlaceOrder={handlePlaceOrder}
      />
      <SearchModal
        open={searchOpen}
        products={FRAGRANCE_PRODUCTS}
        onClose={() => setSearchOpen(false)}
        onAddToCart={(p) => handleAddToCart(p)}
      />
      <AccountModal
        open={accountOpen}
        orders={orders}
        onClose={() => setAccountOpen(false)}
      />
    </div>
  );
}
