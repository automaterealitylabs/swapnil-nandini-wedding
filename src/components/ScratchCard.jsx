import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ROYAL_EASE } from '../animations/royalMotion';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { playRoyalChime } from '../utils/royalAudio';
import { CornerFiligree, GoldDivider } from './Ornaments';

const REVEAL_THRESHOLD = 0.55;

/**
 * Interactive Scratch-to-Reveal wedding date card.
 * - 100% opaque antique-gold foil surface displaying ONLY "SCRATCH TO REVEAL" (or Marathi equivalent)
 * - Smooth continuous pointer stroke interpolation via destination-out
 * - Auto-reveals at >= 55% cleared, showing 14 • 12 • 2026 / SAVE THE DATE / 6:30 PM IST
 * - Sized ~480–520px on desktop and full-fit on 320px+ mobile
 */
export function ScratchCard({ copy, isMarathi, isInView = false }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef(null);
  const strokeCountRef = useRef(0);

  const [isRevealed, setIsRevealed] = useState(false);
  const [hasScratched, setHasScratched] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  const drawFoilSurface = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(rect.width * dpr);
    canvas.height = Math.floor(rect.height * dpr);

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';

    // Rich opaque antique-gold metallic foil gradient
    const grad = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    grad.addColorStop(0, '#876329');
    grad.addColorStop(0.25, '#B89149');
    grad.addColorStop(0.5, '#EEDBB0');
    grad.addColorStop(0.75, '#C39B53');
    grad.addColorStop(1, '#785620');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, rect.width, rect.height);

    // Subtle diagonal brushed-foil texture
    ctx.strokeStyle = 'rgba(255, 249, 232, 0.09)';
    ctx.lineWidth = 1;
    for (let x = -rect.height; x < rect.width + rect.height; x += 9) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + rect.height * 0.65, rect.height);
      ctx.stroke();
    }

    // Refined double-line antique-gold & burgundy foil border
    ctx.strokeStyle = 'rgba(43, 10, 19, 0.55)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(10, 10, rect.width - 20, rect.height - 20);

    ctx.strokeStyle = 'rgba(43, 10, 19, 0.28)';
    ctx.lineWidth = 1;
    ctx.strokeRect(16, 16, rect.width - 32, rect.height - 32);

    // Small ornamental corner diamonds on foil
    const corners = [
      [16, 16],
      [rect.width - 16, 16],
      [16, rect.height - 16],
      [rect.width - 16, rect.height - 16],
    ];
    ctx.fillStyle = 'rgba(43, 10, 19, 0.55)';
    corners.forEach(([cx, cy]) => {
      ctx.beginPath();
      ctx.moveTo(cx, cy - 4);
      ctx.lineTo(cx + 4, cy);
      ctx.lineTo(cx, cy + 4);
      ctx.lineTo(cx - 4, cy);
      ctx.closePath();
      ctx.fill();
    });
  }, []);

  useEffect(() => {
    if (isRevealed) {
      playRoyalChime([523.25, 659.25, 783.99, 1046.5]);
      return;
    }
    drawFoilSurface();

    const container = containerRef.current;
    if (!container || typeof ResizeObserver === 'undefined') return;

    const observer = new ResizeObserver(() => {
      if (!isRevealed && !hasScratched) {
        drawFoilSurface();
      }
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, [drawFoilSurface, isRevealed, hasScratched]);

  const checkRevealProgress = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let transparentCount = 0;
    let sampledCount = 0;

    for (let i = 3; i < data.length; i += 16) {
      sampledCount += 1;
      if (data[i] < 128) {
        transparentCount += 1;
      }
    }

    if (sampledCount > 0 && transparentCount / sampledCount >= REVEAL_THRESHOLD) {
      setIsRevealed(true);
    }
  }, [isRevealed]);

  const drawStrokeSegment = useCallback((points) => {
    const canvas = canvasRef.current;
    if (!canvas || points.length === 0) return;

    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const dpr = canvas.width / Math.max(rect.width, 1);
    const brushRadius = Math.max(18, Math.round(rect.width * 0.062));

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = brushRadius * 2;
    ctx.strokeStyle = '#000';
    ctx.fillStyle = '#000';

    if (!lastPointRef.current) {
      const first = points[0];
      const x = first.clientX - rect.left;
      const y = first.clientY - rect.top;
      ctx.beginPath();
      ctx.arc(x, y, brushRadius, 0, Math.PI * 2);
      ctx.fill();
      lastPointRef.current = { x, y };
      if (points.length === 1) return;
    }

    ctx.beginPath();
    ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    for (const pt of points) {
      const x = pt.clientX - rect.left;
      const y = pt.clientY - rect.top;
      ctx.lineTo(x, y);
      lastPointRef.current = { x, y };
    }
    ctx.stroke();
  }, []);

  const handlePointerDown = (event) => {
    if (isRevealed) return;
    event.preventDefault?.();
    event.currentTarget.setPointerCapture?.(event.pointerId);
    isDrawingRef.current = true;
    setHasScratched(true);
    lastPointRef.current = null;
    drawStrokeSegment([{ clientX: event.clientX, clientY: event.clientY }]);
  };

  const handlePointerMove = (event) => {
    if (!isDrawingRef.current || isRevealed) return;
    const coalesced = event.nativeEvent?.getCoalescedEvents?.();
    const pts =
      coalesced && coalesced.length > 0
        ? coalesced
        : [{ clientX: event.clientX, clientY: event.clientY }];
    drawStrokeSegment(pts);
    strokeCountRef.current += 1;
    if (strokeCountRef.current % 6 === 0) {
      checkRevealProgress();
    }
  };

  const handlePointerEnd = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    checkRevealProgress();
  };

  const handleReplay = () => {
    setIsRevealed(false);
    setHasScratched(false);
    strokeCountRef.current = 0;
    window.requestAnimationFrame(() => {
      drawFoilSurface();
    });
  };

  return (
    <motion.div
      initial={
        prefersReducedMotion
          ? { opacity: 0 }
          : {
              opacity: 0,
              y: 22,
              scale: 0.95,
            }
      }
      animate={
        isInView
          ? {
              opacity: 1,
              y: 0,
              scale: 1,
            }
          : undefined
      }
      transition={{ duration: prefersReducedMotion ? 0.25 : 0.85, delay: prefersReducedMotion ? 0 : 1.05, ease: ROYAL_EASE }}
      className="mx-auto flex w-full max-w-[min(100%,420px)] sm:max-w-[500px] lg:max-w-[520px] flex-col items-center"
    >
      {/* Interactive Scratch Container */}
      <div
        ref={containerRef}
        className="relative w-full aspect-[16/8.5] sm:aspect-[16/9] min-h-[164px] sm:min-h-[244px] overflow-hidden rounded-xl border border-[#C6A15B]/80 bg-gradient-to-b from-[#3B101B] via-[#2A0912] to-[#1A060B] p-2 shadow-[0_20px_52px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(245,235,221,0.22)] select-none"
      >
        {/* Progressive Gold Border Draw SVG */}
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-1 z-30 h-[calc(100%-0.5rem)] w-[calc(100%-0.5rem)]"
        >
          <motion.rect
            x="0.5"
            y="0.5"
            width="99"
            height="99"
            rx="2"
            fill="none"
            stroke="#E9D4A5"
            strokeOpacity="0.45"
            strokeWidth="0.45"
            initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0.25 }}
            animate={isInView ? { pathLength: 1, opacity: 1 } : undefined}
            transition={{ duration: prefersReducedMotion ? 0.2 : 0.95, delay: prefersReducedMotion ? 0 : 1.2, ease: ROYAL_EASE }}
          />
        </svg>
        {/* Inner Double-Line Gold Frame for Revealed Royal Card */}
        <motion.div
          aria-hidden={!isRevealed}
          initial={false}
          animate={
            isRevealed
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 1, y: prefersReducedMotion ? 0 : 4, scale: prefersReducedMotion ? 1 : 0.985 }
          }
          transition={{ duration: prefersReducedMotion ? 0.2 : 0.55, ease: 'easeOut' }}
          className="relative z-10 flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-lg border border-[#E9D4A5]/40 px-4 py-3 sm:py-4 text-center"
        >
          {/* One-shot subtle gold shimmer sweep upon reveal */}
          {isRevealed && !prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              initial={{ x: '-120%' }}
              animate={{ x: '220%' }}
              transition={{ duration: 1.25, ease: 'easeInOut' }}
              className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-[#E9D4A5]/22 to-transparent"
            />
          )}

          <CornerFiligree position="top-left" className="absolute left-1.5 top-1.5 h-5 w-5 opacity-80" />
          <CornerFiligree position="top-right" className="absolute right-1.5 top-1.5 h-5 w-5 opacity-80" />
          <CornerFiligree position="bottom-left" className="absolute bottom-1.5 left-1.5 h-5 w-5 opacity-80" />
          <CornerFiligree position="bottom-right" className="absolute bottom-1.5 right-1.5 h-5 w-5 opacity-80" />

          <p
            lang={isMarathi ? 'mr' : 'en'}
            className="royal-gold-gradient-text text-[clamp(1.55rem,5vw,2.65rem)] font-bold tracking-[0.14em]"
            style={{
              fontFamily: isMarathi
                ? 'var(--font-marathi-display)'
                : 'var(--font-royal)',
            }}
          >
            {copy.revealedDate}
          </p>

          <GoldDivider className="my-2 sm:my-2.5 max-w-[140px]" />

          <p
            lang={isMarathi ? 'mr' : 'en'}
            className="text-xs sm:text-sm font-semibold uppercase tracking-[0.28em] text-[#E9D4A5]"
            style={{
              fontFamily: isMarathi
                ? 'var(--font-marathi-body)'
                : 'var(--font-royal)',
            }}
          >
            {copy.saveTheDate}
          </p>

          <p
            lang={isMarathi ? 'mr' : 'en'}
            className="mt-1 sm:mt-1.5 text-xs sm:text-sm tracking-[0.2em] text-[#F5EBDD]/85"
            style={{
              fontFamily: isMarathi
                ? 'var(--font-marathi-body)'
                : 'var(--font-serif-elegant)',
            }}
          >
            {copy.timeNote}
          </p>
        </motion.div>

        {/* 100% Opaque Gold Foil Scratch Canvas (above reveal content) */}
        <canvas
          ref={canvasRef}
          aria-label={copy.scratchLabel}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          className={`absolute inset-0 z-20 h-full w-full touch-none cursor-grab active:cursor-grabbing transition-opacity duration-500 ${
            isRevealed ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        />

        {/* "SCRATCH TO REVEAL" Label — fades in after card settles, hides on scratch/reveal */}
        {!isRevealed && !hasScratched && (
          <motion.div
            aria-hidden="true"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
            animate={isInView ? { opacity: 1, y: 0 } : undefined}
            transition={{
              duration: prefersReducedMotion ? 0.15 : 0.6,
              delay: prefersReducedMotion ? 0 : 1.65,
              ease: ROYAL_EASE,
            }}
            className="pointer-events-none absolute inset-0 z-25 flex items-center justify-center px-6 text-center"
          >
            <span
              lang={isMarathi ? 'mr' : 'en'}
              className="text-[13px] sm:text-[15px] font-bold uppercase tracking-[0.22em] text-[#24070E]"
              style={{
                fontFamily: isMarathi
                  ? 'var(--font-marathi-body)'
                  : 'var(--font-royal)',
              }}
            >
              {copy.scratchLabel}
            </span>
          </motion.div>
        )}

        {/* Subtle One-Shot & Gentle Gold Shimmer on Unscratched Foil (starts only when in view) */}
        {isInView && !isRevealed && !hasScratched && !prefersReducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-30 overflow-hidden"
          >
            <div className="royal-foil-shimmer h-full w-1/3 bg-gradient-to-r from-transparent via-white/22 to-transparent" />
          </div>
        )}
      </div>

      {/* Accessible Controls: Reveal Date & Replay Scratch — Reveals After Card */}
      <div className="mt-5 flex items-center justify-center gap-4">
        {!isRevealed && (
          <motion.button
            type="button"
            onClick={() => setIsRevealed(true)}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : undefined}
            transition={{
              duration: prefersReducedMotion ? 0.2 : 0.6,
              delay: prefersReducedMotion ? 0 : 1.9,
              ease: ROYAL_EASE,
            }}
            whileHover={prefersReducedMotion ? undefined : { scale: 1.03, y: -1 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            className="group inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#C6A15B]/75 bg-gradient-to-b from-[#3B101B]/95 to-[#220710]/95 px-6 py-2.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#E9D4A5] shadow-[0_8px_24px_rgba(0,0,0,0.5)] transition-all duration-300 hover:border-[#E9D4A5] hover:text-[#FFF8EA] hover:shadow-[0_0_22px_rgba(233,212,165,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D4A5]"
            style={{
              fontFamily: isMarathi
                ? 'var(--font-marathi-body)'
                : 'var(--font-royal)',
            }}
          >
            <span>{copy.revealFallback}</span>
            <span
              aria-hidden="true"
              className="text-xs transition-transform duration-300 group-hover:translate-x-0.5"
            >
              →
            </span>
          </motion.button>
        )}

        {(isRevealed || hasScratched) && (
          <motion.button
            type="button"
            onClick={handleReplay}
            whileHover={prefersReducedMotion ? undefined : { scale: 1.03, y: -1 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            className="min-h-[44px] cursor-pointer rounded-full border border-[#C6A15B]/65 bg-[#164E4A]/70 px-6 py-2.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#E9D4A5] transition-colors hover:border-[#E9D4A5] hover:bg-[#164E4A]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D4A5]"
            style={{
              fontFamily: isMarathi
                ? 'var(--font-marathi-body)'
                : 'var(--font-royal)',
            }}
          >
            {copy.replayLabel}
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}
