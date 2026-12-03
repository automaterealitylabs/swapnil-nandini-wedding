import { useId } from 'react';
import { motion } from 'framer-motion';
import { ROYAL_EASE, ROYAL_VIEWPORT } from '../animations/royalMotion';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

/**
 * Ornate Mughal cusped arch SVG frame for royal cards and gateways.
 * Purely decorative; hidden from screen readers.
 */
export function MughalArchFrame({ className = '' }) {
  const gradId = useId();

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 560"
      fill="none"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E9D4A5" stopOpacity="0.85" />
          <stop offset="50%" stopColor="#C6A15B" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#8A6830" stopOpacity="0.85" />
        </linearGradient>
      </defs>

      {/* Outer rectangular border */}
      <rect
        x="8"
        y="8"
        width="384"
        height="544"
        rx="12"
        stroke={`url(#${gradId})`}
        strokeWidth="1.25"
        strokeOpacity="0.5"
      />

      {/* Inner Mughal cusped arch */}
      <path
        d="M 24 536 L 24 148
           Q 24 110 56 96
           Q 78 66 112 62
           Q 148 34 200 22
           Q 252 34 288 62
           Q 322 66 344 96
           Q 376 110 376 148
           L 376 536 Z"
        stroke={`url(#${gradId})`}
        strokeWidth="1.6"
        strokeOpacity="0.85"
      />

      {/* Top crown finial */}
      <circle cx="200" cy="18" r="3.5" fill="#E9D4A5" fillOpacity="0.85" />
    </svg>
  );
}

const CORNER_ROTATION = {
  'top-left': 'rotate-0',
  'top-right': 'rotate-90',
  'bottom-right': 'rotate-180',
  'bottom-left': '-rotate-90',
};

/**
 * Antique gold filigree corner ornament.
 */
export function CornerFiligree({ position = 'top-left', className = '' }) {
  const rotation = CORNER_ROTATION[position] ?? 'rotate-0';

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      fill="none"
      className={`pointer-events-none h-10 w-10 sm:h-12 sm:w-12 text-[#C6A15B] ${rotation} ${className}`}
    >
      <path
        d="M4 56V16C4 9.373 9.373 4 16 4H56"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeOpacity="0.75"
      />
      <path
        d="M12 44V20C12 15.582 15.582 12 20 12H44"
        stroke="#E9D4A5"
        strokeWidth="1"
        strokeOpacity="0.55"
      />
      <path
        d="M12 12C20 12 24 18 24 24C18 24 12 20 12 12Z"
        fill="currentColor"
        fillOpacity="0.35"
        stroke="currentColor"
        strokeWidth="1"
      />
      <circle cx="8" cy="8" r="2.2" fill="#E9D4A5" fillOpacity="0.85" />
    </svg>
  );
}

/**
 * Symmetrical royal divider with central lotus-diamond motif.
 */
export function GoldDivider({ className = '', isInView }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const useControlled = typeof isInView === 'boolean';

  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-3 w-full max-w-xs mx-auto ${className}`}
    >
      <motion.span
        initial={prefersReducedMotion ? false : { scaleX: 0, opacity: 0 }}
        animate={useControlled ? (isInView ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }) : undefined}
        whileInView={useControlled ? undefined : { scaleX: 1, opacity: 1 }}
        viewport={useControlled ? undefined : ROYAL_VIEWPORT}
        transition={{ duration: prefersReducedMotion ? 0.15 : 0.75, ease: ROYAL_EASE }}
        style={{ transformOrigin: 'right center' }}
        className="h-px flex-1 bg-gradient-to-r from-transparent via-[#C6A15B]/70 to-[#E9D4A5]"
      />
      <motion.svg
        viewBox="0 0 40 20"
        fill="none"
        initial={prefersReducedMotion ? false : { scale: 0.6, opacity: 0 }}
        animate={useControlled ? (isInView ? { scale: 1, opacity: 1 } : { scale: 0.6, opacity: 0 }) : undefined}
        whileInView={useControlled ? undefined : { scale: 1, opacity: 1 }}
        viewport={useControlled ? undefined : ROYAL_VIEWPORT}
        transition={{ duration: prefersReducedMotion ? 0.15 : 0.55, ease: ROYAL_EASE }}
        className="h-5 w-10 shrink-0"
      >
        <path
          d="M20 2L26 10L20 18L14 10L20 2Z"
          fill="#C6A15B"
          fillOpacity="0.28"
          stroke="#E9D4A5"
          strokeWidth="1.2"
        />
        <circle cx="8" cy="10" r="1.8" fill="#C6A15B" />
        <circle cx="32" cy="10" r="1.8" fill="#C6A15B" />
      </motion.svg>
      <motion.span
        initial={prefersReducedMotion ? false : { scaleX: 0, opacity: 0 }}
        animate={useControlled ? (isInView ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }) : undefined}
        whileInView={useControlled ? undefined : { scaleX: 1, opacity: 1 }}
        viewport={useControlled ? undefined : ROYAL_VIEWPORT}
        transition={{ duration: prefersReducedMotion ? 0.15 : 0.75, ease: ROYAL_EASE }}
        style={{ transformOrigin: 'left center' }}
        className="h-px flex-1 bg-gradient-to-l from-transparent via-[#C6A15B]/70 to-[#E9D4A5]"
      />
    </div>
  );
}

/**
 * Stylized peacock feather & royal crest emblem in antique gold and peacock teal.
 */
export function PeacockMotif({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 80 80"
      fill="none"
      className={`pointer-events-none h-14 w-14 ${className}`}
    >
      <circle
        cx="40"
        cy="40"
        r="34"
        stroke="#C6A15B"
        strokeWidth="1"
        strokeDasharray="3 4"
        strokeOpacity="0.6"
      />
      <path
        d="M40 12C51 22 56 32 56 43C56 53.5 48.8 62 40 62C31.2 62 24 53.5 24 43C24 32 29 22 40 12Z"
        fill="#164E4A"
        fillOpacity="0.65"
        stroke="#C6A15B"
        strokeWidth="1.4"
      />
      <path
        d="M40 23C46.5 29.5 49.5 36 49.5 43C49.5 49.5 45.2 54.5 40 54.5C34.8 54.5 30.5 49.5 30.5 43C30.5 36 33.5 29.5 40 23Z"
        fill="#741827"
        fillOpacity="0.7"
        stroke="#E9D4A5"
        strokeWidth="1.1"
      />
      <circle cx="40" cy="43" r="4.5" fill="#E9D4A5" />
    </svg>
  );
}
