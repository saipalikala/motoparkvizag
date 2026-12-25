/**
 * Catalog data access — the seam between the UI and the backend.
 *
 * Products come from the API (GET /api/products). If the API is unset, down, or
 * slow, every call falls back to the local mock catalog so the site still works
 * offline. Taxonomy that the backend does not own (category labels, brand logos,
 * the curated featured product) stays as static mock metadata and is re-exported
 * here so pages have a single import.
 */
import { apiGet } from '../lib/api.js';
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
    price: p.price,
    priceStrike: p.originalPrice || p.priceStrike || null,
    image,
    badges,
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
