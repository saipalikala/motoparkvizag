import { useId } from 'react';

/**
 * MotoBuddy — full-body animated mech mascot (front-facing, chunky proportions).
 * Transformer-style: yellow armour, glowing blue eyes, car-chest with headlights
 * + grille, door-wings, wheel calves. Original/generic (no trademarked character).
 *
 * "Alive" like a Muse-style avatar: idle float, head sway, arm sway, wing flutter,
 * eye-glow pulse — and on hover it waves and its eyes brighten. All motion is
 * transform/opacity only (compositor-cheap, no filters) and respects
 * prefers-reduced-motion.
 */
export default function MotoBuddyRobot({ height = 300, animated = true }) {
  const uid = useId().replace(/:/g, '');
  const width = Math.round((height * 120) / 220);
  const shell = `r-shell-${uid}`;
  const shellD = `r-shelld-${uid}`;
  const steel = `r-steel-${uid}`;
  const dark = `r-dark-${uid}`;
  const eye = `r-eye-${uid}`;
  const lamp = `r-lamp-${uid}`;
  const root = `mb-${uid}`;

  return (
    <svg
      className={animated ? root : undefined}
      width={width}
      height={height}
      viewBox="0 0 120 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="MotoBuddy robot"
    >
      <defs>
        <linearGradient id={shell} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd94c" />
          <stop offset="0.5" stopColor="#f6b500" />
          <stop offset="1" stopColor="#bd7d00" />
        </linearGradient>
        <linearGradient id={shellD} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dca000" />
          <stop offset="1" stopColor="#7e5300" />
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
        <radialGradient id={lamp} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff6e0" />
          <stop offset="0.6" stopColor="#ffd27a" />
          <stop offset="1" stopColor="#c98a2a" />
        </radialGradient>
      </defs>

      {/* ground shadow */}
      <ellipse cx="60" cy="214" rx="34" ry="5" fill="#000" opacity="0.14" />

      <g className="mb-float">
        {/* ---- Door-wings (behind) ---- */}
        <g className="mb-wing-l">
          <polygon points="24,58 40,66 35,96 19,86" fill={`url(#${shellD})`} stroke="#6b4700" strokeWidth="0.8" strokeLinejoin="round" />
          <polygon points="24,58 40,66 38,74 23,66" fill="#15171c" />
        </g>
        <g className="mb-wing-r">
          <polygon points="96,58 80,66 85,96 101,86" fill={`url(#${shellD})`} stroke="#6b4700" strokeWidth="0.8" strokeLinejoin="round" />
          <polygon points="96,58 80,66 82,74 97,66" fill="#15171c" />
        </g>

        {/* ---- Legs ---- */}
        {/* left */}
        <polygon points="47,132 58,132 56,168 48,168" fill={`url(#${shell})`} stroke="#8a5c00" strokeWidth="0.6" strokeLinejoin="round" />
        <polygon points="48,168 56,168 55,198 49,198" fill={`url(#${shell})`} stroke="#8a5c00" strokeWidth="0.6" strokeLinejoin="round" />
        <circle cx="45" cy="182" r="7.5" fill={`url(#${dark})`} />
        <circle cx="45" cy="182" r="3" fill={`url(#${steel})`} />
        <polygon points="43,198 59,198 61,210 40,210" fill={`url(#${shell})`} stroke="#8a5c00" strokeWidth="0.6" strokeLinejoin="round" />
        <rect x="40" y="208" width="21" height="5" rx="2" fill={`url(#${dark})`} />
        {/* right */}
        <polygon points="73,132 62,132 64,168 72,168" fill={`url(#${shell})`} stroke="#8a5c00" strokeWidth="0.6" strokeLinejoin="round" />
        <polygon points="72,168 64,168 65,198 71,198" fill={`url(#${shell})`} stroke="#8a5c00" strokeWidth="0.6" strokeLinejoin="round" />
        <circle cx="75" cy="182" r="7.5" fill={`url(#${dark})`} />
        <circle cx="75" cy="182" r="3" fill={`url(#${steel})`} />
        <polygon points="77,198 61,198 59,210 80,210" fill={`url(#${shell})`} stroke="#8a5c00" strokeWidth="0.6" strokeLinejoin="round" />
        <rect x="59" y="208" width="21" height="5" rx="2" fill={`url(#${dark})`} />

        {/* ---- Hips ---- */}
        <rect x="45" y="120" width="30" height="16" rx="4" fill={`url(#${dark})`} stroke="#0a0d12" strokeWidth="0.5" />

        {/* ---- Left arm ---- */}
        <g className="mb-arm-l">
          <polygon points="33,86 44,86 42,106 33,106" fill={`url(#${shell})`} stroke="#8a5c00" strokeWidth="0.6" strokeLinejoin="round" />
          <polygon points="32,106 43,106 44,124 31,124" fill={`url(#${shell})`} stroke="#8a5c00" strokeWidth="0.6" strokeLinejoin="round" />
          <rect x="30" y="122" width="14" height="12" rx="4" fill={`url(#${dark})`} stroke="#0a0d12" strokeWidth="0.5" />
        </g>
        {/* ---- Right arm ---- */}
        <g className="mb-arm-r">
          <polygon points="87,86 76,86 78,106 87,106" fill={`url(#${shell})`} stroke="#8a5c00" strokeWidth="0.6" strokeLinejoin="round" />
          <polygon points="88,106 77,106 76,124 89,124" fill={`url(#${shell})`} stroke="#8a5c00" strokeWidth="0.6" strokeLinejoin="round" />
          <rect x="76" y="122" width="14" height="12" rx="4" fill={`url(#${dark})`} stroke="#0a0d12" strokeWidth="0.5" />
        </g>

        {/* ---- Torso (car-chest) ---- */}
        <rect x="42" y="78" width="36" height="42" rx="6" fill={`url(#${steel})`} stroke="#222831" strokeWidth="0.8" />
        {/* shoulder pauldrons */}
        <polygon points="34,76 51,73 51,88 36,91" fill={`url(#${shell})`} stroke="#8a5c00" strokeWidth="0.6" strokeLinejoin="round" />
        <polygon points="86,76 69,73 69,88 84,91" fill={`url(#${shell})`} stroke="#8a5c00" strokeWidth="0.6" strokeLinejoin="round" />
        {/* headlights */}
        <circle cx="51" cy="90" r="5" fill={`url(#${lamp})`} stroke="#2a313b" strokeWidth="0.6" />
        <circle cx="69" cy="90" r="5" fill={`url(#${lamp})`} stroke="#2a313b" strokeWidth="0.6" />
        {/* grille */}
        <rect x="48" y="100" width="24" height="14" rx="2" fill={`url(#${dark})`} />
        <g stroke="#454d59" strokeWidth="1" strokeLinecap="round">
          <line x1="52" y1="102" x2="52" y2="112" />
          <line x1="56" y1="102" x2="56" y2="112" />
          <line x1="60" y1="102" x2="60" y2="112" />
          <line x1="64" y1="102" x2="64" y2="112" />
          <line x1="68" y1="102" x2="68" y2="112" />
        </g>

        {/* ---- Neck ---- */}
        <rect x="54" y="66" width="12" height="10" rx="2" fill={`url(#${dark})`} />

        {/* ---- Head ---- */}
        <g className="mb-head">
          {/* antennae */}
          <g stroke={`url(#${shellD})`} strokeWidth="2" strokeLinecap="round">
            <line x1="50" y1="26" x2="46" y2="13" />
            <line x1="70" y1="26" x2="74" y2="13" />
          </g>
          <circle cx="45.4" cy="12.4" r="1.6" fill="#ffd94c" />
          <circle cx="74.6" cy="12.4" r="1.6" fill="#ffd94c" />
          {/* helmet */}
          <rect x="43" y="24" width="34" height="44" rx="14" fill={`url(#${shell})`} stroke="#8a5c00" strokeWidth="0.7" />
          <path d="M49 30 C54 27 66 27 71 30" stroke="#fff1b8" strokeWidth="1.3" strokeLinecap="round" opacity="0.7" fill="none" />
          {/* brow / visor housing */}
          <rect x="46" y="36" width="28" height="10" rx="3" fill={`url(#${dark})`} stroke="#0a0d12" strokeWidth="0.5" />
          {/* eyes */}
          <g className="mb-eyes">
            <polygon points="48,38 58,40 57.3,44.4 47,42.6" fill={`url(#${eye})`} />
            <polygon points="72,38 62,40 62.7,44.4 73,42.6" fill={`url(#${eye})`} />
            <circle cx="50.5" cy="40.2" r="0.9" fill="#fff" opacity="0.9" />
            <circle cx="69.5" cy="40.2" r="0.9" fill="#fff" opacity="0.9" />
          </g>
          {/* grille mouth */}
          <rect x="50" y="52" width="20" height="11" rx="2" fill={`url(#${steel})`} stroke="#222831" strokeWidth="0.6" />
          <g stroke="#1c222b" strokeWidth="1" strokeLinecap="round">
            <line x1="55" y1="54" x2="55" y2="61" />
            <line x1="60" y1="54" x2="60" y2="61" />
            <line x1="65" y1="54" x2="65" y2="61" />
          </g>
        </g>
      </g>

      <style>{`
        .${root} .mb-float { animation: fl-${uid} 3.4s ease-in-out infinite; }
        @keyframes fl-${uid} { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-5px)} }

        .${root} .mb-head { transform-box: fill-box; transform-origin: 50% 100%; animation: hd-${uid} 5s ease-in-out infinite; }
        @keyframes hd-${uid} { 0%,100%{transform:rotate(-2.4deg)} 50%{transform:rotate(2.4deg)} }

        .${root} .mb-arm-l { transform-box: fill-box; transform-origin: 50% 6%; animation: al-${uid} 4.2s ease-in-out infinite; }
        @keyframes al-${uid} { 0%,100%{transform:rotate(3deg)} 50%{transform:rotate(-4deg)} }
        .${root} .mb-arm-r { transform-box: fill-box; transform-origin: 50% 6%; animation: ar-${uid} 4.2s ease-in-out infinite; }
        @keyframes ar-${uid} { 0%,100%{transform:rotate(-3deg)} 50%{transform:rotate(4deg)} }

        .${root} .mb-wing-l { transform-box: fill-box; transform-origin: 50% 100%; animation: wl-${uid} 4.8s ease-in-out infinite; }
        @keyframes wl-${uid} { 0%,100%{transform:rotate(-1.5deg)} 50%{transform:rotate(3deg)} }
        .${root} .mb-wing-r { transform-box: fill-box; transform-origin: 50% 100%; animation: wr-${uid} 4.8s ease-in-out infinite; }
        @keyframes wr-${uid} { 0%,100%{transform:rotate(1.5deg)} 50%{transform:rotate(-3deg)} }

        .${root} .mb-eyes { animation: ey-${uid} 2.4s ease-in-out infinite; }
        @keyframes ey-${uid} { 0%,100%{opacity:1} 50%{opacity:.5} }

        /* hover: perk up — right arm waves, eyes lock on */
        .${root}:hover .mb-arm-r { transform-box: fill-box; transform-origin: 50% 6%; animation: wv-${uid} .9s ease-in-out infinite; }
        @keyframes wv-${uid} { 0%,100%{transform:rotate(4deg)} 50%{transform:rotate(-40deg)} }
        .${root}:hover .mb-eyes { animation: none; opacity: 1; }
        .${root}:hover .mb-float { animation-duration: 2.2s; }

        @media (prefers-reduced-motion: reduce) {
          .${root} .mb-float, .${root} .mb-head, .${root} .mb-arm-l, .${root} .mb-arm-r,
          .${root} .mb-wing-l, .${root} .mb-wing-r, .${root} .mb-eyes,
          .${root}:hover .mb-arm-r { animation: none; }
        }
      `}</style>
    </svg>
  );
}
