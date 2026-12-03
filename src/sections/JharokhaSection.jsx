import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ROYAL_EASE } from '../animations/royalMotion';
import { JharokhaCard } from '../components/JharokhaCard';
import { GoldDivider, PeacockMotif } from '../components/Ornaments';
import { SectionBackdrop } from '../components/SectionBackdrop';
import { INVITATION_META } from '../data/theme';
import { useIsDesktop } from '../hooks/useIsDesktop';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

/**
 * Milestone 5: The Royal Jharokha (Bride & Groom Introduction).
 * Displays two Rajasthani palace Jharokha windows side-by-side on tablet/desktop
 * and stacked vertically on mobile, connected by an ornamental royal divider.
 */
export function JharokhaSection({ language = 'en' }) {
  const sectionRef = useRef(null);
  const sectionInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const isDesktop = useIsDesktop();
  const prefersReducedMotion = usePrefersReducedMotion();
  const isMarathi = language === 'mr';
  const copy = INVITATION_META.jharokha[language];

  return (
    <section
      ref={sectionRef}
      id="jharokha-section"
      aria-label={copy.heading}
      className="relative w-full max-w-full overflow-hidden royal-velvet-bg px-4 py-14 sm:px-8 sm:py-20"
    >
      <SectionBackdrop
        src="images/backgrounds/bg-jharokha.webp"
        scrimClassName="bg-[#160D0E]/40"
      />

      {/* Warm Golden Courtyard Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(circle_at_50%_42%,rgba(233,212,165,0.12)_0%,transparent_64%)]"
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

        {/* Masked Upward Reveal + Subtle Golden Light Sweep */}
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

        <GoldDivider isInView={sectionInView} className="my-5 max-w-[180px]" />

        {/* Two Jharokha Windows + Progressive Connecting Ornamental Divider */}
        <div className="mt-7 grid w-full grid-cols-1 items-stretch gap-8 md:grid-cols-[1fr_auto_1fr] md:gap-6 lg:gap-10">
          <JharokhaCard
            person={copy.groom}
            isMarathi={isMarathi}
            baseDelay={0.18}
            controlledInView={isDesktop ? sectionInView : undefined}
          />

          {/* Connecting Ornamental Divider (aligned between the two portrait frames on desktop) */}
          <div
            aria-hidden="true"
            className="flex flex-row md:flex-col items-center justify-center gap-3 self-center md:self-start md:mt-40 py-1 md:py-0"
          >
            <motion.span
              initial={prefersReducedMotion ? false : { scaleX: 0, scaleY: 0, opacity: 0 }}
              animate={sectionInView ? { scaleX: 1, scaleY: 1, opacity: 1 } : undefined}
              transition={{ duration: prefersReducedMotion ? 0.2 : 0.75, delay: 0.45, ease: ROYAL_EASE }}
              style={{ transformOrigin: 'center bottom' }}
              className="h-px w-12 md:h-20 md:w-px bg-gradient-to-r md:bg-gradient-to-b from-transparent via-[#C6A15B]/70 to-[#E9D4A5]"
            />
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.72 }}
              animate={sectionInView ? { opacity: 1, scale: 1 } : undefined}
              transition={{ duration: prefersReducedMotion ? 0.2 : 0.7, delay: 0.56, ease: ROYAL_EASE }}
              className="relative flex items-center justify-center"
            >
              <PeacockMotif className="h-12 w-12 opacity-90" />
            </motion.div>
            <motion.span
              initial={prefersReducedMotion ? false : { scaleX: 0, scaleY: 0, opacity: 0 }}
              animate={sectionInView ? { scaleX: 1, scaleY: 1, opacity: 1 } : undefined}
              transition={{ duration: prefersReducedMotion ? 0.2 : 0.75, delay: 0.45, ease: ROYAL_EASE }}
              style={{ transformOrigin: 'center top' }}
              className="h-px w-12 md:h-20 md:w-px bg-gradient-to-l md:bg-gradient-to-t from-transparent via-[#C6A15B]/70 to-[#E9D4A5]"
            />
          </div>

          <JharokhaCard
            person={copy.bride}
            isMarathi={isMarathi}
            baseDelay={isDesktop ? 0.52 : 0.08}
            controlledInView={isDesktop ? sectionInView : undefined}
          />
        </div>
      </div>
    </section>
  );
}
