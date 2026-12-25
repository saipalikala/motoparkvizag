import { useId } from 'react';

/**
 * MotoBuddy mascot — a front-facing transformer-style mech head: yellow armored
 * helmet, glowing blue visor eyes, metallic battle-mask grille and antennae.
 * Original/generic (not a trademarked character) — reads clearly at avatar size.
 * Pure SVG, GPU-cheap: the only motion is an opacity pulse on the eye glow.
 */
export default function MotoBuddyAvatar({ size = 44, animated = true }) {
  const id = useId().replace(/:/g, '');
  const shell = `shell-${id}`;
  const shellDark = `shelld-${id}`;
  const steel = `steel-${id}`;
  const dark = `dark-${id}`;
  const eye = `eye-${id}`;
  const glow = `glow-${id}`;

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="MotoBuddy">
      <defs>
        <linearGradient id={shell} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd94c" />
          <stop offset="0.5" stopColor="#f6b500" />
          <stop offset="1" stopColor="#bd7d00" />
        </linearGradient>
        <linearGradient id={shellDark} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dca000" />
          <stop offset="1" stopColor="#875800" />
        </linearGradient>
        <linearGradient id={steel} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#aab4c2" />
          <stop offset="0.55" stopColor="#5c6572" />
          <stop offset="1" stopColor="#333a44" />
        </linearGradient>
        <linearGradient id={dark} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2b313a" />
          <stop offset="1" stopColor="#11141a" />
        </linearGradient>
        <radialGradient id={eye} cx="0.5" cy="0.45" r="0.6">
          <stop offset="0" stopColor="#f2fbff" />
          <stop offset="0.4" stopColor="#7cceff" />
          <stop offset="0.8" stopColor="#1f8cff" />
          <stop offset="1" stopColor="#0c66c8" />
        </radialGradient>
        <radialGradient id={glow} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#6cc6ff" stopOpacity="0.9" />
          <stop offset="1" stopColor="#6cc6ff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* ---- Antennae ---- */}
      <g stroke={`url(#${shellDark})`} strokeWidth="1.6" strokeLinecap="round">
        <line x1="27" y1="10" x2="24" y2="3.5" />
        <line x1="37" y1="10" x2="40" y2="3.5" />
      </g>
      <circle cx="23.6" cy="3.2" r="1.3" fill="#ffd94c" />
      <circle cx="40.4" cy="3.2" r="1.3" fill="#ffd94c" />

      {/* ---- Side helmet / cheek armor (behind main head) ---- */}
      <path d="M17 25 L22 22 L23 42 L17.5 37 Z" fill={`url(#${shellDark})`} stroke="#6b4700" strokeWidth="0.5" strokeLinejoin="round" />
      <path d="M47 25 L42 22 L41 42 L46.5 37 Z" fill={`url(#${shellDark})`} stroke="#6b4700" strokeWidth="0.5" strokeLinejoin="round" />

      {/* ---- Head shell ---- */}
      <path
        d="M32 7 C26 7 21.5 9.5 20.4 15.5 L19 22 C18.4 30 20.4 40 26 47.5 C28 50.4 30 51.8 32 52.4 C34 51.8 36 50.4 38 47.5 C43.6 40 45.6 30 45 22 L43.6 15.5 C42.5 9.5 38 7 32 7 Z"
        fill={`url(#${shell})`}
        stroke="#8a5c00"
        strokeWidth="0.6"
        strokeLinejoin="round"
      />
      {/* crown highlight + central crest */}
      <path d="M24 12 C27 9.5 37 9.5 40 12" stroke="#fff1b8" strokeWidth="1.1" strokeLinecap="round" opacity="0.7" fill="none" />
      <path d="M31 9 L33 9 L32.4 20 L31.6 20 Z" fill={`url(#${shellDark})`} />
      {/* forehead panel seams */}
      <g stroke="#9c6a00" strokeWidth="0.5" opacity="0.8">
        <line x1="22.5" y1="20" x2="25" y2="22" />
        <line x1="41.5" y1="20" x2="39" y2="22" />
      </g>

      {/* ---- Brow / visor housing ---- */}
      <path d="M21 24 C26 22 38 22 43 24 L42.5 30 C38 28.5 26 28.5 21.5 30 Z" fill={`url(#${dark})`} stroke="#0a0d12" strokeWidth="0.5" strokeLinejoin="round" />

      {/* ---- Eyes (glowing visor) ---- */}
      <g>
        {/* soft glow */}
        <g>
          <ellipse cx="26.6" cy="27.4" rx="5" ry="3.6" fill={`url(#${glow})`} />
          <ellipse cx="37.4" cy="27.4" rx="5" ry="3.6" fill={`url(#${glow})`} />
          {animated && <animate attributeName="opacity" values="1;0.45;1" dur="2.4s" repeatCount="indefinite" />}
        </g>
        {/* crisp eyes, angled inward */}
        <path d="M22.5 25.6 L30 27 L29.4 29.8 L22 28.4 Z" fill={`url(#${eye})`} />
        <path d="M41.5 25.6 L34 27 L34.6 29.8 L42 28.4 Z" fill={`url(#${eye})`} />
        <circle cx="25" cy="27.2" r="0.8" fill="#ffffff" opacity="0.9" />
        <circle cx="39" cy="27.2" r="0.8" fill="#ffffff" opacity="0.9" />
      </g>

      {/* ---- Nose ridge ---- */}
      <path d="M31 31 L33 31 L32.4 38 L31.6 38 Z" fill={`url(#${steel})`} stroke="#2a313b" strokeWidth="0.4" />

      {/* ---- Mouth / battle-mask grille ---- */}
      <path d="M25.5 39 L38.5 39 L36.5 47 L27.5 47 Z" fill={`url(#${steel})`} stroke="#222831" strokeWidth="0.6" strokeLinejoin="round" />
      <g stroke="#1c222b" strokeWidth="0.8" strokeLinecap="round">
        <line x1="29" y1="40.5" x2="28.4" y2="45.6" />
        <line x1="32" y1="40.5" x2="32" y2="45.8" />
        <line x1="35" y1="40.5" x2="35.6" y2="45.6" />
      </g>
      {/* chin plate */}
      <path d="M27.8 47 L36.2 47 L32 51.4 Z" fill={`url(#${shell})`} stroke="#8a5c00" strokeWidth="0.5" strokeLinejoin="round" />

      {/* ---- Rivets / mechanical detail ---- */}
      <g fill={`url(#${steel})`} stroke="#2a313b" strokeWidth="0.3">
        <circle cx="20.4" cy="24.5" r="1" />
        <circle cx="43.6" cy="24.5" r="1" />
        <circle cx="22.2" cy="39.5" r="0.9" />
        <circle cx="41.8" cy="39.5" r="0.9" />
      </g>
    </svg>
  );
}
