import { useId } from 'react';

/**
 * MotoBuddy mascot — a side-profile of the Royal Enfield Continental GT 650
 * cafe racer: spoked wheels, teardrop tank, humped cafe seat/cowl, round
 * headlight (glowing accent), peashooter exhaust, parallel-twin engine.
 * Pure SVG — crisp at any size, GPU-cheap (opacity-only headlight pulse, no filters).
 */
export default function MotoBuddyAvatar({ size = 44, animated = true }) {
  const id = useId().replace(/:/g, '');
  const chrome = `chrome-${id}`;
  const tank = `tank-${id}`;
  const gun = `gun-${id}`;
  const beam = `beam-${id}`;
  const tyre = `tyre-${id}`;

  const spokes = (cx, cy, r) =>
    Array.from({ length: 8 }).map((_, i) => {
      const a = (i * Math.PI) / 4;
      return (
        <line
          key={i}
          x1={cx + Math.cos(a) * 2.2}
          y1={cy + Math.sin(a) * 2.2}
          x2={cx + Math.cos(a) * r}
          y2={cy + Math.sin(a) * r}
          stroke="#c9d0db"
          strokeWidth="0.7"
        />
      );
    });

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="MotoBuddy — GT 650">
      <defs>
        <linearGradient id={chrome} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3f6fa" />
          <stop offset="0.5" stopColor="#9aa3b1" />
          <stop offset="0.55" stopColor="#5f6773" />
          <stop offset="1" stopColor="#cfd6e0" />
        </linearGradient>
        <linearGradient id={tank} x1="24" y1="26" x2="30" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ff6a3d" />
          <stop offset="1" stopColor="#d4330c" />
        </linearGradient>
        <linearGradient id={gun} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a3f49" />
          <stop offset="1" stopColor="#13161c" />
        </linearGradient>
        <radialGradient id={beam} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff4e6" />
          <stop offset="0.4" stopColor="#ffb27a" />
          <stop offset="0.75" stopColor="#ff6a3d" />
          <stop offset="1" stopColor="#ff4b1f" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={tyre} cx="0.5" cy="0.4" r="0.6">
          <stop offset="0" stopColor="#2a2f37" />
          <stop offset="1" stopColor="#0b0e13" />
        </radialGradient>
      </defs>

      {/* ---- Wheels ---- */}
      {/* rear (left) */}
      <circle cx="16" cy="45" r="11" fill={`url(#${tyre})`} />
      <circle cx="16" cy="45" r="7.6" fill="none" stroke={`url(#${chrome})`} strokeWidth="1.5" />
      {spokes(16, 45, 7)}
      <circle cx="16" cy="45" r="2.1" fill={`url(#${chrome})`} stroke="#23272f" strokeWidth="0.5" />
      {/* front (right) */}
      <circle cx="48" cy="45" r="11" fill={`url(#${tyre})`} />
      <circle cx="48" cy="45" r="7.6" fill="none" stroke={`url(#${chrome})`} strokeWidth="1.5" />
      {spokes(48, 45, 7)}
      <circle cx="48" cy="45" r="2.1" fill={`url(#${chrome})`} stroke="#23272f" strokeWidth="0.5" />

      {/* ---- Engine (parallel twin) ---- */}
      <path d="M25 37 L39 37 L37 45 L27 45 Z" fill={`url(#${gun})`} stroke="#23272f" strokeWidth="0.8" strokeLinejoin="round" />
      <g stroke="#0a0d12" strokeWidth="0.8" strokeLinecap="round">
        <line x1="27" y1="39" x2="37" y2="39" />
        <line x1="27" y1="41" x2="37" y2="41" />
        <line x1="28" y1="43" x2="36" y2="43" />
      </g>

      {/* ---- Exhaust (peashooter) ---- */}
      <path d="M26 44 C20 45 15 45.5 8 46.5 L8 48.5 C15 47.5 21 47 27 46 Z" fill={`url(#${chrome})`} stroke="#23272f" strokeWidth="0.6" strokeLinejoin="round" />

      {/* ---- Frame tubes ---- */}
      <g stroke="#6b7380" strokeWidth="2" strokeLinecap="round">
        <line x1="40" y1="30" x2="48" y2="43" />
        <line x1="24" y1="34" x2="17" y2="43" />
      </g>

      {/* ---- Tank (teardrop, GT 650 racing red) ---- */}
      <path d="M22 33 C22 28 27 26 33 26 C37 26 40 28 40 31 C40 33 38 34.5 34 35 L24 35.5 C22.5 35.5 22 34.5 22 33 Z" fill={`url(#${tank})`} stroke="#8a2308" strokeWidth="0.6" />
      <path d="M24 29 C27 27.6 31 27.4 35 28.2" stroke="#ffd9c9" strokeWidth="1" strokeLinecap="round" opacity="0.7" fill="none" />

      {/* ---- Seat + cafe cowl ---- */}
      <path d="M40 31 L52 30.5 C53.5 30.5 54 31.5 53 32.6 L50 35.5 L40 35 Z" fill={`url(#${gun})`} stroke="#23272f" strokeWidth="0.7" strokeLinejoin="round" />
      <path d="M40 31 L45 31 L44.5 33.5 L40 33.5 Z" fill="#0c0f14" />

      {/* ---- Front fork + clip-on ---- */}
      <g stroke={`url(#${chrome})`} strokeWidth="2" strokeLinecap="round">
        <line x1="52" y1="31" x2="48" y2="43" />
      </g>
      <line x1="50" y1="30" x2="54" y2="29.5" stroke="#6b7380" strokeWidth="1.6" strokeLinecap="round" />

      {/* ---- Round headlight (glowing) ---- */}
      <circle cx="53.5" cy="31" r="4.4" fill="#0b0e13" stroke={`url(#${chrome})`} strokeWidth="1.2" />
      <circle cx="53.5" cy="31" r="3" fill={`url(#${beam})`}>
        {animated && <animate attributeName="opacity" values="1;0.55;1" dur="2.6s" repeatCount="indefinite" />}
      </circle>
      <circle cx="52.4" cy="29.9" r="0.8" fill="#ffffff" opacity="0.9" />

      {/* ---- Front mudguard ---- */}
      <path d="M43 39 C45 36 51 36 53 39" stroke={`url(#${chrome})`} strokeWidth="1.6" strokeLinecap="round" fill="none" />
    </svg>
  );
}
