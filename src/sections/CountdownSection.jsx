import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ROYAL_EASE } from '../animations/royalMotion';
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
  const sectionRef = useRef(null);
  const sectionInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const prefersReducedMotion = usePrefersReducedMotion();
  const isMarathi = language === 'mr';
  const copy = INVITATION_META.countdown[language];

  return (
    <section
      ref={sectionRef}
      id="countdown-anchor"
      aria-label={copy.heading}
      className="relative w-full max-w-full overflow-hidden royal-velvet-bg px-4 py-14 sm:px-8 sm:py-20"
    >
      <SectionBackdrop
        src="images/backgrounds/bg-countdown.webp"
        scrimClassName="bg-[#160D0E]/38"
      />

      {/* Subtle Warm Golden Atmosphere Behind Countdown */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(circle_at_50%_42%,rgba(233,212,165,0.14)_0%,transparent_64%)]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        {onLanguageChange && (
          <div className="mb-5 sm:mb-6 flex w-full justify-end">
            <LanguageToggle language={language} onChange={onLanguageChange} />
          </div>
        )}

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

        {/* Masked Upward Reveal + Subtle Golden Light Sweep on Heading */}
        <div className="mt-2 overflow-hidden py-1">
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

        {/* Four Royal Arch Countdown Units */}
        <CountdownTimer
          targetIso={INVITATION_META.countdown.targetIsoIst}
          copy={copy}
          isMarathi={isMarathi}
          isInView={sectionInView}
        />

        {/* Scratch-to-Reveal Invitation Card */}
        <div className="mt-9 sm:mt-12 w-full">
          <ScratchCard
            copy={copy}
            isMarathi={isMarathi}
            isInView={sectionInView}
          />
        </div>
      </div>
    </section>
  );
}
