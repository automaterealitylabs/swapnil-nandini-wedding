import { motion } from 'framer-motion';
import {
  ROYAL_EASE,
  ROYAL_VIEWPORT,
  createSectionReveal,
  createStaggerContainer,
  createStaggerItem,
} from '../animations/royalMotion';
import { CornerFiligree, GoldDivider } from '../components/Ornaments';
import { SectionBackdrop } from '../components/SectionBackdrop';
import { INVITATION_META } from '../data/theme';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

function EventOrnament({ id }) {
  if (id === 'mandap') {
    return (
      <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" className="h-11 w-11 text-[#E9D4A5]">
        <circle cx="24" cy="24" r="21" stroke="#C6A15B" strokeWidth="1" strokeOpacity="0.45" />
        <path d="M12 34V20C12 13.5 18 9 24 7C30 9 36 13.5 36 20V34" stroke="currentColor" strokeWidth="1.5" />
        <path d="M18 34V26C18 22 24 20 24 20C24 20 30 22 30 26V34" fill="#164E4A" fillOpacity="0.55" stroke="#C6A15B" strokeWidth="1.2" />
        <circle cx="24" cy="14" r="2.2" fill="#E9D4A5" />
      </svg>
    );
  }

  if (id === 'vivah') {
    return (
      <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" className="h-11 w-11 text-[#E9D4A5]">
        <circle cx="24" cy="24" r="21" stroke="#C6A15B" strokeWidth="1" strokeOpacity="0.45" />
        <path d="M24 9C29 16 32 21 32 26C32 30.5 28.4 34 24 34C19.6 34 16 30.5 16 26C16 21 19 16 24 9Z" fill="#741827" fillOpacity="0.8" stroke="currentColor" strokeWidth="1.5" />
        <path d="M24 17C26.5 21 28 23.5 28 26.5C28 28.7 26.2 30.5 24 30.5C21.8 30.5 20 28.7 20 26.5C20 23.5 21.5 21 24 17Z" fill="#E9D4A5" fillOpacity="0.85" />
        <path d="M14 36H34" stroke="#C6A15B" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" className="h-11 w-11 text-[#E9D4A5]">
      <circle cx="24" cy="24" r="21" stroke="#C6A15B" strokeWidth="1" strokeOpacity="0.45" />
      <path d="M13 24C13 24 18 18 24 18C30 18 35 24 35 24C35 29.5 30 34 24 34C18 34 13 29.5 13 24Z" fill="#164E4A" fillOpacity="0.55" stroke="currentColor" strokeWidth="1.4" />
      <path d="M24 10L26 15L24 18L22 15L24 10Z" fill="#E9D4A5" />
      <path d="M16 37H32" stroke="#C6A15B" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Milestone 7A: Wedding Events Section.
 * Displays Mandap Pujan, Vivah Muhurt, and Swagat Samarambh & Dinner
 * in staggered royal cards synced with EN | मराठी.
 */
export function EventSection({ language = 'en' }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const isMarathi = language === 'mr';
  const copy = INVITATION_META.events[language];

  const containerVariants = createStaggerContainer(prefersReducedMotion, 0.14, 0.05);
  const itemVariants = createStaggerItem(prefersReducedMotion, 18);

  return (
    <section
      id="events-section"
      aria-label={copy.heading}
      className="relative w-full max-w-full overflow-hidden royal-velvet-bg px-4 py-14 sm:px-8 sm:py-20"
    >
      <SectionBackdrop
        src="/images/backgrounds/bg-events.webp"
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

        {/* Animated Timeline Connector between 13 Dec & 14 Dec */}
        <div
          aria-hidden="true"
          className="mx-auto mb-2 hidden md:flex w-full max-w-md items-center justify-center gap-2"
        >
          <span className="h-2 w-2 rounded-full border border-[#E9D4A5] bg-[#164E4A]" />
          <motion.span
            initial={prefersReducedMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={ROYAL_VIEWPORT}
            transition={{ duration: prefersReducedMotion ? 0.2 : 0.9, delay: 0.15, ease: ROYAL_EASE }}
            style={{ transformOrigin: 'left center' }}
            className="h-px flex-1 bg-gradient-to-r from-[#C6A15B] via-[#E9D4A5] to-[#C6A15B]"
          />
          <span className="text-[11px] text-[#E9D4A5]">✦</span>
          <motion.span
            initial={prefersReducedMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={ROYAL_VIEWPORT}
            transition={{ duration: prefersReducedMotion ? 0.2 : 0.9, delay: 0.15, ease: ROYAL_EASE }}
            style={{ transformOrigin: 'right center' }}
            className="h-px flex-1 bg-gradient-to-l from-[#C6A15B] via-[#E9D4A5] to-[#C6A15B]"
          />
          <span className="h-2 w-2 rounded-full border border-[#E9D4A5] bg-[#741827]" />
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={ROYAL_VIEWPORT}
          className="mx-auto mt-4 grid w-full max-w-3xl grid-cols-1 gap-6 md:grid-cols-2"
        >
          {copy.items.map((item) => (
            <motion.article
              key={item.id}
              variants={itemVariants}
              whileHover={
                prefersReducedMotion
                  ? undefined
                  : { y: -4, transition: { duration: 0.28, ease: ROYAL_EASE } }
              }
              className="relative flex flex-col items-center rounded-xl border border-[#C6A15B]/55 bg-gradient-to-b from-[#3B101B]/90 via-[#280A13]/92 to-[#1A060B]/95 px-5 py-7 text-center shadow-[0_14px_40px_rgba(0,0,0,0.5)] backdrop-blur-sm transition-colors duration-300 hover:border-[#E9D4A5]/85"
            >
              <CornerFiligree position="top-left" className="absolute left-1.5 top-1.5 h-4 w-4 opacity-70" />
              <CornerFiligree position="top-right" className="absolute right-1.5 top-1.5 h-4 w-4 opacity-70" />
              <CornerFiligree position="bottom-left" className="absolute bottom-1.5 left-1.5 h-4 w-4 opacity-70" />
              <CornerFiligree position="bottom-right" className="absolute bottom-1.5 right-1.5 h-4 w-4 opacity-70" />

              <EventOrnament id={item.id} />

              <h3
                lang={isMarathi ? 'mr' : 'en'}
                className="royal-gold-gradient-text mt-3 text-xl sm:text-[1.35rem] font-bold tracking-wide"
                style={{
                  fontFamily: isMarathi
                    ? 'var(--font-marathi-display)'
                    : 'var(--font-royal)',
                }}
              >
                {item.title}
              </h3>

              <GoldDivider className="my-3.5 max-w-[110px]" />

              <dl className="flex w-full flex-col gap-2.5 text-sm sm:text-base">
                {item.date && (
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-[#C6A15B]">
                      {copy.dateLabel}
                    </dt>
                    <dd
                      lang={isMarathi ? 'mr' : 'en'}
                      className="mt-0.5 font-medium text-[#F5EBDD]"
                      style={{
                        fontFamily: isMarathi
                          ? 'var(--font-marathi-body)'
                          : 'var(--font-serif-elegant)',
                      }}
                    >
                      {item.date}
                    </dd>
                  </div>
                )}

                {item.tithi && (
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-[#C6A15B]">
                      {copy.tithiLabel}
                    </dt>
                    <dd
                      lang={isMarathi ? 'mr' : 'en'}
                      className="mt-0.5 font-medium text-[#E9D4A5]"
                      style={{
                        fontFamily: isMarathi
                          ? 'var(--font-marathi-body)'
                          : 'var(--font-serif-elegant)',
                      }}
                    >
                      {item.tithi}
                    </dd>
                  </div>
                )}

                {item.time && (
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-[#C6A15B]">
                      {copy.timeLabel}
                    </dt>
                    <dd
                      lang={isMarathi ? 'mr' : 'en'}
                      className="mt-0.5 font-medium text-[#F5EBDD]"
                      style={{
                        fontFamily: isMarathi
                          ? 'var(--font-marathi-body)'
                          : 'var(--font-serif-elegant)',
                      }}
                    >
                      {item.time}
                    </dd>
                  </div>
                )}

                <div>
                  <dt className="text-[11px] uppercase tracking-[0.2em] text-[#C6A15B]">
                    {copy.venueLabel}
                  </dt>
                  <dd
                    lang={isMarathi ? 'mr' : 'en'}
                    className="mt-0.5 text-xs sm:text-sm leading-relaxed text-[#F5EBDD]/85"
                    style={{
                      fontFamily: isMarathi
                        ? 'var(--font-marathi-body)'
                        : 'var(--font-serif-elegant)',
                    }}
                  >
                    {item.venue}
                  </dd>
                </div>
              </dl>
            </motion.article>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
