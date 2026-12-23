import { Suspense, lazy, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Bike, Compass, ShieldCheck } from 'lucide-react';
import Button from '@/components/ui/Button.jsx';
import { useCinematicHero } from '@/hooks/useCinematicHero.js';
import { useHeroSlides } from '@/hooks/useHeroSlides.js';
import { useNav } from '@/contexts/NavContext.jsx';
import { STORE } from '@/config/store.js';
import { CATEGORY_MENU } from '@/config/nav.js';
import HeroCarousel from '@/features/hero-carousel/HeroCarousel.jsx';
import logoBadge from '@/assets/images/logo-badge.png';
import styles from './Hero.module.css';

const HeroScene = lazy(() =>
  import('@/cinematic/HeroScene.jsx').catch(() => ({ default: () => null })),
);

function ctaLinkProps(url) {
  if (url.startsWith('#')) return { as: 'a', href: url };
  if (url.startsWith('/')) return { as: Link, to: url };
  return { as: 'a', href: url, target: '_blank', rel: 'noopener noreferrer' };
}

/**
 * Hero — Bento Horizon Showcase derived from MotoPark's sunset crest:
 * Left asymmetric dusk showcase carousel + right desktop fitment & live store telemetry rail.
 */
export default function Hero() {
  const showScene = useCinematicHero();
  const { slides } = useHeroSlides();
  const { bikes, categories } = useNav();
  const navigate = useNavigate();

  const [activeIndex, setActiveIndex] = useState(0);
  const [makeSlug, setMakeSlug] = useState('');

  const activeSlide = slides[activeIndex] || slides[0];
  const quickCats = (categories?.length ? categories : CATEGORY_MENU.map((c) => ({ label: c.label, slug: c.slug }))).slice(0, 3);

  const pHref = activeSlide?.primaryCta?.url || activeSlide?.primaryCta?.href || '/store';
  const pLabel = activeSlide?.primaryCta?.label || 'Shop New Gear';
  const sHref = activeSlide?.secondaryCta?.url || activeSlide?.secondaryCta?.href || '/about';
  const sLabel = activeSlide?.secondaryCta?.label || 'Our Story';

  const submitBike = (e) => {
    e.preventDefault();
    navigate(makeSlug ? `/bikes/${makeSlug}` : '/bikes');
  };

  return (
    <section className={styles.heroBand} aria-label="Welcome to MotoPark">
      <div className="container">
        <div className={styles.bentoGrid}>
          {/* Left Primary Hero Showcase Card */}
          <div className={styles.showcaseCard}>
            <div className={styles.media}>
              <HeroCarousel slides={slides} onIndexChange={setActiveIndex} />
              {showScene && (
                <Suspense fallback={null}>
                  <HeroScene />
                </Suspense>
              )}
              <div className={styles.crestHalo} aria-hidden="true" />
              <div className={styles.scrim} aria-hidden="true" />
            </div>

            <div className={styles.copy}>
              <span className={styles.eyebrow}>
                <ShieldCheck size={14} strokeWidth={2.2} aria-hidden="true" />
                Genuine Gear · Estd {STORE.established} · {STORE.city}
              </span>

              {activeSlide?.headline && (
                <h1 className={`display ${styles.headline}`}>{activeSlide.headline}</h1>
              )}
              {activeSlide?.subtitle && <p className={styles.subline}>{activeSlide.subtitle}</p>}

              <div className={styles.ctas}>
                <Button {...ctaLinkProps(pHref)} variant="primary" size="lg">
                  {pLabel}
                  <ArrowRight size={17} strokeWidth={2.2} aria-hidden="true" />
                </Button>
                <Button {...ctaLinkProps(sHref)} variant="outline" size="lg" onDark>
                  {sLabel}
                </Button>
              </div>
            </div>
          </div>

          {/* Right Dribbble Bento Rail: Crest Fitment Finder + Live Heritage Card */}
          <aside className={styles.bentoRail} aria-label="Quick machine fitment and highlights">
            <div className={styles.fitCard}>
              <div className={styles.fitHead}>
                <span className={styles.fitBadge}>
                  <img src={logoBadge} alt="" width="44" height="44" />
                </span>
                <div>
                  <span className={styles.fitEyebrow}>Horizon Fitment</span>
                  <h2 className={styles.fitTitle}>Gear for your bike</h2>
                </div>
              </div>

              <p className={styles.fitDesc}>
                Filter luggage racks, crash guards, screens, and riding kit matched to your motorcycle.
              </p>

              {bikes.length > 0 ? (
                <form className={styles.fitForm} onSubmit={submitBike}>
                  <label htmlFor="hero-bike-make" className="visually-hidden">
                    Select motorcycle make
                  </label>
                  <select
                    id="hero-bike-make"
                    className={styles.fitSelect}
                    value={makeSlug}
                    onChange={(e) => setMakeSlug(e.target.value)}
                  >
                    <option value="">All Motorcycles…</option>
                    {bikes.map((b) => (
                      <option key={b.makeSlug} value={b.makeSlug}>
                        {b.make}
                      </option>
                    ))}
                  </select>
                  <button type="submit" className={styles.fitSubmit} aria-label="Browse matching bike gear">
                    <Bike size={16} strokeWidth={2.2} aria-hidden="true" />
                    Find
                  </button>
                </form>
              ) : (
                <Link to="/bikes" className={styles.fitFallbackBtn}>
                  <Compass size={16} /> Browse Fitment Directory <ArrowRight size={15} />
                </Link>
              )}

              <div className={styles.quickTags}>
                {quickCats.map((c) => (
                  <Link key={c.slug} to={`/c/${c.slug}`} className={styles.quickTag}>
                    {c.label}
                  </Link>
                ))}
              </div>
            </div>

            <Link to="/store?flags=trending" className={styles.metricCard}>
              <div className={styles.metricTop}>
                <span className={styles.metricOverline}>Rider Trusted</span>
                <span className={styles.metricCircle} aria-hidden="true">
                  <ArrowUpRight size={16} strokeWidth={2.4} />
                </span>
              </div>
              <div className={styles.metricNums}>
                <div>
                  <strong className={styles.metricBig}>{STORE.ridersServed}</strong>
                  <span>Riders Equipped</span>
                </div>
                <div>
                  <strong className={styles.metricBig}>{STORE.brandsCount}</strong>
                  <span>Authorized Brands</span>
                </div>
              </div>
              <span className={styles.metricCta}>Explore Trending Gear →</span>
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
}
