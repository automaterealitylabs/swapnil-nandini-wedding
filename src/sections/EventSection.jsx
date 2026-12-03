import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ROYAL_EASE } from '../animations/royalMotion';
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

function EventCard({ item, copy, isMarathi, prefersReducedMotion, baseDelay }) {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.15 });
  const isVivah = item.id === 'vivah';

  const fieldReveal = (offset) =>
    prefersReducedMotion
      ? {
          initial: { opacity: 0 },
          animate: isInView ? { opacity: 1 } : { opacity: 0 },
          transition: { duration: 0.2 },
        }
      : {
          initial: { opacity: 0, y: 10 },
          animate: isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 },
          transition: { duration: 0.55, delay: baseDelay + offset, ease: ROYAL_EASE },
        };

  return (
    <motion.article
      ref={cardRef}
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : undefined}
      transition={{ duration: prefersReducedMotion ? 0.25 : 0.75, delay: baseDelay, ease: ROYAL_EASE }}
      whileHover={
        prefersReducedMotion
          ? undefined
          : { y: -4, transition: { duration: 0.28, ease: ROYAL_EASE } }
      }
      className="relative flex flex-col items-center overflow-hidden rounded-xl border border-[#C6A15B]/55 bg-gradient-to-b from-[#3B101B]/90 via-[#280A13]/92 to-[#1A060B]/95 px-5 py-7 text-center shadow-[0_14px_40px_rgba(0,0,0,0.5)] backdrop-blur-sm transition-colors duration-300 hover:border-[#E9D4A5]/85"
    >
      {/* Progressive Golden Border Highlight SVG */}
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
          strokeOpacity="0.4"
          strokeWidth="0.45"
          initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0.25 }}
          animate={isInView ? { pathLength: 1, opacity: 1 } : undefined}
          transition={{ duration: prefersReducedMotion ? 0.2 : 0.95, delay: baseDelay + 0.14, ease: ROYAL_EASE }}
        />
      </svg>

      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : undefined}
        transition={{ duration: 0.45, delay: prefersReducedMotion ? 0 : baseDelay + 0.24 }}
      >
        <CornerFiligree position="top-left" className="absolute left-1.5 top-1.5 h-4 w-4 opacity-70" />
        <CornerFiligree position="top-right" className="absolute right-1.5 top-1.5 h-4 w-4 opacity-70" />
        <CornerFiligree position="bottom-left" className="absolute bottom-1.5 left-1.5 h-4 w-4 opacity-70" />
        <CornerFiligree position="bottom-right" className="absolute bottom-1.5 right-1.5 h-4 w-4 opacity-70" />
      </motion.div>

      <motion.div
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.72 }}
        animate={isInView ? { opacity: 1, scale: 1 } : undefined}
        transition={{ duration: prefersReducedMotion ? 0.2 : 0.65, delay: baseDelay + 0.3, ease: ROYAL_EASE }}
      >
        <EventOrnament id={item.id} />
      </motion.div>

      <div className="mt-3 overflow-hidden py-0.5">
        <motion.h3
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: '100%' }}
          animate={isInView ? { opacity: 1, y: '0%' } : undefined}
          transition={{ duration: prefersReducedMotion ? 0.25 : 0.7, delay: baseDelay + 0.42, ease: ROYAL_EASE }}
          lang={isMarathi ? 'mr' : 'en'}
          className="royal-gold-gradient-text text-xl sm:text-[1.35rem] font-bold tracking-wide"
          style={{
            fontFamily: isMarathi
              ? 'var(--font-marathi-display)'
              : 'var(--font-royal)',
          }}
        >
          {item.title}
        </motion.h3>
      </div>

      <GoldDivider isInView={isInView} className="my-3.5 max-w-[110px]" />

      <dl className="flex w-full flex-col gap-2.5 text-sm sm:text-base">
        {item.date && (
          <motion.div {...fieldReveal(0.58)}>
            <dt className="text-[11px] uppercase tracking-[0.2em] text-[#C6A15B]">
              {copy.dateLabel}
            </dt>
            <dd
              lang={isMarathi ? 'mr' : 'en'}
              className={`mt-0.5 font-medium ${
                isVivah ? 'font-semibold text-[#E9D4A5]' : 'text-[#F5EBDD]'
              }`}
              style={{
                fontFamily: isMarathi
                  ? 'var(--font-marathi-body)'
                  : 'var(--font-serif-elegant)',
              }}
            >
              {item.date}
            </dd>
          </motion.div>
        )}

        {item.tithi && (
          <motion.div {...fieldReveal(0.7)}>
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
          </motion.div>
        )}

        {item.time && (
          <motion.div {...fieldReveal(0.82)}>
            <dt className="text-[11px] uppercase tracking-[0.2em] text-[#C6A15B]">
              {copy.timeLabel}
            </dt>
            <dd
              lang={isMarathi ? 'mr' : 'en'}
              className={`mt-0.5 ${
                isVivah
                  ? 'text-base sm:text-lg font-bold tracking-wide text-[#E9D4A5]'
                  : 'font-medium text-[#F5EBDD]'
              }`}
              style={{
                fontFamily: isMarathi
                  ? 'var(--font-marathi-body)'
                  : isVivah
                    ? 'var(--font-royal)'
                    : 'var(--font-serif-elegant)',
              }}
            >
              {item.time}
            </dd>
          </motion.div>
        )}

        <motion.div {...fieldReveal(isVivah ? 0.94 : 0.72)}>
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
        </motion.div>
      </dl>
    </motion.article>
  );
}

