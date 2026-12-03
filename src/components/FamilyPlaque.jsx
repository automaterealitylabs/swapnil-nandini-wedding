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
      className={`relative flex w-full rounded-xl border p-1.5 text-center backdrop-blur-sm transition-colors duration-300 hover:border-[#E9D4A5]/85 ${
        isHost
          ? 'border-[#C6A15B]/75 bg-gradient-to-b from-[#3E101C]/92 via-[#2A0913]/95 to-[#18050B]/98 shadow-[0_14px_38px_rgba(0,0,0,0.52),inset_0_1px_0_rgba(245,235,221,0.14)]'
          : 'border-[#C6A15B]/55 bg-gradient-to-b from-[#320D17]/88 via-[#220710]/92 to-[#16050A]/96 shadow-[0_10px_28px_rgba(0,0,0,0.44)]'
      }`}
    >
      <div
        className={`relative flex min-h-[76px] w-full items-center justify-center rounded-lg border ${
          isHost
            ? 'border-[#E9D4A5]/32 px-5 py-4'
            : 'border-[#C6A15B]/28 px-4 py-3.5 sm:px-5 sm:py-4'
        }`}
      >
        <CornerFiligree
          position="top-left"
          className={`absolute left-1 top-1 ${isHost ? 'h-3.5 w-3.5 opacity-80' : 'h-3 w-3 opacity-70'}`}
        />
        <CornerFiligree
          position="top-right"
          className={`absolute right-1 top-1 ${isHost ? 'h-3.5 w-3.5 opacity-80' : 'h-3 w-3 opacity-70'}`}
        />
        <CornerFiligree
          position="bottom-left"
          className={`absolute bottom-1 left-1 ${isHost ? 'h-3.5 w-3.5 opacity-80' : 'h-3 w-3 opacity-70'}`}
        />
        <CornerFiligree
          position="bottom-right"
          className={`absolute bottom-1 right-1 ${isHost ? 'h-3.5 w-3.5 opacity-80' : 'h-3 w-3 opacity-70'}`}
        />

        <motion.p
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { duration: prefersReducedMotion ? 0.15 : 0.55, delay: 0.1, ease: ROYAL_EASE },
            },
          }}
          className={`relative z-10 break-words font-medium leading-snug ${
            isHost
              ? 'text-[15px] sm:text-base text-[#F5EBDD]'
              : 'text-[14px] sm:text-[15px] text-[#E9D4A5]/95'
          }`}
          style={{ fontFamily: 'var(--font-serif-elegant)' }}
        >
          {name}
        </motion.p>
      </div>
    </motion.div>
  );
}
