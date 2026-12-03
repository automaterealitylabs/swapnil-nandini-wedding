import { motion } from 'framer-motion';
import { createClipReveal, createSectionReveal } from '../animations/royalMotion';
import { CornerFiligree, GoldDivider, PeacockMotif } from '../components/Ornaments';
import { SectionBackdrop } from '../components/SectionBackdrop';
import { INVITATION_META } from '../data/theme';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

/**
 * Milestone 7C: Royal Venue Section.
 * Displays Utsav Celebration Lawn, query-based Google Maps embed,
 * and a prominent Get Directions link (no invented coordinates).
 */
export function VenueSection({ language = 'en' }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const isMarathi = language === 'mr';
  const copy = INVITATION_META.venue[language];

  return (
    <section
      id="venue-section"
      aria-label={copy.heading}
      className="relative w-full max-w-full overflow-hidden royal-velvet-bg px-4 py-14 sm:px-8 sm:py-20"
    >
      <SectionBackdrop
        src="images/backgrounds/bg-venue.webp"
        scrimClassName="bg-[#160D0E]/48"
      />

      <motion.div
        {...createSectionReveal(prefersReducedMotion)}
        className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center"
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

        {/* Royal Venue Card */}
        <div className="relative w-full rounded-2xl border border-[#C6A15B]/60 bg-gradient-to-b from-[#3B101B]/90 via-[#280A13]/92 to-[#1A060B]/96 px-5 py-8 sm:px-10 sm:py-10 shadow-[0_20px_55px_rgba(0,0,0,0.6)] backdrop-blur-sm">
          <CornerFiligree position="top-left" className="absolute left-2 top-2 h-5 w-5 opacity-75" />
          <CornerFiligree position="top-right" className="absolute right-2 top-2 h-5 w-5 opacity-75" />
          <CornerFiligree position="bottom-left" className="absolute bottom-2 left-2 h-5 w-5 opacity-75" />
          <CornerFiligree position="bottom-right" className="absolute bottom-2 right-2 h-5 w-5 opacity-75" />

          <div className="flex flex-col items-center">
            <PeacockMotif className="mb-3 h-12 w-12" />

            <h3
              lang={isMarathi ? 'mr' : 'en'}
              className="royal-gold-gradient-text text-2xl sm:text-3xl font-bold tracking-wide"
              style={{
                fontFamily: isMarathi
                  ? 'var(--font-marathi-display)'
                  : 'var(--font-royal)',
              }}
            >
              {copy.name}
            </h3>

            <p
              lang={isMarathi ? 'mr' : 'en'}
              className="mt-2.5 max-w-xl text-sm sm:text-base leading-relaxed text-[#F5EBDD]/90"
              style={{
                fontFamily: isMarathi
                  ? 'var(--font-marathi-body)'
                  : 'var(--font-serif-elegant)',
              }}
            >
              {copy.address}
            </p>

            {/* Query-Based Map Embed */}
            <motion.div
              {...createClipReveal(prefersReducedMotion, 0.15, 'center', 0.9)}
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

            {/* Prominent Get Directions Link */}
            <motion.a
              href={INVITATION_META.venue.mapsQueryUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={prefersReducedMotion ? undefined : { scale: 1.04, y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              className="mt-6 inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full border border-[#C6A15B]/85 bg-[#164E4A]/70 px-7 py-3 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#E9D4A5] shadow-[0_8px_28px_rgba(0,0,0,0.55)] transition-colors duration-300 hover:border-[#E9D4A5] hover:bg-[#164E4A]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D4A5]"
              style={{
                fontFamily: isMarathi
                  ? 'var(--font-marathi-body)'
                  : 'var(--font-royal)',
              }}
            >
              <span>{copy.cta}</span>
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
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
        </div>
      </motion.div>
    </section>
  );
}
