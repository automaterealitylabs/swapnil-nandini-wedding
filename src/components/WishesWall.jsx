import { motion } from 'framer-motion';
import {
  ROYAL_EASE,
  ROYAL_VIEWPORT,
  createSectionReveal,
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
  const prefersReducedMotion = usePrefersReducedMotion();
  const isMarathi = language === 'mr';
  const copy = INVITATION_META.wishes[language];

  const wishes = getPublicWishes(responses);
  const containerVariants = createStaggerContainer(prefersReducedMotion, 0.08, 0.05);
  const itemVariants = createStaggerItem(prefersReducedMotion, 14);

  return (
    <section
      id="wishes-section"
      aria-label={copy.heading}
      className="relative w-full max-w-full overflow-hidden royal-velvet-bg px-4 py-14 sm:px-8 sm:py-20"
    >
      <SectionBackdrop
        src="/images/backgrounds/bg-wishes.webp"
        scrimClassName="bg-[#160D0E]/48"
      />

      <motion.div
        {...createSectionReveal(prefersReducedMotion)}
        className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center"
      >
        <p
          lang={isMarathi ? 'mr' : 'en'}
          className="text-[clamp(0.65rem,1.4vw,0.82rem)] font-semibold uppercase tracking-[0.28em] text-[#E9D4A5]/85"
          style={{
            fontFamily: isMarathi
              ? 'var(--font-marathi-body)'
              : 'var(--font-royal)',
          }}
        >
          {copy.eyebrow}
        </p>

        <h2
          lang={isMarathi ? 'mr' : 'en'}
          className="royal-gold-gradient-text mt-2 text-[clamp(1.5rem,4vw,2.5rem)] font-bold tracking-wider"
          style={{
            fontFamily: isMarathi
              ? 'var(--font-marathi-display)'
              : 'var(--font-royal)',
          }}
        >
          {copy.heading}
        </h2>

        <GoldDivider className="my-5 max-w-[180px]" />

        {wishes.length === 0 ? (
          <div className="mx-auto mt-2 w-full max-w-md rounded-xl border border-[#C6A15B]/40 bg-[#280A13]/70 px-6 py-8 text-center">
            <p
              lang={isMarathi ? 'mr' : 'en'}
              className="text-base sm:text-lg font-semibold text-[#E9D4A5]"
              style={{
                fontFamily: isMarathi
                  ? 'var(--font-marathi-display)'
                  : 'var(--font-royal)',
              }}
            >
              {copy.emptyTitle}
            </p>
            <p
              lang={isMarathi ? 'mr' : 'en'}
              className="mt-2 text-xs sm:text-sm leading-relaxed text-[#F5EBDD]/80"
              style={{
                fontFamily: isMarathi
                  ? 'var(--font-marathi-body)'
                  : 'var(--font-serif-elegant)',
              }}
            >
              {copy.emptySubtitle}
            </p>
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={ROYAL_VIEWPORT}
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
      </motion.div>
    </section>
  );
}
