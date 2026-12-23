import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import PageHeader from '../components/layout/PageHeader.jsx';
import Reveal from '../components/motion/Reveal.jsx';
import { categories } from '../data/mock.js';

export default function Collections() {
  return (
    <>
      <PageHeader
        eyebrow="Collections"
        title="Built around how you ride."
        lead="Hand-picked selections — the city commute, the weekend escape, the cross-country haul."
      />
      <section style={{ padding: 'var(--sp-8) 0 var(--sp-11)' }}>
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 'var(--sp-6)',
          }}
        >
          {categories.map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.05}>
              <Link
                to={`/category/${c.slug}`}
                style={{
                  display: 'grid',
                  gap: 'var(--sp-4)',
                  padding: 'var(--sp-5)',
                  border: '1px solid var(--border)',
                  borderRadius: '2px',
                  color: 'var(--fg)',
                  transition: 'border-color var(--dur-med) var(--ease-out)',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--border-strong)')}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
              >
                <div style={{ aspectRatio: '16 / 10', overflow: 'hidden', borderRadius: '2px' }}>
                  <img src={c.image} alt={c.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} loading="lazy" />
                </div>
                <div className="caption" style={{ color: 'var(--accent)' }}>{c.title}</div>
                <div style={{ fontSize: 'var(--fs-heading)', fontWeight: 500, letterSpacing: 'var(--tr-heading)' }}>
                  {c.tagline}
                </div>
                <div style={{ color: 'var(--fg-muted)' }}>{c.description}</div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--sp-2)', color: 'var(--accent)' }} className="caption">
                  Shop <ArrowUpRight size={14} strokeWidth={1.5} />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
