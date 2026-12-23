import SectionHeader from '@/components/commerce/SectionHeader.jsx';
import ProductGrid from '@/components/commerce/ProductGrid.jsx';

export default function Bestsellers({ products = [], loading = false }) {
  if (!loading && products.length === 0) return null;

  return (
    <section
      style={{ background: 'var(--bg-section-alt)', borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)' }}
      aria-labelledby="best-title"
    >
      <div className="container section">
        <SectionHeader
          id="best-title"
          eyebrow="Rider's Choice"
          title="Best Sellers"
          action={{ label: 'See All', href: '/store' }}
        />
        <ProductGrid products={products} loading={loading} count={8} />
      </div>
    </section>
  );
}
