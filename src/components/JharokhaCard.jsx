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
export function JharokhaCard({ person, isMarathi, baseDelay = 0 }) {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.15 });
  const prefersReducedMotion = usePrefersReducedMotion();

  const reveal = (offset, yOffset = 12) =>
    prefersReducedMotion
      ? {
          initial: { opacity: 0 },
          animate: isInView ? { opacity: 1 } : { opacity: 0 },
          transition: { duration: 0.25, ease: 'easeOut' },
        }
      : {
          initial: { opacity: 0, y: yOffset },
          animate: isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: yOffset },
          transition: { duration: 0.65, delay: baseDelay + offset, ease: ROYAL_EASE },
        };

  return (
    <article
      ref={cardRef}
      style={{ perspective: '900px' }}
      className="flex w-full max-w-sm flex-col items-center text-center mx-auto"
    >
      {/* Jharokha Window & Portrait */}
      <JharokhaFrame
        isInView={isInView}
        prefersReducedMotion={prefersReducedMotion}
        baseDelay={baseDelay}
      >
        <motion.img
          src={person.portraitSrc}
          alt={person.portraitAlt}
          loading="lazy"
          decoding="async"
          draggable={false}
          initial={
            prefersReducedMotion
              ? { opacity: 0 }
              : {
                  opacity: 0,
                  scale: 1.08,
                  clipPath: 'inset(100% 0% 0% 0%)',
                  filter: 'blur(3px)',
                }
          }
          animate={
            isInView
              ? prefersReducedMotion
                ? { opacity: 1 }
                : {
                    opacity: 1,
                    scale: 1,
                    clipPath: 'inset(0% 0% 0% 0%)',
                    filter: 'blur(0px)',
                  }
              : undefined
          }
          transition={{
            duration: prefersReducedMotion ? 0.25 : 1.05,
            delay: prefersReducedMotion ? 0 : baseDelay + 0.26,
            ease: ROYAL_EASE,
          }}
          className="h-full w-full object-cover object-top select-none"
        />
      </JharokhaFrame>

      {/* Burgundy Velvet Family Details Plaque */}
      <motion.div
        initial={
          prefersReducedMotion
            ? { opacity: 0 }
            : { opacity: 0, y: 20, scale: 0.97, rotateX: 4 }
        }
        animate={
          isInView
            ? { opacity: 1, y: 0, scale: 1, rotateX: 0 }
            : undefined
        }
        transition={{
          duration: prefersReducedMotion ? 0.25 : 0.75,
          delay: prefersReducedMotion ? 0 : baseDelay + 0.62,
          ease: ROYAL_EASE,
        }}
        className="relative mt-5 w-full rounded-xl border border-[#C6A15B]/45 bg-[#2A0A13]/80 px-5 py-5 shadow-[0_14px_40px_rgba(0,0,0,0.5)] backdrop-blur-sm"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : undefined}
          transition={{ duration: 0.5, delay: prefersReducedMotion ? 0 : baseDelay + 0.72 }}
        >
          <CornerFiligree position="top-left" className="absolute left-1.5 top-1.5 h-4 w-4 opacity-70" />
          <CornerFiligree position="top-right" className="absolute right-1.5 top-1.5 h-4 w-4 opacity-70" />
          <CornerFiligree position="bottom-left" className="absolute bottom-1.5 left-1.5 h-4 w-4 opacity-70" />
          <CornerFiligree position="bottom-right" className="absolute bottom-1.5 right-1.5 h-4 w-4 opacity-70" />
        </motion.div>

        {/* Role Label */}
        <motion.p
          {...reveal(0.82, 8)}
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

        {/* Primary Name — Masked Upward Reveal */}
        <div className="mt-1.5 overflow-hidden">
          <motion.h3
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: '100%' }}
            animate={isInView ? { opacity: 1, y: '0%' } : undefined}
            transition={{
              duration: prefersReducedMotion ? 0.25 : 0.75,
              delay: prefersReducedMotion ? 0 : baseDelay + 0.96,
              ease: ROYAL_EASE,
            }}
            lang={isMarathi ? 'mr' : 'en'}
            className="royal-gold-gradient-text text-2xl sm:text-[1.75rem] font-bold tracking-wide"
            style={{
              fontFamily: isMarathi
                ? 'var(--font-marathi-display)'
                : 'var(--font-royal)',
            }}
          >
            {person.name}
          </motion.h3>
        </div>

        {/* Marathi Name in English Mode */}
        {!isMarathi && person.marathiName && (
          <motion.p
            {...reveal(1.12, 8)}
            lang="mr"
            className="mt-0.5 text-lg text-[#E9D4A5]/95"
            style={{ fontFamily: 'var(--font-marathi-display)' }}
          >
            {person.marathiName}
          </motion.p>
        )}

        <GoldDivider className="my-3.5 max-w-[140px]" />

        {/* Parents */}
        <div className="space-y-0.5">
          <motion.p
            {...reveal(1.24, 8)}
            lang={isMarathi ? 'mr' : 'en'}
            className="text-xs uppercase tracking-[0.18em] text-[#C6A15B]/90"
            style={{
              fontFamily: isMarathi
                ? 'var(--font-marathi-body)'
                : 'var(--font-serif-elegant)',
            }}
          >
            {person.relationLabel}
          </motion.p>
          <motion.p
            {...reveal(1.36, 8)}
            lang={isMarathi ? 'mr' : 'en'}
            className="text-sm sm:text-base font-medium leading-relaxed text-[#F5EBDD]/95"
            style={{
              fontFamily: isMarathi
                ? 'var(--font-marathi-body)'
                : 'var(--font-serif-elegant)',
            }}
          >
            {person.parents}
          </motion.p>
        </div>

        {/* Address */}
        <motion.div {...reveal(1.5, 8)} className="mt-3 space-y-0.5">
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
      </motion.div>
    </article>
  );
}
