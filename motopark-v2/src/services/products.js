/**
 * services/products.js — the ONLY caller of lib/api for product data.
 * Adapts the V1 Express product contract into clean UI shapes for cards,
 * listings, filters, search, and PDP.
 */
import { api } from '@/lib/api.js';
import { cached } from '@/lib/apiCache.js';

function primaryImage(variants) {
  for (const v of variants || []) {
    const img = (v.images || [])[0];
    if (img) return img;
  }
  return null;
}

function anyInStock(variants) {
  for (const v of variants || []) {
    for (const s of v.sizes || []) {
      if (s?.stock > 0) return true;
    }
  }
  return false;
}

function deriveBadge(p) {
  if (p?.badge) return p.badge;
  if (p?.featured) return 'Best Seller';
  if (p?.trending) return 'Trending';
  if (p?.newArrival) return 'New';
  return null;
}

function allImages(variants) {
  const list = [];
  for (const v of variants || []) {
    for (const img of v.images || []) {
      if (img && !list.includes(img)) list.push(img);
    }
  }
  return list;
}

/** Raw V1 product doc -> UI-ready card shape (preserves variant swatches/sizes for Quick Add). */
export function toProductCard(p) {
  if (!p) return null;
  const primary = primaryImage(p.variants);
  const derivedImages = allImages(p.variants);
  const images = derivedImages.length > 0 ? derivedImages : primary ? [primary] : [];

  const variants = (p.variants || []).map((v) => ({
    color: v.color || null,
    colorName: v.colorName || v.color || 'Default',
    image: (v.images || [])[0] || null,
    sizes: (v.sizes || []).map((s) => ({ size: s.size, stock: s.stock ?? 0 })),
  }));

  return {
    id: String(p._id),
    name: p.name,
    brand: p.brand,
    category: p.category,
    priceINR: p.price,
    mrpINR: p.originalPrice && p.originalPrice > p.price ? p.originalPrice : null,
    image: primary,
    images: p.images && Array.isArray(p.images) && p.images.length > 0 ? p.images : images,
    variants,
    url: `/products/${String(p._id)}`,
    inStock: anyInStock(p.variants),
    badge: deriveBadge(p),
    description: p.description || '',
  };
}

const mapList = (arr) => (Array.isArray(arr) ? arr.map(toProductCard).filter(Boolean) : []);

export async function getHomepage() {
  return cached('homepage:data', async () => {
    const { data } = await api.get('/home-data');
    return {
      featured: mapList(data?.featured),
      trending: mapList(data?.trending),
      newArrivals: mapList(data?.newArrivals),
    };
  });
}

export async function getProducts(params = {}) {
  const query = Object.fromEntries(
    Object.entries(params).filter(([, v]) => v !== '' && v != null),
  );
  const { data } = await api.get('/products', { params: query });
  return {
    products: mapList(data?.products),
    total: data?.total ?? 0,
    page: data?.page ?? 1,
    pages: data?.pages ?? 0,
  };
}

export async function getProduct(id) {
  let p;
  try {
    ({ data: p } = await api.get(`/products/${id}`));
  } catch {
    return null;
  }
  if (!p?._id) return null;

  const variants = (p.variants || []).map((v) => ({
    color: v.color || null,
    colorName: v.colorName || v.color || 'Default',
    images: Array.isArray(v.images) ? v.images : [],
    sizes: (v.sizes || []).map((s) => ({ size: s.size, stock: s.stock ?? 0 })),
  }));

  return {
    id: String(p._id),
    name: p.name,
    brand: p.brand,
    category: p.category,
    priceINR: p.price,
    mrpINR: p.originalPrice && p.originalPrice > p.price ? p.originalPrice : null,
    description: p.description || '',
    specs: p.specs || '',
    care: p.care || '',
    variants,
    inStock: anyInStock(p.variants),
    badge: deriveBadge(p),
    url: `/products/${String(p._id)}`,
  };
}

export async function aiSearch(query, { limit = 12, maxPrice } = {}) {
  const { data } = await api.post('/ai/search', {
    query,
    limit,
    ...(typeof maxPrice === 'number' ? { maxPrice } : {}),
  });
  return mapList(data?.results);
}

/** Facet options for the PLP sidebar: { brands[], sizes[], colors[], priceRange:{min,max} }. */
export async function getProductFilters(category) {
  const { data } = await api.get('/products/filters', {
    params: category ? { category } : {},
  });
  return {
    brands: Array.isArray(data?.brands) ? data.brands.filter(Boolean) : [],
    sizes: Array.isArray(data?.sizes) ? data.sizes.filter(Boolean) : [],
    colors: Array.isArray(data?.colors) ? data.colors.filter(Boolean) : [],
    priceRange: data?.priceRange ?? { min: 0, max: 0 },
  };
}
