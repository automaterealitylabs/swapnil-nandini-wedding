import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  ROYAL_EASE,
  createStaggerContainer,
  createStaggerItem,
} from '../animations/royalMotion';
import { INVITATION_META } from '../data/theme';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { getPublicWishes } from '../services/rsvpService';
import { CornerFiligree, GoldDivider, PeacockMotif } from './Ornaments';
import { SectionBackdrop } from './SectionBackdrop';

function formatWishDate(isoDate, isMarathi) {
  try {
    return new Intl.DateTimeFormat(isMarathi ? 'mr-IN' : 'en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(isoDate));
  } catch {
    return '';
  }
}

/**
 * Milestone 8B: Royal Wishes Wall.
 * Safely renders guest-submitted blessings from stored responses as plain text
 * (never as HTML) with staggered entrance cards and an empty state.
 */
export function WishesWall({ language = 'en', responses = [] }) {
  const sectionRef = useRef(null);
  const emptyCardRef = useRef(null);
  const sectionInView = useInView(sectionRef, { once: true, amount: 0.18 });
  const emptyCardInView = useInView(emptyCardRef, { once: true, amount: 0.2 });
  const prefersReducedMotion = usePrefersReducedMotion();
  const isMarathi = language === 'mr';
  const copy = INVITATION_META.wishes[language];

  const wishes = getPublicWishes(responses);
  const containerVariants = createStaggerContainer(prefersReducedMotion, 0.1, 0.28);
  const itemVariants = createStaggerItem(prefersReducedMotion, 16);

  return (
    <section
      ref={sectionRef}
      id="wishes-section"
      aria-label={copy.heading}
      className="relative w-full max-w-full overflow-hidden royal-velvet-bg px-4 py-12 sm:px-8 sm:py-16"
    >
      <SectionBackdrop
        src="images/backgrounds/bg-wishes.webp"
        scrimClassName="bg-[#160D0E]/42"
      />

      {/* Warm Golden Lantern Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(circle_at_50%_46%,rgba(233,212,165,0.13)_0%,transparent_64%)]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={sectionInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.2 : 0.7, delay: 0.08, ease: ROYAL_EASE }}
          lang={isMarathi ? 'mr' : 'en'}
          className="text-[clamp(0.65rem,1.4vw,0.82rem)] font-semibold uppercase tracking-[0.28em] text-[#E9D4A5]/85"
          style={{
            fontFamily: isMarathi
              ? 'var(--font-marathi-body)'
              : 'var(--font-royal)',
          }}
        >
          {copy.eyebrow}
        </motion.p>

        <div className="mt-2 overflow-hidden py-0.5">
          <motion.h2
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: '100%' }}
            animate={sectionInView ? { opacity: 1, y: '0%' } : undefined}
            transition={{
              duration: prefersReducedMotion ? 0.25 : 0.85,
              delay: prefersReducedMotion ? 0 : 0.2,
              ease: ROYAL_EASE,
            }}
            lang={isMarathi ? 'mr' : 'en'}
            className={`${
              !prefersReducedMotion && sectionInView
                ? 'royal-gold-sweep-text'
                : 'royal-gold-gradient-text'
            } text-[clamp(1.5rem,4vw,2.5rem)] font-bold tracking-wider`}
            style={{
              fontFamily: isMarathi
                ? 'var(--font-marathi-display)'
                : 'var(--font-royal)',
              animationDelay: prefersReducedMotion ? undefined : '0.45s',
            }}
          >
            {copy.heading}
          </motion.h2>
        </div>

        <GoldDivider isInView={sectionInView} className="my-4 sm:my-5 max-w-[190px]" />

        {wishes.length === 0 ? (
          <motion.div
            ref={emptyCardRef}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.96 }}
            animate={emptyCardInView ? { opacity: 1, y: 0, scale: 1 } : undefined}
            transition={{ duration: prefersReducedMotion ? 0.25 : 0.75, delay: 0.25, ease: ROYAL_EASE }}
            className="relative mx-auto mt-3 w-full max-w-2xl overflow-hidden rounded-2xl border border-[#C6A15B]/75 bg-gradient-to-b from-[#3E101C]/92 via-[#2A0913]/95 to-[#18050B]/98 p-2 text-center shadow-[0_20px_52px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(245,235,221,0.16)] backdrop-blur-sm"
          >
            {/* Progressive Golden Border Draw */}
            <svg
              aria-hidden="true"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-1.5 h-[calc(100%-0.75rem)] w-[calc(100%-0.75rem)]"
            >
              <motion.rect
                x="0.5"
                y="0.5"
                width="99"
                height="99"
                rx="2"
                fill="none"
                stroke="#E9D4A5"
                strokeOpacity="0.4"
                strokeWidth="0.35"
                initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0.25 }}
                animate={emptyCardInView ? { pathLength: 1, opacity: 1 } : undefined}
                transition={{ duration: prefersReducedMotion ? 0.2 : 0.95, delay: 0.36, ease: ROYAL_EASE }}
              />
            </svg>

            {/* Inner Royal Guestbook Frame */}
            <div className="relative flex flex-col items-center rounded-xl border border-[#E9D4A5]/32 px-6 py-8 sm:px-10 sm:py-10">
              <CornerFiligree position="top-left" className="absolute left-2 top-2 h-4 w-4 opacity-80" />
              <CornerFiligree position="top-right" className="absolute right-2 top-2 h-4 w-4 opacity-80" />
              <CornerFiligree position="bottom-left" className="absolute bottom-2 left-2 h-4 w-4 opacity-80" />
              <CornerFiligree position="bottom-right" className="absolute bottom-2 right-2 h-4 w-4 opacity-80" />

              <motion.div
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.78 }}
                animate={emptyCardInView ? { opacity: 1, scale: 1 } : undefined}
                transition={{ duration: prefersReducedMotion ? 0.2 : 0.65, delay: 0.38, ease: ROYAL_EASE }}
              >
                <PeacockMotif className="mb-3 h-11 w-11" />
              </motion.div>

              <motion.p
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                animate={emptyCardInView ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: prefersReducedMotion ? 0.2 : 0.65, delay: 0.48, ease: ROYAL_EASE }}
                lang={isMarathi ? 'mr' : 'en'}
                className="relative z-10 text-lg sm:text-xl font-bold uppercase tracking-[0.08em] text-[#E9D4A5]"
                style={{
                  fontFamily: isMarathi
                    ? 'var(--font-marathi-display)'
                    : 'var(--font-royal)',
                }}
              >
                {copy.emptyTitle}
              </motion.p>

              <span
                aria-hidden="true"
                className="my-3 h-px w-20 bg-gradient-to-r from-transparent via-[#C6A15B]/55 to-transparent"
              />

              <motion.p
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                animate={emptyCardInView ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: prefersReducedMotion ? 0.2 : 0.65, delay: 0.64, ease: ROYAL_EASE }}
                lang={isMarathi ? 'mr' : 'en'}
                className="relative z-10 max-w-md text-sm sm:text-[15px] leading-relaxed text-[#F5EBDD]/88"
                style={{
                  fontFamily: isMarathi
                    ? 'var(--font-marathi-body)'
                    : 'var(--font-serif-elegant)',
                }}
              >
                {copy.emptySubtitle}
              </motion.p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={sectionInView ? 'visible' : 'hidden'}
            className={`mt-4 grid w-full gap-5 ${
              wishes.length === 1
                ? 'max-w-xl grid-cols-1'
                : wishes.length === 2
                  ? 'max-w-3xl grid-cols-1 sm:grid-cols-2'
                  : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {wishes.map((wish) => (
              <motion.article
                key={wish.id}
                variants={itemVariants}
                whileHover={
                  prefersReducedMotion
                    ? undefined
                    : { y: -4, transition: { duration: 0.25, ease: ROYAL_EASE } }
                }
                className="relative flex flex-col rounded-xl border border-[#C6A15B]/60 bg-gradient-to-b from-[#3B101B]/88 via-[#290912]/92 to-[#1B060C]/95 p-1.5 text-left shadow-[0_14px_38px_rgba(0,0,0,0.5)] backdrop-blur-sm transition-colors duration-300 hover:border-[#E9D4A5]/85"
              >
                <div className="relative flex flex-1 flex-col justify-between rounded-lg border border-[#E9D4A5]/28 px-5 py-5">
                  <CornerFiligree position="top-left" className="absolute left-1.5 top-1.5 h-3.5 w-3.5 opacity-70" />
                  <CornerFiligree position="top-right" className="absolute right-1.5 top-1.5 h-3.5 w-3.5 opacity-70" />
                  <CornerFiligree position="bottom-left" className="absolute bottom-1.5 left-1.5 h-3.5 w-3.5 opacity-70" />
                  <CornerFiligree position="bottom-right" className="absolute bottom-1.5 right-1.5 h-3.5 w-3.5 opacity-70" />

                  <p
                    className="relative z-10 whitespace-pre-line break-words text-sm sm:text-[15.5px] italic leading-relaxed text-[#F5EBDD]/95"
                    style={{ fontFamily: 'var(--font-serif-elegant)' }}
                  >
                    &ldquo;{wish.blessing}&rdquo;
                  </p>

                  <div className="relative z-10 mt-4 border-t border-[#C6A15B]/30 pt-3 flex items-center justify-between gap-3">
                    <span
                      className="break-words text-xs sm:text-sm font-semibold tracking-wide text-[#E9D4A5]"
                      style={{ fontFamily: 'var(--font-royal)' }}
                    >
                      {wish.guestName}
                    </span>
                    <time
                      dateTime={wish.createdAt}
                      className="shrink-0 text-[11px] text-[#C6A15B]/85"
                    >
                      {formatWishDate(wish.createdAt, isMarathi)}
                    </time>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
