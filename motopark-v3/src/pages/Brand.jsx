import { useParams, Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import PageHeader from '../components/layout/PageHeader.jsx';
import ProductCard from '../components/commerce/ProductCard.jsx';
import Reveal from '../components/motion/Reveal.jsx';
import { brands, products } from '../data/mock.js';

export default function Brand() {
  const { slug } = useParams();
  const brand = brands.find((b) => b.slug === slug);
  const list = products.filter((p) => p.brandSlug === slug);

  if (!brand) {
    return (
      <section style={{ padding: 'calc(var(--sp-11) + var(--sp-7)) 0 var(--sp-11)' }}>
        <div className="container" style={{ display: 'grid', gap: 'var(--sp-5)' }}>
          <div className="caption" style={{ color: 'var(--accent)' }}>Brand not found</div>
          <h1 style={{ fontSize: 'var(--fs-display-l)', letterSpacing: 'var(--tr-display-l)' }}>
            That brand isn&rsquo;t on our shelves.
          </h1>
          <Link to="/brands" className="btn btn-primary" style={{ width: 'fit-content' }}>
            All brands <ArrowUpRight size={18} strokeWidth={1.5} />
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <PageHeader eyebrow="Brand" title={brand.name} lead={`Everything we stock from ${brand.name} — direct-sourced, authenticity guaranteed.`} />
      <section style={{ padding: 'var(--sp-8) 0 var(--sp-11)' }}>
        <div className="container">
          {list.length === 0 ? (
            <div style={{ color: 'var(--fg-muted)' }}>No {brand.name} products in stock right now.</div>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
                gap: 'var(--sp-6)',
              }}
            >
              {list.map((p, i) => (
                <Reveal key={p.id} delay={i * 0.04}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
