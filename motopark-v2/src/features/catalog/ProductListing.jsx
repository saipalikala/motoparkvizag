import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ChevronRight, SlidersHorizontal } from 'lucide-react';
import ProductGrid from '@/components/commerce/ProductGrid.jsx';
import Button from '@/components/ui/Button.jsx';
import FilterPanel from '@/components/commerce/FilterPanel.jsx';
import { getProducts, getProductFilters } from '@/services/products.js';
import styles from './ProductListing.module.css';

const PAGE_SIZE = 12;
const SORTS = [
  { value: '', label: 'Newest' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
];

/**
 * ProductListing — shared filtered-catalogue view behind StorePage, CategoryPage,
 * BrandPage, SearchPage, and Bike pages. All filter/sort/page state lives in the URL.
 */
export default function ProductListing({
  eyebrow,
  title,
  seoTitle,
  seoDescription,
  canonical,
  category,
  search,
  brand: lockedBrand,
  bike,
  bikeMake,
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [data, setData] = useState({ products: [], total: 0, page: 1, pages: 0 });
  const [facets, setFacets] = useState({ brands: [], sizes: [], colors: [], priceRange: { min: 0, max: 0 } });
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  // URL-derived filter state (also respects ?category= for cross-links like SimilarProducts)
  const sort = searchParams.get('sort') || '';
  const page = Number(searchParams.get('page')) || 1;
  const urlCategory = searchParams.get('category') || '';
  const activeCategory = category || urlCategory || undefined;
  const urlBrand = searchParams.get('brand') || '';
  const brandParam = lockedBrand || urlBrand;
  const selectedBrands = useMemo(
    () => (lockedBrand ? [] : urlBrand ? urlBrand.split(',').filter(Boolean) : []),
    [lockedBrand, urlBrand],
  );
  const urlSize = searchParams.get('size') || '';
  const selectedSizes = useMemo(
    () => (urlSize ? urlSize.split(',').filter(Boolean) : []),
    [urlSize],
  );
  const urlColor = searchParams.get('color') || '';
  const selectedColors = useMemo(
    () => (urlColor ? urlColor.split(',').filter(Boolean) : []),
    [urlColor],
  );
  const minPrice = searchParams.get('min') || '';
  const maxPrice = searchParams.get('max') || '';
  const urlFlags = searchParams.get('flags') || '';
  const activeFlags = useMemo(
    () => (urlFlags ? urlFlags.split(',').filter(Boolean) : []),
    [urlFlags],
  );
  const inStockOnly = searchParams.get('inStock') === '1';

  const hasFilters = Boolean(
    (!category && urlCategory) ||
      (!lockedBrand && urlBrand) ||
      urlSize ||
      urlColor ||
      minPrice ||
      maxPrice ||
      urlFlags ||
      inStockOnly,
  );

  // Draft price inputs: synced with URL, applied cleanly on Submit or Mobile Apply
  const [draftMin, setDraftMin] = useState(minPrice);
  const [draftMax, setDraftMax] = useState(maxPrice);

  useEffect(() => {
    setDraftMin(minPrice);
    setDraftMax(maxPrice);
  }, [minPrice, maxPrice]);

  useEffect(() => {
    if (!showFilters) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setShowFilters(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [showFilters]);

  useEffect(() => {
    let alive = true;
    getProductFilters(activeCategory)
      .then((f) => alive && setFacets(f))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [activeCategory]);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    getProducts({
      page,
      limit: PAGE_SIZE,
      sort,
      brand: brandParam,
      size: urlSize,
      color: urlColor,
      minPrice,
      maxPrice,
      category: activeCategory,
      search,
      bike,
      bikeMake,
      flags: urlFlags,
    })
      .then((d) => alive && setData(d))
      .catch(() => alive && setData({ products: [], total: 0, page: 1, pages: 0 }))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, [page, sort, brandParam, urlSize, urlColor, minPrice, maxPrice, activeCategory, search, bike, bikeMake, urlFlags]);

  const patch = (updates) => {
    const next = new URLSearchParams(searchParams);
    for (const [k, v] of Object.entries(updates)) {
      if (v === '' || v == null) next.delete(k);
      else next.set(k, v);
    }
    if (!('page' in updates)) next.delete('page');
    setSearchParams(next, { replace: false });
    if ('page' in updates) window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleCsvParam = (key, currentList, value) => {
    const set = new Set(currentList);
    if (set.has(value)) set.delete(value);
    else set.add(value);
    patch({ [key]: [...set].join(',') });
  };

  const toggleBrand = (b) => toggleCsvParam('brand', selectedBrands, b);
  const toggleSize = (s) => toggleCsvParam('size', selectedSizes, s);
  const toggleColor = (c) => toggleCsvParam('color', selectedColors, c);
  const toggleFlag = (id) => toggleCsvParam('flags', activeFlags, id);
  const toggleInStock = () => patch({ inStock: inStockOnly ? '' : '1' });
  const clearUrlCategory = () => patch({ category: '' });

  const applyPriceFilter = () => {
    patch({ min: draftMin.trim(), max: draftMax.trim() });
  };

  const clearAll = () => {
    const next = new URLSearchParams(searchParams);
    ['brand', 'size', 'color', 'min', 'max', 'page', 'flags', 'inStock', ...(category ? [] : ['category'])].forEach(
      (k) => next.delete(k),
    );
    setSearchParams(next);
    setDraftMin('');
    setDraftMax('');
  };

  const activeFilterCount =
    selectedBrands.length +
    selectedSizes.length +
    selectedColors.length +
    (minPrice ? 1 : 0) +
    (maxPrice ? 1 : 0) +
    activeFlags.length +
    (!category && urlCategory ? 1 : 0) +
    (inStockOnly ? 1 : 0);

  const visibleProducts = inStockOnly
    ? data.products.filter((p) => p.inStock !== false)
    : data.products;
  const count = inStockOnly ? visibleProducts.length : data.total;
  const resolvedTitle = !category && urlCategory ? urlCategory : title;

  return (
    <div className="container section">
      <Helmet>
        <title>{seoTitle}</title>
        {seoDescription && <meta name="description" content={seoDescription} />}
        {canonical && <link rel="canonical" href={canonical} />}
      </Helmet>

      <nav className={styles.breadcrumb} aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <ChevronRight size={13} strokeWidth={2} aria-hidden="true" />
        <Link to="/store">Store</Link>
        {eyebrow && eyebrow.toLowerCase() !== 'store' && (
          <>
            <ChevronRight size={13} strokeWidth={2} aria-hidden="true" />
            <span>{eyebrow}</span>
          </>
        )}
        <ChevronRight size={13} strokeWidth={2} aria-hidden="true" />
        <span className={styles.crumbCurrent}>{resolvedTitle}</span>
      </nav>

      <header className={styles.head}>
        <div className={styles.headText}>
          {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
          <h1 className={styles.title}>{resolvedTitle}</h1>
          <p className={styles.count}>
            {loading ? 'Loading catalog…' : `${count} Item${count === 1 ? '' : 's'} Found`}
          </p>
        </div>

        <label className={styles.sort}>
          <span className={styles.sortLabel}>Sort by</span>
          <select value={sort} onChange={(e) => patch({ sort: e.target.value })}>
            {SORTS.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
      </header>

      {/* Dribbble Quick Command Bar */}
      <div className={styles.commandBar} role="region" aria-label="Quick filters">
        <button
          type="button"
          className={`${styles.cmdPill} ${!activeFlags.length && !inStockOnly ? styles.cmdPillActive : ''}`}
          onClick={() => patch({ flags: '', inStock: '' })}
        >
          All Gear
        </button>
        {[
          { id: 'trending', label: 'Trending' },
          { id: 'featured', label: 'Best Seller' },
          { id: 'newArrival', label: 'New Arrival' },
        ].map((item) => {
          const active = activeFlags.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              className={`${styles.cmdPill} ${active ? styles.cmdPillActive : ''}`}
              onClick={() => toggleFlag(item.id)}
              aria-pressed={active}
            >
              {item.label}
            </button>
          );
        })}
        <button
          type="button"
          className={`${styles.cmdPill} ${inStockOnly ? styles.cmdPillActive : ''}`}
          onClick={toggleInStock}
          aria-pressed={inStockOnly}
        >
          In Stock Only
        </button>
      </div>

      <div className={styles.layout}>
        {showFilters && (
          <div
            className={styles.backdrop}
            onClick={() => setShowFilters(false)}
            aria-hidden="true"
          />
        )}

        <div
          id="filter-drawer"
          className={`${styles.filtersWrapper} ${showFilters ? styles.filtersOpen : ''}`}
        >
          <FilterPanel
            facets={facets}
            selectedBrands={selectedBrands}
            lockedBrand={lockedBrand}
            toggleBrand={toggleBrand}
            selectedSizes={selectedSizes}
            toggleSize={toggleSize}
            selectedColors={selectedColors}
            toggleColor={toggleColor}
            urlCategory={!category ? urlCategory : ''}
            clearUrlCategory={clearUrlCategory}
            activeFlags={activeFlags}
            toggleFlag={toggleFlag}
            inStockOnly={inStockOnly}
            toggleInStock={toggleInStock}
            draftMin={draftMin}
            setDraftMin={setDraftMin}
            draftMax={draftMax}
            setDraftMax={setDraftMax}
            applyPriceFilter={applyPriceFilter}
            clearAll={clearAll}
            activeFilterCount={activeFilterCount}
            hasFilters={hasFilters}
            onClose={() => setShowFilters(false)}
            isMobile={showFilters}
          />
        </div>

        <div className={styles.results}>
          <div className={styles.mobileToolbar}>
            <Button
              variant="outline"
              size="sm"
              className={styles.filterToggle}
              onClick={() => setShowFilters(true)}
              aria-expanded={showFilters}
              aria-controls="filter-drawer"
            >
              <SlidersHorizontal size={16} strokeWidth={1.8} aria-hidden="true" />
              Filters
              {activeFilterCount > 0 && <span className={styles.badgeCount}>{activeFilterCount}</span>}
            </Button>

            <label className={styles.mobileSort}>
              <span className="visually-hidden">Sort by</span>
              <select value={sort} onChange={(e) => patch({ sort: e.target.value })}>
                {SORTS.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {!loading && count === 0 ? (
            <div className={styles.empty}>
              <p>No products match these filters.</p>
              {hasFilters && (
                <Button variant="outline" size="sm" onClick={clearAll}>
                  Clear filters
                </Button>
              )}
            </div>
          ) : (
            <ProductGrid products={visibleProducts} loading={loading} count={PAGE_SIZE} />
          )}

          {data.pages > 1 && (
            <nav className={styles.pager} aria-label="Pagination">
              <Button
                variant="outline"
                size="sm"
                disabled={page <= 1}
                onClick={() => patch({ page: String(page - 1) })}
              >
                Previous
              </Button>
              <span className={styles.pageInfo}>
                Page {page} of {data.pages}
              </span>
              <Button
                variant="outline"
                size="sm"
                disabled={page >= data.pages}
                onClick={() => patch({ page: String(page + 1) })}
              >
                Next
              </Button>
            </nav>
          )}
        </div>
      </div>
    </div>
  );
}
