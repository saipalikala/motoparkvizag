import SectionHeader from '@/components/commerce/SectionHeader.jsx';
import ProductGrid from '@/components/commerce/ProductGrid.jsx';

export default function NewArrivals({ products = [], loading = false }) {
  if (!loading && products.length === 0) return null;

  return (
    <section style={{ background: 'var(--bg-page)' }} aria-labelledby="new-title">
      <div className="container section">
        <SectionHeader
          id="new-title"
          eyebrow="Just Landed"
          title="New Arrivals"
          action={{ label: 'See All', href: '/store' }}
        />
        <ProductGrid products={products} loading={loading} count={8} />
      </div>
    </section>
  );
}
