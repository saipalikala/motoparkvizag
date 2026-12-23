import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import Reveal from '../components/motion/Reveal.jsx';
import ProgressiveList from '../components/motion/ProgressiveList.jsx';
import StickyMedia from '../components/motion/StickyMedia.jsx';
import ProductCard from '../components/commerce/ProductCard.jsx';
import { categories, featuredProduct, brands } from '../data/mock.js';
import { formatPrice } from '../lib/format.js';

const wordmark = 'MOTOPARK'.split('');

const characteristics = [
  { title: 'Genuine gear only' },
  { title: '5,000+ riders served' },
  { title: '25+ trusted brands' },
  { title: 'Pan-India shipping' },
];

export default function Home() {
  return (
    <>
      {/* ---- Hero ---- */}
      <section
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          position: 'relative',
          padding: 'var(--sp-11) 0 var(--sp-8)',
        }}
      >
        <div className="container" style={{ display: 'grid', gap: 'var(--sp-7)' }}>
          <motion.div
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.03 } },
            }}
            style={{
              display: 'flex',
              fontFamily: 'var(--font-display)',
              fontWeight: 600,
              fontSize: 'var(--fs-wordmark)',
              lineHeight: 0.85,
              letterSpacing: 'var(--tr-wordmark)',
              overflow: 'hidden',
            }}
            aria-label="MotoPark"
          >
            {wordmark.map((ch, i) => (
              <motion.span
                key={i}
                variants={{
                  hidden: { y: '100%', opacity: 0 },
                  show: { y: 0, opacity: 1, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
                }}
                style={{ display: 'inline-block' }}
              >
                {ch}
              </motion.span>
            ))}
          </motion.div>

          <Reveal delay={0.4}>
            <div className="caption" style={{ color: 'var(--accent)' }}>
              Est. 2020 · Vizag → Pan-India
            </div>
          </Reveal>

          <Reveal delay={0.55}>
            <h1
              style={{
                fontSize: 'var(--fs-display-l)',
                letterSpacing: 'var(--tr-display-l)',
                maxWidth: '18ch',
              }}
            >
              Gear worth the ride.
            </h1>
          </Reveal>

          <Reveal delay={0.7}>
            <p style={{ color: 'var(--fg-muted)', fontSize: 'var(--fs-body-l)', maxWidth: '54ch' }}>
              Helmets, riding gear, luggage and parts — genuine brands only, picked by riders and
              shipped from Visakhapatnam across India.
            </p>
          </Reveal>

          <Reveal delay={0.85}>
            <div style={{ display: 'flex', gap: 'var(--sp-4)', flexWrap: 'wrap' }}>
              <Link to="/store" className="btn btn-primary">
                Shop the gear <ArrowUpRight size={18} strokeWidth={1.5} />
              </Link>
              <Link to="/collections" className="btn btn-ghost">
                Browse collections
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---- Characteristics ---- */}
      <section
        style={{
          padding: 'var(--sp-11) 0',
          borderTop: '1px solid var(--border)',
        }}
      >
        <div className="container" style={{ display: 'grid', gap: 'var(--sp-8)' }}>
          <Reveal>
            <div className="caption" style={{ color: 'var(--accent)' }}>What you get</div>
          </Reveal>
          <Reveal>
            <h2
              style={{
                fontSize: 'var(--fs-display-xl)',
                letterSpacing: 'var(--tr-display-xl)',
                maxWidth: '16ch',
              }}
            >
              Why riders ride with us.
            </h2>
          </Reveal>
          <ProgressiveList items={characteristics} />
        </div>
      </section>

      {/* ---- Category showcase: Snapa sticky-media pattern ---- */}
      <section style={{ padding: 'var(--sp-11) 0 var(--sp-9)', borderTop: '1px solid var(--border)' }}>
        <div className="container" style={{ display: 'grid', gap: 'var(--sp-8)' }}>
          <Reveal>
            <div className="caption" style={{ color: 'var(--accent)' }}>Shop by category</div>
          </Reveal>
          <Reveal>
            <h2
              style={{
                fontSize: 'var(--fs-display-xl)',
                letterSpacing: 'var(--tr-display-xl)',
                maxWidth: '18ch',
              }}
            >
              Three categories. One idea.
            </h2>
          </Reveal>
        </div>

        <div className="container" style={{ marginTop: 'var(--sp-9)' }}>
          <StickyMedia image={categories[0].image} alt={categories[0].title}>
            {categories.map((c, i) => (
              <Reveal key={c.slug} delay={i * 0.05}>
                <div style={{ display: 'grid', gap: 'var(--sp-4)' }}>
                  <div
                    className="micro"
                    style={{ color: 'var(--accent)' }}
                  >
                    {String(i + 1).padStart(2, '0')} · {c.title}
                  </div>
                  <h3
                    style={{
                      fontSize: 'var(--fs-display-l)',
                      letterSpacing: 'var(--tr-display-l)',
                    }}
                  >
                    {c.tagline}
                  </h3>
                  <p style={{ color: 'var(--fg-muted)', fontSize: 'var(--fs-body-l)', maxWidth: '40ch' }}>
                    {c.description}
                  </p>
                  <Link
                    to={`/category/${c.slug}`}
                    className="caption"
                    style={{
                      color: 'var(--fg)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 'var(--sp-2)',
                      borderBottom: '1px solid var(--border-strong)',
                      paddingBottom: 'var(--sp-2)',
                      width: 'fit-content',
                    }}
                  >
                    Shop {c.title.toLowerCase()} <ArrowUpRight size={14} strokeWidth={1.5} />
                  </Link>
                </div>
              </Reveal>
            ))}
          </StickyMedia>
        </div>
      </section>

      {/* ---- Featured product: Snapa "Big Prints" equivalent ---- */}
      <section
        style={{
          padding: 'var(--sp-11) 0',
          borderTop: '1px solid var(--border)',
          background: 'var(--bg-elev)',
        }}
      >
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
            gap: 'var(--sp-8)',
            alignItems: 'center',
          }}
        >
          <Reveal>
            <div
              style={{
                aspectRatio: '1 / 1',
                overflow: 'hidden',
                borderRadius: '2px',
                background: 'var(--bg)',
              }}
            >
              <img
                src={featuredProduct.image}
                alt={featuredProduct.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                loading="lazy"
              />
            </div>
          </Reveal>

          <div style={{ display: 'grid', gap: 'var(--sp-5)' }}>
            <Reveal>
              <div className="caption" style={{ color: 'var(--accent)' }}>
                New drop · {featuredProduct.brand}
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h2
                style={{
                  fontSize: 'var(--fs-display-xl)',
                  letterSpacing: 'var(--tr-display-xl)',
                  lineHeight: 0.9,
                }}
              >
                {featuredProduct.name}.
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p style={{ color: 'var(--fg-muted)', fontSize: 'var(--fs-body-l)', maxWidth: '38ch' }}>
                {featuredProduct.tagline}
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <div style={{ display: 'flex', gap: 'var(--sp-4)', alignItems: 'baseline' }}>
                <span style={{ fontSize: 'var(--fs-display-m)', fontWeight: 500 }}>
                  {formatPrice(featuredProduct.price)}
                </span>
                {featuredProduct.priceStrike ? (
                  <span
                    style={{
                      color: 'var(--fg-dim)',
                      textDecoration: 'line-through',
                      fontSize: 'var(--fs-body-l)',
                    }}
                  >
                    {formatPrice(featuredProduct.priceStrike)}
                  </span>
                ) : null}
              </div>
            </Reveal>
            <Reveal delay={0.4}>
              <div style={{ display: 'flex', gap: 'var(--sp-3)' }}>
                <Link to={`/product/${featuredProduct.id}`} className="btn btn-primary">
                  View product <ArrowUpRight size={18} strokeWidth={1.5} />
                </Link>
                <Link to="/store" className="btn btn-ghost">
                  All helmets
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---- MotoBuddy AI assistant teaser ---- */}
      <section style={{ padding: 'var(--sp-11) 0', borderTop: '1px solid var(--border)' }}>
        <div className="container" style={{ display: 'grid', gap: 'var(--sp-8)' }}>
          <Reveal>
            <div
              className="caption"
              style={{ color: 'var(--accent)', display: 'inline-flex', alignItems: 'center', gap: 'var(--sp-2)' }}
            >
              <Sparkles size={14} strokeWidth={1.5} /> MotoBuddy · AI shopping assistant
            </div>
          </Reveal>
          <Reveal>
            <h2
              style={{
                fontSize: 'var(--fs-display-xl)',
                letterSpacing: 'var(--tr-display-xl)',
                maxWidth: '18ch',
              }}
            >
              Ask for what you need.
            </h2>
          </Reveal>
          <Reveal>
            <p style={{ color: 'var(--fg-muted)', fontSize: 'var(--fs-body-l)', maxWidth: '58ch' }}>
              &ldquo;Something to keep my gear dry in the rain&rdquo; — MotoBuddy understands plain language,
              searches live stock, checks fitment on your bike, and won&rsquo;t recommend what&rsquo;s out of
              stock. Grounded answers, no made-up prices.
            </p>
          </Reveal>
          <Reveal>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: 'var(--sp-5)',
                marginTop: 'var(--sp-5)',
              }}
            >
              {[
                ['Natural language search', 'Describe the ride, not the SKU.'],
                ['Live stock + fitment', 'Every answer traces to a real DB call.'],
                ['Identity-gated orders', 'Order status only on verified phone/email.'],
              ].map(([title, body], i) => (
                <Reveal key={title} delay={i * 0.05}>
                  <div
                    style={{
                      padding: 'var(--sp-5)',
                      border: '1px solid var(--border)',
                      borderRadius: '2px',
                      display: 'grid',
                      gap: 'var(--sp-3)',
                      minHeight: '160px',
                    }}
                  >
                    <div
                      style={{
                        fontSize: 'var(--fs-heading)',
                        fontWeight: 500,
                        letterSpacing: 'var(--tr-heading)',
                      }}
                    >
                      {title}
                    </div>
                    <div style={{ color: 'var(--fg-muted)' }}>{body}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---- Brand strip ---- */}
      <section style={{ padding: 'var(--sp-9) 0', borderTop: '1px solid var(--border)' }}>
        <div className="container" style={{ display: 'grid', gap: 'var(--sp-6)' }}>
          <Reveal>
            <div className="caption" style={{ color: 'var(--accent)' }}>
              Genuine brands only
            </div>
          </Reveal>
          <Reveal>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                borderTop: '1px solid var(--border)',
              }}
            >
              {brands.map((b, i) => (
                <Link
                  key={b.slug}
                  to={`/brand/${b.slug}`}
                  style={{
                    padding: 'var(--sp-6) var(--sp-4)',
                    borderBottom: '1px solid var(--border)',
                    borderRight: i % 3 !== 2 ? '1px solid var(--border)' : 'none',
                    fontSize: 'var(--fs-display-m)',
                    fontWeight: 500,
                    letterSpacing: 'var(--tr-display-m)',
                    color: 'var(--fg)',
                    transition: 'color var(--dur-fast) var(--ease-out)',
                  }}
                >
                  {b.name}
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---- Closing ---- */}
      <section style={{ padding: 'var(--sp-11) 0' }}>
        <div className="container" style={{ display: 'grid', gap: 'var(--sp-6)' }}>
          <Reveal>
            <h2
              style={{
                fontSize: 'var(--fs-display-xl)',
                letterSpacing: 'var(--tr-display-xl)',
                maxWidth: '14ch',
              }}
            >
              Real shop. Real riders.
            </h2>
          </Reveal>
          <Reveal>
            <p style={{ color: 'var(--fg-muted)', fontSize: 'var(--fs-body-l)', maxWidth: '54ch' }}>
              Seethammapeta, Visakhapatnam. Walk in, try the fit, ride out. Or shop online — same
              gear, same guarantee, shipped nationwide.
            </p>
          </Reveal>
          <Reveal>
            <Link to="/store" className="btn btn-primary" style={{ width: 'fit-content' }}>
              Shop the gear <ArrowUpRight size={18} strokeWidth={1.5} />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