/**
 * Milestone 7A: Wedding Events Section.
 * Displays Mandap Pujan and Vivah Muhurt in sequential royal cards
 * synced with EN | मराठी.
 */
export function EventSection({ language = 'en' }) {
  const sectionRef = useRef(null);
  const sectionInView = useInView(sectionRef, { once: true, amount: 0.18 });
  const prefersReducedMotion = usePrefersReducedMotion();
  const isMarathi = language === 'mr';
  const copy = INVITATION_META.events[language];

  return (
    <section
      ref={sectionRef}
      id="events-section"
      aria-label={copy.heading}
      className="relative w-full max-w-full overflow-hidden royal-velvet-bg px-4 py-14 sm:px-8 sm:py-20"
    >
      <SectionBackdrop
        src="images/backgrounds/bg-events.webp"
        scrimClassName="bg-[#160D0E]/45"
      />

      {/* Warm Golden Lantern Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(circle_at_50%_35%,rgba(233,212,165,0.1)_0%,transparent_60%)]"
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

        {/* Animated Timeline Connector drawing progressively from Center Outward */}
        <div
          aria-hidden="true"
          className="mx-auto mb-2 hidden md:flex w-full max-w-md items-center justify-center gap-2"
        >
          <motion.span
            initial={prefersReducedMotion ? false : { scale: 0, opacity: 0 }}
            animate={sectionInView ? { scale: 1, opacity: 1 } : undefined}
            transition={{ duration: 0.4, delay: 1.0, ease: ROYAL_EASE }}
            className="h-2 w-2 rounded-full border border-[#E9D4A5] bg-[#164E4A]"
          />
          <motion.span
            initial={prefersReducedMotion ? false : { scaleX: 0 }}
            animate={sectionInView ? { scaleX: 1 } : undefined}
            transition={{ duration: prefersReducedMotion ? 0.2 : 0.85, delay: 0.4, ease: ROYAL_EASE }}
            style={{ transformOrigin: 'right center' }}
            className="h-px flex-1 bg-gradient-to-l from-[#E9D4A5] via-[#C6A15B] to-[#C6A15B]"
          />
          <motion.span
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.6 }}
            animate={sectionInView ? { opacity: 1, scale: 1 } : undefined}
            transition={{ duration: 0.45, delay: 0.32, ease: ROYAL_EASE }}
            className="text-[11px] text-[#E9D4A5]"
          >
            ✦
          </motion.span>
          <motion.span
            initial={prefersReducedMotion ? false : { scaleX: 0 }}
            animate={sectionInView ? { scaleX: 1 } : undefined}
            transition={{ duration: prefersReducedMotion ? 0.2 : 0.85, delay: 0.4, ease: ROYAL_EASE }}
            style={{ transformOrigin: 'left center' }}
            className="h-px flex-1 bg-gradient-to-r from-[#E9D4A5] via-[#C6A15B] to-[#C6A15B]"
          />
          <motion.span
            initial={prefersReducedMotion ? false : { scale: 0, opacity: 0 }}
            animate={sectionInView ? { scale: 1, opacity: 1 } : undefined}
            transition={{ duration: 0.4, delay: 1.0, ease: ROYAL_EASE }}
            className="h-2 w-2 rounded-full border border-[#E9D4A5] bg-[#741827]"
          />
        </div>

        <div className="mx-auto mt-4 grid w-full max-w-3xl grid-cols-1 gap-6 md:grid-cols-2">
          {copy.items.map((item, idx) => (
            <EventCard
              key={item.id}
              item={item}
              copy={copy}
              isMarathi={isMarathi}
              prefersReducedMotion={prefersReducedMotion}
              baseDelay={idx * 0.35}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
