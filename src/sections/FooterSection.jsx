import { motion } from 'framer-motion';
import {
  createClipReveal,
  createSectionReveal,
} from '../animations/royalMotion';
import { GoldenParticles } from '../components/GoldenParticles';
import { GoldDivider, PeacockMotif } from '../components/Ornaments';
import { SectionBackdrop } from '../components/SectionBackdrop';
import { INVITATION_META } from '../data/theme';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { smoothScrollToTop } from '../utils/smoothScroll';

/**
 * Milestone 8C: Final Wedding Footer.
 * Displays couple names, शुभविवाह, wedding date, Marathi thank-you message,
 * Hargude Family attribution, peacock ornament, and smooth back-to-top button.
 */
export function FooterSection({ language = 'en' }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const isMarathi = language === 'mr';
  const copy = INVITATION_META.footer[language];

  const handleBackToTop = () => {
    smoothScrollToTop(prefersReducedMotion);
  };

  return (
    <footer className="relative w-full max-w-full overflow-hidden border-t border-[#C6A15B]/35 bg-[#12080A] px-4 py-12 sm:px-8 sm:py-16 text-center">
      <SectionBackdrop
        src="images/backgrounds/bg-footer.webp"
        objectPosition="object-bottom"
        scrimClassName="bg-[#12080A]/58"
      />

      <div className="pointer-events-none absolute inset-0 z-[5]">
        <GoldenParticles />
      </div>

      <motion.div
        {...createSectionReveal(prefersReducedMotion)}
        className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center"
      >
        <PeacockMotif className="mb-3 h-12 w-12" />

        <p
          lang="mr"
          className="text-sm sm:text-base tracking-wide text-[#E9D4A5]"
          style={{ fontFamily: 'var(--font-marathi-display)' }}
        >
          {copy.shubhVivah}
        </p>

        <motion.h2
          {...createClipReveal(prefersReducedMotion, 0.15, 'center', 0.85)}
          lang={isMarathi ? 'mr' : 'en'}
          className="royal-gold-gradient-text mt-1 inline-block px-4 py-1 text-3xl sm:text-5xl font-normal leading-tight"
          style={{
            fontFamily: isMarathi
              ? 'var(--font-marathi-display)'
              : 'var(--font-script)',
          }}
        >
          {copy.couple}
        </motion.h2>

        <p
          lang={isMarathi ? 'mr' : 'en'}
          className="mt-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.26em] text-[#E9D4A5]/90"
          style={{
            fontFamily: isMarathi
              ? 'var(--font-marathi-body)'
              : 'var(--font-royal)',
          }}
        >
          {copy.date}
        </p>

        <GoldDivider className="my-5 max-w-[160px]" />

        <p
          lang="mr"
          className="text-base sm:text-lg text-[#F5EBDD]/95"
          style={{ fontFamily: 'var(--font-marathi-body)' }}
        >
          {copy.thankYouMr}
        </p>

        <p
          lang={isMarathi ? 'mr' : 'en'}
          className="mt-1 text-xs sm:text-sm text-[#F5EBDD]/75"
          style={{
            fontFamily: isMarathi
              ? 'var(--font-marathi-body)'
              : 'var(--font-serif-elegant)',
          }}
        >
          {copy.thankYouSub}
        </p>

        <p
          lang={isMarathi ? 'mr' : 'en'}
          className="mt-4 text-xs sm:text-sm font-semibold tracking-wider text-[#C6A15B]"
          style={{
            fontFamily: isMarathi
              ? 'var(--font-marathi-display)'
              : 'var(--font-royal)',
          }}
        >
          {copy.familyName}
        </p>

        <motion.button
          type="button"
          onClick={handleBackToTop}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.04, y: -2 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
          className="mt-7 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#C6A15B]/55 bg-[#280A13]/85 px-6 py-2 text-xs uppercase tracking-[0.2em] text-[#E9D4A5] transition-colors hover:border-[#E9D4A5] hover:bg-[#3B101B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D4A5]"
          style={{
            fontFamily: isMarathi
              ? 'var(--font-marathi-body)'
              : 'var(--font-royal)',
          }}
        >
          <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5">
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

        <div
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
        </div>
      </motion.div>
    </footer>
  );
}
