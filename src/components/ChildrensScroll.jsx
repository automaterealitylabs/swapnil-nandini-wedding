import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  ROYAL_EASE,
  createStaggerContainer,
} from '../animations/royalMotion';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { CornerFiligree, GoldDivider, PeacockMotif } from './Ornaments';

/**
 * Miniature royal scroll for the Children's Invitation.
 * Unfolds smoothly on viewport entry with progressive gold border,
 * individual corner filigree reveals, masked Marathi heading, and
 * sequential name badge entrances.
 */
export function ChildrensScroll({ data, isMarathi }) {
  const scrollRef = useRef(null);
  const isInView = useInView(scrollRef, { once: true, amount: 0.12 });
  const prefersReducedMotion = usePrefersReducedMotion();

  const containerVariants = createStaggerContainer(prefersReducedMotion, 0.065, 0.78);
  const badgeVariants = {
    hidden: prefersReducedMotion
      ? { opacity: 0 }
      : { opacity: 0, y: 12, scale: 0.92 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: prefersReducedMotion
        ? { duration: 0.2 }
        : { duration: 0.48, ease: ROYAL_EASE },
    },
  };

  return (
    <motion.div
      ref={scrollRef}
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 20 }}
      animate={isInView ? { opacity: 1, scale: 1, y: 0 } : undefined}
      transition={{ duration: prefersReducedMotion ? 0.25 : 0.8, ease: ROYAL_EASE }}
      className="relative mx-auto w-full max-w-2xl"
    >
      {/* Top Golden Scroll Rod */}
      <div
        aria-hidden="true"
        className="mx-auto flex items-center justify-between px-1"
      >
        <span className="h-4 w-4 rounded-full border border-[#E9D4A5] bg-gradient-to-br from-[#F5EBDD] to-[#8A6830] shadow" />
        <div className="h-2.5 flex-1 bg-gradient-to-b from-[#E9D4A5] via-[#C6A15B] to-[#7A5923] shadow-md" />
        <span className="h-4 w-4 rounded-full border border-[#E9D4A5] bg-gradient-to-br from-[#F5EBDD] to-[#8A6830] shadow" />
      </div>

      {/* Royal Scroll Body */}
      <div className="relative mx-3 overflow-hidden border-x-2 border-[#C6A15B]/65 bg-gradient-to-b from-[#350E18]/95 via-[#280A12]/95 to-[#350E18]/95 px-5 py-7 sm:px-8 sm:py-9 text-center shadow-[0_18px_50px_rgba(0,0,0,0.6)]">
        {/* Progressive Golden Outer Border SVG */}
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-1.5 h-[calc(100%-0.75rem)] w-[calc(100%-0.75rem)]"
        >
          <motion.rect
            x="0.5"
            y="0.5"
            width="99"
            height="99"
            rx="1"
            fill="none"
            stroke="#E9D4A5"
            strokeOpacity="0.45"
            strokeWidth="0.4"
            initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0.3 }}
            animate={isInView ? { pathLength: 1, opacity: 1 } : undefined}
            transition={{ duration: prefersReducedMotion ? 0.2 : 1.05, delay: 0.15, ease: ROYAL_EASE }}
          />
        </svg>

        {/* Subtle one-shot golden light sweep across the card */}
        {isInView && !prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            initial={{ x: '-120%' }}
            animate={{ x: '220%' }}
            transition={{ duration: 1.35, delay: 0.5, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-y-0 z-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-[#E9D4A5]/12 to-transparent"
          />
        )}

        {/* Four Decorative Golden Corners Revealed Individually */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : undefined}
          transition={{ duration: 0.45, delay: prefersReducedMotion ? 0 : 0.22 }}
        >
          <CornerFiligree position="top-left" className="absolute left-2 top-2 h-4 w-4 opacity-70" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : undefined}
          transition={{ duration: 0.45, delay: prefersReducedMotion ? 0 : 0.32 }}
        >
          <CornerFiligree position="top-right" className="absolute right-2 top-2 h-4 w-4 opacity-70" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : undefined}
          transition={{ duration: 0.45, delay: prefersReducedMotion ? 0 : 0.42 }}
        >
          <CornerFiligree position="bottom-left" className="absolute bottom-2 left-2 h-4 w-4 opacity-70" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : undefined}
          transition={{ duration: 0.45, delay: prefersReducedMotion ? 0 : 0.52 }}
        >
          <CornerFiligree position="bottom-right" className="absolute bottom-2 right-2 h-4 w-4 opacity-70" />
        </motion.div>

        <div className="relative z-10 flex flex-col items-center">
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.72 }}
            animate={isInView ? { opacity: 1, scale: 1 } : undefined}
            transition={{ duration: prefersReducedMotion ? 0.2 : 0.65, delay: 0.32, ease: ROYAL_EASE }}
          >
            <PeacockMotif className="mb-2 h-10 w-10" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : undefined}
            transition={{ duration: prefersReducedMotion ? 0.2 : 0.6, delay: 0.45, ease: ROYAL_EASE }}
            lang={isMarathi ? 'mr' : 'en'}
            className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-[#C6A15B]"
            style={{
              fontFamily: isMarathi
                ? 'var(--font-marathi-body)'
                : 'var(--font-royal)',
            }}
          >
            {isMarathi ? data.eyebrowMr : data.eyebrowEn}
          </motion.p>

          {/* Masked Marathi Heading Reveal */}
          <div className="mt-2 overflow-hidden py-0.5">
            <motion.h3
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: '100%' }}
              animate={isInView ? { opacity: 1, y: '0%' } : undefined}
              transition={{ duration: prefersReducedMotion ? 0.25 : 0.75, delay: 0.56, ease: ROYAL_EASE }}
              lang="mr"
              className="royal-gold-gradient-text text-xl sm:text-2xl font-bold leading-snug"
              style={{ fontFamily: 'var(--font-marathi-display)' }}
            >
              {data.heading}
            </motion.h3>
          </div>

          <GoldDivider isInView={isInView} className="my-4 max-w-[160px]" />

          {/* Sequential Royal Name Badges (Row 1 -> Row 2 -> Final Centered) */}
          <motion.ul
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
          >
            {data.names.map((childName) => (
              <motion.li
                key={childName}
                variants={badgeVariants}
                whileHover={
                  prefersReducedMotion
                    ? undefined
                    : { y: -2, transition: { duration: 0.2, ease: ROYAL_EASE } }
                }
                className="inline-flex items-center gap-1.5 rounded-full border border-[#C6A15B]/55 bg-[#164E4A]/45 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-[#F5EBDD] shadow-sm transition-colors duration-300 hover:border-[#E9D4A5]/85"
                style={{ fontFamily: 'var(--font-serif-elegant)' }}
              >
                <span aria-hidden="true" className="text-[10px] text-[#E9D4A5]">
                  ✦
                </span>
                <span>{childName}</span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>

      {/* Bottom Golden Scroll Rod */}
      <div
        aria-hidden="true"
        className="mx-auto flex items-center justify-between px-1"
      >
        <span className="h-4 w-4 rounded-full border border-[#E9D4A5] bg-gradient-to-br from-[#F5EBDD] to-[#8A6830] shadow" />
        <div className="h-2.5 flex-1 bg-gradient-to-b from-[#E9D4A5] via-[#C6A15B] to-[#7A5923] shadow-md" />
        <span className="h-4 w-4 rounded-full border border-[#E9D4A5] bg-gradient-to-br from-[#F5EBDD] to-[#8A6830] shadow" />
      </div>
    </motion.div>
  );
}
