import { motion } from 'framer-motion';
import {
  createOrnamentReveal,
  createSectionReveal,
  createSlideReveal,
} from '../animations/royalMotion';
import { JharokhaCard } from '../components/JharokhaCard';
import { GoldDivider, PeacockMotif } from '../components/Ornaments';
import { SectionBackdrop } from '../components/SectionBackdrop';
import { INVITATION_META } from '../data/theme';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

/**
 * Milestone 5: The Royal Jharokha (Bride & Groom Introduction).
 * Displays two Rajasthani palace Jharokha windows side-by-side on tablet/desktop
 * and stacked vertically on mobile, connected by an ornamental royal divider.
 */
export function JharokhaSection({ language = 'en' }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const isMarathi = language === 'mr';
  const copy = INVITATION_META.jharokha[language];

  return (
    <section
      id="jharokha-section"
      aria-label={copy.heading}
      className="relative w-full max-w-full overflow-hidden royal-velvet-bg px-4 py-14 sm:px-8 sm:py-20"
    >
      <SectionBackdrop
        src="/images/backgrounds/bg-jharokha.webp"
        scrimClassName="bg-[#160D0E]/45"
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

        {/* Two Jharokha Windows + Connecting Ornamental Divider */}
        <div className="mt-6 grid w-full grid-cols-1 items-start gap-8 md:grid-cols-[1fr_auto_1fr] md:gap-5 lg:gap-10">
          <motion.div {...createSlideReveal(prefersReducedMotion, 0.08, -22, 14, 0.85)}>
            <JharokhaCard person={copy.groom} isMarathi={isMarathi} />
          </motion.div>

          {/* Connecting Ornamental Divider */}
          <motion.div
            {...createOrnamentReveal(prefersReducedMotion, 0.25)}
            aria-hidden="true"
            className="flex flex-row md:flex-col items-center justify-center gap-3 self-center py-2 md:py-0"
          >
            <span className="h-px w-12 md:h-20 md:w-px bg-gradient-to-r md:bg-gradient-to-b from-transparent via-[#C6A15B]/70 to-[#E9D4A5]" />
            <div className="relative flex items-center justify-center">
              <PeacockMotif className="h-12 w-12 opacity-90" />
            </div>
            <span className="h-px w-12 md:h-20 md:w-px bg-gradient-to-l md:bg-gradient-to-t from-transparent via-[#C6A15B]/70 to-[#E9D4A5]" />
          </motion.div>

          <motion.div {...createSlideReveal(prefersReducedMotion, 0.14, 22, 14, 0.85)}>
            <JharokhaCard person={copy.bride} isMarathi={isMarathi} />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
