import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import {
  ROYAL_EASE,
  createStaggerContainer,
} from '../animations/royalMotion';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

function getRemainingTime(targetMs) {
  const diff = Math.max(0, targetMs - Date.now());
  if (diff === 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isCompleted: true };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, isCompleted: false };
}

function padTwo(value) {
  return String(value).padStart(2, '0');
}

/**
 * Four royal Mughal-arch countdown units (Days, Hours, Minutes, Seconds)
 * locked to 14 December 2026, 6:30 PM IST (Asia/Kolkata).
 */
export function CountdownTimer({ targetIso, copy, isMarathi }) {
  const timerRef = useRef(null);
  const timerInView = useInView(timerRef, { once: true, amount: 0.25 });
  const prefersReducedMotion = usePrefersReducedMotion();
  const targetMs = Date.parse(targetIso);
  const [remaining, setRemaining] = useState(() => getRemainingTime(targetMs));

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setRemaining(getRemainingTime(targetMs));
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, [targetMs]);

  const units = [
    { key: 'days', value: String(remaining.days).padStart(2, '0'), label: copy.units.days },
    { key: 'hours', value: padTwo(remaining.hours), label: copy.units.hours },
    { key: 'minutes', value: padTwo(remaining.minutes), label: copy.units.minutes },
    { key: 'seconds', value: padTwo(remaining.seconds), label: copy.units.seconds },
  ];

  const containerVariants = createStaggerContainer(prefersReducedMotion, 0.14, 0.25);
  const itemVariants = {
    hidden: prefersReducedMotion
      ? { opacity: 0 }
      : { opacity: 0, y: 22, scale: 0.94 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: prefersReducedMotion
        ? { duration: 0.2 }
        : { duration: 0.7, ease: ROYAL_EASE },
    },
  };

  return (
    <div ref={timerRef} className="w-full max-w-2xl mx-auto">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={timerInView ? 'visible' : 'hidden'}
        className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5"
      >
        {units.map((unit) => (
          <motion.div
            key={unit.key}
            variants={itemVariants}
            whileHover={prefersReducedMotion ? undefined : { y: -3 }}
            className="relative flex flex-col items-center justify-center rounded-t-[44px] sm:rounded-t-[54px] rounded-b-lg border border-[#C6A15B]/55 bg-gradient-to-b from-[#3B101B]/95 via-[#2B0A13]/95 to-[#1A060B]/98 px-3 pt-6 pb-4 sm:px-4 sm:pt-7 sm:pb-5 shadow-[0_12px_30px_rgba(0,0,0,0.45)] transition-colors hover:border-[#E9D4A5]/80"
          >
            {/* Inner subtle gold arch outline */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-1.5 rounded-t-[38px] sm:rounded-t-[48px] rounded-b-md border border-[#E9D4A5]/25"
            />

            {/* Top arch finial dot */}
            <span
              aria-hidden="true"
              className="absolute top-2.5 h-1.5 w-1.5 rounded-full bg-[#E9D4A5]/80"
            />

            <div className="relative z-10 flex h-10 sm:h-12 items-center justify-center overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={unit.value}
                  initial={prefersReducedMotion ? false : { y: -12, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={prefersReducedMotion ? undefined : { y: 12, opacity: 0 }}
                  transition={{ duration: 0.28, ease: 'easeOut' }}
                  className="inline-block tabular-nums text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-none royal-gold-gradient-text"
                  style={{ fontFamily: 'var(--font-royal)' }}
                >
                  {unit.value}
                </motion.span>
              </AnimatePresence>
            </div>

            <span
              lang={isMarathi ? 'mr' : 'en'}
              className="relative z-10 mt-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#E9D4A5]/90"
              style={{
                fontFamily: isMarathi
                  ? 'var(--font-marathi-body)'
                  : 'var(--font-royal)',
              }}
            >
              {unit.label}
            </span>
          </motion.div>
        ))}
      </motion.div>

      {remaining.isCompleted && (
        <p
          lang={isMarathi ? 'mr' : 'en'}
          role="status"
          className="mt-5 text-sm sm:text-base font-semibold tracking-wider text-[#E9D4A5]"
          style={{
            fontFamily: isMarathi
              ? 'var(--font-marathi-display)'
              : 'var(--font-royal)',
          }}
        >
          {copy.completedMessage}
        </p>
      )}
    </div>
  );
}
