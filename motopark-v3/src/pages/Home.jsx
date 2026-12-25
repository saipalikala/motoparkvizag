import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import Reveal from '../components/motion/Reveal.jsx';
import ProgressiveList from '../components/motion/ProgressiveList.jsx';
import StickyMedia from '../components/motion/StickyMedia.jsx';
import MuseAbstract from '../components/assistant/MuseAbstract.jsx';
import MotoBuddyAvatar from '../components/assistant/MotoBuddyAvatar.jsx';
import MotoBuddyRobot from '../components/assistant/MotoBuddyRobot.jsx';
import { products as initialProducts } from '../data/mock.js';
import { getProducts, categories, brands } from '../data/catalog.js';
import { formatPrice } from '../lib/format.js';

/* Brand social icons (inline SVG — lucide v1 lacks brand glyphs) */
const socials = [
  {
    label: 'Instagram',
    href: 'https://instagram.com/motoparkvizag',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    label: 'Facebook',
    href: 'https://facebook.com/motoparkvizag',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/919999999999',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 11.5a8.38 8.38 0 0 1-8.5 8.5 8.5 8.5 0 0 1-4-1L3 21l1.5-4.5a8.5 8.5 0 0 1-1-4A8.38 8.38 0 0 1 12 4.5a8.38 8.38 0 0 1 9 7z" />
        <path d="M8.5 9.5c0 3 2 5 5 5.5l1-1.5 1.5.5" />
      </svg>
    ),
  },
  {
    label: 'YouTube',
    href: 'https://youtube.com/@motoparkvizag',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="4" />
        <path d="M10 9l5 3-5 3z" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

function ChatBubble({ side, children }) {
  const isUser = side === 'user';
  return (
    <div style={{ display: 'flex', justifyContent: isUser ? 'flex-end' : 'flex-start' }}>
      <div
        style={{
          maxWidth: '85%',
          padding: 'var(--sp-3) var(--sp-4)',
          background: isUser ? 'var(--accent)' : 'var(--bg)',
          color: isUser ? 'var(--bg)' : 'var(--fg)',
          borderRadius: 12,
          border: isUser ? 'none' : '1px solid var(--border)',
          fontSize: 'var(--fs-body)',
          lineHeight: 1.5,
        }}
      >
        {children}
      </div>
    </div>
  );
}

const characteristics = [
  { title: 'Genuine gear only' },
  { title: '5,000+ riders served' },
  { title: '25+ trusted brands' },
  { title: 'Pan-India shipping' },
];

export default function Home() {
  // Paint with the bundled catalog, then swap in live API products.
  const [products, setProducts] = useState(initialProducts);
  useEffect(() => {
    let on = true;
    getProducts().then((p) => on && setProducts(p));
    return () => { on = false; };
  }, []);

  // Curated hero: the product flagged `featured` by the API, else the first one.
  const featuredProduct = useMemo(
    () => products.find((p) => p.featured) || products[0],
    [products],
  );

  return (
    <>
      {/* ---- Hero: full-bleed cinematic image + overlay copy ---- */}
      <section
        style={{
          minHeight: '100vh',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          overflow: 'hidden',
          marginTop: 'calc(-1 * var(--sp-8))',
          paddingBottom: 'var(--sp-9)',
        }}
      >
        {/* Background image */}
        <motion.div
          initial={{ scale: 1.08, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'url(/hero.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            zIndex: 0,
          }}
          aria-hidden
        />
        {/* Gradient scrim — dark at bottom for copy readability, slight dark at top for nav */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(to top, rgba(10, 14, 18, 0.95) 0%, rgba(10, 14, 18, 0.45) 45%, rgba(10, 14, 18, 0.0) 70%, rgba(10, 14, 18, 0.55) 100%)',
            zIndex: 1,
          }}
          aria-hidden
        />

        <div className="container on-dark" style={{ position: 'relative', zIndex: 2, display: 'grid', gap: 'var(--sp-6)' }}>
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontFamily: 'var(--font-display-alt)',
              fontSize: 'var(--fs-display-m)',
              letterSpacing: 'var(--tr-display-m)',
              maxWidth: '16ch',
              lineHeight: 1.05,
            }}
          >
            Gear worth the ride.
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{ display: 'flex', gap: 'var(--sp-3)', flexWrap: 'wrap' }}
          >
            <Link
              to="/store"
              className="btn btn-primary"
              style={{ padding: '10px var(--sp-4)', fontSize: 'var(--fs-caption)', letterSpacing: 'var(--tr-caption)', textTransform: 'uppercase' }}
            >
              Shop the gear <ArrowUpRight size={14} strokeWidth={1.5} />
            </Link>
            <Link
              to="/collections"
              className="btn btn-ghost"
              style={{ padding: '10px var(--sp-4)', fontSize: 'var(--fs-caption)', letterSpacing: 'var(--tr-caption)', textTransform: 'uppercase' }}
            >
              Browse collections
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ---- Characteristics ---- */}
      <section
        className="mp-section"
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
                fontFamily: 'var(--font-display-alt)',
                fontSize: 'var(--fs-display-l)',
                letterSpacing: 'var(--tr-display-l)',
                maxWidth: '16ch',
              }}
            >
              Why riders ride with us.
            </h2>
          </Reveal>
          <ProgressiveList items={characteristics} />
        </div>
      </section>

      {/* ---- Category showcase ---- */}
      <section
        className="mp-section"
        style={{ padding: 'var(--sp-11) 0 var(--sp-9)', borderTop: '1px solid var(--border)' }}
      >
        <div className="container" style={{ display: 'grid', gap: 'var(--sp-8)' }}>
          <Reveal>
            <div className="caption" style={{ color: 'var(--accent)' }}>Shop by category</div>
          </Reveal>
          <Reveal>
            <h2
              style={{
                fontFamily: 'var(--font-display-alt)',
                fontSize: 'var(--fs-display-l)',
                letterSpacing: 'var(--tr-display-l)',
                maxWidth: '18ch',
              }}
            >
              Three categories. One idea.
            </h2>
          </Reveal>
        </div>

        <div className="container" style={{ marginTop: 'var(--sp-9)' }}>
          <StickyMedia image="/showroom.jpg" alt="MotoPark showroom in Visakhapatnam">
            {categories.map((c, i) => (
              <Reveal key={c.slug} delay={i * 0.05}>
                <div style={{ display: 'grid', gap: 'var(--sp-4)' }}>
                  <div className="micro" style={{ color: 'var(--accent)' }}>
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

      {/* ---- Featured product ---- */}
      <section
        className="mp-section"
        style={{
          padding: 'var(--sp-11) 0',
          borderTop: '1px solid var(--border)',
          background: 'var(--bg-elev)',
        }}
      >
        <div className="container mp-split-equal">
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
                  fontFamily: 'var(--font-display-alt)',
                  fontSize: 'var(--fs-display-l)',
                  letterSpacing: 'var(--tr-display-l)',
                  lineHeight: 0.95,
                }}
              >
                {featuredProduct.name}.
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p style={{ color: 'var(--fg-muted)', fontSize: 'var(--fs-body-l)', maxWidth: '38ch' }}>
                {featuredProduct.tagline || featuredProduct.subtitle}
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <div style={{ display: 'flex', gap: 'var(--sp-4)', alignItems: 'baseline', flexWrap: 'wrap' }}>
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
              <div style={{ display: 'flex', gap: 'var(--sp-3)', flexWrap: 'wrap' }}>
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

      {/* ---- MotoBuddy ---- */}
      <section className="mp-section" style={{ padding: 'var(--sp-11) 0', borderTop: '1px solid var(--border)' }}>
        <div className="container mp-split-equal">
          <div style={{ display: 'grid', gap: 'var(--sp-5)', alignContent: 'start' }}>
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
                  fontFamily: 'var(--font-display-alt)',
                  fontSize: 'var(--fs-display-l)',
                  letterSpacing: 'var(--tr-display-l)',
                  maxWidth: '14ch',
                }}
              >
                Ask for what you need.
              </h2>
            </Reveal>
            <Reveal>
              <p style={{ color: 'var(--fg-muted)', fontSize: 'var(--fs-body-l)', maxWidth: '48ch' }}>
                MotoBuddy understands plain language, searches live stock, checks fitment on your bike,
                and won&rsquo;t recommend what&rsquo;s out of stock. Grounded answers, no made-up prices.
              </p>
            </Reveal>
            <Reveal>
              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: 0,
                  display: 'grid',
                  gap: 'var(--sp-3)',
                  color: 'var(--fg-muted)',
                  marginTop: 'var(--sp-3)',
                }}
              >
                {[
                  'Describe the ride, not the SKU',
                  'Every answer traces to a real DB call',
                  'Order status only on verified phone/email',
                ].map((line) => (
                  <li key={line} style={{ display: 'flex', alignItems: 'baseline', gap: 'var(--sp-3)' }}>
                    <span style={{ color: 'var(--accent)' }}>—</span>{line}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Animated robot mascot on the muse stage, with the chat demo below */}
          <Reveal delay={0.1}>
            <div>
              {/* Stage: muse gradient + the full animated MotoBuddy robot */}
              <div style={{ position: 'relative', borderRadius: '4px', overflow: 'hidden' }}>
                <MuseAbstract height={300} />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    alignItems: 'flex-end',
                    justifyContent: 'center',
                    paddingBottom: 'var(--sp-3)',
                  }}
                >
                  <MotoBuddyRobot height={272} />
                </div>
                <div
                  className="caption"
                  style={{
                    position: 'absolute',
                    top: 'var(--sp-4)',
                    left: 'var(--sp-4)',
                    background: 'var(--bg-elev)',
                    border: '1px solid var(--border)',
                    borderRadius: 999,
                    padding: '6px var(--sp-3)',
                    boxShadow: 'var(--shadow-md)',
                    color: 'var(--fg)',
                  }}
                >
                  Meet MotoBuddy
                </div>
              </div>

              {/* Chat demo card (below the robot stage) */}
              <div
                style={{
                  marginTop: 'var(--sp-5)',
                  background: 'var(--bg-elev)',
                  border: '1px solid var(--border)',
                  borderRadius: '4px',
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-lg)',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--sp-3)',
                    padding: 'var(--sp-4) var(--sp-5)',
                    borderBottom: '1px solid var(--border)',
                  }}
                >
                  <div
                    style={{
                      width: 38, height: 38, borderRadius: '50%',
                      background: 'radial-gradient(circle at 50% 35%, #1b212b, #0c1016)',
                      border: '1px solid rgba(255, 75, 31, 0.4)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}
                  >
                    <MotoBuddyAvatar size={26} animated={false} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 500, fontSize: 'var(--fs-body)' }}>MotoBuddy</div>
                    <div className="micro" style={{ color: 'var(--fg-dim)' }}>Online · grounded in live stock</div>
                  </div>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#44d884' }} />
                </div>

                <div style={{ padding: 'var(--sp-5)', display: 'flex', flexDirection: 'column', gap: 'var(--sp-4)', flex: 1, overflow: 'hidden' }}>
                  <ChatBubble side="user">Something to keep my gear dry in the rain</ChatBubble>
                  <ChatBubble side="assistant">
                    For the rain, here are 2 options we have in stock right now:
                  </ChatBubble>
                  <div style={{ display: 'grid', gap: 'var(--sp-2)' }}>
                    {products.filter((p) => p.category === 'riding-gear' || p.category === 'luggage').slice(0, 2).map((p) => (
                      <div
                        key={p.id}
                        style={{
                          display: 'grid',
                          gridTemplateColumns: '40px 1fr auto',
                          gap: 'var(--sp-3)',
                          alignItems: 'center',
                          padding: 'var(--sp-3)',
                          border: '1px solid var(--border)',
                          borderRadius: '4px',
                          background: 'var(--bg)',
                        }}
                      >
                        <div style={{ width: 40, height: 40, overflow: 'hidden', background: 'var(--bg-elev)' }}>
                          <img
                            src={p.image}
                            alt=""
                            onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/products/placeholder.svg'; }}
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                        </div>
                        <div style={{ minWidth: 0 }}>
                          <div className="micro" style={{ color: 'var(--fg-dim)' }}>{p.brand}</div>
                          <div style={{ fontSize: 'var(--fs-body)', fontWeight: 500 }}>{p.name}</div>
                        </div>
                        <div style={{ fontWeight: 500, fontSize: 'var(--fs-caption)' }}>{formatPrice(p.price)}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  style={{
                    padding: 'var(--sp-3) var(--sp-4)',
                    borderTop: '1px solid var(--border)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--sp-3)',
                  }}
                >
                  <div
                    style={{
                      flex: 1, padding: '10px var(--sp-4)',
                      border: '1px solid var(--border-strong)',
                      borderRadius: 999,
                      color: 'var(--fg-dim)',
                      fontSize: 'var(--fs-body)',
                    }}
                  >
                    Ask MotoBuddy…
                  </div>
                  <div
                    style={{
                      width: 36, height: 36, borderRadius: '50%',
                      background: 'var(--accent)', color: 'var(--bg)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}
                  >
                    <ArrowUpRight size={14} strokeWidth={1.75} />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---- Brand strip ---- */}
      <section className="mp-section" style={{ padding: 'var(--sp-9) 0', borderTop: '1px solid var(--border)' }}>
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
                gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                gap: 'var(--sp-3)',
              }}
            >
              {brands.map((b) => {
                const isDark = b.tone === 'dark';
                return (
                  <Link
                    key={b.slug}
                    to={`/brand/${b.slug}`}
                    title={b.name}
                    aria-label={b.name}
                    style={{
                      padding: 'var(--sp-5) var(--sp-4)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      minHeight: 112,
                      borderRadius: 8,
                      background: isDark ? 'var(--brand-card-dark)' : 'var(--brand-card-light)',
                      border: isDark
                        ? '1px solid rgba(250, 248, 244, 0.1)'
                        : '1px solid rgba(23, 20, 15, 0.1)',
                      transition: 'transform var(--dur-med) var(--ease-out)',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      const img = e.currentTarget.querySelector('img');
                      if (img) img.style.filter = 'none';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      const img = e.currentTarget.querySelector('img');
                      if (img) img.style.filter = 'grayscale(0.35) opacity(0.82)';
                    }}
                  >
                    <img
                      src={b.logo}
                      alt={b.name}
                      loading="lazy"
                      style={{
                        maxHeight: 42,
                        maxWidth: '78%',
                        objectFit: 'contain',
                        filter: 'grayscale(0.35) opacity(0.82)',
                        transition: 'filter var(--dur-med) var(--ease-out)',
                      }}
                    />
                  </Link>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---- Social links ---- */}
      <section className="mp-section" style={{ padding: 'var(--sp-9) 0', borderTop: '1px solid var(--border)' }}>
        <div className="container" style={{ display: 'grid', gap: 'var(--sp-7)' }}>
          <Reveal>
            <div className="caption" style={{ color: 'var(--accent)' }}>Ride with the community</div>
          </Reveal>
          <Reveal>
            <h2
              style={{
                fontFamily: 'var(--font-display-alt)',
                fontSize: 'var(--fs-display-l)',
                letterSpacing: 'var(--tr-display-l)',
                maxWidth: '16ch',
              }}
            >
              Follow the ride.
            </h2>
          </Reveal>
          <Reveal>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                borderTop: '1px solid var(--border)',
              }}
            >
              {socials.map((s, i) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 'var(--sp-4)',
                    padding: 'var(--sp-6) var(--sp-4)',
                    borderBottom: '1px solid var(--border)',
                    borderRight: '1px solid var(--border)',
                    color: 'var(--fg)',
                    transition: 'color var(--dur-fast) var(--ease-out), background var(--dur-fast) var(--ease-out)',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--bg-elev)'; e.currentTarget.style.color = 'var(--accent)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--fg)'; }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--sp-3)' }}>
                    {s.icon}
                    <span style={{ fontSize: 'var(--fs-body-l)', fontWeight: 500 }}>{s.label}</span>
                  </span>
                  <ArrowUpRight size={16} strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---- Closing — full-bleed shop photo ---- */}
      <section
        style={{
          position: 'relative',
          minHeight: '70vh',
          display: 'flex',
          alignItems: 'flex-end',
          overflow: 'hidden',
          borderTop: '1px solid var(--border)',
          padding: 'var(--sp-9) 0',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'url(/tunnel.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            zIndex: 0,
          }}
          aria-hidden
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(to top, rgba(10, 14, 18, 0.95) 0%, rgba(10, 14, 18, 0.65) 40%, rgba(10, 14, 18, 0.3) 100%)',
            zIndex: 1,
          }}
          aria-hidden
        />
        <div className="container on-dark" style={{ position: 'relative', zIndex: 2, display: 'grid', gap: 'var(--sp-5)' }}>
          <Reveal>
            <div className="caption" style={{ color: 'var(--accent)' }}>Come visit · Seethammapeta, Vizag</div>
          </Reveal>
          <Reveal>
            <h2
              style={{
                fontFamily: 'var(--font-display-alt)',
                fontSize: 'var(--fs-display-l)',
                letterSpacing: 'var(--tr-display-l)',
                maxWidth: '14ch',
              }}
            >
              Real shop. Real riders.
            </h2>
          </Reveal>
          <Reveal>
            <p style={{ color: 'var(--on-dark-muted)', fontSize: 'var(--fs-body-l)', maxWidth: '54ch' }}>
              Walk in, try the fit, ride out. Or shop online — same gear, same guarantee, shipped
              nationwide.
            </p>
          </Reveal>
          <Reveal>
            <div style={{ display: 'flex', gap: 'var(--sp-3)', flexWrap: 'wrap' }}>
              <Link to="/store" className="btn btn-primary">
                Shop the gear <ArrowUpRight size={18} strokeWidth={1.5} />
              </Link>
              <a
                href="https://maps.google.com/?q=MotoPark+Visakhapatnam"
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost"
              >
                Get directions
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
