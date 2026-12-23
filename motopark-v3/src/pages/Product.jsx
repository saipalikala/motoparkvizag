import { useParams, Link } from 'react-router-dom';
import { ArrowUpRight, Check, ShieldCheck, Truck } from 'lucide-react';
import Reveal from '../components/motion/Reveal.jsx';
import ProductCard from '../components/commerce/ProductCard.jsx';
import { products } from '../data/mock.js';
import { formatPrice } from '../lib/format.js';

export default function Product() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <section style={{ padding: 'calc(var(--sp-11) + var(--sp-7)) 0 var(--sp-11)' }}>
        <div className="container" style={{ display: 'grid', gap: 'var(--sp-5)' }}>
          <div className="caption" style={{ color: 'var(--accent)' }}>404</div>
          <h1 style={{ fontSize: 'var(--fs-display-l)', letterSpacing: 'var(--tr-display-l)' }}>
            That product has left the shelf.
          </h1>
          <Link to="/store" className="btn btn-primary" style={{ width: 'fit-content' }}>
            Back to the store <ArrowUpRight size={18} strokeWidth={1.5} />
          </Link>
        </div>
      </section>
    );
  }

  const related = products.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 3);

  return (
    <>
      <section
        style={{
          padding: 'calc(var(--sp-11) + var(--sp-7)) 0 var(--sp-11)',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.1fr) minmax(0, 1fr)',
            gap: 'var(--sp-8)',
            alignItems: 'start',
          }}
        >
          <Reveal>
            <div
              style={{
                aspectRatio: '1 / 1',
                borderRadius: '2px',
                overflow: 'hidden',
                background: 'var(--bg-elev)',
              }}
            >
              <img
                src={product.image}
                alt={product.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          </Reveal>

          <div style={{ display: 'grid', gap: 'var(--sp-5)', position: 'sticky', top: 'var(--sp-8)' }}>
            <Reveal>
              <div className="caption" style={{ color: 'var(--accent)' }}>{product.brand}</div>
            </Reveal>
            <Reveal delay={0.05}>
              <h1
                style={{
                  fontSize: 'var(--fs-display-l)',
                  letterSpacing: 'var(--tr-display-l)',
                  lineHeight: 0.95,
                }}
              >
                {product.name}
              </h1>
            </Reveal>
            {product.subtitle ? (
              <Reveal delay={0.1}>
                <p style={{ color: 'var(--fg-muted)', fontSize: 'var(--fs-body-l)' }}>
                  {product.subtitle}
                </p>
              </Reveal>
            ) : null}

            <Reveal delay={0.15}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: 'var(--sp-4)',
                  paddingBlock: 'var(--sp-4)',
                  borderTop: '1px solid var(--border)',
                  borderBottom: '1px solid var(--border)',
                }}
              >
                <span
                  style={{
                    fontSize: 'var(--fs-display-m)',
                    fontWeight: 500,
                    letterSpacing: 'var(--tr-display-m)',
                  }}
                >
                  {formatPrice(product.price)}
                </span>
                {product.priceStrike ? (
                  <span
                    style={{
                      color: 'var(--fg-dim)',
                      textDecoration: 'line-through',
                      fontSize: 'var(--fs-body-l)',
                    }}
                  >
                    {formatPrice(product.priceStrike)}
                  </span>
                ) : null}
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div style={{ display: 'grid', gap: 'var(--sp-3)' }}>
                <div className="caption">Size</div>
                <div style={{ display: 'flex', gap: 'var(--sp-2)' }}>
                  {['S', 'M', 'L', 'XL', 'XXL'].map((s) => (
                    <button
                      key={s}
                      style={{
                        width: 48,
                        height: 48,
                        border: '1px solid var(--border-strong)',
                        borderRadius: '2px',
                        color: 'var(--fg)',
                        transition: 'all var(--dur-fast) var(--ease-out)',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = 'var(--accent)';
                        e.currentTarget.style.color = 'var(--accent)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'var(--border-strong)';
                        e.currentTarget.style.color = 'var(--fg)';
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.25}>
              <div style={{ display: 'flex', gap: 'var(--sp-3)' }}>
                <button className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
                  Add to cart
                </button>
                <button className="btn btn-ghost">Wishlist</button>
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: 0,
                  display: 'grid',
                  gap: 'var(--sp-3)',
                  color: 'var(--fg-muted)',
                  fontSize: 'var(--fs-body)',
                  marginTop: 'var(--sp-3)',
                }}
              >
                <Bullet icon={<Check size={16} strokeWidth={1.5} />}>In stock · ships in 24 hrs</Bullet>
                <Bullet icon={<ShieldCheck size={16} strokeWidth={1.5} />}>Direct from {product.brand} — authenticity guaranteed</Bullet>
                <Bullet icon={<Truck size={16} strokeWidth={1.5} />}>Free shipping over ₹2,000 · 7-day returns</Bullet>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section style={{ padding: 'var(--sp-11) 0' }}>
          <div className="container" style={{ display: 'grid', gap: 'var(--sp-7)' }}>
            <Reveal>
              <h2
                style={{
                  fontSize: 'var(--fs-display-l)',
                  letterSpacing: 'var(--tr-display-l)',
                }}
              >
                More in {product.category.replace('-', ' ')}
              </h2>
            </Reveal>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: 'var(--sp-6)',
              }}
            >
              {related.map((p, i) => (
                <Reveal key={p.id} delay={i * 0.05}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

function Bullet({ icon, children }) {
  return (
    <li style={{ display: 'flex', alignItems: 'center', gap: 'var(--sp-3)' }}>
      <span style={{ color: 'var(--accent)' }}>{icon}</span>
      {children}
    </li>
  );
}
