/**
 * Muse-style AI hero visual.
 * Three animated radial gradient orbs, a subtle grid, and a soft noise overlay —
 * same aesthetic as Muse / Pi.ai / Claude landing pages. Pure CSS/SVG, no deps.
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
        background:
          'radial-gradient(ellipse at 20% 30%, rgba(255, 75, 31, 0.55) 0%, transparent 55%), ' +
          'radial-gradient(ellipse at 80% 70%, rgba(80, 120, 255, 0.45) 0%, transparent 60%), ' +
          'radial-gradient(ellipse at 50% 100%, rgba(180, 70, 255, 0.35) 0%, transparent 60%), ' +
          '#0a0e12',
          border: '1px solid var(--border-strong)',
      }}
    >
      {/* Animated orbs */}
      <div
        style={{
          position: 'absolute',
          top: '-20%',
          left: '-10%',
          width: '60%',
          height: '60%',
          borderRadius: '50%',
          background: 'radial-gradient(circle at 30% 30%, rgba(255, 75, 31, 0.9) 0%, rgba(255, 75, 31, 0) 65%)',
          filter: 'blur(60px)',
          animation: 'mp-float-a 12s ease-in-out infinite',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '-30%',
          right: '-20%',
          width: '70%',
          height: '70%',
          borderRadius: '50%',
          background: 'radial-gradient(circle at 60% 50%, rgba(90, 140, 255, 0.85) 0%, rgba(90, 140, 255, 0) 65%)',
          filter: 'blur(70px)',
          animation: 'mp-float-b 15s ease-in-out infinite',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '25%',
          right: '15%',
          width: '45%',
          height: '45%',
          borderRadius: '50%',
          background: 'radial-gradient(circle at 50% 50%, rgba(200, 80, 255, 0.7) 0%, rgba(200, 80, 255, 0) 65%)',
          filter: 'blur(50px)',
          animation: 'mp-float-c 10s ease-in-out infinite',
        }}
      />

      {/* Subtle grid overlay */}
      <svg
        width="100%"
        height="100%"
        style={{ position: 'absolute', inset: 0, opacity: 0.12, mixBlendMode: 'overlay' }}
      >
        <defs>
          <pattern id="mp-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#mp-grid)" />
      </svg>

      {/* Noise / film grain for depth — SVG fractal noise */}
      <svg
        width="100%"
        height="100%"
        style={{ position: 'absolute', inset: 0, opacity: 0.18, mixBlendMode: 'overlay' }}
      >
        <defs>
          <filter id="mp-noise">
            <feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="2" stitchTiles="stitch" />
            <feColorMatrix type="matrix" values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1   0 0 0 1 0" />
          </filter>
        </defs>
        <rect width="100%" height="100%" filter="url(#mp-noise)" />
      </svg>

      {/* Edge gradient scrim for depth against page bg */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at center, transparent 40%, rgba(10, 14, 18, 0.55) 100%)',
        }}
      />

      <style>
        {`
          @keyframes mp-float-a {
            0%, 100% { transform: translate(0, 0) scale(1); }
            50% { transform: translate(8%, 6%) scale(1.08); }
          }
          @keyframes mp-float-b {
            0%, 100% { transform: translate(0, 0) scale(1); }
            50% { transform: translate(-6%, -4%) scale(1.05); }
          }
          @keyframes mp-float-c {
            0%, 100% { transform: translate(0, 0) scale(1); }
            50% { transform: translate(4%, -8%) scale(1.1); }
          }
          @media (prefers-reduced-motion: reduce) {
            div[aria-hidden] > div { animation: none !important; }
          }
        `}
      </style>
    </div>
  );
}
