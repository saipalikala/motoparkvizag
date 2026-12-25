/**
 * Catalog data access — the seam between the UI and the backend.
 *
 * Products come from the API (GET /api/products). If the API is unset, down, or
 * slow, every call falls back to the local mock catalog so the site still works
 * offline. Taxonomy that the backend does not own (category labels, brand logos,
 * the curated featured product) stays as static mock metadata and is re-exported
 * here so pages have a single import.
 */
import { apiGet, apiPost } from '../lib/api.js';
import {
  products as mockProducts,
  categories,
  brands,
  featuredProduct,
} from './mock.js';

export { categories, brands, featuredProduct };

const slugify = (s) =>
  String(s || '').toLowerCase().trim().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');

/**
 * Map a backend product document to the flat shape the UI components expect.
 * The backend nests the image + sizes under variants[] and names the sale price
 * `originalPrice`; the UI wants a single `image`, `priceStrike`, and a category
 * *slug*. A mock product already matches, so this is a no-op shim for fallback.
 */
function adapt(p) {
  if (!p) return null;

  // Already in UI shape (mock) — it has a string id and a top-level image.
  const fromApi = p._id != null;
  if (!fromApi && p.image) return p;

  const image =
    p.variants?.find((v) => v.images?.length)?.images?.[0] ||
    p.image ||
    '/products/placeholder.svg';

  const badges = Array.isArray(p.badges) ? [...p.badges] : [];
  if (!badges.length) {
    if (p.newArrival) badges.push('NEW');
    if (p.trending) badges.push('TRENDING');
  }

  return {
    id: p._id || p.id,
    brand: p.brand,
    brandSlug: p.brandSlug || slugify(p.brand),
    category: p.categorySlug || slugify(p.category),
    name: p.name,
    subtitle: p.subtitle || p.specs || p.description || '',
    tagline: p.tagline || p.subtitle || p.description || '',
    price: p.price,
    priceStrike: p.originalPrice || p.priceStrike || null,
    image,
    badges,
    featured: Boolean(p.featured),
  };
}

/** All products. Falls back to the mock catalog on any API problem. */
export async function getProducts() {
  try {
    const data = await apiGet('/api/products?limit=100');
    const list = Array.isArray(data) ? data : data?.products;
    if (!list?.length) return mockProducts;
    return list.map(adapt);
  } catch (err) {
    if (import.meta.env.DEV) console.warn('[catalog] API unavailable, using mock data:', err.message);
    return mockProducts;
  }
}

/** A single product by id, plus related items — all from one product list. */
export async function getCatalog() {
  const list = await getProducts();
  return list;
}

/** Default shipping rule, mirrors backend/config/store.js when the API is down. */
const DEFAULT_SHIPPING = { freeThreshold: 2000, flatRate: 150, freeShippingEnabled: true };

/**
 * The store's shipping rule (free over a threshold, else a flat rate). This is the
 * server's authoritative commercial rule — GET /api/store-config. Falls back to the
 * same defaults the backend hard-codes.
 */
export async function getShippingConfig() {
  try {
    const cfg = await apiGet('/api/store-config');
    const s = cfg?.settings?.shipping || {};
    return {
      freeThreshold: typeof s.freeThreshold === 'number' ? s.freeThreshold : DEFAULT_SHIPPING.freeThreshold,
      flatRate: typeof s.flatRate === 'number' ? s.flatRate : DEFAULT_SHIPPING.flatRate,
      freeShippingEnabled: s.freeShippingEnabled !== false,
    };
  } catch {
    return DEFAULT_SHIPPING;
  }
}

/**
 * Place an order against the backend (POST /api/orders). The backend verifies a
 * real Razorpay payment before it will save an order, so without payment details
 * it responds 400 "Payment details are missing" — that is the expected stopping
 * point until Razorpay test keys are configured, not a bug. Returns the raw
 * { ok, status, data } so the checkout can present the outcome honestly.
 */
export async function submitOrder({ items, shippingAddress, paymentMethod = 'razorpay' }) {
  const payload = {
    paymentMethod,
    shippingAddress,
    items: items.map((it) => ({
      product: it.product.id,
      quantity: it.qty,
      selectedSize: it.size || undefined,
      selectedColor: it.color || undefined,
    })),
  };
  return apiPost('/api/orders', payload);
}

/** Category options for the Store filter rail — real categories from the API,
 *  falling back to the mock taxonomy. Shape matches mock: { slug, title }. */
export async function getCategories() {
  try {
    const data = await apiGet('/api/categories');
    const list = Array.isArray(data) ? data : data?.categories;
    if (!list?.length) return categories;
    return list
      .filter((c) => c?.slug && c?.name)
      .map((c) => ({ slug: c.slug, title: c.name }));
  } catch {
    return categories;
  }
}

/** Brand options for the Store filter rail — distinct brands from the API's
 *  filter endpoint, falling back to the mock brands. Shape: { slug, name }. */
export async function getBrands() {
  try {
    const data = await apiGet('/api/products/filters');
    const names = Array.isArray(data?.brands) ? data.brands : [];
    if (!names.length) return brands;
    const seen = new Set();
    const out = [];
    for (const name of names) {
      const slug = slugify(name);
      if (!slug || seen.has(slug)) continue;
      seen.add(slug);
      out.push({ slug, name });
    }
    return out.length ? out : brands;
  } catch {
    return brands;
  }
}

/**
 * Ask MotoBuddy (POST /api/ai/chat). Returns { ok, reply, products, sessionId }.
 * The backend's AI can be unconfigured/rate-limited/erroring, so callers must
 * handle ok=false and show a graceful message rather than a hard failure.
 */
export async function askMotoBuddy(message, sessionId) {
  try {
    const res = await apiPost('/api/ai/chat', { message, sessionId }, { timeout: 45000 });
    if (!res.ok) {
      return { ok: false, status: res.status, reply: res.data?.error || null, sessionId };
    }
    const d = res.data || {};
    const products = (d.products || []).map((p) => ({
      id: p._id || p.id,
      name: p.name,
      brand: p.brand,
      price: p.price,
      image:
        p.image ||
        p.variants?.find((v) => v.images?.length)?.images?.[0] ||
        '/products/placeholder.svg',
    }));
    return { ok: true, reply: d.reply || '', products, sessionId: d.sessionId || sessionId };
  } catch {
    return { ok: false, status: 0, reply: null, sessionId };
  }
}
