import { useEffect, useState } from 'react';
import { POLICY_ORDER, type PolicySlug } from '../data/site';

export type Route =
  | { name: 'home' }
  | { name: 'shop'; collection: string; query: string }
  | { name: 'product'; handle: string }
  | { name: 'about' }
  | { name: 'contact' }
  | { name: 'policy'; slug: PolicySlug }
  | { name: 'not-found'; path: string };

/**
 * Hash router so every URL works cleanly on static hosts (including GitHub
 * Pages under Vite's `/Madhukunj/` base) with zero server rewrites.
 *
 *   #/                        home
 *   #/shop                    all 107 products (paginated + filtered)
 *   #/shop?q=rose             shop pre-filtered by search query
 *   #/shop/nature             collection view
 *   #/shop/combo-packs        combo packs view
 *   #/shop/refill-packs       refill packs view
 *   #/products/mogra          product detail page
 *   #/about                   brand heritage & awards
 *   #/contact                 contact & wholesale enquiries
 *   #/policies/<slug>         shipping / refund / privacy / terms
 */
export function parseHash(hash: string): Route {
  const raw = (hash || '').replace(/^#/, '');
  const [pathPart, queryPart = ''] = raw.split('?');
  const params = new URLSearchParams(queryPart);
  let path = pathPart || '/';
  if (!path.startsWith('/')) path = `/${path}`;
  path = path.replace(/\/+$/, '') || '/';

  let segs: string[];
  try {
    segs = path.split('/').filter(Boolean).map(decodeURIComponent);
  } catch {
    segs = path.split('/').filter(Boolean);
  }

  if (segs.length === 0) return { name: 'home' };

  if (segs[0] === 'shop') {
    return {
      name: 'shop',
      collection: segs[1] || params.get('collection') || 'all',
      query: params.get('q') || '',
    };
  }
  if (segs[0] === 'collections') {
    return {
      name: 'shop',
      collection: segs[1] || 'all',
      query: params.get('q') || '',
    };
  }
  if (segs[0] === 'products' && segs[1]) {
    return { name: 'product', handle: segs[1] };
  }
  if (segs[0] === 'about' || (segs[0] === 'pages' && segs[1] === 'about-us')) {
    return { name: 'about' };
  }
  if (segs[0] === 'contact' || (segs[0] === 'pages' && (segs[1] === 'contact' || segs[1] === 'support'))) {
    return { name: 'contact' };
  }
  if (segs[0] === 'policies' && segs[1]) {
    const slug = segs[1].toLowerCase();
    if ((POLICY_ORDER as string[]).includes(slug)) {
      return { name: 'policy', slug: slug as PolicySlug };
    }
    return { name: 'not-found', path };
  }

  return { name: 'not-found', path };
}

export const homeHash = (): string => '#/';

export function shopHash(collection = 'all', query = ''): string {
  const base =
    collection && collection !== 'all'
      ? `#/shop/${encodeURIComponent(collection)}`
      : '#/shop';
  const trimmed = query.trim();
  return trimmed ? `${base}?q=${encodeURIComponent(trimmed)}` : base;
}

export const productHash = (handle: string): string =>
  `#/products/${encodeURIComponent(handle)}`;

export const aboutHash = (): string => '#/about';
export const contactHash = (): string => '#/contact';
export const policyHash = (slug: PolicySlug): string => `#/policies/${slug}`;

export function navigate(hash: string): void {
  const target = hash.startsWith('#') ? hash : `#${hash}`;
  if (window.location.hash === target) {
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  } else {
    window.location.hash = target;
  }
}

export function routeKey(route: Route): string {
  switch (route.name) {
    case 'home':
      return 'home';
    case 'shop':
      return `shop:${route.collection}:${route.query}`;
    case 'product':
      return `product:${route.handle}`;
    case 'about':
      return 'about';
    case 'contact':
      return 'contact';
    case 'policy':
      return `policy:${route.slug}`;
    default:
      return `not-found:${route.path}`;
  }
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash));
  useEffect(() => {
    const onChange = () => setRoute(parseHash(window.location.hash));
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}
