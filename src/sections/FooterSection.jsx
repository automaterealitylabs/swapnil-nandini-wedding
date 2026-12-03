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
  const isInView = useInView(footerRef, { once: true, amount: 0.18 });
  const prefersReducedMotion = usePrefersReducedMotion();
  const isMarathi = language === 'mr';
  const copy = INVITATION_META.footer[language];

  const handleBackToTop = () => {
    smoothScrollToTop(prefersReducedMotion);
  };

  return (
    <footer
      ref={footerRef}
      className="relative w-full max-w-full overflow-hidden border-t border-[#C6A15B]/35 bg-[#12080A] px-4 py-12 sm:px-8 sm:py-16 text-center"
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
          scrimClassName="bg-[#12080A]/54"
        />
      </motion.div>

      {/* Warm Golden Architectural Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(circle_at_50%_42%,rgba(233,212,165,0.12)_0%,transparent_60%)]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center">
        {/* Central Peacock Ornament with Delicate Gold Reflection */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.72 }}
          animate={isInView ? { opacity: 1, scale: 1 } : undefined}
          transition={{ duration: prefersReducedMotion ? 0.2 : 0.7, delay: 0.12, ease: ROYAL_EASE }}
          className="relative mb-3 overflow-hidden rounded-full p-1"
        >
          <PeacockMotif className="h-12 w-12" />
          {isInView && !prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              initial={{ x: '-130%' }}
              animate={{ x: '230%' }}
              transition={{ duration: 1.1, delay: 0.4, ease: 'easeInOut' }}
              className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#E9D4A5]/25 to-transparent"
            />
          )}
        </motion.div>

        {/* 1. शुभविवाह */}
        <motion.p
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
          animate={isInView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: prefersReducedMotion ? 0.2 : 0.65, delay: 0.28, ease: ROYAL_EASE }}
          lang="mr"
          className="text-sm sm:text-base tracking-wide text-[#E9D4A5]"
          style={{ fontFamily: 'var(--font-marathi-display)' }}
        >
          {copy.shubhVivah}
        </motion.p>

        {/* 2. Couple Names — Main Calligraphic Masked Reveal */}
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
          } mt-1 inline-block px-6 py-2 -my-1 text-3xl sm:text-5xl font-normal leading-[1.22]`}
          style={{
            fontFamily: isMarathi
              ? 'var(--font-marathi-display)'
              : 'var(--font-script)',
            animationDelay: prefersReducedMotion ? undefined : '0.68s',
          }}
        >
          {copy.couple}
        </motion.h2>

        {/* 3. Wedding Date — Reveals After Couple Names */}
        <motion.p
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
          animate={isInView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: prefersReducedMotion ? 0.2 : 0.7, delay: 1.15, ease: ROYAL_EASE }}
          lang={isMarathi ? 'mr' : 'en'}
          className="mt-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.26em] text-[#E9D4A5]/90"
          style={{
            fontFamily: isMarathi
              ? 'var(--font-marathi-body)'
              : 'var(--font-royal)',
          }}
        >
          {copy.date}
        </motion.p>

        <GoldDivider isInView={isInView} className="my-5 max-w-[160px]" />

        {/* 4. Closing Messages: Marathi -> English -> Family */}
        <motion.p
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: prefersReducedMotion ? 0.2 : 0.65, delay: 1.32, ease: ROYAL_EASE }}
          lang="mr"
          className="text-base sm:text-lg text-[#F5EBDD]/95"
          style={{ fontFamily: 'var(--font-marathi-body)' }}
        >
          {copy.thankYouMr}
        </motion.p>

        <motion.p
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
          animate={isInView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: prefersReducedMotion ? 0.2 : 0.65, delay: 1.5, ease: ROYAL_EASE }}
          lang={isMarathi ? 'mr' : 'en'}
          className="mt-1 text-xs sm:text-sm text-[#F5EBDD]/75"
          style={{
            fontFamily: isMarathi
              ? 'var(--font-marathi-body)'
              : 'var(--font-serif-elegant)',
          }}
        >
          {copy.thankYouSub}
        </motion.p>

        <motion.p
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
          animate={isInView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: prefersReducedMotion ? 0.2 : 0.65, delay: 1.68, ease: ROYAL_EASE }}
          lang={isMarathi ? 'mr' : 'en'}
          className="mt-4 text-xs sm:text-sm font-semibold tracking-wider text-[#C6A15B]"
          style={{
            fontFamily: isMarathi
              ? 'var(--font-marathi-display)'
              : 'var(--font-royal)',
          }}
        >
          {copy.familyName}
        </motion.p>

        {/* 5. Back to Top Button */}
        <motion.button
          type="button"
          onClick={handleBackToTop}
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: prefersReducedMotion ? 0.2 : 0.65, delay: 1.84, ease: ROYAL_EASE }}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.04, y: -2 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
          className="group mt-7 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#C6A15B]/60 bg-[#280A13]/85 px-6 py-2 text-xs uppercase tracking-[0.2em] text-[#E9D4A5] shadow-[0_6px_22px_rgba(0,0,0,0.45)] transition-all duration-300 hover:border-[#E9D4A5] hover:bg-[#3B101B] hover:shadow-[0_0_20px_rgba(233,212,165,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D4A5]"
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
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
          >
            <path
              d="M8 13V3M8 3L4 7M8 3L12 7"
              stroke="currentColor"
              strokeWidth="1.5"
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
          className="mt-8 flex flex-col items-center gap-1.5 border-t border-[#C6A15B]/20 pt-4 text-[11px] sm:text-xs tracking-[0.14em] text-[#E9D4A5]/70"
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
