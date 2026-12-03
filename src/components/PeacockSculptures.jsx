import { useId } from 'react';

const TAIL_ANGLES = [-68, -51, -34, -17, 0, 17, 34, 51, 68];

/**
 * Central royal peacock sculpture with fanned emerald-teal & gold-eyed tail
 * perched above the central doorway arch.
 */
export function ApexPeacock({ className = '' }) {
  const id = useId();

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 150"
      fill="none"
      className={`pointer-events-none ${className}`}
    >
      <defs>
        <linearGradient id={`${id}-body`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#26739E" />
          <stop offset="55%" stopColor="#144A6E" />
          <stop offset="100%" stopColor="#0D2E47" />
        </linearGradient>
        <linearGradient id={`${id}-fan`} x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#134541" />
          <stop offset="65%" stopColor="#1F6D63" />
          <stop offset="100%" stopColor="#3B8E7E" />
        </linearGradient>
      </defs>

      {/* Fanned tail feathers */}
      <g transform="translate(90, 74)">
        {TAIL_ANGLES.map((angle) => (
          <g key={angle} transform={`rotate(${angle})`}>
            <path
              d="M0 0 C-10 -24, -12 -46, 0 -64 C12 -46, 10 -24, 0 0 Z"
              fill={`url(#${id}-fan)`}
              stroke="#C6A15B"
              strokeWidth="0.9"
              strokeOpacity="0.85"
            />
            {/* Peacock feather eye */}
            <ellipse cx="0" cy="-48" rx="4.5" ry="6.2" fill="#C6A15B" fillOpacity="0.9" />
            <ellipse cx="0" cy="-48" rx="2.7" ry="4" fill="#144A6E" />
            <circle cx="0" cy="-48" r="1.3" fill="#E9D4A5" />
          </g>
        ))}
      </g>

      {/* Golden pedestal bracket */}
      <path
        d="M72 122 L108 122 L102 134 L78 134 Z"
        fill="#C6A15B"
        stroke="#E9D4A5"
        strokeWidth="1"
      />

      {/* Peacock legs */}
      <path d="M86 108 L84 122 M94 108 L96 122" stroke="#E9D4A5" strokeWidth="1.8" />

      {/* Peacock body & neck */}
      <path
        d="M90 42 C95 42, 97 48, 95 56 C93 64, 98 76, 99 90 C100 103, 95 112, 90 112 C85 112, 80 103, 81 90 C82 76, 87 64, 85 56 C83 48, 85 42, 90 42 Z"
        fill={`url(#${id}-body)`}
        stroke="#E9D4A5"
        strokeWidth="1.1"
      />

      {/* Wing shimmer */}
      <ellipse
        cx="90"
        cy="86"
        rx="6"
        ry="15"
        fill="#2B7A6F"
        fillOpacity="0.6"
        stroke="#C6A15B"
        strokeWidth="0.8"
      />

      {/* Crown crest */}
      <path d="M90 42 L86 33 M90 42 L90 31 M90 42 L94 33" stroke="#E9D4A5" strokeWidth="1" />
      <circle cx="86" cy="33" r="1.2" fill="#E9D4A5" />
      <circle cx="90" cy="31" r="1.3" fill="#E9D4A5" />
      <circle cx="94" cy="33" r="1.2" fill="#E9D4A5" />
    </svg>
  );
}

/**
 * Symmetrical perched peacock sculpture flanking the central doorway arch.
 */
export function FlankingPeacock({ side = 'left', className = '' }) {
  const id = useId();
  const isRight = side === 'right';

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 110 170"
      fill="none"
      className={`pointer-events-none ${isRight ? '-scale-x-100' : ''} ${className}`}
    >
      <defs>
        <linearGradient id={`${id}-body`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#26739E" />
          <stop offset="60%" stopColor="#144A6E" />
          <stop offset="100%" stopColor="#0D2E47" />
        </linearGradient>
        <linearGradient id={`${id}-tail`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1F6D63" />
          <stop offset="100%" stopColor="#103834" />
        </linearGradient>
      </defs>

      {/* Cascading tail plumage */}
      <path
        d="M58 78 C40 96, 22 126, 16 156 C30 154, 46 140, 56 116 C64 98, 66 86, 58 78 Z"
        fill={`url(#${id}-tail)`}
        stroke="#C6A15B"
        strokeWidth="1"
      />
      {[
        { cx: 34, cy: 124 },
        { cx: 26, cy: 140 },
        { cx: 43, cy: 112 },
      ].map((eye, idx) => (
        <g key={idx}>
          <ellipse cx={eye.cx} cy={eye.cy} rx="4" ry="5.5" fill="#C6A15B" fillOpacity="0.9" />
          <ellipse cx={eye.cx} cy={eye.cy} rx="2.2" ry="3.4" fill="#144A6E" />
          <circle cx={eye.cx} cy={eye.cy} r="1" fill="#E9D4A5" />
        </g>
      ))}

      {/* Golden perch */}
      <path
        d="M52 94 L76 94 L72 103 L56 103 Z"
        fill="#C6A15B"
        stroke="#E9D4A5"
        strokeWidth="0.9"
      />
      <path d="M62 84 L60 94 M68 84 L69 94" stroke="#E9D4A5" strokeWidth="1.5" />

      {/* Body & gracefully curved neck looking inward */}
      <path
        d="M72 28 C78 28, 80 34, 77 42 C74 50, 76 62, 74 74 C72 84, 62 88, 56 83 C50 78, 54 64, 62 54 C67 48, 66 36, 68 31 C69 29, 70 28, 72 28 Z"
        fill={`url(#${id}-body)`}
        stroke="#E9D4A5"
        strokeWidth="1"
      />
      {/* Beak facing inward */}
      <path d="M77 32 L84 34 L77 36 Z" fill="#E9D4A5" />
      {/* Crown */}
      <path d="M71 28 L68 20 M72 28 L73 19" stroke="#E9D4A5" strokeWidth="0.9" />
      <circle cx="68" cy="20" r="1.1" fill="#E9D4A5" />
      <circle cx="73" cy="19" r="1.1" fill="#E9D4A5" />
    </svg>
  );
}
