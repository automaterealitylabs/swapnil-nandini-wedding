import { motion } from 'framer-motion';
import { createSectionReveal } from '../animations/royalMotion';
import { CountdownTimer } from '../components/CountdownTimer';
import { LanguageToggle } from '../components/LanguageToggle';
import { GoldDivider } from '../components/Ornaments';
import { ScratchCard } from '../components/ScratchCard';
import { SectionBackdrop } from '../components/SectionBackdrop';
import { INVITATION_META } from '../data/theme';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

/**
 * Milestone 4: Royal Countdown & Scratch-to-Reveal Section.
 * Connected to #countdown-anchor from SunsetHero and synced with EN | मराठी toggle.
 */
export function CountdownSection({ language = 'en', onLanguageChange }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const isMarathi = language === 'mr';
  const copy = INVITATION_META.countdown[language];

  return (
    <section
      id="countdown-anchor"
      aria-label={copy.heading}
      className="relative w-full max-w-full overflow-hidden royal-velvet-bg px-4 py-14 sm:px-8 sm:py-20"
    >
      <SectionBackdrop
        src="/images/backgrounds/bg-countdown.webp"
        scrimClassName="bg-[#160D0E]/48"
      />

      <motion.div
        {...createSectionReveal(prefersReducedMotion)}
        className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center"
      >
        {onLanguageChange && (
          <div className="mb-6 flex w-full justify-end">
            <LanguageToggle language={language} onChange={onLanguageChange} />
          </div>
        )}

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

        {/* Four Royal Arch Countdown Units */}
        <CountdownTimer
          targetIso={INVITATION_META.countdown.targetIsoIst}
          copy={copy}
          isMarathi={isMarathi}
        />

        {/* Scratch-to-Reveal Invitation Card */}
        <div className="mt-10 sm:mt-14 w-full">
          <ScratchCard copy={copy} isMarathi={isMarathi} />
        </div>
      </motion.div>
    </section>
  );
}
