import { useId } from 'react';

/**
 * MotoBuddy mascot — a transformer/mecha motorcycle-helmet head.
 * Pure SVG: crisp at any size, GPU-cheap (optional opacity-only glow pulse).
 * 3D look comes from layered gradients + a rim highlight, no filters.
 */
export default function MotoBuddyAvatar({ size = 44, animated = true }) {
  const id = useId().replace(/:/g, '');
  const steel = `steel-${id}`;
  const steelDark = `steelDark-${id}`;
  const visor = `visor-${id}`;
  const glow = `glow-${id}`;

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="MotoBuddy">
      <defs>
        {/* brushed-steel body: light top-left -> dark bottom-right (convex 3D) */}
        <linearGradient id={steel} x1="18" y1="6" x2="48" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#eef1f6" />
          <stop offset="0.45" stopColor="#aab2c0" />
          <stop offset="1" stopColor="#5b616d" />
        </linearGradient>
        <linearGradient id={steelDark} x1="20" y1="8" x2="44" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#8a91a0" />
          <stop offset="1" stopColor="#3a3f49" />
        </linearGradient>
        {/* visor glass */}
        <linearGradient id={visor} x1="16" y1="24" x2="48" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#1a1f28" />
          <stop offset="1" stopColor="#0a0d12" />
        </linearGradient>
        {/* accent glow */}
        <radialGradient id={glow} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ff6a3d" />
          <stop offset="0.6" stopColor="#ff4b1f" />
          <stop offset="1" stopColor="#ff4b1f" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* antenna / sensor */}
      <rect x="30.5" y="2.5" width="3" height="6" rx="1.5" fill={`url(#${steelDark})`} />
      <circle cx="32" cy="3" r="2.4" fill={`url(#${glow})`}>
        {animated && <animate attributeName="opacity" values="1;0.5;1" dur="2.4s" repeatCount="indefinite" />}
      </circle>

      {/* head shell — full-face helmet silhouette */}
      <path
        d="M32 7
           C43 7 50.5 14 50.5 26
           L50.5 37
           C50.5 46 46.5 52 40 55.5
           C37.5 56.8 35 57.5 32 57.5
           C29 57.5 26.5 56.8 24 55.5
           C17.5 52 13.5 46 13.5 37
           L13.5 26
           C13.5 14 21 7 32 7 Z"
        fill={`url(#${steel})`}
        stroke="#2b2f38"
        strokeWidth="1"
      />

      {/* top crest ridge */}
      <path d="M32 8.5 C40 8.5 45.5 13.5 46.5 21 L17.5 21 C18.5 13.5 24 8.5 32 8.5 Z" fill={`url(#${steelDark})`} opacity="0.85" />
      {/* center seam */}
      <rect x="31.2" y="9" width="1.6" height="12" rx="0.8" fill="#2b2f38" opacity="0.5" />

      {/* side armor vents */}
      <path d="M12.5 30 l-3 2 0 7 3 2 z" fill={`url(#${steelDark})`} stroke="#2b2f38" strokeWidth="0.8" />
      <path d="M51.5 30 l3 2 0 7 -3 2 z" fill={`url(#${steelDark})`} stroke="#2b2f38" strokeWidth="0.8" />

      {/* visor housing */}
      <path d="M16 25 L48 25 C49 25 49.5 25.6 49.4 26.6 L48.4 35 C48.2 36.4 47 37.4 45.6 37.4 L18.4 37.4 C17 37.4 15.8 36.4 15.6 35 L14.6 26.6 C14.5 25.6 15 25 16 25 Z" fill={`url(#${visor})`} stroke="#2b2f38" strokeWidth="1" />

      {/* visor glow strip */}
      <rect x="18" y="29.6" width="28" height="2.4" rx="1.2" fill="#ff4b1f" opacity="0.35" />
      {/* eyes */}
      <g>
        <ellipse cx="24" cy="31" rx="4.2" ry="2.6" fill={`url(#${glow})`} />
        <ellipse cx="40" cy="31" rx="4.2" ry="2.6" fill={`url(#${glow})`} />
        <circle cx="24" cy="31" r="1.5" fill="#ffd9c9" />
        <circle cx="40" cy="31" r="1.5" fill="#ffd9c9" />
        {animated && (
          <animate attributeName="opacity" values="1;0.65;1" dur="3s" repeatCount="indefinite" />
        )}
      </g>

      {/* chin / mouth guard with vents */}
      <path d="M22 42 L42 42 C42 49 38 54 32 54 C26 54 22 49 22 42 Z" fill={`url(#${steelDark})`} stroke="#2b2f38" strokeWidth="1" />
      <line x1="26" y1="46" x2="38" y2="46" stroke="#1a1d23" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="27" y1="49" x2="37" y2="49" stroke="#1a1d23" strokeWidth="1.2" strokeLinecap="round" />

      {/* rim highlight (top-left) for 3D pop */}
      <path d="M32 8.5 C25 8.5 19.5 12.5 17 18.5" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" opacity="0.6" fill="none" />
    </svg>
  );
}
