import { useEffect, useState } from 'react';
import { useIsDesktop } from '../hooks/useIsDesktop';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const PETALS = [
  { id: 1, left: '9%', size: 12, duration: 12.5, delay: 0.4, sway: '28px', spin: '195deg', opacity: 0.62, color: '#9E2A3B', mobile: true },
  { id: 2, left: '24%', size: 10, duration: 15, delay: 2.6, sway: '-24px', spin: '-175deg', opacity: 0.48, color: '#C85A6E', mobile: true },
  { id: 3, left: '52%', size: 14, duration: 13.5, delay: 1.1, sway: '34px', spin: '230deg', opacity: 0.56, color: '#741827', mobile: true },
  { id: 4, left: '76%', size: 11, duration: 14.5, delay: 3.4, sway: '-26px', spin: '-210deg', opacity: 0.52, color: '#B84B5E', mobile: true },
  { id: 5, left: '90%', size: 13, duration: 11.5, delay: 1.8, sway: '-30px', spin: '185deg', opacity: 0.6, color: '#9E2A3B', mobile: true },
  { id: 6, left: '16%', size: 15, duration: 14, delay: 4.1, sway: '26px', spin: '205deg', opacity: 0.55, color: '#741827', mobile: false },
  { id: 7, left: '38%', size: 11, duration: 16, delay: 1.4, sway: '-30px', spin: '-240deg', opacity: 0.44, color: '#B84B5E', mobile: false },
  { id: 8, left: '64%', size: 16, duration: 13, delay: 2.9, sway: '32px', spin: '175deg', opacity: 0.58, color: '#9E2A3B', mobile: false },
  { id: 9, left: '84%', size: 12, duration: 12, delay: 0.2, sway: '22px', spin: '-195deg', opacity: 0.5, color: '#C85A6E', mobile: false },
];

/**
 * Natural CSS-keyframe falling rose petals with varied size, opacity, and speed.
 * Reduced count on mobile, pauses when hidden, and respects prefers-reduced-motion.
 */
export function RosePetals() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const isDesktop = useIsDesktop();
  const [isHidden, setIsHidden] = useState(() =>
    typeof document !== 'undefined' ? document.visibilityState === 'hidden' : false,
  );

  useEffect(() => {
    const onVisibility = () => setIsHidden(document.visibilityState === 'hidden');
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  if (prefersReducedMotion) return null;

  const visiblePetals = isDesktop ? PETALS : PETALS.filter((p) => p.mobile);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
    >
      {visiblePetals.map((petal) => (
        <svg
          key={petal.id}
          viewBox="0 0 24 24"
          fill="none"
          style={{
            left: petal.left,
            top: '-24px',
            width: petal.size,
            height: petal.size,
            '--petal-sway': petal.sway,
            '--petal-spin': petal.spin,
            animationDuration: `${petal.duration}s`,
            animationDelay: `${petal.delay}s`,
            animationPlayState: isHidden ? 'paused' : 'running',
          }}
          className="royal-petal absolute"
        >
          <path
            d="M12 2C16.5 5 20 10.5 18.5 16.5C17.2 21 12.5 22.5 8.5 20.5C4.5 18.5 4 12.5 6.5 8C8.5 4.5 10.5 3 12 2Z"
            fill={petal.color}
            fillOpacity={petal.opacity}
          />
        </svg>
      ))}
    </div>
  );
}
