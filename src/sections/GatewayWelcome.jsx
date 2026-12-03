import { motion } from 'framer-motion';
import { GaneshaEmblem } from '../components/GaneshaEmblem';
import { GoldenParticles } from '../components/GoldenParticles';
import { GoldDivider } from '../components/Ornaments';
import { INVITATION_META } from '../data/theme';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

/**
 * Stage 4: Illuminated palace interior welcome scene.
 * Mounted only AFTER the camera-entry animation completes.
 * Reveals wedding details sequentially in 5 distinct staggered steps:
 * 1. || ॐ श्री गणेशाय नमः ||
 * 2. Swapnil & Nandini
 * 3. स्वप्नील & नंदिनी
 * 4. 14 December 2026
 * 5. Welcome message & Enter Invitation CTA
 */
export function GatewayWelcome({ textRevealReady = true, onEnterInvitation }) {
  const prefersReducedMotion = usePrefersReducedMotion();

  const stepDelay = (seconds) => (prefersReducedMotion ? 0.05 : seconds);
  const stepDuration = (seconds) => (prefersReducedMotion ? 0.25 : seconds);

  return (
    <motion.section
      aria-label="Welcome to Swapnil and Nandini's Wedding Invitation"
      exit={{
        opacity: 0,
        scale: prefersReducedMotion ? 1 : 1.04,
        transition: { duration: prefersReducedMotion ? 0.2 : 0.65, ease: 'easeInOut' },
      }}
      className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden bg-[#160D0E] px-5 py-10"
    >
      {/* Continuous Palace Interior Backdrop */}
      <img
        src="/images/palace-interior.webp"
        alt=""
        draggable={false}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center select-none"
      />

      {/* Warm deep maroon & velvet atmospheric scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(38,11,18,0.48)_0%,rgba(22,13,14,0.82)_100%)]"
      />

      {/* Open-air Palace Sanctum Content — Sequential 5-Step Reveal */}
      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center text-center">
        {/* Step 1: || ॐ श्री गणेशाय नमः || (fade in + gentle golden glow) */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
          animate={
            textRevealReady
              ? { opacity: 1, scale: 1 }
              : { opacity: 0 }
          }
          transition={{
            duration: stepDuration(0.75),
            delay: stepDelay(0.15),
            ease: 'easeOut',
          }}
          className="flex flex-col items-center drop-shadow-[0_0_14px_rgba(233,212,165,0.35)]"
        >
          <GaneshaEmblem className="mb-3 h-14 w-14 sm:h-18 sm:w-18" />
          <p
            className="text-sm sm:text-base tracking-wide text-[#E9D4A5]"
            style={{ fontFamily: 'var(--font-marathi-display)' }}
            lang="sa"
          >
            {INVITATION_META.invocation.sanskrit}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scaleX: 0.5 }}
          animate={textRevealReady ? { opacity: 1, scaleX: 1 } : { opacity: 0 }}
          transition={{
            duration: stepDuration(0.6),
            delay: stepDelay(0.55),
            ease: 'easeOut',
          }}
          className="w-full"
        >
          <GoldDivider className="my-5 max-w-[200px]" />
        </motion.div>

        {/* Step 2: Swapnil & Nandini (fade in, upward movement, word reveal) */}
        <h1
          aria-label={`${INVITATION_META.couple.groom} & ${INVITATION_META.couple.bride}`}
          className="flex flex-wrap items-center justify-center gap-x-3 text-5xl sm:text-7xl font-normal leading-tight drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]"
          style={{ fontFamily: 'var(--font-script)' }}
        >
          {[INVITATION_META.couple.groom, '&', INVITATION_META.couple.bride].map(
            (word, index) => (
              <motion.span
                key={word}
                initial={
                  prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }
                }
                animate={
                  textRevealReady ? { opacity: 1, y: 0 } : { opacity: 0 }
                }
                transition={{
                  duration: stepDuration(0.7),
                  delay: stepDelay(0.8 + index * 0.18),
                  ease: 'easeOut',
                }}
                className="royal-gold-gradient-text inline-block"
              >
                {word}
              </motion.span>
            ),
          )}
        </h1>

        {/* Step 3: स्वप्नील & नंदिनी (slightly delayed fade in) */}
        <motion.p
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
          animate={textRevealReady ? { opacity: 1, y: 0 } : { opacity: 0 }}
          transition={{
            duration: stepDuration(0.65),
            delay: stepDelay(1.55),
            ease: 'easeOut',
          }}
          className="mt-2 text-2xl sm:text-3xl text-[#F5EBDD] drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]"
          style={{ fontFamily: 'var(--font-marathi-display)' }}
          lang="mr"
        >
          {INVITATION_META.couple.marathiPair}
        </motion.p>

        {/* Step 4: 14 December 2026 (fade in with subtle gold particles) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={textRevealReady ? { opacity: 1 } : { opacity: 0 }}
          transition={{
            duration: stepDuration(0.7),
            delay: stepDelay(2.1),
            ease: 'easeOut',
          }}
          className="relative mt-5 flex items-center justify-center"
        >
          <div className="pointer-events-none absolute -inset-x-16 -inset-y-6">
            <GoldenParticles intensity="bright" />
          </div>
          <p
            className="relative z-10 text-sm sm:text-base font-semibold uppercase tracking-[0.32em] text-[#E9D4A5] drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]"
            style={{ fontFamily: 'var(--font-royal)' }}
          >
            {INVITATION_META.couple.weddingDate}
          </p>
        </motion.div>

        {/* Step 5: Welcome message & Enter Invitation CTA (soft fade in) */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
          animate={textRevealReady ? { opacity: 1, y: 0 } : { opacity: 0 }}
          transition={{
            duration: stepDuration(0.7),
            delay: stepDelay(2.65),
            ease: 'easeOut',
          }}
          className="mt-8 flex flex-col items-center gap-4"
        >
          <p className="max-w-md text-sm sm:text-base italic tracking-wide text-[#F5EBDD]/85 drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
            With the blessings of our families, welcome to our royal celebration
          </p>

          <button
            type="button"
            onClick={onEnterInvitation}
            className="inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-3 rounded-full border border-[#C6A15B]/85 bg-[#164E4A]/70 px-8 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-[#E9D4A5] shadow-[0_8px_30px_rgba(0,0,0,0.6),0_0_24px_rgba(198,161,91,0.28)] backdrop-blur-sm transition-all duration-300 hover:border-[#E9D4A5] hover:bg-[#164E4A]/85 hover:shadow-[0_8px_36px_rgba(0,0,0,0.7),0_0_34px_rgba(233,212,165,0.42)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D4A5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#160D0E]"
            style={{ fontFamily: 'var(--font-royal)' }}
          >
            <span>{INVITATION_META.welcomeCta}</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              fill="none"
              className="h-4 w-4"
            >
              <path
                d="M8 3v10m0 0l-3.5-3.5M8 13l3.5-3.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </motion.div>
      </div>
    </motion.section>
  );
}
