import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ROYAL_EASE } from '../animations/royalMotion';
import { LanguageToggle } from '../components/LanguageToggle';
import { SunsetLandscape } from '../components/SunsetLandscape';
import { SunsetSky } from '../components/SunsetSky';
import { INVITATION_META } from '../data/theme';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { smoothScrollToId } from '../utils/smoothScroll';

/**
 * Milestone 3 (Final Typography & Composition Refinement):
 * Displays ONLY SHUBH VIVAH, Swapnil, &, Nandini with dramatically large
 * fluid clamp() script typography anchored cleanly in the upper sunset sky
 * above the central palace dome across 320px–1920px+ viewports.
 */
export function SunsetHero({
  language: controlledLanguage,
  onLanguageChange,
  isRevealed = true,
}) {
  const heroRef = useRef(null);
  const [internalLanguage, setInternalLanguage] = useState('en');
  const language = controlledLanguage ?? internalLanguage;
  const setLanguage = onLanguageChange ?? setInternalLanguage;
  const prefersReducedMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const skyY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : 28]);
  const beamsY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : 44]);
  const palaceY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : 14]);
  const titleY = useTransform(scrollYProgress, [0, 0.7], [0, prefersReducedMotion ? 0 : -40]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.65], [1, prefersReducedMotion ? 1 : 0.15]);

  const copy = INVITATION_META.sunsetHero[language];
  const isMarathi = language === 'mr';

  const handleScrollToNext = () => {
    smoothScrollToId('countdown-anchor', prefersReducedMotion);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: prefersReducedMotion ? 0.2 : 0.75, ease: 'easeOut' }}
      className="w-full max-w-full overflow-x-hidden bg-[#160D0E]"
    >
      <section
        ref={heroRef}
        aria-label="The Royal Sunset Wedding Hero"
        className="relative flex min-h-[max(100dvh,540px)] w-full max-w-full flex-col items-center justify-between overflow-hidden pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))] pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-8 sm:pt-5 sm:pb-6"
      >
        {/* Multi-layered Sunset Sky, Sunbeams & Rajasthani Palace */}
        <SunsetSky skyY={skyY} beamsY={beamsY} />
        <SunsetLandscape palaceY={palaceY} isActive={isRevealed} />

        {/* Soft Top-to-Upper-Sky Contrast Gradient (balances sky brightness with gold typography) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[56%] bg-gradient-to-b from-[#16070B]/70 via-[#240912]/32 to-transparent"
        />

        {/* Top-Right EN | मराठी Toggle (absolute on sm+ so it doesn't push names down toward dome) */}
        <div className="relative z-30 flex w-full min-w-0 max-w-7xl items-center justify-end sm:absolute sm:right-8 sm:top-5 sm:w-auto">
          <LanguageToggle language={language} onChange={setLanguage} />
        </div>

        {/* Center-Upper Sky Composition — Elevated Cleanly Above the Palace Dome */}
        <motion.div
          style={{ y: titleY, opacity: titleOpacity }}
          className="relative z-20 mx-auto mt-0 sm:-mt-1 mb-auto flex w-full min-w-0 max-w-4xl flex-col items-center overflow-visible pb-[clamp(9.5rem,29dvh,18rem)] lg:pb-[clamp(12.5rem,33dvh,20rem)] [@media(max-height:540px)]:pb-24 text-center"
        >
          {/* 4. SHUBH VIVAH — subtle fade-in after both couple names have settled */}
          <motion.p
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 8, letterSpacing: '0.2em' }
            }
            animate={
              isRevealed
                ? prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, y: 0, letterSpacing: '0.34em' }
                : undefined
            }
            transition={{
              duration: prefersReducedMotion ? 0.2 : 0.85,
              delay: prefersReducedMotion ? 0 : 2.65,
              ease: ROYAL_EASE,
            }}
            lang={isMarathi ? 'mr' : 'en'}
            className="max-w-full text-[clamp(0.7rem,1.35vw,0.92rem)] font-semibold uppercase text-[#E9D4A5] drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]"
            style={{
              fontFamily: isMarathi
                ? 'var(--font-marathi-body)'
                : 'var(--font-royal)',
            }}
          >
            {copy.eyebrow}
          </motion.p>

          {/* 1–3. Dramatically Large Stacked Couple Names — Cinematic Title Sequence */}
          <h1
            aria-label={`${copy.groom} ${copy.ampersand} ${copy.bride}`}
            className="mt-1 sm:mt-1 flex w-full flex-col items-center overflow-visible drop-shadow-[0_6px_24px_rgba(0,0,0,0.82)]"
          >
            {/* 1. Swapnil / स्वप्नील — masked calligraphic reveal + golden light sweep */}
            <motion.span
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : {
                      opacity: 0,
                      y: 14,
                      clipPath: 'inset(0% 100% 0% 0%)',
                    }
              }
              animate={
                isRevealed
                  ? prefersReducedMotion
                    ? { opacity: 1 }
                    : {
                        opacity: 1,
                        y: 0,
                        clipPath: 'inset(0% 0% 0% 0%)',
                      }
                  : undefined
              }
              transition={{
                duration: prefersReducedMotion ? 0.25 : 1.25,
                delay: prefersReducedMotion ? 0 : 0.25,
                ease: ROYAL_EASE,
              }}
              lang={isMarathi ? 'mr' : 'en'}
              className={`${
                !prefersReducedMotion && isRevealed
                  ? 'royal-gold-sweep-text'
                  : 'royal-gold-gradient-text'
              } inline-block overflow-visible px-6 sm:px-10 py-1.5 sm:py-2 -my-1.5 sm:-my-2 font-normal leading-[1.22] ${
                isMarathi
                  ? 'text-[clamp(2.7rem,min(12vw,10.5dvh),5.75rem)]'
                  : 'text-[clamp(3.35rem,min(17vw,11.5dvh),7.1rem)]'
              } [@media(max-height:540px)]:text-[clamp(2.25rem,5.5vw,3.1rem)]`}
              style={{
                fontFamily: isMarathi
                  ? 'var(--font-marathi-display)'
                  : 'var(--font-script)',
                animationDelay: prefersReducedMotion ? undefined : '0.45s',
              }}
            >
              {copy.groom}
            </motion.span>

            {/* 2. & — graceful ornamental flourish after Swapnil */}
            <motion.span
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.76, rotate: -6, y: 8 }
              }
              animate={
                isRevealed
                  ? prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 1, scale: 1, rotate: 0, y: 0 }
                  : undefined
              }
              transition={{
                duration: prefersReducedMotion ? 0.2 : 0.85,
                delay: prefersReducedMotion ? 0 : 1.25,
                ease: ROYAL_EASE,
              }}
              className="-my-1.5 sm:-my-2.5 block px-3 py-1 text-[clamp(1.75rem,4.5vw,3.25rem)] [@media(max-height:540px)]:text-[1.35rem] font-normal leading-none text-[#F3DFB2] drop-shadow-[0_2px_14px_rgba(0,0,0,0.7)]"
              style={{ fontFamily: 'var(--font-script)' }}
            >
              {copy.ampersand}
            </motion.span>

            {/* 3. Nandini / नंदिनी — masked calligraphic reveal + golden shimmer sweep */}
            <motion.span
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : {
                      opacity: 0,
                      y: 14,
                      clipPath: 'inset(0% 100% 0% 0%)',
                    }
              }
              animate={
                isRevealed
                  ? prefersReducedMotion
                    ? { opacity: 1 }
                    : {
                        opacity: 1,
                        y: 0,
                        clipPath: 'inset(0% 0% 0% 0%)',
                      }
                  : undefined
              }
              transition={{
                duration: prefersReducedMotion ? 0.25 : 1.25,
                delay: prefersReducedMotion ? 0 : 1.65,
                ease: ROYAL_EASE,
              }}
              lang={isMarathi ? 'mr' : 'en'}
              className={`${
                !prefersReducedMotion && isRevealed
                  ? 'royal-gold-sweep-text'
                  : 'royal-gold-gradient-text'
              } inline-block overflow-visible px-6 sm:px-10 py-1.5 sm:py-2 -my-1.5 sm:-my-2 font-normal leading-[1.22] ${
                isMarathi
                  ? 'text-[clamp(2.7rem,min(12vw,10.5dvh),5.75rem)]'
                  : 'text-[clamp(3.35rem,min(17vw,11.5dvh),7.1rem)]'
              } [@media(max-height:540px)]:text-[clamp(2.25rem,5.5vw,3.1rem)]`}
              style={{
                fontFamily: isMarathi
                  ? 'var(--font-marathi-display)'
                  : 'var(--font-script)',
                animationDelay: prefersReducedMotion ? undefined : '1.85s',
              }}
            >
              {copy.bride}
            </motion.span>
          </h1>
        </motion.div>

        {/* 5. Refined Scroll Cue — reveals last */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
          animate={isRevealed ? { opacity: 1, y: 0 } : undefined}
          transition={{
            duration: prefersReducedMotion ? 0.2 : 0.7,
            delay: prefersReducedMotion ? 0 : 3.15,
            ease: ROYAL_EASE,
          }}
          className="relative z-20 flex flex-col items-center pt-1"
        >
          <motion.button
            type="button"
            onClick={handleScrollToNext}
            whileHover={prefersReducedMotion ? undefined : { scale: 1.03, y: -1 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            className="group inline-flex min-h-[44px] cursor-pointer flex-col items-center gap-1 rounded-full border border-[#C6A15B]/50 bg-[#160D0E]/60 px-5 py-1.5 text-center shadow-[0_6px_22px_rgba(0,0,0,0.45)] backdrop-blur-sm transition-all duration-300 hover:border-[#E9D4A5]/90 hover:bg-[#280A13]/80 hover:shadow-[0_0_20px_rgba(233,212,165,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D4A5]"
          >
            <span
              lang={isMarathi ? 'mr' : 'en'}
              className="text-[clamp(0.58rem,1.2vw,0.72rem)] font-semibold uppercase tracking-[0.24em] text-[#E9D4A5] drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)] transition-colors group-hover:text-[#FFF8EA]"
              style={{
                fontFamily: isMarathi
                  ? 'var(--font-marathi-body)'
                  : 'var(--font-royal)',
              }}
            >
              {copy.scrollCue}
            </span>
            <motion.svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              animate={
                prefersReducedMotion
                  ? undefined
                  : { y: [0, 4, 0], opacity: [0.75, 1, 0.75] }
              }
              transition={{ duration: 2.0, repeat: Infinity, ease: 'easeInOut' }}
              className="h-3.5 w-3.5 text-[#E9D4A5] drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]"
            >
              <path
                d="M5 7.5L10 12.5L15 7.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.svg>
          </motion.button>
        </motion.div>
      </section>
    </motion.div>
  );
}
