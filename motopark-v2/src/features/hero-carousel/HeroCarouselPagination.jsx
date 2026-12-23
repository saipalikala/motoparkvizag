import { ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './HeroCarouselPagination.module.css';

const pad = (n) => String(n + 1).padStart(2, '0');

/**
 * Dribbble-inspired telemetry bar: numeric counter (01 / 03), expanding sunset-flame
 * capsules, and circular prev/next buttons anchored cleanly in the bottom corner.
 */
export default function HeroCarouselPagination({ count, selectedIndex, onSelect, onPrev, onNext }) {
  if (count <= 1) return null;

  return (
    <div className={styles.dots} role="group" aria-label="Hero slide pagination">
      <div className={styles.glassTrack}>
        {onPrev && (
          <button type="button" className={styles.arrow} onClick={onPrev} aria-label="Previous slide">
            <ChevronLeft size={15} strokeWidth={2.2} aria-hidden="true" />
          </button>
        )}

        <span className={styles.counter} aria-hidden="true">
          <strong>{pad(selectedIndex)}</strong> / {String(count).padStart(2, '0')}
        </span>

        <div className={styles.dotList}>
          {Array.from({ length: count }).map((_, i) => (
            <button
              key={i}
              type="button"
              className={`${styles.dot} ${i === selectedIndex ? styles.dotActive : ''}`}
              aria-current={i === selectedIndex ? 'true' : undefined}
              aria-label={`Go to slide ${i + 1} of ${count}`}
              onClick={() => onSelect(i)}
            />
          ))}
        </div>

        {onNext && (
          <button type="button" className={styles.arrow} onClick={onNext} aria-label="Next slide">
            <ChevronRight size={15} strokeWidth={2.2} aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
