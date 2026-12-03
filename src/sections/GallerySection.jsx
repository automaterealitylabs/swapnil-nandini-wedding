import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ROYAL_VIEWPORT,
  createImageReveal,
  createSectionReveal,
} from '../animations/royalMotion';
import { GoldDivider } from '../components/Ornaments';
import { SectionBackdrop } from '../components/SectionBackdrop';
import { GALLERY_ITEMS } from '../data/galleryData';
import { INVITATION_META } from '../data/theme';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

/**
 * Milestone 7B: Royal Wedding Gallery with Lightbox.
 * Supports click, keyboard (Escape / ArrowLeft / ArrowRight), and mobile touch swipe.
 */
export function GallerySection({ language = 'en' }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const isMarathi = language === 'mr';
  const copy = INVITATION_META.gallery[language];

  const [activeIndex, setActiveIndex] = useState(null);
  const touchStartXRef = useRef(null);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
    );
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length,
    );
  }, []);

  useEffect(() => {
    if (activeIndex === null) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') showPrev();
      if (event.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const handleTouchStart = (event) => {
    touchStartXRef.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event) => {
    if (touchStartXRef.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const diff = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(diff) < 40) return;
    if (diff > 0) showPrev();
    else showNext();
  };

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section
      id="gallery-section"
      aria-label={copy.heading}
      className="relative w-full max-w-full overflow-hidden royal-velvet-bg px-4 py-14 sm:px-8 sm:py-20"
    >
      <SectionBackdrop
        src="/images/backgrounds/bg-gallery.webp"
        scrimClassName="bg-[#160D0E]/45"
      />

      <motion.div
        {...createSectionReveal(prefersReducedMotion)}
        className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center"
      >
        <p
          lang={isMarathi ? 'mr' : 'en'}
          className="text-[clamp(0.65rem,1.4vw,0.82rem)] font-semibold uppercase tracking-[0.28em] text-[#E9D4A5]/85"
          style={{
            fontFamily: isMarathi
              ? 'var(--font-marathi-body)'
              : 'var(--font-royal)',
          }}
        >
          {copy.eyebrow}
        </p>

        <h2
          lang={isMarathi ? 'mr' : 'en'}
          className="royal-gold-gradient-text mt-2 text-[clamp(1.5rem,4vw,2.5rem)] font-bold tracking-wider"
          style={{
            fontFamily: isMarathi
              ? 'var(--font-marathi-display)'
              : 'var(--font-royal)',
          }}
        >
          {copy.heading}
        </h2>

        <GoldDivider className="my-5 max-w-[180px]" />

        <div className="mt-4 grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              {...createImageReveal(prefersReducedMotion, idx * 0.08)}
              viewport={ROYAL_VIEWPORT}
              className="group relative overflow-hidden rounded-xl border border-[#C6A15B]/55 bg-[#220710] text-left shadow-[0_12px_30px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:scale-[1.02] hover:border-[#E9D4A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D4A5] cursor-pointer"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={item.src}
                  alt={isMarathi ? item.titleMr : item.titleEn}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 select-none"
                />
              </div>
              <div className="border-t border-[#C6A15B]/30 bg-[#1B070D]/90 px-3.5 py-2.5 text-center">
                <p
                  lang={isMarathi ? 'mr' : 'en'}
                  className="text-xs sm:text-sm font-semibold text-[#E9D4A5]"
                  style={{
                    fontFamily: isMarathi
                      ? 'var(--font-marathi-display)'
                      : 'var(--font-royal)',
                  }}
                >
                  {isMarathi ? item.titleMr : item.titleEn}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Interactive Lightbox */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={isMarathi ? activeItem.titleMr : activeItem.titleEn}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.15 : 0.28 }}
            onClick={closeLightbox}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E0507]/90 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              transition={{ duration: prefersReducedMotion ? 0.15 : 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-[#C6A15B]/75 bg-[#1D070E] shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
            >
              {/* Close Button */}
              <button
                type="button"
                aria-label={copy.closeLabel}
                onClick={closeLightbox}
                className="absolute right-3 top-3 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#C6A15B]/60 bg-[#160D0E]/85 text-lg text-[#E9D4A5] transition-colors hover:border-[#E9D4A5] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D4A5]"
              >
                ×
              </button>

              <div className="aspect-[4/3] w-full bg-[#160D0E]">
                <img
                  src={activeItem.src}
                  alt={isMarathi ? activeItem.titleMr : activeItem.titleEn}
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-[#C6A15B]/35 px-4 py-3.5 sm:px-6">
                <button
                  type="button"
                  aria-label={copy.prevLabel}
                  onClick={showPrev}
                  className="min-h-[40px] min-w-[44px] cursor-pointer rounded-full border border-[#C6A15B]/55 bg-[#2A0A13] px-3.5 text-sm text-[#E9D4A5] transition-colors hover:border-[#E9D4A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D4A5]"
                >
                  ‹
                </button>

                <div className="text-center">
                  <p
                    lang={isMarathi ? 'mr' : 'en'}
                    className="text-sm sm:text-base font-bold text-[#E9D4A5]"
                    style={{
                      fontFamily: isMarathi
                        ? 'var(--font-marathi-display)'
                        : 'var(--font-royal)',
                    }}
                  >
                    {isMarathi ? activeItem.titleMr : activeItem.titleEn}
                  </p>
                  <p
                    lang={isMarathi ? 'mr' : 'en'}
                    className="text-xs text-[#F5EBDD]/80"
                    style={{
                      fontFamily: isMarathi
                        ? 'var(--font-marathi-body)'
                        : 'var(--font-serif-elegant)',
                    }}
                  >
                    {isMarathi ? activeItem.captionMr : activeItem.captionEn}
                  </p>
                </div>

                <button
                  type="button"
                  aria-label={copy.nextLabel}
                  onClick={showNext}
                  className="min-h-[40px] min-w-[44px] cursor-pointer rounded-full border border-[#C6A15B]/55 bg-[#2A0A13] px-3.5 text-sm text-[#E9D4A5] transition-colors hover:border-[#E9D4A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D4A5]"
                >
                  ›
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
