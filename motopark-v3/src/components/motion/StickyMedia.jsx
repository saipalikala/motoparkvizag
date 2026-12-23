import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

/**
 * Snapa "Flat Base + Stability" pattern.
 * Desktop: left image pinned sticky, right panels scroll past.
 * Mobile: image goes inline above panels (class mp-sticky-img flattens).
 */
export default function StickyMedia({ image, alt = '', children }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.05, 1, 1.05]);
  const opacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0.6, 1, 1, 0.6]);

  return (
    <section ref={ref} className="mp-sticky-media">
      <div
        className="mp-sticky-img"
        style={{
          position: 'sticky',
          top: 'var(--sp-8)',
          height: '80vh',
          borderRadius: '2px',
          overflow: 'hidden',
          background: 'var(--bg-elev)',
        }}
      >
        <motion.img
          src={image}
          alt={alt}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            scale,
            opacity,
          }}
          loading="lazy"
        />
      </div>
      <div style={{ display: 'grid', gap: 'var(--sp-11)', paddingBlock: 'var(--sp-7)' }}>
        {children}
      </div>
    </section>
  );
}
