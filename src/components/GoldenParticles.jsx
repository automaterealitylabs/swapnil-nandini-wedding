import { useEffect, useState } from 'react';
import { useIsDesktop } from '../hooks/useIsDesktop';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const PARTICLES = [
  { id: 1, left: '8%', top: '78%', size: 3, duration: 9, delay: 0.2, drift: '14px', mobile: true },
  { id: 2, left: '24%', top: '84%', size: 3.5, duration: 10, delay: 0.6, drift: '18px', mobile: true },
  { id: 3, left: '44%', top: '86%', size: 2.5, duration: 8.5, delay: 0.4, drift: '12px', mobile: true },
  { id: 4, left: '61%', top: '82%', size: 2.5, duration: 11.5, delay: 0.9, drift: '10px', mobile: true },
  { id: 5, left: '79%', top: '80%', size: 2.5, duration: 10.8, delay: 0.3, drift: '15px', mobile: true },
  { id: 6, left: '14%', top: '34%', size: 2, duration: 11, delay: 1.9, drift: '8px', mobile: true },
  { id: 7, left: '84%', top: '30%', size: 2.5, duration: 10, delay: 0.7, drift: '-9px', mobile: true },
  { id: 8, left: '16%', top: '62%', size: 2, duration: 11, delay: 1.1, drift: '-12px', mobile: false },
  { id: 9, left: '33%', top: '72%', size: 2, duration: 12, delay: 1.8, drift: '-10px', mobile: false },
  { id: 10, left: '52%', top: '75%', size: 3, duration: 10.5, delay: 1.5, drift: '-16px', mobile: false },
  { id: 11, left: '70%', top: '68%', size: 3, duration: 9.5, delay: 2.1, drift: '-14px', mobile: false },
  { id: 12, left: '88%', top: '64%', size: 2, duration: 12.2, delay: 1.4, drift: '-12px', mobile: false },
  { id: 13, left: '93%', top: '76%', size: 3, duration: 9.2, delay: 0.8, drift: '-10px', mobile: false },
  { id: 14, left: '48%', top: '26%', size: 2, duration: 12.5, delay: 1.3, drift: '11px', mobile: false },
];

/**
 * Lightweight, GPU-composited CSS-keyframe gold dust particles.
 * Respects prefers-reduced-motion, reduces count on mobile,
 * and pauses automatically when the page is hidden.
 */
export function GoldenParticles({ intensity = 'normal' }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const isDesktop = useIsDesktop();
  const [isHidden, setIsHidden] = useState(() =>
    typeof document !== 'undefined' ? document.visibilityState === 'hidden' : false,
  );

  useEffect(() => {
    const handleVisibility = () => {
      setIsHidden(document.visibilityState === 'hidden');
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  const baseOpacity = intensity === 'bright' ? 0.65 : 0.42;
  const visibleParticles = isDesktop ? PARTICLES : PARTICLES.filter((p) => p.mobile);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {visibleParticles.map((p) =>
        prefersReducedMotion ? (
          <span
            key={p.id}
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              opacity: baseOpacity * 0.6,
            }}
            className="absolute rounded-full bg-[#E9D4A5]"
          />
        ) : (
          <span
            key={p.id}
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              '--particle-opacity': baseOpacity,
              '--particle-drift': p.drift,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              animationPlayState: isHidden ? 'paused' : 'running',
            }}
            className="royal-particle absolute rounded-full bg-[#E9D4A5]"
          />
        ),
      )}
    </div>
  );
}
