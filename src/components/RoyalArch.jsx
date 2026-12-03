import { useId } from 'react';

/**
 * Recessed Rajasthani-Mughal palace arch with deep teal miniature floral
 * painting, cream sandstone archivolts, spandrel medallions, and dado panels.
 */
export function RoyalArch({ className = '' }) {
  const id = useId();

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 600 660"
      fill="none"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    >
      <defs>
        {/* Deep teal miniature floral pattern */}
        <pattern
          id={`${id}-teal-floral`}
          x="0"
          y="0"
          width="48"
          height="48"
          patternUnits="userSpaceOnUse"
        >
          <rect width="48" height="48" fill="#12423E" />
          {/* Delicate gold vine */}
          <path
            d="M0 24 Q12 8 24 24 T48 24 M24 0 Q8 12 24 24 T24 48"
            stroke="#C6A15B"
            strokeWidth="0.9"
            strokeOpacity="0.55"
            fill="none"
          />
          {/* Terracotta & saffron blossoms */}
          <circle cx="12" cy="12" r="4.8" fill="#C4533D" fillOpacity="0.88" />
          <circle cx="12" cy="12" r="1.8" fill="#E9D4A5" />
          <circle cx="36" cy="36" r="5" fill="#D4844A" fillOpacity="0.88" />
          <circle cx="36" cy="36" r="2" fill="#F5EBDD" />
          <circle cx="36" cy="12" r="3.8" fill="#E9D4A5" fillOpacity="0.82" />
          <circle cx="36" cy="12" r="1.4" fill="#741827" />
          <circle cx="12" cy="36" r="4" fill="#2A7A70" fillOpacity="0.9" />
          <circle cx="12" cy="36" r="1.5" fill="#E9D4A5" />
          {/* Tiny ivory buds */}
          <circle cx="24" cy="24" r="2.2" fill="#F5EBDD" fillOpacity="0.85" />
        </pattern>

        <linearGradient id={`${id}-sandstone-arch`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F0D7B0" />
          <stop offset="50%" stopColor="#D6AD78" />
          <stop offset="100%" stopColor="#A97948" />
        </linearGradient>

        <radialGradient id={`${id}-recess-shadow`} cx="50%" cy="48%" r="55%">
          <stop offset="55%" stopColor="#081A18" stopOpacity="0" />
          <stop offset="100%" stopColor="#081A18" stopOpacity="0.55" />
        </radialGradient>
      </defs>

      {/* Outer Spandrel Wall with Teal Miniature Floral Painting */}
      <rect
        x="4"
        y="4"
        width="592"
        height="652"
        fill={`url(#${id}-teal-floral)`}
        stroke="#C6A15B"
        strokeWidth="2.5"
      />
      <rect
        x="12"
        y="12"
        width="576"
        height="636"
        stroke="#F5EBDD"
        strokeWidth="1"
        strokeOpacity="0.55"
      />

      {/* Symmetrical Upper Spandrel Sun/Floral Medallions */}
      {[
        { cx: 78, cy: 76 },
        { cx: 522, cy: 76 },
      ].map((pos, idx) => (
        <g key={idx} transform={`translate(${pos.cx}, ${pos.cy})`}>
          <circle cx="0" cy="0" r="28" fill="#164E4A" stroke="#E9D4A5" strokeWidth="1.5" />
          <circle cx="0" cy="0" r="20" fill="#D4844A" fillOpacity="0.88" stroke="#F5EBDD" strokeWidth="1" />
          <circle cx="0" cy="0" r="10" fill="#741827" stroke="#E9D4A5" strokeWidth="1" />
          <circle cx="0" cy="0" r="4" fill="#F5EBDD" />
        </g>
      ))}

      {/* Recessed Inner Arch Shadow Backdrop */}
      <path
        d="M 48 648 L 48 280
           C 48 158, 162 82, 300 28
           C 438 82, 552 158, 552 280
           L 552 648 Z"
        fill={`url(#${id}-recess-shadow)`}
      />

      {/* Outer Carved Sandstone Pointed Arch Molding */}
      <path
        d="M 42 652 L 42 280
           C 42 150, 158 72, 300 18
           C 442 72, 558 150, 558 280
           L 558 652"
        stroke={`url(#${id}-sandstone-arch)`}
        strokeWidth="18"
      />
      <path
        d="M 51 652 L 51 280
           C 51 158, 164 82, 300 29
           C 436 82, 549 158, 549 280
           L 549 652"
        stroke="#7A4F28"
        strokeWidth="2"
      />
      <path
        d="M 33 652 L 33 280
           C 33 144, 152 64, 300 10
           C 448 64, 567 144, 567 280
           L 567 652"
        stroke="#E9D4A5"
        strokeWidth="1.5"
      />

      {/* Lower Left & Right Dado Miniature Floral Panels */}
      {[58, 424].map((x) => (
        <g key={x}>
          <rect
            x={x}
            y="508"
            width="118"
            height="130"
            fill={`url(#${id}-teal-floral)`}
            stroke="#F2E4CE"
            strokeWidth="3"
          />
          <rect
            x={x + 6}
            y="514"
            width="106"
            height="118"
            stroke="#C6A15B"
            strokeWidth="1.2"
          />
        </g>
      ))}

      {/* Inner Central Doorway Pointed Cusped Arch Frame */}
      <path
        d="M 184 648 L 184 422
           C 184 358, 232 322, 300 296
           C 368 322, 416 358, 416 422
           L 416 648"
        stroke={`url(#${id}-sandstone-arch)`}
        strokeWidth="14"
      />
      <path
        d="M 191 648 L 191 422
           C 191 363, 236 330, 300 305
           C 364 330, 409 363, 409 422
           L 409 648"
        stroke="#C6A15B"
        strokeWidth="1.8"
      />
    </svg>
  );
}
