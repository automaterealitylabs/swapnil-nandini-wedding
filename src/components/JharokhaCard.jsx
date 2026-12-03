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
export function JharokhaCard({
  person,
  isMarathi,
  baseDelay = 0,
  controlledInView,
}) {
  const cardRef = useRef(null);
  const localInView = useInView(cardRef, { once: true, amount: 0.2 });
  const isInView =
    typeof controlledInView === 'boolean' ? controlledInView : localInView;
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
      className="flex h-full w-full max-w-sm flex-col items-center text-center mx-auto"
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
                  scale: 1.07,
                  clipPath: 'inset(100% 0% 0% 0%)',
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
                  }
              : undefined
          }
          transition={{
            duration: prefersReducedMotion ? 0.25 : 1.05,
            delay: prefersReducedMotion ? 0 : baseDelay + 0.26,
            ease: ROYAL_EASE,
          }}
          className="h-full w-full object-cover object-[50%_15%] select-none"
        />
      </JharokhaFrame>

      {/* Luxury Royal Wedding Name Plaque */}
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
        className="relative mt-5 flex w-full flex-1 flex-col rounded-xl border border-[#C6A15B]/75 bg-gradient-to-b from-[#3E101C]/92 via-[#2A0913]/95 to-[#18050B]/98 p-2 shadow-[0_18px_46px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(245,235,221,0.16)] backdrop-blur-sm"
      >
        {/* Inner Fine Double-Line Gold Frame */}
        <div className="relative flex flex-1 flex-col justify-between rounded-lg border border-[#E9D4A5]/35 px-4 py-5 sm:px-6 sm:py-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : undefined}
            transition={{ duration: 0.5, delay: prefersReducedMotion ? 0 : baseDelay + 0.72 }}
          >
            <CornerFiligree position="top-left" className="absolute left-1.5 top-1.5 h-4 w-4 opacity-80" />
            <CornerFiligree position="top-right" className="absolute right-1.5 top-1.5 h-4 w-4 opacity-80" />
            <CornerFiligree position="bottom-left" className="absolute bottom-1.5 left-1.5 h-4 w-4 opacity-80" />
            <CornerFiligree position="bottom-right" className="absolute bottom-1.5 right-1.5 h-4 w-4 opacity-80" />
          </motion.div>

          {/* Subtle Inset Royal Name Panel */}
          <div className="relative rounded-lg border border-[#C6A15B]/35 bg-gradient-to-b from-[#1A050B]/60 via-[#240811]/55 to-[#1A050B]/65 px-4 py-4 sm:px-5 sm:py-4.5 shadow-[inset_0_2px_12px_rgba(0,0,0,0.45)]">
            {/* Role Label */}
            <motion.p
              {...reveal(0.82, 8)}
              lang={isMarathi ? 'mr' : 'en'}
              className="text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.28em] text-[#C6A15B]"
              style={{
                fontFamily: isMarathi
                  ? 'var(--font-marathi-body)'
                  : 'var(--font-royal)',
              }}
            >
              {person.role}
            </motion.p>

            {/* Primary Name — Engraved Antique-Gold Masked Reveal */}
            <div className="mt-2 overflow-hidden">
              <motion.h3
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: '100%' }}
                animate={isInView ? { opacity: 1, y: '0%' } : undefined}
                transition={{
                  duration: prefersReducedMotion ? 0.25 : 0.75,
                  delay: prefersReducedMotion ? 0 : baseDelay + 0.96,
                  ease: ROYAL_EASE,
                }}
                lang={isMarathi ? 'mr' : 'en'}
                className={`royal-gold-gradient-text text-[1.68rem] sm:text-[1.92rem] font-bold drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)] ${
                  isMarathi ? 'tracking-wide' : 'uppercase tracking-[0.12em]'
                }`}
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
                className="mt-1.5 text-lg sm:text-[1.22rem] font-medium tracking-wide text-[#E9D4A5]"
                style={{ fontFamily: 'var(--font-marathi-display)' }}
              >
                {person.marathiName}
              </motion.p>
            )}
          </div>

          <GoldDivider isInView={isInView} className="my-4 max-w-[155px]" />

          <div className="flex flex-col items-center">
            {/* Parents */}
            <div className="space-y-0.5">
              <motion.p
                {...reveal(1.24, 8)}
                lang={isMarathi ? 'mr' : 'en'}
                className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#C6A15B]"
                style={{
                  fontFamily: isMarathi
                    ? 'var(--font-marathi-body)'
                    : 'var(--font-royal)',
                }}
              >
                {person.relationLabel}
              </motion.p>
              <motion.p
                {...reveal(1.36, 8)}
                lang={isMarathi ? 'mr' : 'en'}
                className="text-sm sm:text-[15.5px] font-medium leading-relaxed text-[#F5EBDD]"
                style={{
                  fontFamily: isMarathi
                    ? 'var(--font-marathi-body)'
                    : 'var(--font-serif-elegant)',
                }}
              >
                {person.parents}
              </motion.p>
            </div>

            {/* Subtle Separator Between Parents and Address */}
            <span
              aria-hidden="true"
              className="my-2.5 h-px w-16 bg-gradient-to-r from-transparent via-[#C6A15B]/35 to-transparent"
            />

            {/* Address */}
            <motion.div {...reveal(1.5, 8)} className="space-y-0.5">
              <p
                lang={isMarathi ? 'mr' : 'en'}
                className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#C6A15B]/85"
                style={{
                  fontFamily: isMarathi
                    ? 'var(--font-marathi-body)'
                    : 'var(--font-royal)',
                }}
              >
                {person.addressLabel}
              </p>
              <p
                lang={isMarathi ? 'mr' : 'en'}
                className="text-xs sm:text-[13px] leading-relaxed text-[#F5EBDD]/82"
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
        </div>
      </motion.div>
    </article>
  );
}
