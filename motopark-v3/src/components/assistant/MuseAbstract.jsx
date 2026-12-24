/**
 * Muse-style AI backdrop — GPU-cheap.
 * The "glow" is layered radial gradients with soft stops (not filter: blur, which
 * is expensive). No feTurbulence noise, no animated blur. Renders once, composites
 * cheaply, costs nothing during scroll. One transform-only drift layer for subtle life.
 */
export default function MuseAbstract({ height = 480 }) {
  return (
    <div
      aria-hidden
      style={{
        position: 'relative',
        width: '100%',
        height,
        overflow: 'hidden',
        borderRadius: 4,
        border: '1px solid var(--border-strong)',
        background:
          'radial-gradient(60% 60% at 22% 26%, rgba(255, 75, 31, 0.55), transparent 70%),' +
          'radial-gradient(55% 60% at 82% 74%, rgba(80, 120, 255, 0.42), transparent 72%),' +
          'radial-gradient(50% 55% at 55% 105%, rgba(185, 80, 255, 0.30), transparent 70%),' +
          '#0a0e12',
      }}
    >
      {/* subtle drift — transform only (compositor, no repaint) */}
      <div
        style={{
          position: 'absolute',
          inset: '-20%',
          background:
            'radial-gradient(40% 40% at 50% 50%, rgba(255, 75, 31, 0.28), transparent 70%)',
          animation: 'mp-muse-drift 14s ease-in-out infinite',
          willChange: 'transform',
        }}
      />

      {/* static grid, masked to centre */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.1,
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),' +
            'linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 35%, transparent 85%)',
          maskImage: 'radial-gradient(ellipse at center, black 35%, transparent 85%)',
        }}
      />

      {/* vignette for depth against page bg */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at center, transparent 45%, rgba(10, 14, 18, 0.5) 100%)',
        }}
      />

      <style>
        {`
          @keyframes mp-muse-drift {
            0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
            50% { transform: translate3d(6%, -4%, 0) scale(1.08); }
          }
          @media (prefers-reduced-motion: reduce) {
            .mp-no-anim, [style*="mp-muse-drift"] { animation: none !important; }
          }
        `}
      </style>
    </div>
  );
}
