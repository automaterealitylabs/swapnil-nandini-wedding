import { motion } from 'framer-motion';

/**
 * Photorealistic wooden door leaf anchored at its outer hinge.
 * Swings inward into the palace (+88deg left, -88deg right) with
 * realistic 3D perspective and dynamic shadow depth.
 */
export function RoyalDoor({
  side = 'left',
  imageSrc,
  isOpening = false,
  prefersReducedMotion = false,
  archClipClass = '',
}) {
  const isLeft = side === 'left';
  // Positive rotateY on left-hinge swings the right edge inward (-Z into palace)
  // Negative rotateY on right-hinge swings the left edge inward (-Z into palace)
  const inwardRotateY = isLeft ? 88 : -88;

  const animateProps = prefersReducedMotion
    ? { opacity: isOpening ? 0 : 1 }
    : {
        rotateY: isOpening ? inwardRotateY : 0,
      };

  const transitionProps = prefersReducedMotion
    ? { duration: 0.3, ease: 'easeOut' }
    : {
        duration: 1.05,
        delay: isOpening ? 0.1 : 0,
        ease: [0.25, 0.85, 0.35, 1],
      };

  return (
    <motion.div
      aria-hidden="true"
      style={{
        transformOrigin: isLeft ? 'left center' : 'right center',
        transformStyle: 'preserve-3d',
      }}
      initial={false}
      animate={animateProps}
      transition={transitionProps}
      className={`relative h-full w-1/2 overflow-hidden shadow-[0_10px_28px_rgba(0,0,0,0.75)] ${archClipClass}`}
    >
      <img
        src={imageSrc}
        alt=""
        draggable={false}
        className="h-full w-full object-fill select-none pointer-events-none"
      />

      {/* Dynamic shadow deepening as door swings inward away from light */}
      <motion.div
        initial={false}
        animate={{ opacity: isOpening ? 0.55 : 0 }}
        transition={{
          duration: prefersReducedMotion ? 0.2 : 1.4,
          delay: isOpening ? 0.3 : 0,
          ease: 'easeOut',
        }}
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-black/55 to-black/75"
      />
    </motion.div>
  );
}
