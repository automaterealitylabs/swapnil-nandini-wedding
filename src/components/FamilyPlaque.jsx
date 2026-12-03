import { motion } from 'framer-motion';
import { ROYAL_EASE } from '../animations/royalMotion';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { CornerFiligree } from './Ornaments';

/**
 * Reusable royal family plaque card for Family Hosts and Swagatotsuk welcomers.
 */
export function FamilyPlaque({ name, variant = 'host', variants }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const isHost = variant === 'host';

  return (
    <motion.div
      variants={variants}
      whileHover={
        prefersReducedMotion
          ? undefined
          : { y: -3, transition: { duration: 0.25, ease: ROYAL_EASE } }
      }
      className={`relative flex min-h-[76px] w-full items-center justify-center rounded-lg border px-5 py-4 text-center backdrop-blur-sm transition-colors duration-300 hover:border-[#E9D4A5]/75 ${
        isHost
          ? 'border-[#C6A15B]/55 bg-gradient-to-b from-[#3B101B]/85 to-[#220710]/90 shadow-[0_10px_28px_rgba(0,0,0,0.45)]'
          : 'border-[#C6A15B]/40 bg-[#280A13]/75 shadow-[0_8px_22px_rgba(0,0,0,0.38)]'
      }`}
    >
      <CornerFiligree
        position="top-left"
        className="absolute left-1 top-1 h-3.5 w-3.5 opacity-65"
      />
      <CornerFiligree
        position="top-right"
        className="absolute right-1 top-1 h-3.5 w-3.5 opacity-65"
      />
      <CornerFiligree
        position="bottom-left"
        className="absolute bottom-1 left-1 h-3.5 w-3.5 opacity-65"
      />
      <CornerFiligree
        position="bottom-right"
        className="absolute bottom-1 right-1 h-3.5 w-3.5 opacity-65"
      />

      <motion.p
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { duration: prefersReducedMotion ? 0.15 : 0.55, delay: 0.1, ease: ROYAL_EASE },
          },
        }}
        className="relative z-10 text-sm sm:text-base font-medium leading-snug text-[#F5EBDD]"
        style={{ fontFamily: 'var(--font-serif-elegant)' }}
      >
        {name}
      </motion.p>
    </motion.div>
  );
}
