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

        {/* Royal Venue Card */}
        <motion.div
          ref={cardRef}
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96 }}
          animate={cardInView ? { opacity: 1, y: 0, scale: 1 } : undefined}
          transition={{ duration: prefersReducedMotion ? 0.25 : 0.8, ease: ROYAL_EASE }}
          className="relative w-full overflow-hidden rounded-2xl border border-[#C6A15B]/60 bg-gradient-to-b from-[#3B101B]/90 via-[#280A13]/92 to-[#1A060B]/96 px-5 py-8 sm:px-10 sm:py-10 shadow-[0_20px_55px_rgba(0,0,0,0.6)] backdrop-blur-sm"
        >
          {/* Progressive Golden Border Highlight SVG */}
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
              strokeOpacity="0.38"
              strokeWidth="0.35"
              initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0.25 }}
              animate={cardInView ? { pathLength: 1, opacity: 1 } : undefined}
              transition={{ duration: prefersReducedMotion ? 0.2 : 1.0, delay: 0.14, ease: ROYAL_EASE }}
            />
          </svg>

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
          >
            <CornerFiligree position="top-left" className="absolute left-2 top-2 h-5 w-5 opacity-75" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={cardInView ? { opacity: 1 } : undefined}
            transition={{ duration: 0.4, delay: prefersReducedMotion ? 0 : 0.3 }}
          >
            <CornerFiligree position="top-right" className="absolute right-2 top-2 h-5 w-5 opacity-75" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={cardInView ? { opacity: 1 } : undefined}
            transition={{ duration: 0.4, delay: prefersReducedMotion ? 0 : 0.38 }}
          >
            <CornerFiligree position="bottom-left" className="absolute bottom-2 left-2 h-5 w-5 opacity-75" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={cardInView ? { opacity: 1 } : undefined}
            transition={{ duration: 0.4, delay: prefersReducedMotion ? 0 : 0.46 }}
          >
            <CornerFiligree position="bottom-right" className="absolute bottom-2 right-2 h-5 w-5 opacity-75" />
          </motion.div>

          <div className="relative z-10 flex flex-col items-center">
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.72 }}
              animate={cardInView ? { opacity: 1, scale: 1 } : undefined}
              transition={{ duration: prefersReducedMotion ? 0.2 : 0.65, delay: 0.32, ease: ROYAL_EASE }}
            >
              <PeacockMotif className="mb-3 h-12 w-12" />
            </motion.div>

            <div className="overflow-hidden py-0.5">
              <motion.h3
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: '100%' }}
                animate={cardInView ? { opacity: 1, y: '0%' } : undefined}
                transition={{ duration: prefersReducedMotion ? 0.25 : 0.75, delay: 0.44, ease: ROYAL_EASE }}
                lang={isMarathi ? 'mr' : 'en'}
                className="royal-gold-gradient-text text-2xl sm:text-3xl font-bold tracking-wide"
                style={{
                  fontFamily: isMarathi
                    ? 'var(--font-marathi-display)'
                    : 'var(--font-royal)',
                }}
              >
                {copy.name}
              </motion.h3>
            </div>

            <motion.p
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={cardInView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: prefersReducedMotion ? 0.2 : 0.65, delay: 0.6, ease: ROYAL_EASE }}
              lang={isMarathi ? 'mr' : 'en'}
              className="mt-2.5 max-w-xl text-sm sm:text-base leading-relaxed text-[#F5EBDD]/90"
              style={{
                fontFamily: isMarathi
                  ? 'var(--font-marathi-body)'
                  : 'var(--font-serif-elegant)',
              }}
            >
              {copy.address}
            </motion.p>

            {/* Query-Based Map Embed — Masked Scale & Fade Reveal */}
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : {
                      opacity: 0,
                      scale: 0.96,
                      clipPath: 'inset(6% 4% 6% 4% round 12px)',
                    }
              }
              animate={
                cardInView
                  ? {
                      opacity: 1,
                      scale: 1,
                      clipPath: 'inset(0% 0% 0% 0% round 12px)',
                    }
                  : undefined
              }
              transition={{ duration: prefersReducedMotion ? 0.25 : 0.9, delay: 0.75, ease: ROYAL_EASE }}
              className="mt-6 w-full overflow-hidden rounded-xl border border-[#C6A15B]/45 bg-[#160D0E] shadow-inner"
            >
              <iframe
                title={copy.name}
                src={INVITATION_META.venue.mapsEmbedUrl}
                loading="lazy"
                sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-56 sm:h-72 w-full border-0"
              />
            </motion.div>

            {/* Prominent Get Directions Link — Reveals After Map */}
            <motion.a
              href={INVITATION_META.venue.mapsQueryUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={cardInView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: prefersReducedMotion ? 0.2 : 0.65, delay: 1.02, ease: ROYAL_EASE }}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.04, y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              className="group mt-6 inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full border border-[#C6A15B]/85 bg-[#164E4A]/70 px-7 py-3 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#E9D4A5] shadow-[0_8px_28px_rgba(0,0,0,0.55)] transition-all duration-300 hover:border-[#E9D4A5] hover:bg-[#164E4A]/90 hover:shadow-[0_0_24px_rgba(233,212,165,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D4A5]"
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
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                <path
                  d="M5 15L15 5M15 5H7M15 5V13"
                  stroke="currentColor"
                  strokeWidth="1.6"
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
