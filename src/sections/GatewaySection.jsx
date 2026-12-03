import { motion } from 'framer-motion';
import { GoldenParticles } from '../components/GoldenParticles';
import { PalaceGateway } from '../components/PalaceGateway';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

/**
 * Full-screen royal palace entrance section.
 * Renders immediately at full opacity with zero artificial loader delay.
 */
export function GatewaySection({ gateState, onOpenGate, onSkipIntro }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const isOpening = gateState !== 'closed';

  return (
    <motion.section
      aria-label="The Royal Palace Entrance"
      initial={false}
      animate={
        isOpening
          ? {
              opacity: 0,
              transition: {
                duration: prefersReducedMotion ? 0.25 : 0.45,
                delay: prefersReducedMotion ? 0.1 : 1.75,
                ease: 'easeInOut',
              },
            }
          : { opacity: 1 }
      }
      className={`fixed inset-0 z-50 h-dvh w-full overflow-hidden ${
        isOpening ? 'pointer-events-none bg-transparent' : 'bg-[#160D0E]'
      }`}
    >
      {/* Subtle Top-Right Skip Intro Control for Repeat Visitors */}
      {!isOpening && onSkipIntro && (
        <motion.button
          type="button"
          onClick={onSkipIntro}
          initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
          className="fixed right-4 top-4 z-50 inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border border-[#C6A15B]/55 bg-[#160D0E]/75 px-3.5 py-1.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E9D4A5]/90 backdrop-blur-md transition-colors hover:border-[#E9D4A5] hover:bg-[#280A13]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D4A5]"
          style={{ fontFamily: 'var(--font-royal)' }}
        >
          <span>Skip Intro</span>
          <span aria-hidden="true">→</span>
        </motion.button>
      )}

      <PalaceGateway
        gateState={gateState}
        onOpenGate={onOpenGate}
        prefersReducedMotion={prefersReducedMotion}
      />

      <div className="pointer-events-none absolute inset-0 z-20">
        <GoldenParticles />
      </div>
    </motion.section>
  );
}
