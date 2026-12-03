import { useId } from 'react';

/**
 * Outer cream sandstone palace façade with fluted columns, carved capitals,
 * vertical Rajasthani miniature floral panels, and marble plinths.
 */
export function PalaceFacade({ className = '' }) {
  const id = useId();

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 900 720"
      fill="none"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    >
      <defs>
        <linearGradient id={`${id}-sandstone`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#C4935E" />
          <stop offset="25%" stopColor="#E6C79A" />
          <stop offset="50%" stopColor="#F1D9B5" />
          <stop offset="75%" stopColor="#D8AF7A" />
          <stop offset="100%" stopColor="#A97948" />
        </linearGradient>

        <linearGradient id={`${id}-sandstone-wall`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#DFBA88" />
          <stop offset="55%" stopColor="#CFA06A" />
          <stop offset="100%" stopColor="#B17F4C" />
        </linearGradient>

        {/* Ivory-ground Rajasthani miniature floral vine pattern for side pillar panels */}
        <pattern
          id={`${id}-ivory-floral`}
          x="0"
          y="0"
          width="40"
          height="56"
          patternUnits="userSpaceOnUse"
        >
          <rect width="40" height="56" fill="#F2E4CE" />
          <path
            d="M20 0 C12 14, 28 28, 20 56"
            stroke="#164E4A"
            strokeWidth="1.2"
            strokeOpacity="0.65"
            fill="none"
          />
          <circle cx="20" cy="14" r="5" fill="#B84B39" fillOpacity="0.82" />
          <circle cx="20" cy="14" r="2" fill="#E9D4A5" />
          <circle cx="11" cy="30" r="3.5" fill="#164E4A" fillOpacity="0.8" />
          <circle cx="29" cy="38" r="4" fill="#C6A15B" fillOpacity="0.85" />
          <circle cx="20" cy="48" r="4.5" fill="#1D5B79" fillOpacity="0.82" />
          <circle cx="20" cy="48" r="1.6" fill="#F5EBDD" />
        </pattern>
      </defs>

      {/* Outer Sandstone Wall */}
      <rect x="0" y="0" width="900" height="720" fill={`url(#${id}-sandstone-wall)`} />

      {/* Top Sandstone Cornice */}
      <rect x="0" y="0" width="900" height="22" fill={`url(#${id}-sandstone)`} />
      <line x1="0" y1="22" x2="900" y2="22" stroke="#7A4F28" strokeWidth="2" />

      {/* Left & Right Vertical Miniature Floral Panels */}
      <g>
        {/* Left outer panel */}
        <rect
          x="56"
          y="28"
          width="66"
          height="638"
          fill={`url(#${id}-ivory-floral)`}
          stroke="#C6A15B"
          strokeWidth="2"
        />
        <rect
          x="62"
          y="34"
          width="54"
          height="626"
          stroke="#164E4A"
          strokeWidth="1.2"
          strokeOpacity="0.7"
        />

        {/* Right outer panel */}
        <rect
          x="778"
          y="28"
          width="66"
          height="638"
          fill={`url(#${id}-ivory-floral)`}
          stroke="#C6A15B"
          strokeWidth="2"
        />
        <rect
          x="784"
          y="34"
          width="54"
          height="626"
          stroke="#164E4A"
          strokeWidth="1.2"
          strokeOpacity="0.7"
        />
      </g>

      {/* Left & Right Fluted Sandstone Columns */}
      {[18, 134, 742, 858].map((x) => (
        <g key={x}>
          {/* Column shaft */}
          <rect
            x={x}
            y="64"
            width="24"
            height="580"
            fill={`url(#${id}-sandstone)`}
            stroke="#8B5E34"
            strokeWidth="1"
          />
          {/* Fluting lines */}
          <line x1={x + 8} y1="68" x2={x + 8} y2="640" stroke="#9B6C3E" strokeWidth="0.8" strokeOpacity="0.55" />
          <line x1={x + 16} y1="68" x2={x + 16} y2="640" stroke="#9B6C3E" strokeWidth="0.8" strokeOpacity="0.55" />
          {/* Carved Capital */}
          <path
            d={`M${x - 5} 28 L${x + 29} 28 L${x + 25} 64 L${x - 1} 64 Z`}
            fill={`url(#${id}-sandstone)`}
            stroke="#8B5E34"
            strokeWidth="1.1"
          />
          {/* Marble Plinth Base */}
          <rect
            x={x - 4}
            y="644"
            width="32"
            height="32"
            fill="#EADCCB"
            stroke="#B89972"
            strokeWidth="1"
          />
        </g>
      ))}

      {/* Lower Marble Floor Sill */}
      <rect x="0" y="676" width="900" height="44" fill="#DFCBB0" />
      <line x1="0" y1="676" x2="900" y2="676" stroke="#9E774D" strokeWidth="1.5" />
    </svg>
  );
}
