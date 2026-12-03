import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ROYAL_EASE } from '../animations/royalMotion';
import { GoldDivider, PeacockMotif } from '../components/Ornaments';
import { SectionBackdrop } from '../components/SectionBackdrop';
import { INVITATION_META } from '../data/theme';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { smoothScrollToTop } from '../utils/smoothScroll';

/**
 * Milestone 8C: Grand Wedding Finale Footer.
 * Displays palace backdrop with subtle zoom-out, peacock ornament,
 * शुभविवाह -> Swapnil & Nandini -> 14 December 2026 -> closing gratitude,
 * smooth back-to-top button, and creator credit.
 */
export function FooterSection({ language = 'en' }) {
  const footerRef = useRef(null);
  const isInView = useInView(footerRef, { once: true, amount: 0.2 });
  const prefersReducedMotion = usePrefersReducedMotion();
  const isMarathi = language === 'mr';
  const copy = INVITATION_META.footer[language];

  const handleBackToTop = () => {
    smoothScrollToTop(prefersReducedMotion);
  };

  return (
    <footer
      ref={footerRef}
      className="relative w-full max-w-full overflow-hidden border-t border-[#C6A15B]/45 bg-[#12080A] px-4 pt-20 pb-16 sm:px-8 sm:pt-28 sm:pb-24 text-center"
    >
      {/* Subtle Slow Cinematic Zoom-Out Palace Backdrop */}
      <motion.div
        aria-hidden="true"
        initial={prefersReducedMotion ? false : { scale: 1.05 }}
        animate={isInView ? { scale: 1 } : undefined}
        transition={{ duration: prefersReducedMotion ? 0.2 : 12, ease: ROYAL_EASE }}
        className="pointer-events-none absolute inset-0"
      >
        <SectionBackdrop
          src="images/backgrounds/bg-footer.webp"
          objectPosition="object-bottom"
          scrimClassName="bg-gradient-to-b from-[#16060A]/76 via-[#120609]/44 to-[#0B0406]/58"
        />
      </motion.div>

      {/* Warm Golden Architectural Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(ellipse_at_50%_38%,rgba(233,212,165,0.16)_0%,rgba(198,161,91,0.06)_36%,transparent_70%)]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center">
        {/* Central Peacock Emblem with Royal Crest Framing */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.72 }}
          animate={isInView ? { opacity: 1, scale: 1 } : undefined}
          transition={{ duration: prefersReducedMotion ? 0.2 : 0.7, delay: 0.12, ease: ROYAL_EASE }}
          className="mb-5 sm:mb-7 flex items-center justify-center gap-3.5"
        >
          <span
            aria-hidden="true"
            className="h-px w-10 sm:w-20 bg-gradient-to-r from-transparent to-[#C6A15B]/70"
          />
          <div className="relative flex h-[72px] w-[72px] sm:h-20 sm:w-20 items-center justify-center overflow-hidden rounded-full border border-[#C6A15B]/55 bg-[#1B070C]/80 p-2 shadow-[0_6px_22px_rgba(0,0,0,0.55),inset_0_0_16px_rgba(233,212,165,0.15)]">
            <PeacockMotif className="h-11 w-11 sm:h-12 sm:w-12" />
            {isInView && !prefersReducedMotion && (
              <motion.div
                aria-hidden="true"
                initial={{ x: '-130%' }}
                animate={{ x: '230%' }}
                transition={{ duration: 1.1, delay: 0.4, ease: 'easeInOut' }}
                className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#E9D4A5]/25 to-transparent"
              />
            )}
          </div>
          <span
            aria-hidden="true"
            className="h-px w-10 sm:w-20 bg-gradient-to-l from-transparent to-[#C6A15B]/70"
          />
        </motion.div>

        {/* 1. शुभविवाह */}
        <motion.p
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
          animate={isInView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: prefersReducedMotion ? 0.2 : 0.65, delay: 0.28, ease: ROYAL_EASE }}
          lang="mr"
          className="mb-2 sm:mb-3 text-base sm:text-lg font-medium tracking-[0.16em] text-[#E9D4A5]/95"
          style={{ fontFamily: 'var(--font-marathi-display)' }}
        >
          {copy.shubhVivah}
        </motion.p>

        {/* 2. Couple Names — Primary Calligraphic Focal Point */}
        <motion.h2
          initial={
            prefersReducedMotion
              ? { opacity: 0 }
              : {
                  opacity: 0,
                  y: 12,
                  clipPath: 'inset(0% 100% 0% 0%)',
                }
          }
          animate={
            isInView
              ? prefersReducedMotion
                ? { opacity: 1 }
                : {
                    opacity: 1,
                    y: 0,
                    clipPath: 'inset(0% 0% 0% 0%)',
                  }
              : undefined
          }
          transition={{ duration: prefersReducedMotion ? 0.25 : 1.15, delay: 0.45, ease: ROYAL_EASE }}
          lang={isMarathi ? 'mr' : 'en'}
          className={`${
            !prefersReducedMotion && isInView
              ? 'royal-gold-sweep-text'
              : 'royal-gold-gradient-text'
          } my-1 sm:my-3 inline-block max-w-full px-2 sm:px-8 py-2.5 text-[clamp(2.75rem,8.5vw,6rem)] font-normal leading-[1.18] drop-shadow-[0_6px_24px_rgba(0,0,0,0.68)]`}
          style={{
            fontFamily: isMarathi
              ? 'var(--font-marathi-display)'
              : 'var(--font-script)',
            animationDelay: prefersReducedMotion ? undefined : '0.68s',
          }}
        >
          {copy.couple}
        </motion.h2>

        {/* 3. Wedding Date — Prominent Antique-Gold Date Band */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
          animate={isInView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: prefersReducedMotion ? 0.2 : 0.7, delay: 1.15, ease: ROYAL_EASE }}
          className="mt-4 sm:mt-5 flex items-center justify-center gap-3.5"
        >
          <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-[#E9D4A5]/85" />
          <p
            lang={isMarathi ? 'mr' : 'en'}
            className="border-y border-[#C6A15B]/45 px-5 py-2 text-sm sm:text-base font-bold uppercase tracking-[0.3em] text-[#F5E3BC] drop-shadow-[0_2px_8px_rgba(0,0,0,0.55)]"
            style={{
              fontFamily: isMarathi
                ? 'var(--font-marathi-body)'
                : 'var(--font-royal)',
            }}
          >
            {copy.date}
          </p>
          <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-[#E9D4A5]/85" />
        </motion.div>

        <GoldDivider isInView={isInView} className="my-8 sm:my-10 max-w-[220px]" />

        {/* 4. Closing Messages: Marathi -> English -> Family */}
        <motion.p
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: prefersReducedMotion ? 0.2 : 0.65, delay: 1.32, ease: ROYAL_EASE }}
          lang="mr"
          className="max-w-xl px-2 text-[1.125rem] sm:text-[1.35rem] font-medium leading-[1.85] tracking-[0.02em] text-[#FFF8ED] drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]"
          style={{ fontFamily: 'var(--font-marathi-body)' }}
        >
          {copy.thankYouMr}
        </motion.p>

        <motion.p
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
          animate={isInView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: prefersReducedMotion ? 0.2 : 0.65, delay: 1.5, ease: ROYAL_EASE }}
          lang={isMarathi ? 'mr' : 'en'}
          className="mt-2.5 max-w-md px-2 text-sm sm:text-base italic leading-relaxed tracking-[0.04em] text-[#E9D4A5]/90"
          style={{
            fontFamily: isMarathi
              ? 'var(--font-marathi-body)'
              : 'var(--font-serif-elegant)',
          }}
        >
          {copy.thankYouSub}
        </motion.p>

        {/* Royal Family Signature Seal */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
          animate={isInView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: prefersReducedMotion ? 0.2 : 0.65, delay: 1.68, ease: ROYAL_EASE }}
          className="mt-6 inline-flex max-w-full items-center justify-center gap-2.5 rounded-full border border-[#C6A15B]/45 bg-[#1D080E]/75 px-5 py-2 shadow-[0_4px_16px_rgba(0,0,0,0.4)]"
        >
          <span aria-hidden="true" className="h-1 w-1 shrink-0 rotate-45 bg-[#C6A15B]/80" />
          <p
            lang={isMarathi ? 'mr' : 'en'}
            className="text-xs sm:text-sm font-semibold tracking-[0.14em] text-[#E9D4A5]"
            style={{
              fontFamily: isMarathi
                ? 'var(--font-marathi-display)'
                : 'var(--font-royal)',
            }}
          >
            {copy.familyName}
          </p>
          <span aria-hidden="true" className="h-1 w-1 shrink-0 rotate-45 bg-[#C6A15B]/80" />
        </motion.div>

        {/* 5. Back to Top Button */}
        <motion.button
          type="button"
          onClick={handleBackToTop}
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: prefersReducedMotion ? 0.2 : 0.65, delay: 1.84, ease: ROYAL_EASE }}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.03, y: -2 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
          className="group mt-8 inline-flex min-h-[48px] w-full max-w-[240px] sm:w-auto sm:min-w-[210px] cursor-pointer items-center justify-center gap-2.5 rounded-full border border-[#C6A15B]/80 bg-gradient-to-b from-[#3B101B] via-[#260911] to-[#17050A] px-7 py-3 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.22em] text-[#F4E3BF] shadow-[0_8px_24px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(233,212,165,0.22)] transition-all duration-300 hover:border-[#E9D4A5] hover:from-[#4A1422] hover:to-[#22070F] hover:text-[#FFF7E6] hover:shadow-[0_10px_28px_rgba(0,0,0,0.6),0_0_20px_rgba(233,212,165,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D4A5]"
          style={{
            fontFamily: isMarathi
              ? 'var(--font-marathi-body)'
              : 'var(--font-royal)',
          }}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            fill="none"
            className="h-3.5 w-3.5 shrink-0 text-[#E9D4A5] transition-transform duration-300 group-hover:-translate-y-0.5"
          >
            <path
              d="M8 13V3M8 3L4 7M8 3L12 7"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>{copy.backToTop}</span>
        </motion.button>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : undefined}
          transition={{ duration: prefersReducedMotion ? 0.2 : 0.6, delay: 2.0 }}
          lang={isMarathi ? 'mr' : 'en'}
          className="mt-10 flex w-full flex-col items-center gap-1.5 border-t border-[#C6A15B]/20 pt-5 text-[11px] sm:text-xs tracking-[0.14em] text-[#E9D4A5]/70"
          style={{
            fontFamily: isMarathi
              ? 'var(--font-marathi-body)'
              : 'var(--font-serif-elegant)',
          }}
        >
          <p>
            {copy.creditPrefix}{' '}
            <a
              href={copy.creditUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#E9D4A5] underline decoration-[#C6A15B]/50 underline-offset-4 transition-colors hover:text-[#F5EBDD] hover:decoration-[#E9D4A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D4A5] rounded"
            >
              {copy.creditName}
            </a>
          </p>
          <p>
            {copy.creditPhoneLabel}{' '}
            <a
              href={copy.creditPhoneHref}
              className="font-semibold text-[#E9D4A5] underline decoration-[#C6A15B]/50 underline-offset-4 transition-colors hover:text-[#F5EBDD] hover:decoration-[#E9D4A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D4A5] rounded"
            >
              {copy.creditPhoneDisplay}
            </a>
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
