import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

/**
 * Tall cinematic sunset sky backdrop:
 * - Blue-to-peach-to-amber sunset sky gradient
 * - Delicate breathing warm golden sunset glow behind the palace
 * - Subtle radial sunbeams originating behind the central palace dome
 */
export function SunsetSky({ skyY, beamsY }) {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Seamless Blue -> Peach -> Amber Sky Backdrop */}
      <motion.div
        style={{ y: skyY }}
        className="absolute -inset-y-10 inset-x-0 bg-[linear-gradient(180deg,#3E6A92_0%,#6D97BA_24%,#E3AF88_54%,#EF9E63_76%,#350E18_100%)]"
      />

      {/* Delicate Warm Golden Sunset Glow Behind the Palace */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { opacity: [0.75, 1, 0.78], scale: [0.98, 1.03, 0.99] }
        }
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 h-[70vmax] w-[90vmax] rounded-full bg-[radial-gradient(circle,rgba(255,224,170,0.32)_0%,rgba(244,167,108,0.14)_45%,transparent_72%)]"
      />

      {/* Dramatic Radial Sunbeams Originating Behind the Palace Dome */}
      <motion.div
        style={{ y: beamsY }}
        className="absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 h-[140vmax] w-[140vmax] opacity-25 mix-blend-screen"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              'repeating-conic-gradient(from -90deg, rgba(255,241,206,0.22) 0deg 7deg, transparent 7deg 18deg)',
            maskImage:
              'radial-gradient(circle, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.38) 44%, transparent 70%)',
            WebkitMaskImage:
              'radial-gradient(circle, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.38) 44%, transparent 70%)',
          }}
        />
      </motion.div>
    </div>
  );
}
