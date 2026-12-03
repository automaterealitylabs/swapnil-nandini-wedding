import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

/**
 * Responsive Rajasthani sunset palace façade using <picture> so portrait
 * and landscape viewports load only the matching WebP asset, with a very subtle
 * long-duration cinematic zoom and breakpoint-tuned object-position.
 */
export function SunsetLandscape({ palaceY, isActive = true }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isHidden, setIsHidden] = useState(() =>
    typeof document !== 'undefined' ? document.visibilityState === 'hidden' : false,
  );

  useEffect(() => {
    const onVisibility = () => setIsHidden(document.visibilityState === 'hidden');
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <motion.div
        style={{ y: palaceY }}
        className="absolute -inset-y-6 inset-x-0 flex items-end justify-center"
      >
        <picture
          style={
            prefersReducedMotion
              ? undefined
              : { animationPlayState: isHidden || !isActive ? 'paused' : 'running' }
          }
          className={`block h-full w-full ${
            prefersReducedMotion ? '' : 'royal-cinema-zoom'
          }`}
        >
          <source
            media="(min-width: 768px) and (orientation: landscape), (min-width: 1024px)"
            srcSet="images/sunset-palace-landscape.webp"
          />
          <img
            src="images/sunset-palace-portrait.webp"
            alt=""
            decoding="async"
            draggable={false}
            className="h-full w-full object-cover object-bottom md:object-[50%_92%] contrast-[1.03] saturate-[1.04] select-none pointer-events-none"
          />
        </picture>
      </motion.div>

      {/* Subtle warm wine/maroon vignette at bottom edge for scroll-cue & next-section blend */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#160D0E] via-[#160D0E]/55 to-transparent" />
    </div>
  );
}
