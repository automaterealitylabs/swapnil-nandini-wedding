import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ROYAL_EASE } from '../animations/royalMotion';
import { CornerFiligree, GoldDivider, PeacockMotif } from '../components/Ornaments';
import { SectionBackdrop } from '../components/SectionBackdrop';
import { INVITATION_META } from '../data/theme';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

/**
 * Milestone 7C: Royal Venue Section.
 * Displays Utsav Celebration Lawn, sandboxed Google Maps embed,
 * and a prominent Get Directions link with sequential destination reveal.
 */
export function VenueSection({ language = 'en' }) {
  const sectionRef = useRef(null);
  const cardRef = useRef(null);
  const sectionInView = useInView(sectionRef, { once: true, amount: 0.18 });
  const cardInView = useInView(cardRef, { once: true, amount: 0.16 });
  const prefersReducedMotion = usePrefersReducedMotion();
  const isMarathi = language === 'mr';
  const copy = INVITATION_META.venue[language];

  return (
    <section
      ref={sectionRef}
      id="venue-section"
      aria-label={copy.heading}
      className="relative w-full max-w-full overflow-hidden royal-velvet-bg px-4 py-14 sm:px-8 sm:py-20"
    >
      <SectionBackdrop
        src="images/backgrounds/bg-venue.webp"
        scrimClassName="bg-[#160D0E]/45"
      />

      {/* Warm Lantern Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(circle_at_50%_35%,rgba(233,212,165,0.1)_0%,transparent_60%)]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={sectionInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.2 : 0.7, delay: 0.08, ease: ROYAL_EASE }}
          lang={isMarathi ? 'mr' : 'en'}
          className="text-[clamp(0.7rem,1.4vw,0.85rem)] font-semibold uppercase tracking-[0.34em] text-[#E9D4A5]/90"
          style={{
            fontFamily: isMarathi
              ? 'var(--font-marathi-body)'
              : 'var(--font-royal)',
          }}
        >
          {copy.eyebrow}
        </motion.p>

        <div className="mt-2.5 overflow-hidden py-0.5">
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
            } text-[clamp(1.75rem,4.4vw,2.85rem)] font-bold tracking-[0.06em] drop-shadow-[0_4px_18px_rgba(0,0,0,0.55)]`}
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

        <GoldDivider isInView={sectionInView} className="my-6 max-w-[220px]" />

        {/* Royal Venue Card */}
        <motion.div
          ref={cardRef}
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96 }}
          animate={cardInView ? { opacity: 1, y: 0, scale: 1 } : undefined}
          transition={{ duration: prefersReducedMotion ? 0.25 : 0.8, ease: ROYAL_EASE }}
          className="relative w-full overflow-hidden rounded-2xl border border-[#C6A15B]/75 bg-gradient-to-b from-[#3E0F1C]/94 via-[#270912]/96 to-[#16050A]/98 px-4 py-7 sm:px-9 sm:py-10 md:px-12 md:py-12 shadow-[0_24px_65px_rgba(0,0,0,0.68),inset_0_1px_0_rgba(233,212,165,0.22)] backdrop-blur-sm"
        >
          {/* Inner Antique-Gold Double-Border Frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2 sm:inset-3 rounded-xl border border-[#C6A15B]/40 shadow-[inset_0_0_24px_rgba(0,0,0,0.35)]"
          />

          {/* Subtle one-shot metallic gold reflection */}
          {cardInView && !prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              initial={{ x: '-120%' }}
              animate={{ x: '220%' }}
              transition={{ duration: 1.35, delay: 0.45, ease: 'easeInOut' }}
              className="pointer-events-none absolute inset-y-0 z-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-[#E9D4A5]/10 to-transparent"
            />
          )}

          <motion.div
            initial={{ opacity: 0 }}
            animate={cardInView ? { opacity: 1 } : undefined}
            transition={{ duration: 0.4, delay: prefersReducedMotion ? 0 : 0.22 }}
            className="pointer-events-none absolute left-3 top-3 sm:left-4 sm:top-4 z-10"
          >
            <CornerFiligree position="top-left" className="!h-7 !w-7 sm:!h-8 sm:!w-8 opacity-85" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={cardInView ? { opacity: 1 } : undefined}
            transition={{ duration: 0.4, delay: prefersReducedMotion ? 0 : 0.3 }}
            className="pointer-events-none absolute right-3 top-3 sm:right-4 sm:top-4 z-10"
          >
            <CornerFiligree position="top-right" className="!h-7 !w-7 sm:!h-8 sm:!w-8 opacity-85" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={cardInView ? { opacity: 1 } : undefined}
            transition={{ duration: 0.4, delay: prefersReducedMotion ? 0 : 0.38 }}
            className="pointer-events-none absolute bottom-3 left-3 sm:bottom-4 sm:left-4 z-10"
          >
            <CornerFiligree position="bottom-left" className="!h-7 !w-7 sm:!h-8 sm:!w-8 opacity-85" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={cardInView ? { opacity: 1 } : undefined}
            transition={{ duration: 0.4, delay: prefersReducedMotion ? 0 : 0.46 }}
            className="pointer-events-none absolute bottom-3 right-3 sm:bottom-4 sm:right-4 z-10"
          >
            <CornerFiligree position="bottom-right" className="!h-7 !w-7 sm:!h-8 sm:!w-8 opacity-85" />
          </motion.div>

          <div className="relative z-10 flex flex-col items-center">
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.72 }}
              animate={cardInView ? { opacity: 1, scale: 1 } : undefined}
              transition={{ duration: prefersReducedMotion ? 0.2 : 0.65, delay: 0.32, ease: ROYAL_EASE }}
              className="mb-3.5 flex items-center justify-center gap-3"
            >
              <span
                aria-hidden="true"
                className="hidden sm:block h-px w-12 bg-gradient-to-r from-transparent to-[#C6A15B]/60"
              />
              <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-[#C6A15B]/45 bg-[#1B070C]/75 shadow-[0_4px_16px_rgba(0,0,0,0.45),inset_0_0_12px_rgba(233,212,165,0.12)]">
                <PeacockMotif className="h-10 w-10" />
              </div>
              <span
                aria-hidden="true"
                className="hidden sm:block h-px w-12 bg-gradient-to-l from-transparent to-[#C6A15B]/60"
              />
            </motion.div>

            <div className="overflow-hidden py-0.5">
              <motion.h3
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: '100%' }}
                animate={cardInView ? { opacity: 1, y: '0%' } : undefined}
                transition={{ duration: prefersReducedMotion ? 0.25 : 0.75, delay: 0.44, ease: ROYAL_EASE }}
                lang={isMarathi ? 'mr' : 'en'}
                className={`royal-gold-gradient-text text-[clamp(1.55rem,3.9vw,2.55rem)] font-bold leading-tight tracking-[0.07em] drop-shadow-[0_3px_14px_rgba(0,0,0,0.55)] ${
                  isMarathi ? '' : 'uppercase'
                }`}
                style={{
                  fontFamily: isMarathi
                    ? 'var(--font-marathi-display)'
                    : 'var(--font-royal)',
                }}
              >
                {copy.name}
              </motion.h3>
            </div>

            {/* Subtle Venue Name Ornamental Hairline */}
            <div aria-hidden="true" className="my-3.5 flex items-center justify-center gap-2.5">
              <span className="h-px w-10 sm:w-14 bg-gradient-to-r from-transparent to-[#C6A15B]/65" />
              <span className="h-1.5 w-1.5 rotate-45 border border-[#E9D4A5]/80 bg-[#C6A15B]/50" />
              <span className="h-px w-10 sm:w-14 bg-gradient-to-l from-transparent to-[#C6A15B]/65" />
            </div>

            <motion.p
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={cardInView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: prefersReducedMotion ? 0.2 : 0.65, delay: 0.6, ease: ROYAL_EASE }}
              lang={isMarathi ? 'mr' : 'en'}
              className="max-w-xl px-2 text-[0.95rem] sm:text-[1.0625rem] md:text-[1.125rem] font-medium leading-[1.7] tracking-[0.015em] text-[#FAF2E6]/95"
              style={{
                fontFamily: isMarathi
                  ? 'var(--font-marathi-body)'
                  : 'var(--font-serif-elegant)',
              }}
            >
              {copy.address}
            </motion.p>

            {/* Query-Based Map Embed — Gold-Framed Presentation */}
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : {
                      opacity: 0,
                      scale: 0.96,
                      clipPath: 'inset(6% 4% 6% 4% round 16px)',
                    }
              }
              animate={
                cardInView
                  ? {
                      opacity: 1,
                      scale: 1,
                      clipPath: 'inset(0% 0% 0% 0% round 16px)',
                    }
                  : undefined
              }
              transition={{ duration: prefersReducedMotion ? 0.25 : 0.9, delay: 0.75, ease: ROYAL_EASE }}
              className="mt-7 sm:mt-8 w-full rounded-2xl border border-[#C6A15B]/65 bg-gradient-to-b from-[#2B0B14] to-[#14060A] p-1.5 sm:p-2 shadow-[0_16px_40px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(233,212,165,0.2)]"
            >
              <div className="w-full overflow-hidden rounded-xl border border-[#C6A15B]/35 bg-[#160D0E]">
                <iframe
                  title={copy.name}
                  src={INVITATION_META.venue.mapsEmbedUrl}
                  loading="lazy"
                  sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block h-56 sm:h-72 md:h-[340px] lg:h-[380px] w-full border-0"
                />
              </div>
            </motion.div>

            {/* Prominent Get Directions Link — Deep Emerald & Antique Gold */}
            <motion.a
              href={INVITATION_META.venue.mapsQueryUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={cardInView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: prefersReducedMotion ? 0.2 : 0.65, delay: 1.02, ease: ROYAL_EASE }}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.02, y: -1 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              className="group mt-7 sm:mt-8 inline-flex min-h-[52px] w-full sm:w-auto sm:min-w-[248px] items-center justify-center gap-3 rounded-full border border-[#C6A15B]/80 bg-gradient-to-b from-[#0E3F39] via-[#0A2F2A] to-[#07221E] px-8 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-[#F5E6C8] shadow-[0_10px_28px_rgba(0,0,0,0.58),inset_0_1px_0_rgba(233,212,165,0.22)] transition-all duration-300 hover:border-[#E9D4A5] hover:from-[#134F48] hover:to-[#092B26] hover:text-[#FFF7E6] hover:shadow-[0_12px_30px_rgba(0,0,0,0.62),0_0_20px_rgba(233,212,165,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D4A5]"
              style={{
                fontFamily: isMarathi
                  ? 'var(--font-marathi-body)'
                  : 'var(--font-royal)',
              }}
            >
              <span>{copy.cta}</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                className="h-4 w-4 shrink-0 text-[#E9D4A5] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                <path
                  d="M4.5 15.5L15.5 4.5M15.5 4.5H7.5M15.5 4.5V12.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
