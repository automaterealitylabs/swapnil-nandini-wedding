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
import { CornerFiligree, GoldDivider } from './Ornaments';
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
      className="relative w-full max-w-full overflow-hidden royal-velvet-bg px-4 py-14 sm:px-8 sm:py-20"
    >
      <SectionBackdrop
        src="images/backgrounds/bg-wishes.webp"
        scrimClassName="bg-[#160D0E]/45"
      />

      {/* Warm Golden Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(circle_at_50%_38%,rgba(233,212,165,0.1)_0%,transparent_60%)]"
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

        <GoldDivider isInView={sectionInView} className="my-5 max-w-[180px]" />

        {wishes.length === 0 ? (
          <motion.div
            ref={emptyCardRef}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.96 }}
            animate={emptyCardInView ? { opacity: 1, y: 0, scale: 1 } : undefined}
            transition={{ duration: prefersReducedMotion ? 0.25 : 0.75, delay: 0.25, ease: ROYAL_EASE }}
            className="relative mx-auto mt-2 w-full max-w-md overflow-hidden rounded-xl border border-[#C6A15B]/45 bg-[#280A13]/75 px-6 py-8 text-center shadow-[0_14px_38px_rgba(0,0,0,0.45)] backdrop-blur-sm"
          >
            {/* Progressive Golden Border Draw */}
            <svg
              aria-hidden="true"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-1 h-[calc(100%-0.5rem)] w-[calc(100%-0.5rem)]"
            >
              <motion.rect
                x="0.5"
                y="0.5"
                width="99"
                height="99"
                rx="2"
                fill="none"
                stroke="#E9D4A5"
                strokeOpacity="0.38"
                strokeWidth="0.45"
                initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0.25 }}
                animate={emptyCardInView ? { pathLength: 1, opacity: 1 } : undefined}
                transition={{ duration: prefersReducedMotion ? 0.2 : 0.95, delay: 0.36, ease: ROYAL_EASE }}
              />
            </svg>

            <motion.p
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={emptyCardInView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: prefersReducedMotion ? 0.2 : 0.65, delay: 0.48, ease: ROYAL_EASE }}
              lang={isMarathi ? 'mr' : 'en'}
              className="relative z-10 text-base sm:text-lg font-semibold text-[#E9D4A5]"
              style={{
                fontFamily: isMarathi
                  ? 'var(--font-marathi-display)'
                  : 'var(--font-royal)',
              }}
            >
              {copy.emptyTitle}
            </motion.p>
            <motion.p
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
              animate={emptyCardInView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: prefersReducedMotion ? 0.2 : 0.65, delay: 0.64, ease: ROYAL_EASE }}
              lang={isMarathi ? 'mr' : 'en'}
              className="relative z-10 mt-2 text-xs sm:text-sm leading-relaxed text-[#F5EBDD]/80"
              style={{
                fontFamily: isMarathi
                  ? 'var(--font-marathi-body)'
                  : 'var(--font-serif-elegant)',
              }}
            >
              {copy.emptySubtitle}
            </motion.p>
          </motion.div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={sectionInView ? 'visible' : 'hidden'}
            className="mt-4 grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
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
                className="relative flex flex-col justify-between rounded-xl border border-[#C6A15B]/50 bg-gradient-to-b from-[#3B101B]/85 to-[#220710]/92 px-5 py-6 text-left shadow-[0_12px_32px_rgba(0,0,0,0.45)] backdrop-blur-sm transition-colors duration-300 hover:border-[#E9D4A5]/80"
              >
                <CornerFiligree position="top-left" className="absolute left-1.5 top-1.5 h-3.5 w-3.5 opacity-65" />
                <CornerFiligree position="top-right" className="absolute right-1.5 top-1.5 h-3.5 w-3.5 opacity-65" />
                <CornerFiligree position="bottom-left" className="absolute bottom-1.5 left-1.5 h-3.5 w-3.5 opacity-65" />
                <CornerFiligree position="bottom-right" className="absolute bottom-1.5 right-1.5 h-3.5 w-3.5 opacity-65" />

                <p className="relative z-10 whitespace-pre-line text-sm sm:text-base italic leading-relaxed text-[#F5EBDD]/95">
                  &ldquo;{wish.blessing}&rdquo;
                </p>

                <div className="relative z-10 mt-4 border-t border-[#C6A15B]/25 pt-3 flex items-center justify-between gap-2">
                  <span
                    className="text-xs sm:text-sm font-semibold text-[#E9D4A5]"
                    style={{ fontFamily: 'var(--font-royal)' }}
                  >
                    {wish.guestName}
                  </span>
                  <time
                    dateTime={wish.createdAt}
                    className="text-[11px] text-[#C6A15B]/85"
                  >
                    {formatWishDate(wish.createdAt, isMarathi)}
                  </time>
                </div>
              </motion.article>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
