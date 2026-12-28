import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Truck,
} from 'lucide-react';
import {
  getProductById,
  getRelatedProducts,
  type FragranceProduct,
} from '../data/products';
import { BRAND, getCollectionMeta } from '../data/site';
import { formatINR, getVariant } from '../utils/cart';
import { homeHash, shopHash } from '../utils/router';
import { ProductCard } from '../components/ProductCard';
import { NotFoundPage } from './NotFoundPage';

interface ProductPageProps {
  handle: string;
  onAddToCart: (product: FragranceProduct, variantTitle?: string, qty?: number) => void;
}

function defaultVariantTitle(product: FragranceProduct): string {
  const single = product.variants.find((v) => v.title === 'Single');
  if (single) return single.title;
  return (product.variants.find((v) => v.available) ?? product.variants[0])?.title ?? '';
}

export function ProductPage({ handle, onAddToCart }: ProductPageProps) {
  const product = getProductById(handle);
  const [variantTitle, setVariantTitle] = useState(() =>
    product ? defaultVariantTitle(product) : '',
  );
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (product) {
      setVariantTitle(defaultVariantTitle(product));
      setQty(1);
    }
  }, [product?.id]);

  if (!product) {
    return <NotFoundPage message="We couldn't find that product in our catalogue." />;
  }

  const selectedVariant = getVariant(product, variantTitle) ?? product.variants[0];
  const unitPrice = selectedVariant?.price ?? product.priceFrom;
  const soldOut = !product.inStock || !product.variants.some((v) => v.available);
  const related = getRelatedProducts(product, 4);

  const primaryCollectionHandle = product.isCombo
    ? 'combo-packs'
    : product.isRefill
      ? 'refill-packs'
      : product.collections.find((c) => c !== 'individual-products') || 'all';

  const primaryCollectionLabel =
    primaryCollectionHandle === 'refill-packs'
      ? 'Refill Packs'
      : getCollectionMeta(primaryCollectionHandle)?.label || 'Shop';

  const specRows: Array<[string, string]> = [
    ['Pack Format', product.packFormat],
    ['Net Quantity', product.netQty || product.weightLabel || '—'],
    ['Product Type', product.productType],
    ...(product.facets.fragrance.length > 0
      ? [['Fragrance Family', product.facets.fragrance.join(', ')] as [string, string]]
      : []),
    ...(product.facets.incense.length > 0
      ? [['Incense Type', product.facets.incense.join(', ')] as [string, string]]
      : []),
    ...(product.occasion ? [['Occasion', product.occasion] as [string, string]] : []),
  ];

  const notifyUrl = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
    `Hello Madhukunj, please let me know when "${product.name}" is back in stock.`,
  )}`;

  return (
    <div className="bg-[#FDF3E3]">
      <div className="mx-auto max-w-[1240px] px-4 py-6 sm:px-6 sm:py-9">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#6A5C44]">
          <a href={homeHash()} className="hover:text-[#011E50]">
            Home
          </a>
          <span className="mx-2 text-[#C69841]" aria-hidden="true">
            /
          </span>
          <a href={shopHash(primaryCollectionHandle)} className="hover:text-[#011E50]">
            {primaryCollectionLabel}
          </a>
          <span className="mx-2 text-[#C69841]" aria-hidden="true">
            /
          </span>
          <span className="font-medium text-[#011E50]">{product.name}</span>
        </nav>

        {/* Main PDP Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Gallery */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-[#E8D5B0] bg-[#FFFBF2] shadow-[0_14px_30px_-20px_rgba(1,30,80,0.22)]">
              <img
                src={product.image}
                alt={`${product.name} — ${product.subtitle}`}
                className={`aspect-square w-full ${
                  product.isCombo || product.isRefill
                    ? 'object-contain p-6 sm:p-10'
                    : 'object-cover object-center'
                }`}
              />
              {soldOut && (
                <span className="absolute left-4 top-4 rounded-full bg-[#3A4457] px-3 py-1 text-xs font-semibold tracking-[0.04em] text-[#FDF6E9] uppercase">
                  Out of Stock
                </span>
              )}
              {!soldOut && product.isCombo && (
                <span className="absolute left-4 top-4 rounded-full bg-[#C69841] px-3 py-1 text-xs font-bold tracking-[0.04em] text-[#011E50] uppercase">
                  Value Combo
                </span>
              )}
            </div>
          </div>

          {/* Purchase column */}
          <div className="flex flex-col lg:col-span-6">
            <div className="text-xs font-semibold tracking-[0.1em] text-[#8C6A2A] uppercase">
              {product.category}
              <span className="mx-1.5" aria-hidden="true">
                ·
              </span>
              {product.packFormat}
            </div>

            <h1 className="mt-2 font-editorial text-[34px] font-bold leading-tight text-[#011E50] sm:text-[42px]">
              {product.name}
            </h1>
            <p className="mt-1 text-sm font-medium text-[#4A5975]">{product.subtitle}</p>

            {/* Price */}
            <div className="mt-5 flex flex-wrap items-baseline gap-2.5">
              <span className="text-3xl font-bold tabular-nums text-[#011E50]">
                {formatINR(unitPrice)}
              </span>
              <span className="text-xs font-medium text-[#3D6E29]">
                Inclusive of all taxes
              </span>
            </div>

            {/* Description */}
            <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-[#374661] sm:text-[15px]">
              {product.description}
            </p>

            {/* Combo contents */}
            {product.isCombo && product.comboContents && (
              <div className="mt-4 rounded-xl border border-[#EAD9B8] bg-[#FFFBF2] px-4 py-3 text-xs leading-relaxed text-[#2A3954]">
                <span className="font-bold text-[#011E50]">Included in this combo:</span>{' '}
                {product.comboContents}
              </div>
            )}

            {/* Variants */}
            {product.variants.length > 1 && (
              <div className="mt-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-[0.1em] text-[#011E50] uppercase">
                    Select Pack Size
                  </span>
                  <span className="text-xs text-[#6A5C44]">{selectedVariant?.title}</span>
                </div>
                <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {product.variants.map((variant) => {
                    const active = selectedVariant?.title === variant.title;
                    return (
                      <button
                        key={variant.variantId}
                        type="button"
                        disabled={!variant.available}
                        onClick={() => setVariantTitle(variant.title)}
                        className={`relative cursor-pointer rounded-xl border px-3 py-2.5 text-center transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                          active
                            ? 'border-[#011E50] bg-[#011E50] text-[#FDF6E9]'
                            : 'border-[#D8C297] bg-[#FFFBF2] text-[#011E50] hover:bg-[#F5E7CC]'
                        }`}
                      >
                        {variant.recommended && (
                          <span className="absolute -top-2 left-1/2 -translate-x-1/2 rounded-full bg-[#C69841] px-2 py-0.5 text-[9px] font-bold tracking-[0.06em] text-[#011E50] uppercase whitespace-nowrap">
                            Popular
                          </span>
                        )}
                        <span className="block text-xs font-bold">{variant.title}</span>
                        <span
                          className={`mt-0.5 block text-xs tabular-nums ${
                            active ? 'text-[#DFBC6E]' : 'text-[#54637C]'
                          }`}
                        >
                          {formatINR(variant.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity + Add to Cart */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {!soldOut && (
                <div className="inline-flex h-12 items-center rounded-full border border-[#D8C297] bg-white px-1">
                  <button
                    type="button"
                    onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#011E50] hover:bg-[#F5E7CC]"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="min-w-[34px] text-center text-sm font-bold tabular-nums text-[#011E50]">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty((prev) => Math.min(99, prev + 1))}
                    aria-label="Increase quantity"
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#011E50] hover:bg-[#F5E7CC]"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              )}

              <button
                type="button"
                disabled={soldOut || !selectedVariant}
                onClick={() => {
                  if (!selectedVariant) return;
                  onAddToCart(product, selectedVariant.title, qty);
                }}
                className="inline-flex h-12 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#011E50] px-6 text-sm font-semibold text-[#FDF6E9] transition-colors hover:bg-[#0B2D6D] disabled:cursor-not-allowed disabled:opacity-55 whitespace-nowrap"
              >
                <ShoppingCart className="h-4 w-4" aria-hidden="true" />
                <span>
                  {soldOut
                    ? 'Currently Out of Stock'
                    : `Add to Cart · ${formatINR(unitPrice * qty)}`}
                </span>
              </button>
            </div>

            {soldOut && (
              <a
                href={notifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-full border border-[#1F9D55] bg-white px-5 py-2.5 text-sm font-semibold text-[#198346] transition-colors hover:bg-[#EEF8F1]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Ask on WhatsApp About Restock</span>
              </a>
            )}

            {/* Offer & Delivery Highlights */}
            <div className="mt-6 space-y-2 rounded-2xl border border-[#EAD9B8] bg-[#FFFBF2] p-4 text-xs text-[#2A3954]">
              <div className="flex items-center gap-2.5">
                <Truck className="h-4 w-4 shrink-0 text-[#9D6F22]" aria-hidden="true" />
                <span>
                  Free delivery above <strong>₹399</strong> · ₹100 delivery below that
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#3D6E29]" aria-hidden="true" />
                <span>
                  <strong>10% off</strong> automatically applied above ₹499
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#9D6F22]" aria-hidden="true" />
                <span>Minimum order ₹299 · Dispatched in 1–2 business days</span>
              </div>
            </div>

            {/* Specifications Table */}
            <div className="mt-7">
              <h2 className="text-xs font-bold tracking-[0.14em] text-[#8C6A2A] uppercase">
                Product Specifications
              </h2>
              <dl className="mt-3 divide-y divide-[#EAD9B8] rounded-2xl border border-[#EAD9B8] bg-[#FFFBF2]">
                {specRows.map(([label, value]) => (
                  <div
                    key={label}
                    className="flex items-center justify-between gap-4 px-4 py-2.5 text-xs sm:text-sm"
                  >
                    <dt className="text-[#5E6C84]">{label}</dt>
                    <dd className="text-right font-medium text-[#011E50]">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section aria-labelledby="related-heading" className="mt-14 border-t border-[#E8D5B0] pt-10">
            <h2
              id="related-heading"
              className="mb-6 text-center font-editorial text-[26px] font-bold text-[#011E50] sm:text-left sm:text-[30px]"
            >
              You May Also Like
            </h2>
            <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} onAddToCart={onAddToCart} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
