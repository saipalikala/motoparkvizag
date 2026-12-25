import { useState, useMemo, useEffect } from 'react';
import PageHeader from '../components/layout/PageHeader.jsx';
import ProductCard from '../components/commerce/ProductCard.jsx';
import Reveal from '../components/motion/Reveal.jsx';
import { products as initialProducts, categories as mockCats, brands as mockBrands } from '../data/mock.js';
import { getProducts, getCategories, getBrands } from '../data/catalog.js';

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'name', label: 'Name: A→Z' },
];

export default function Store() {
  const [cats, setCats] = useState(new Set());
  const [bnds, setBnds] = useState(new Set());
  const [sort, setSort] = useState('featured');

  // Paint instantly with the bundled catalog, then swap in live API data.
  // getProducts() returns this same mock list if the backend is unreachable.
  const [products, setProducts] = useState(initialProducts);
  // Filter options come from the API too, so they match the real catalog.
  const [catOpts, setCatOpts] = useState(mockCats);
  const [brandOpts, setBrandOpts] = useState(mockBrands);
  useEffect(() => {
    let on = true;
    getProducts().then((p) => on && setProducts(p));
    getCategories().then((c) => on && setCatOpts(c));
    getBrands().then((b) => on && setBrandOpts(b));
    return () => { on = false; };
  }, []);

  const toggle = (set, key, setter) => {
    const copy = new Set(set);
    copy.has(key) ? copy.delete(key) : copy.add(key);
    setter(copy);
  };

  const visible = useMemo(() => {
    let list = [...products];
    if (cats.size) list = list.filter((p) => cats.has(p.category));
    if (bnds.size) list = list.filter((p) => bnds.has(p.brandSlug));
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [products, cats, bnds, sort]);

  return (
    <>
      <PageHeader
        eyebrow="Shop · All gear"
        title="Every piece we stand behind."
        lead="Helmets, riding gear, luggage and parts. Filter by category or brand — all sourced direct, no fakes, ever."
      />

      <section className="mp-section" style={{ padding: 'var(--sp-8) 0 var(--sp-11)' }}>
        <div className="container mp-store">
          {/* ---- Filter rail ---- */}
          <aside
            className="mp-side-sticky"
            style={{
              display: 'grid',
              gap: 'var(--sp-7)',
            }}
          >
            <FilterGroup
              label="Category"
              options={catOpts.map((c) => ({ key: c.slug, label: c.title }))}
              selected={cats}
              onToggle={(k) => toggle(cats, k, setCats)}
            />
            <FilterGroup
              label="Brand"
              options={brandOpts.map((b) => ({ key: b.slug, label: b.name }))}
              selected={bnds}
              onToggle={(k) => toggle(bnds, k, setBnds)}
            />
            {(cats.size > 0 || bnds.size > 0) && (
              <button
                className="caption"
                onClick={() => {
                  setCats(new Set());
                  setBnds(new Set());
                }}
                style={{ color: 'var(--accent)', textAlign: 'left' }}
              >
                Clear all
              </button>
            )}
          </aside>

          {/* ---- Grid ---- */}
          <div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                marginBottom: 'var(--sp-6)',
                paddingBottom: 'var(--sp-4)',
                borderBottom: '1px solid var(--border)',
                gap: 'var(--sp-3)',
                flexWrap: 'wrap',
              }}
            >
              <div className="caption">
                {visible.length} {visible.length === 1 ? 'product' : 'products'}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--sp-3)' }}>
                <span className="caption" style={{ color: 'var(--fg-dim)' }}>Sort</span>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  style={{
                    background: 'transparent',
                    color: 'var(--fg)',
                    border: '1px solid var(--border-strong)',
                    padding: '6px var(--sp-3)',
                    borderRadius: '999px',
                    fontFamily: 'inherit',
                    fontSize: 'var(--fs-caption)',
                    letterSpacing: 'var(--tr-caption)',
                  }}
                >
                  {sortOptions.map((o) => (
                    <option key={o.value} value={o.value} style={{ background: 'var(--bg)' }}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {visible.length === 0 ? (
              <EmptyState onReset={() => { setCats(new Set()); setBnds(new Set()); }} />
            ) : (
              <div
                className="mp-product-grid"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
                  gap: 'var(--sp-6)',
                }}
              >
                {visible.map((p, i) => (
                  <Reveal key={p.id} delay={Math.min(i * 0.04, 0.4)}>
                    <ProductCard product={p} />
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

function FilterGroup({ label, options, selected, onToggle }) {
  return (
    <div>
      <div className="caption" style={{ marginBottom: 'var(--sp-4)' }}>{label}</div>
      <div style={{ display: 'flex', gap: 'var(--sp-2)', flexWrap: 'wrap' }}>
        {options.map((o) => {
          const active = selected.has(o.key);
          return (
            <button
              key={o.key}
              onClick={() => onToggle(o.key)}
              style={{
                padding: '8px var(--sp-4)',
                border: '1px solid',
                borderColor: active ? 'var(--accent)' : 'var(--border)',
                background: active ? 'rgba(255, 75, 31, 0.08)' : 'transparent',
                color: active ? 'var(--fg)' : 'var(--fg-muted)',
                borderRadius: '999px',
                fontSize: 'var(--fs-caption)',
                letterSpacing: 'var(--tr-caption)',
                textTransform: 'uppercase',
                fontWeight: 500,
                transition: 'all var(--dur-fast) var(--ease-out)',
              }}
            >
              {o.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function EmptyState({ onReset }) {
  return (
    <div
      style={{
        padding: 'var(--sp-10) var(--sp-5)',
        textAlign: 'center',
        border: '1px solid var(--border)',
        borderRadius: '2px',
        display: 'grid',
        gap: 'var(--sp-4)',
        justifyItems: 'center',
      }}
    >
      <div
        style={{
          fontSize: 'var(--fs-display-m)',
          letterSpacing: 'var(--tr-display-m)',
          fontWeight: 500,
        }}
      >
        Nothing matches that combination.
      </div>
      <div style={{ color: 'var(--fg-muted)', maxWidth: '40ch' }}>
        Try clearing a filter or pick a different brand.
      </div>
      <button className="btn btn-ghost" onClick={onReset}>Clear all filters</button>
    </div>
  );
}
