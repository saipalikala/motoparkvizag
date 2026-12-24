import { useRef, useEffect, useState } from 'react';

/**
 * The Snapa "Characteristics" effect: items start at --accent-dim opacity,
 * and tick up to full --accent as you scroll past them. One item fully "lit" at a time
 * based on scroll progress through the section.
 */
export default function ProgressiveList({ items }) {
  const wrapRef = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    // rAF-throttled so a layout read happens at most once per frame (no thrash)
    let ticking = false;
    const measure = () => {
      ticking = false;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
      const idx = Math.min(items.length - 1, Math.floor(progress * items.length));
      setActive((prev) => (prev === idx ? prev : idx));
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [items.length]);

  return (
    <ol ref={wrapRef} style={{ listStyle: 'none', padding: 0, margin: 0 }}>
      {items.map((item, i) => {
        const dist = Math.abs(i - active);
        const opacity = dist === 0 ? 1 : dist === 1 ? 0.6 : dist === 2 ? 0.35 : 0.2;
        return (
          <li
            key={item.title}
            style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: 'var(--sp-5)',
              padding: 'var(--sp-5) 0',
              borderTop: i === 0 ? '1px solid var(--border)' : 'none',
              borderBottom: '1px solid var(--border)',
              color: 'var(--accent)',
              opacity,
              transition: 'opacity 0.5s var(--ease-out)',
            }}
          >
            <span className="caption" style={{ color: 'inherit', opacity: 0.7, minWidth: '3ch' }}>
              {String(i + 1).padStart(2, '0')}.
            </span>
            <span
              style={{
                fontSize: 'var(--fs-display-m)',
                fontWeight: 500,
                letterSpacing: 'var(--tr-display-m)',
                lineHeight: 1.05,
              }}
            >
              {item.title}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
