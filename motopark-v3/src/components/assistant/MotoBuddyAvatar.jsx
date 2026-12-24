import { useId } from 'react';

/**
 * MotoBuddy mascot — a Royal Enfield Continental GT 650 reimagined as a
 * Transformers-style chrome mecha head. GT 650 cues: round headlight (forehead
 * optic), twin round instrument gauges (eyes), chrome cafe-racer bodywork,
 * handlebar-mirror antennae, engine-fin grille jaw.
 * Pure SVG — crisp at any size, GPU-cheap (opacity-only glow pulse, no filters).
 */
export default function MotoBuddyAvatar({ size = 44, animated = true }) {
  const id = useId().replace(/:/g, '');
  const chrome = `chrome-${id}`;
  const chromeV = `chromeV-${id}`;
  const dark = `dark-${id}`;
  const visor = `visor-${id}`;
  const beam = `beam-${id}`;
  const eye = `eye-${id}`;

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="MotoBuddy — GT 650">
      <defs>
        {/* polished chrome: banded light→dark→light reflection */}
        <linearGradient id={chrome} x1="0" y1="6" x2="0" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.22" stopColor="#d2d9e2" />
          <stop offset="0.5" stopColor="#848d9c" />
          <stop offset="0.56" stopColor="#5a626e" />
          <stop offset="0.8" stopColor="#b9c0cc" />
          <stop offset="1" stopColor="#eef1f6" />
        </linearGradient>
        <linearGradient id={chromeV} x1="12" y1="0" x2="52" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#5a626e" />
          <stop offset="0.5" stopColor="#eef1f6" />
          <stop offset="1" stopColor="#5a626e" />
        </linearGradient>
        <linearGradient id={dark} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a3f49" />
          <stop offset="1" stopColor="#15181e" />
        </linearGradient>
        <linearGradient id={visor} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1b2129" />
          <stop offset="1" stopColor="#0a0d12" />
        </linearGradient>
        <radialGradient id={beam} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff4e6" />
          <stop offset="0.35" stopColor="#ffb27a" />
          <stop offset="0.7" stopColor="#ff6a3d" />
          <stop offset="1" stopColor="#ff4b1f" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={eye} cx="0.5" cy="0.45" r="0.55">
          <stop offset="0" stopColor="#fff2ea" />
          <stop offset="0.5" stopColor="#ff6a3d" />
          <stop offset="1" stopColor="#ff4b1f" />
        </radialGradient>
      </defs>

      {/* handlebar-mirror antennae */}
      <g stroke={`url(#${chromeV})`} strokeWidth="2" strokeLinecap="round">
        <line x1="21" y1="12" x2="15" y2="4" />
        <line x1="43" y1="12" x2="49" y2="4" />
      </g>
      <circle cx="14.5" cy="3.5" r="2.4" fill={`url(#${chrome})`} stroke="#2b2f38" strokeWidth="0.6" />
      <circle cx="49.5" cy="3.5" r="2.4" fill={`url(#${chrome})`} stroke="#2b2f38" strokeWidth="0.6" />

      {/* head shell — angular chrome helmet */}
      <path
        d="M32 8
           L45 12 C49 14 51 18 51 24
           L51 34 C51 43 46 50 39 54
           L32 56 L25 54 C18 50 13 43 13 34
           L13 24 C13 18 15 14 19 12 Z"
        fill={`url(#${chrome})`}
        stroke="#2b2f38"
        strokeWidth="1"
      />

      {/* forehead round HEADLIGHT (GT 650 signature) */}
      <circle cx="32" cy="18.5" r="6.4" fill={`url(#${chrome})`} stroke="#2b2f38" strokeWidth="1" />
      <circle cx="32" cy="18.5" r="4.6" fill="#0c0f14" />
      <circle cx="32" cy="18.5" r="4.4" fill={`url(#${beam})`}>
        {animated && <animate attributeName="opacity" values="1;0.55;1" dur="2.6s" repeatCount="indefinite" />}
      </circle>
      <circle cx="30.3" cy="16.8" r="1" fill="#ffffff" opacity="0.9" />

      {/* visor brow band */}
      <path d="M15 27 L49 27 C50 27 50.5 27.7 50.3 28.8 L49.4 33 C49.2 34.3 48 35.2 46.6 35.2 L17.4 35.2 C16 35.2 14.8 34.3 14.6 33 L13.7 28.8 C13.5 27.7 14 27 15 27 Z" fill={`url(#${visor})`} stroke="#2b2f38" strokeWidth="1" />

      {/* twin round instrument-gauge EYES */}
      <g>
        <circle cx="24" cy="31" r="3.9" fill="#0c0f14" stroke={`url(#${chromeV})`} strokeWidth="1.4" />
        <circle cx="40" cy="31" r="3.9" fill="#0c0f14" stroke={`url(#${chromeV})`} strokeWidth="1.4" />
        <circle cx="24" cy="31" r="2.4" fill={`url(#${eye})`} />
        <circle cx="40" cy="31" r="2.4" fill={`url(#${eye})`} />
        <circle cx="24" cy="31" r="0.9" fill="#fff4ec" />
        <circle cx="40" cy="31" r="0.9" fill="#fff4ec" />
        {animated && <animate attributeName="opacity" values="1;0.7;1" dur="3.2s" repeatCount="indefinite" />}
      </g>

      {/* cheek armour panels */}
      <path d="M13.5 30 l-2.5 2 0 6 2.5 2 z" fill={`url(#${dark})`} stroke="#2b2f38" strokeWidth="0.7" />
      <path d="M50.5 30 l2.5 2 0 6 -2.5 2 z" fill={`url(#${dark})`} stroke="#2b2f38" strokeWidth="0.7" />

      {/* tank-shaped jaw with engine-fin grille */}
      <path d="M22 40 L42 40 C42 48 37.5 54 32 54 C26.5 54 22 48 22 40 Z" fill={`url(#${chrome})`} stroke="#2b2f38" strokeWidth="1" />
      <rect x="25" y="42" width="14" height="9" rx="2" fill={`url(#${dark})`} />
      <line x1="27" y1="44.5" x2="37" y2="44.5" stroke="#070a0e" strokeWidth="1" strokeLinecap="round" />
      <line x1="27" y1="47" x2="37" y2="47" stroke="#070a0e" strokeWidth="1" strokeLinecap="round" />
      <line x1="28" y1="49.5" x2="36" y2="49.5" stroke="#070a0e" strokeWidth="1" strokeLinecap="round" />

      {/* chrome rim highlight (top-left) */}
      <path d="M32 9.5 C26 10.5 21 13.5 18 19" stroke="#ffffff" strokeWidth="1.3" strokeLinecap="round" opacity="0.7" fill="none" />
    </svg>
  );
}
