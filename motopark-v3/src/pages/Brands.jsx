import { Link } from 'react-router-dom';
import PageHeader from '../components/layout/PageHeader.jsx';
import Reveal from '../components/motion/Reveal.jsx';
import { brands } from '../data/mock.js';

export default function Brands() {
  return (
    <>
      <PageHeader
        eyebrow="All brands"
        title="25+ brands. One standard."
        lead="Every brand we stock is sourced direct from the manufacturer or an authorised distributor. No greys, no fakes."
      />
      <section style={{ padding: 'var(--sp-7) 0 var(--sp-11)' }}>
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            borderTop: '1px solid var(--border)',
          }}
        >
          {brands.map((b, i) => (
            <Reveal key={b.slug} delay={Math.min(i * 0.04, 0.3)}>
              <Link
                to={`/brand/${b.slug}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: 'var(--sp-7) var(--sp-5)',
                  borderBottom: '1px solid var(--border)',
                  fontSize: 'var(--fs-display-m)',
                  fontWeight: 500,
                  letterSpacing: 'var(--tr-display-m)',
                  color: 'var(--fg)',
                }}
              >
                {b.name}
                <span style={{ color: 'var(--fg-dim)', fontSize: 'var(--fs-caption)', letterSpacing: 'var(--tr-caption)', textTransform: 'uppercase' }}>
                  View →
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
