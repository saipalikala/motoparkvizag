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
        border: '1px solid var(--border)',
        background:
          'radial-gradient(60% 60% at 22% 26%, rgba(241, 90, 36, 0.55), transparent 68%),' +
          'radial-gradient(55% 62% at 84% 76%, rgba(255, 168, 92, 0.6), transparent 70%),' +
          'radial-gradient(50% 55% at 52% 108%, rgba(241, 90, 36, 0.28), transparent 70%),' +
          '#f0e9dd',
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
          opacity: 0.12,
          backgroundImage:
            'linear-gradient(rgba(23,20,15,0.5) 1px, transparent 1px),' +
            'linear-gradient(90deg, rgba(23,20,15,0.5) 1px, transparent 1px)',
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
          background: 'radial-gradient(ellipse at center, transparent 55%, rgba(23, 20, 15, 0.12) 100%)',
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
