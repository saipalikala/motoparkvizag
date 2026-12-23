import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, X } from 'lucide-react';
import { getShowcaseSlides } from '@/services/videoShowcase.js';
import { cloudinaryUrl } from '@/lib/image.js';
import styles from './CinematicVideoShowcase.module.css';

/**
 * CinematicVideoShowcase — poster-first rider video theater.
 * Renders real CMS slides from GET /api/video-showcase (returns null if empty —
 * never falls back to fake/demo stock assets). Uses lightweight CSS transitions
 * instead of shipping framer-motion in the homepage bundle.
 */
export default function CinematicVideoShowcase() {
  const videoRef = useRef(null);
  const [slides, setSlides] = useState(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    let alive = true;
    getShowcaseSlides()
      .then((live) => {
        if (alive) {
          setSlides(Array.isArray(live) ? live : []);
        }
      })
      .catch(() => {
        if (alive) setSlides([]);
      });
    return () => {
      alive = false;
    };
  }, []);

  if (slides === null || slides.length === 0) return null;

  const current = slides[active] ?? slides[0];

  const play = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = true;
    el.play()
      .then(() => setPlaying(true))
      .catch(() => {});
  };

  const stop = () => {
    const el = videoRef.current;
    if (el) {
      el.pause();
      el.currentTime = 0;
    }
    setPlaying(false);
  };

  const selectSlide = (index) => {
    if (index === active) return;
    stop();
    setActive(index);
  };

  return (
    <section className={styles.wrap} aria-label="Rider stories — video showcase">
      <div className="container">
        <div className={styles.stage} onClick={playing ? stop : undefined}>
          <video
            ref={videoRef}
            className={styles.video}
            src={current.src}
            preload="none"
            playsInline
            muted
            onEnded={stop}
          />

          <div className={`${styles.posterLayer} ${playing ? styles.mediaHidden : ''}`} aria-hidden="true">
            <img
              key={current.id}
              src={cloudinaryUrl(current.poster, { w: 1440 })}
              alt=""
              loading="lazy"
              className={styles.poster}
            />
          </div>

          <div className={`${styles.chrome} ${playing ? styles.chromeHidden : ''}`}>
            <div className={styles.scrim} aria-hidden="true" />

            <div className={styles.bottomStage}>
              <div className={styles.heroLockup}>
                <div key={current.id} className={styles.centerText}>
                  {current.tag && <span className={styles.eyebrow}>{current.tag}</span>}
                  <h2 className={`display ${styles.title}`}>{current.title}</h2>
                  {current.description && <p className={styles.desc}>{current.description}</p>}
                </div>

                <div className={styles.actions}>
                  <button type="button" className={styles.playBtn} onClick={play}>
                    <Play size={16} strokeWidth={2.2} aria-hidden="true" className={styles.playIcon} />
                    Watch Clip
                  </button>

                  {current.buyLink &&
                    (current.buyLink.startsWith('/') ? (
                      <Link to={current.buyLink} className={styles.shopBtn}>
                        {current.cta || 'Shop the Gear'}
                        <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
                      </Link>
                    ) : (
                      <a
                        href={current.buyLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.shopBtn}
                      >
                        {current.cta || 'Shop the Gear'}
                        <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
                      </a>
                    ))}
                </div>
              </div>

              {slides.length > 1 && (
                <div className={styles.filmstrip} aria-label="More rider stories">
                  {slides.map((v, i) => (
                    <button
                      key={v.id}
                      type="button"
                      className={`${styles.thumb} ${i === active ? styles.thumbActive : ''}`}
                      onClick={() => selectSlide(i)}
                      aria-label={`Show ${v.title}`}
                    >
                      <img src={cloudinaryUrl(v.poster, { w: 320 })} alt="" className={styles.thumbImg} loading="lazy" />
                      <span className={styles.thumbScrim} aria-hidden="true" />
                      <div className={styles.thumbMeta}>
                        {i === active && <span className={styles.activeDot} />}
                        <span className={styles.thumbLabel}>{v.title}</span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {playing && (
            <button
              type="button"
              className={styles.exitBtn}
              onClick={(e) => {
                e.stopPropagation();
                stop();
              }}
              aria-label="Exit video"
            >
              <X size={18} strokeWidth={2} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
