import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowUpRight, Check, Heart, ShieldCheck, Truck } from 'lucide-react';
import Reveal from '../components/motion/Reveal.jsx';
import ProductCard from '../components/commerce/ProductCard.jsx';
import { products as initialProducts } from '../data/mock.js';
import { getProducts } from '../data/catalog.js';
import { formatPrice } from '../lib/format.js';
import { useCart } from '../contexts/CartContext.jsx';
import { useWishlist } from '../contexts/WishlistContext.jsx';
import { useToast } from '../contexts/ToastContext.jsx';

const SIZES = ['S', 'M', 'L', 'XL', 'XXL'];

export default function Product() {
  const { id } = useParams();
  const { add } = useCart();
  const { has, toggle } = useWishlist();
  const toast = useToast();
  const [size, setSize] = useState('M');

  // Load the catalog from the API (falls back to mock). `null` = still loading,
  // so we can hold the 404 until the data is actually in.
  const [list, setList] = useState(null);
  useEffect(() => {
    let on = true;
    getProducts().then((l) => on && setList(l));
    return () => { on = false; };
  }, []);

  const source = list ?? initialProducts;
  const product = source.find((p) => String(p.id) === String(id));

  if (list === null && !product) {
    return (
      <section className="mp-section mp-page-hero">
        <div className="container" style={{ padding: 'var(--sp-10) 0', color: 'var(--fg-muted)' }}>
          Loading…
        </div>
      </section>
    );
  }

  if (!product) {
    return (
      <section className="mp-section mp-page-hero">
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

  const related = source.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 3);
  const liked = has(product.id);

  const onAdd = () => {
    add(product, size, 1);
    toast(`Added ${product.name} (${size})`);
  };

  const onWishlist = () => {
    toggle(product.id);
    toast(liked ? 'Removed from wishlist' : 'Added to wishlist');
  };

  return (
    <>
      <section
        className="mp-section mp-page-hero"
        style={{
          padding: 'calc(var(--sp-11) + var(--sp-7)) 0 var(--sp-11)',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div className="container mp-split-media">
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

          <div className="mp-side-sticky" style={{ display: 'grid', gap: 'var(--sp-5)' }}>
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
                  flexWrap: 'wrap',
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
                <div style={{ display: 'flex', gap: 'var(--sp-2)', flexWrap: 'wrap' }}>
                  {SIZES.map((s) => {
                    const active = size === s;
                    return (
                      <button
                        key={s}
                        onClick={() => setSize(s)}
                        aria-pressed={active}
                        style={{
                          width: 48,
                          height: 48,
                          border: '1px solid',
                          borderColor: active ? 'var(--accent)' : 'var(--border-strong)',
                          background: active ? 'rgba(255, 75, 31, 0.08)' : 'transparent',
                          color: active ? 'var(--fg)' : 'var(--fg-muted)',
                          borderRadius: '2px',
                          transition: 'all var(--dur-fast) var(--ease-out)',
                        }}
                      >
                        {s}
                      </button>
                    );
                  })}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.25}>
              <div style={{ display: 'flex', gap: 'var(--sp-3)', flexWrap: 'wrap' }}>
                <button
                  className="btn btn-primary"
                  style={{ flex: '1 1 160px', justifyContent: 'center' }}
                  onClick={onAdd}
                >
                  Add to cart
                </button>
                <button
                  className="btn btn-ghost"
                  onClick={onWishlist}
                  aria-pressed={liked}
                  style={{
                    borderColor: liked ? 'var(--accent)' : undefined,
                    color: liked ? 'var(--accent)' : undefined,
                  }}
                >
                  <Heart size={16} strokeWidth={1.5} fill={liked ? 'currentColor' : 'none'} />
                  {liked ? 'Wishlisted' : 'Wishlist'}
                </button>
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
        <section className="mp-section" style={{ padding: 'var(--sp-11) 0' }}>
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
              className="mp-product-grid"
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
