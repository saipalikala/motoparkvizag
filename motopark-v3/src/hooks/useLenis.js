import { useEffect } from 'react';
import Lenis from 'lenis';

/**
 * Attaches Lenis smooth scroll to the window.
 * Respects prefers-reduced-motion.
 */
export default function useLenis() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    // lerp-based feels lighter/snappier than a long duration curve, and tracks
    // the wheel more directly (less "drag"). touch stays native for responsiveness.
    const lenis = new Lenis({
      lerp: 0.12,
      wheelMultiplier: 1,
      smoothWheel: true,
      syncTouch: false,
    });

    let raf;
    const loop = (time) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);
}
