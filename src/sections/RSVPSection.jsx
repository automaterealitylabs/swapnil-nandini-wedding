import { motion } from 'framer-motion';
import { createSectionReveal } from '../animations/royalMotion';
import { GoldDivider } from '../components/Ornaments';
import { RSVPForm } from '../components/RSVPForm';
import { SectionBackdrop } from '../components/SectionBackdrop';
import { INVITATION_META } from '../data/theme';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

/**
 * Milestone 8A: Royal RSVP Section.
 */
export function RSVPSection({ language = 'en', onSubmitted }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const isMarathi = language === 'mr';
  const copy = INVITATION_META.rsvp[language];

  return (
    <section
      id="rsvp-section"
      aria-label={copy.heading}
      className="relative w-full max-w-full overflow-hidden royal-velvet-bg px-4 py-14 sm:px-8 sm:py-20"
    >
      <SectionBackdrop
        src="/images/backgrounds/bg-rsvp.webp"
        scrimClassName="bg-[#160D0E]/50"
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

        <RSVPForm copy={copy} isMarathi={isMarathi} onSubmitted={onSubmitted} />
      </motion.div>
    </section>
  );
}
