import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ROYAL_EASE } from '../animations/royalMotion';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { JharokhaFrame } from './JharokhaFrame';
import { CornerFiligree, GoldDivider } from './Ornaments';

/**
 * Complete Bride or Groom Jharokha introduction card:
 * 1. Animated Jharokha shutters open on viewport entry
 * 2. Portrait fades in with subtle upward movement (never cropping top/face)
 * 3. Name appears after portrait
 * 4. Family & address details reveal sequentially
 */
export function JharokhaCard({ person, isMarathi }) {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.25 });
  const prefersReducedMotion = usePrefersReducedMotion();

  const reveal = (delay, yOffset = 12) =>
    prefersReducedMotion
      ? {
          initial: { opacity: 0 },
          animate: isInView ? { opacity: 1 } : { opacity: 0 },
          transition: { duration: 0.25, ease: 'easeOut' },
        }
      : {
          initial: { opacity: 0, y: yOffset },
          animate: isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: yOffset },
          transition: { duration: 0.65, delay, ease: ROYAL_EASE },
        };

  return (
    <article
      ref={cardRef}
      className="flex w-full max-w-sm flex-col items-center text-center mx-auto"
    >
      {/* Jharokha Window & Portrait */}
      <JharokhaFrame
        isInView={isInView}
        prefersReducedMotion={prefersReducedMotion}
      >
        <motion.img
          src={person.portraitSrc}
          alt={person.portraitAlt}
          loading="lazy"
          decoding="async"
          draggable={false}
          {...reveal(0.35, 14)}
          className="h-full w-full object-cover object-top select-none"
        />
      </JharokhaFrame>

      {/* Burgundy Velvet Family Details Plaque */}
      <div className="relative mt-5 w-full rounded-xl border border-[#C6A15B]/45 bg-[#2A0A13]/80 px-5 py-5 shadow-[0_14px_40px_rgba(0,0,0,0.5)] backdrop-blur-sm">
        <CornerFiligree position="top-left" className="absolute left-1.5 top-1.5 h-4 w-4 opacity-70" />
        <CornerFiligree position="top-right" className="absolute right-1.5 top-1.5 h-4 w-4 opacity-70" />
        <CornerFiligree position="bottom-left" className="absolute bottom-1.5 left-1.5 h-4 w-4 opacity-70" />
        <CornerFiligree position="bottom-right" className="absolute bottom-1.5 right-1.5 h-4 w-4 opacity-70" />

        {/* Role Label */}
        <motion.p
          {...reveal(0.55, 8)}
          lang={isMarathi ? 'mr' : 'en'}
          className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C6A15B]"
          style={{
            fontFamily: isMarathi
              ? 'var(--font-marathi-body)'
              : 'var(--font-royal)',
          }}
        >
          {person.role}
        </motion.p>

        {/* Primary Name */}
        <motion.h3
          {...reveal(0.7, 10)}
          lang={isMarathi ? 'mr' : 'en'}
          className="royal-gold-gradient-text mt-1.5 text-2xl sm:text-[1.75rem] font-bold tracking-wide"
          style={{
            fontFamily: isMarathi
              ? 'var(--font-marathi-display)'
              : 'var(--font-royal)',
          }}
        >
          {person.name}
        </motion.h3>

        {/* Marathi Name in English Mode */}
        {!isMarathi && person.marathiName && (
          <motion.p
            {...reveal(0.82, 8)}
            lang="mr"
            className="mt-0.5 text-lg text-[#E9D4A5]/95"
            style={{ fontFamily: 'var(--font-marathi-display)' }}
          >
            {person.marathiName}
          </motion.p>
        )}

        <GoldDivider className="my-3.5 max-w-[140px]" />

        {/* Parents */}
        <motion.div {...reveal(0.95, 8)} className="space-y-0.5">
          <p
            lang={isMarathi ? 'mr' : 'en'}
            className="text-xs uppercase tracking-[0.18em] text-[#C6A15B]/90"
            style={{
              fontFamily: isMarathi
                ? 'var(--font-marathi-body)'
                : 'var(--font-serif-elegant)',
            }}
          >
            {person.relationLabel}
          </p>
          <p
            lang={isMarathi ? 'mr' : 'en'}
            className="text-sm sm:text-base font-medium leading-relaxed text-[#F5EBDD]/95"
            style={{
              fontFamily: isMarathi
                ? 'var(--font-marathi-body)'
                : 'var(--font-serif-elegant)',
            }}
          >
            {person.parents}
          </p>
        </motion.div>

        {/* Address */}
        <motion.div {...reveal(1.1, 8)} className="mt-3 space-y-0.5">
          <p
            lang={isMarathi ? 'mr' : 'en'}
            className="text-xs uppercase tracking-[0.18em] text-[#C6A15B]/90"
            style={{
              fontFamily: isMarathi
                ? 'var(--font-marathi-body)'
                : 'var(--font-serif-elegant)',
            }}
          >
            {person.addressLabel}
          </p>
          <p
            lang={isMarathi ? 'mr' : 'en'}
            className="text-xs sm:text-sm leading-relaxed text-[#F5EBDD]/80"
            style={{
              fontFamily: isMarathi
                ? 'var(--font-marathi-body)'
                : 'var(--font-serif-elegant)',
            }}
          >
            {person.address}
          </p>
        </motion.div>
      </div>
    </article>
  );
}
