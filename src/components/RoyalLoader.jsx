import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { PeacockMotif } from './Ornaments';

/**
 * Subtle royal startup state displayed briefly before revealing the base gateway shell.
 */
export function RoyalLoader({ label = 'Preparing The Royal Gateway…' }) {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center royal-velvet-bg px-6 text-center"
    >
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.6, ease: 'easeOut' }}
        className="flex flex-col items-center gap-4"
      >
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { rotate: [0, 4, -4, 0], scale: [1, 1.03, 1] }
          }
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <PeacockMotif className="h-16 w-16" />
        </motion.div>

        <p
          className="text-xs sm:text-sm uppercase tracking-[0.28em] text-[#E9D4A5]/90"
          style={{ fontFamily: 'var(--font-royal)' }}
        >
          {label}
        </p>
      </motion.div>
    </div>
  );
}
