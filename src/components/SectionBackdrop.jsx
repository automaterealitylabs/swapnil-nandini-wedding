import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useIsDesktop } from '../hooks/useIsDesktop';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

/**
 * Reusable lazy-loaded palace background layer with subtle scroll-linked
 * parallax depth (gentler on mobile for 60fps performance), smooth top/bottom
 * edge blends, and a balanced readability scrim.
 */
export function SectionBackdrop({
  src,
  objectPosition = 'object-center',
  scrimClassName = 'bg-[#160D0E]/50',
}) {
  const backdropRef = useRef(null);
  const isDesktop = useIsDesktop();
  const prefersReducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: backdropRef,
    offset: ['start end', 'end start'],
  });
  const travel = prefersReducedMotion ? 0 : isDesktop ? 26 : 8;
  const rawY = useTransform(scrollYProgress, [0, 1], [-travel, travel]);
  const y = useSpring(rawY, { stiffness: 110, damping: 26, mass: 0.4 });

  return (
    <div
      ref={backdropRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <motion.img
        src={src}
        alt=""
        loading="lazy"
        decoding="async"
        draggable={false}
        style={{ y }}
        className={`h-full w-full scale-[1.07] object-cover ${objectPosition} select-none`}
      />
      <div className={`absolute inset-0 ${scrimClassName}`} />
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#160D0E] via-[#160D0E]/55 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#160D0E] via-[#160D0E]/55 to-transparent" />
    </div>
  );
}
