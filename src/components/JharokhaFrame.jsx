import { useId } from 'react';
import { motion } from 'framer-motion';
import { ROYAL_EASE } from '../animations/royalMotion';

/**
 * Reusable Rajasthani palace Jharokha window frame with sandstone/antique-gold
 * cusped arch, carved overhang, and animated shutters that open on viewport entry.
 */
export function JharokhaFrame({
  isInView = false,
  prefersReducedMotion = false,
  baseDelay = 0,
  children,
}) {
  const gradId = useId();

  const shutterTransition = prefersReducedMotion
    ? { duration: 0.25, ease: 'easeOut' }
    : { duration: 1.0, delay: baseDelay + 0.18, ease: ROYAL_EASE };

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.96 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : undefined}
      transition={{
        duration: prefersReducedMotion ? 0.25 : 0.75,
        delay: prefersReducedMotion ? 0 : baseDelay,
        ease: ROYAL_EASE,
      }}
      className="relative mx-auto w-full max-w-[280px] sm:max-w-[310px]"
    >
      {/* Carved Sandstone & Antique Gold Jharokha Outer Structure */}
      <div className="relative aspect-[360/440] w-full overflow-hidden rounded-t-[130px] rounded-b-lg border-2 border-[#C6A15B]/80 bg-[#1E070D] p-2.5 shadow-[0_22px_54px_rgba(0,0,0,0.68)]">
        {/* Sandstone & Gold Cusped Arch SVG Overlay */}
        <svg
          aria-hidden="true"
          viewBox="0 0 360 440"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 z-30 h-full w-full"
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F5EBDD" />
              <stop offset="45%" stopColor="#E9D4A5" />
              <stop offset="100%" stopColor="#A97948" />
            </linearGradient>
          </defs>

          {/* Outer sandstone/gold border */}
          <motion.path
            d="M 12 428 L 12 156
               Q 12 110 48 92
               Q 76 58 118 50
               Q 148 26 180 14
               Q 212 26 242 50
               Q 284 58 312 92
               Q 348 110 348 156
               L 348 428 Z"
            stroke={`url(#${gradId})`}
            strokeWidth="4"
            initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0.3 }}
            animate={isInView ? { pathLength: 1, opacity: 1 } : undefined}
            transition={{
              duration: prefersReducedMotion ? 0.2 : 1.15,
              delay: prefersReducedMotion ? 0 : baseDelay + 0.12,
              ease: ROYAL_EASE,
            }}
          />

          {/* Inner hairline gold arch */}
          <path
            d="M 22 420 L 22 160
               Q 22 118 54 102
               Q 82 68 122 60
               Q 150 38 180 28
               Q 210 38 238 60
               Q 278 68 306 102
               Q 338 118 338 160
               L 338 420 Z"
            stroke="#C6A15B"
            strokeWidth="1.25"
            strokeOpacity="0.72"
          />

          {/* Top apex lotus finial */}
          <circle cx="180" cy="14" r="4" fill="#E9D4A5" />
        </svg>

        {/* Portrait Viewport Inside the Jharokha */}
        <div
          className="relative h-full w-full overflow-hidden rounded-t-[118px] rounded-b-md bg-[#2A0912]"
          style={{ perspective: '900px' }}
        >
          {children}

          {/* Soft one-shot gold light sweep across portrait frame */}
          {isInView && !prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              initial={{ x: '-130%' }}
              animate={{ x: '230%' }}
              transition={{ duration: 1.35, delay: baseDelay + 0.6, ease: 'easeInOut' }}
              className="pointer-events-none absolute inset-y-0 z-10 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-[#E9D4A5]/18 to-transparent"
            />
          )}

          {/* Left & Right Jharokha Shutters */}
          <motion.div
            aria-hidden="true"
            style={{
              transformOrigin: 'left center',
              transformStyle: 'preserve-3d',
            }}
            initial={false}
            animate={
              prefersReducedMotion
                ? { opacity: isInView ? 0 : 1 }
                : {
                    rotateY: isInView ? -105 : 0,
                    opacity: isInView ? 0 : 1,
                  }
            }
            transition={shutterTransition}
            className="pointer-events-none absolute inset-y-0 left-0 z-20 w-1/2 border-r border-[#C6A15B]/60 bg-gradient-to-br from-[#4D1422] via-[#3B101B] to-[#240810] shadow-[inset_0_0_24px_rgba(0,0,0,0.7)]"
          />

          <motion.div
            aria-hidden="true"
            style={{
              transformOrigin: 'right center',
              transformStyle: 'preserve-3d',
            }}
            initial={false}
            animate={
              prefersReducedMotion
                ? { opacity: isInView ? 0 : 1 }
                : {
                    rotateY: isInView ? 105 : 0,
                    opacity: isInView ? 0 : 1,
                  }
            }
            transition={shutterTransition}
            className="pointer-events-none absolute inset-y-0 right-0 z-20 w-1/2 border-l border-[#C6A15B]/60 bg-gradient-to-bl from-[#4D1422] via-[#3B101B] to-[#240810] shadow-[inset_0_0_24px_rgba(0,0,0,0.7)]"
          />
        </div>
      </div>

      {/* Carved Sandstone Jharokha Sill Bracket */}
      <div
        aria-hidden="true"
        className="mx-auto h-3 w-[92%] rounded-b-md border-x border-b border-[#C6A15B]/55 bg-gradient-to-b from-[#C4935E]/80 to-[#7A4F28]/90 shadow-md"
      />
    </motion.div>
  );
}
