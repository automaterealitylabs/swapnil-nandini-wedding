import { useId } from 'react';

/**
 * Custom stylized ornamental Ganesha-inspired sacred emblem.
 * Crafted as a local vector symbol with lotus base, sacred tilak, and radiant halo.
 */
export function GaneshaEmblem({ className = '' }) {
  const gradId = useId();

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 120"
      fill="none"
      className={`pointer-events-none h-16 w-16 sm:h-20 sm:w-20 ${className}`}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5EBDD" />
          <stop offset="45%" stopColor="#E9D4A5" />
          <stop offset="100%" stopColor="#C6A15B" />
        </linearGradient>
      </defs>

      {/* Outer radiant halo */}
      <circle
        cx="60"
        cy="60"
        r="52"
        stroke={`url(#${gradId})`}
        strokeWidth="1"
        strokeDasharray="2.5 4.5"
        strokeOpacity="0.6"
      />
      <circle
        cx="60"
        cy="60"
        r="44"
        stroke="#C6A15B"
        strokeWidth="1.2"
        strokeOpacity="0.45"
      />

      {/* Crown / Mukut */}
      <path
        d="M46 34 C50 24, 70 24, 74 34"
        stroke={`url(#${gradId})`}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M52 27 C56 18, 64 18, 68 27"
        stroke="#E9D4A5"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="60" cy="17" r="2.5" fill="#E9D4A5" />

      {/* Ornamental Ears */}
      <path
        d="M42 42 C28 38, 26 56, 36 62 C41 64, 44 60, 44 55"
        stroke={`url(#${gradId})`}
        strokeWidth="2"
        strokeLinecap="round"
        fill="#741827"
        fillOpacity="0.35"
      />
      <path
        d="M78 42 C92 38, 94 56, 84 62 C79 64, 76 60, 76 55"
        stroke={`url(#${gradId})`}
        strokeWidth="2"
        strokeLinecap="round"
        fill="#741827"
        fillOpacity="0.35"
      />

      {/* Forehead & Sacred Tilak */}
      <path
        d="M45 43 C48 35, 72 35, 75 43"
        stroke={`url(#${gradId})`}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M60 39 L60 47"
        stroke="#F5EBDD"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="60" cy="49.5" r="1.6" fill="#C6A15B" />

      {/* Graceful Curved Trunk */}
      <path
        d="M60 52 C60 63, 59 71, 51 76 C45 79.5, 40 75, 43 70 C45 67.5, 49 69, 48 72"
        stroke={`url(#${gradId})`}
        strokeWidth="2.8"
        strokeLinecap="round"
      />

      {/* Lotus Pedestal */}
      <path
        d="M36 86 Q48 79 60 86 Q72 79 84 86 Q72 95 60 92 Q48 95 36 86 Z"
        fill="#164E4A"
        fillOpacity="0.55"
        stroke={`url(#${gradId})`}
        strokeWidth="1.4"
      />
      <circle cx="60" cy="98" r="2" fill="#E9D4A5" fillOpacity="0.85" />
    </svg>
  );
}

