import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  ROYAL_EASE,
  createStaggerContainer,
  createStaggerItem,
} from '../animations/royalMotion';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { GoldDivider, PeacockMotif } from './Ornaments';

/**
 * Miniature royal scroll for the Children's Invitation.
 * Unfolds smoothly on viewport entry with floral & peacock-feather accents.
 */
export function ChildrensScroll({ data, isMarathi }) {
  const scrollRef = useRef(null);
  const isInView = useInView(scrollRef, { once: true, amount: 0.08 });
  const prefersReducedMotion = usePrefersReducedMotion();
  const containerVariants = createStaggerContainer(prefersReducedMotion, 0.05, 0.15);
  const itemVariants = createStaggerItem(prefersReducedMotion, 10);

  return (
    <motion.div
      ref={scrollRef}
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scaleY: 0.94, y: 14 }}
      animate={isInView ? { opacity: 1, scaleY: 1, y: 0 } : undefined}
      transition={{ duration: prefersReducedMotion ? 0.25 : 0.85, ease: ROYAL_EASE }}
      style={{ transformOrigin: 'top center' }}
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
      <div className="relative mx-3 border-x-2 border-[#C6A15B]/65 bg-gradient-to-b from-[#350E18]/95 via-[#280A12]/95 to-[#350E18]/95 px-5 py-7 sm:px-8 sm:py-9 text-center shadow-[0_18px_50px_rgba(0,0,0,0.6)]">
        <div className="flex flex-col items-center">
          <PeacockMotif className="mb-2 h-10 w-10" />

          <p
            lang={isMarathi ? 'mr' : 'en'}
            className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-[#C6A15B]"
            style={{
              fontFamily: isMarathi
                ? 'var(--font-marathi-body)'
                : 'var(--font-royal)',
            }}
          >
            {isMarathi ? data.eyebrowMr : data.eyebrowEn}
          </p>

          <h3
            lang="mr"
            className="royal-gold-gradient-text mt-2 text-xl sm:text-2xl font-bold leading-snug"
            style={{ fontFamily: 'var(--font-marathi-display)' }}
          >
            {data.heading}
          </h3>

          <GoldDivider className="my-4 max-w-[160px]" />

          {/* Playful Royal Name Badges */}
          <motion.ul
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
          >
            {data.names.map((childName) => (
              <motion.li
                key={childName}
                variants={itemVariants}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#C6A15B]/50 bg-[#164E4A]/45 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-[#F5EBDD] shadow-sm"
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
