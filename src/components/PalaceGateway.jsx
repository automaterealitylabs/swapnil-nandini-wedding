import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { INVITATION_META } from '../data/theme';
import { useIsDesktop } from '../hooks/useIsDesktop';
import { RoyalDoor } from './RoyalDoor';
import { RoyalEntranceButton } from './RoyalEntranceButton';

const DESKTOP_CONFIG = {
  gatewaySrc: '/images/palace-gateway-landscape.webp',
  leftDoorSrc: '/images/door-landscape-left.webp',
  rightDoorSrc: '/images/door-landscape-right.webp',
  alt: 'Monumental Indian palace courtyard with sandstone columns, teal floral arch, peacocks, and central wooden doors',
  stageClass: 'relative h-dvh min-w-full aspect-[1376/768] shrink-0',
  transformOrigin: '50% 77%',
  targetScale: 13.5,
  doorBox: {
    left: '46.08%',
    top: '66.15%',
    width: '7.85%',
    height: '21.74%',
    perspective: '700px',
  },
  leftClip: '',
  rightClip: '',
  doorCutoutClip:
    'polygon(evenodd, 0% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 0%, 46.08% 66.15%, 46.08% 87.89%, 53.93% 87.89%, 53.93% 66.15%, 46.08% 66.15%)',
  seamClass: 'inset-y-2 w-[2px] shadow-[0_0_12px_3px_rgba(233,212,165,0.8)]',
};

const MOBILE_CONFIG = {
  gatewaySrc: '/images/palace-gateway-portrait.webp',
  leftDoorSrc: '/images/door-portrait-left.webp',
  rightDoorSrc: '/images/door-portrait-right.webp',
  alt: 'Royal Indian palace gateway with sculpted peacocks and carved wooden doors',
  stageClass: 'relative h-dvh aspect-[768/1376] shrink-0',
  transformOrigin: '50% 68%',
  targetScale: 2.65,
  doorBox: {
    left: '26.3%',
    top: '45.57%',
    width: '47.4%',
    height: '45.05%',
    perspective: '1100px',
  },
  leftClip: 'rounded-tl-[100%_22%]',
  rightClip: 'rounded-tr-[100%_22%]',
  doorCutoutClip:
    'polygon(evenodd, 0% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 0%, 26.3% 52%, 35% 46.6%, 50% 45.57%, 65% 46.6%, 73.7% 52%, 73.7% 90.62%, 26.3% 90.62%, 26.3% 52%)',
  seamClass: 'inset-y-4 w-[3px] shadow-[0_0_16px_4px_rgba(233,212,165,0.75)]',
};

/**
 * Full-bleed photorealistic Indian palace gateway.
 * Synchronizes the door overlay and gateway image via decode() so the
 * smaller door overlays never appear on a dark background before the
 * full palace façade is decoded.
 */
export function PalaceGateway({
  gateState = 'closed',
  onOpenGate,
  prefersReducedMotion = false,
}) {
  const isDesktop = useIsDesktop();
  const isOpening = gateState !== 'closed';
  const cfg = isDesktop ? DESKTOP_CONFIG : MOBILE_CONFIG;

  const gatewayImgRef = useRef(null);
  const [decodedSrc, setDecodedSrc] = useState(null);
  const isGatewayReady = decodedSrc === cfg.gatewaySrc;

  const markDecoded = useCallback((imgEl, src) => {
    if (!imgEl) return;
    if (typeof imgEl.decode === 'function') {
      imgEl
        .decode()
        .catch(() => {})
        .finally(() => {
          setDecodedSrc(src);
        });
    } else {
      setDecodedSrc(src);
    }
  }, []);

  // Handle cached images that are already complete on mount or breakpoint switch
  useEffect(() => {
    const imgEl = gatewayImgRef.current;
    if (imgEl && imgEl.complete && imgEl.naturalWidth > 0) {
      markDecoded(imgEl, cfg.gatewaySrc);
    }
  }, [cfg.gatewaySrc, markDecoded]);

  const ctaFade = prefersReducedMotion
    ? { initial: false, animate: { opacity: isOpening ? 0 : 1 } }
    : {
        initial: false,
        animate: { opacity: isOpening ? 0 : 1, y: isOpening ? -4 : 0 },
        transition: { duration: 0.35, ease: 'easeOut' },
      };

  return (
    <div
      className={`relative h-dvh w-full overflow-hidden ${
        isOpening ? 'bg-transparent' : 'bg-[#160D0E]'
      }`}
    >
      {/* Active Viewport Stage (Mobile Portrait OR Desktop Landscape) */}
      <div className="relative flex h-dvh w-full items-center justify-center overflow-hidden">
        <motion.div
          initial={false}
          animate={
            prefersReducedMotion
              ? { opacity: isOpening ? 0.2 : 1 }
              : { scale: isOpening ? cfg.targetScale : 1 }
          }
          transition={
            prefersReducedMotion
              ? { duration: 0.35 }
              : {
                  duration: 1.55,
                  delay: isOpening ? 0.55 : 0,
                  ease: [0.4, 0, 0.2, 1],
                }
          }
          style={{
            transformOrigin: cfg.transformOrigin,
            willChange: isOpening ? 'transform' : 'auto',
          }}
          className={cfg.stageClass}
        >
          <img
            ref={gatewayImgRef}
            src={cfg.gatewaySrc}
            alt={cfg.alt}
            fetchPriority="high"
            decoding="sync"
            onLoad={(e) => markDecoded(e.currentTarget, cfg.gatewaySrc)}
            draggable={false}
            style={isOpening ? { clipPath: cfg.doorCutoutClip } : undefined}
            className={`h-full w-full object-fill select-none pointer-events-none ${
              isGatewayReady ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {/* Exact Doorway Overlay Box — only shown once the full façade is decoded */}
          <div
            className={`absolute overflow-hidden ${
              isGatewayReady ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              left: cfg.doorBox.left,
              top: cfg.doorBox.top,
              width: cfg.doorBox.width,
              height: cfg.doorBox.height,
              perspective: cfg.doorBox.perspective,
            }}
          >
            {/* Left & Right Inward-Swinging Wooden Doors */}
            <div
              className="relative z-20 flex h-full w-full"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <RoyalDoor
                side="left"
                imageSrc={cfg.leftDoorSrc}
                isOpening={isOpening}
                prefersReducedMotion={prefersReducedMotion}
                archClipClass={cfg.leftClip}
              />
              <RoyalDoor
                side="right"
                imageSrc={cfg.rightDoorSrc}
                isOpening={isOpening}
                prefersReducedMotion={prefersReducedMotion}
                archClipClass={cfg.rightClip}
              />
            </div>

            {/* Subtle Center Seam Glow & Light Rays as doors open */}
            <motion.div
              aria-hidden="true"
              initial={false}
              animate={{ opacity: isOpening ? [0, 1, 0] : 0 }}
              transition={{
                duration: prefersReducedMotion ? 0.2 : 1.15,
                times: [0, 0.3, 1],
                ease: 'easeOut',
              }}
              className={`pointer-events-none absolute left-1/2 z-30 -translate-x-1/2 bg-gradient-to-b from-transparent via-[#FFF4D6] to-transparent ${cfg.seamClass}`}
            />
          </div>
        </motion.div>
      </div>

      {/* Subtle Atmospheric Golden Light Vignette & Film Crest on Entry */}
      {!isOpening && isGatewayReady && (
        <motion.div
          aria-hidden="true"
          initial={prefersReducedMotion ? false : { opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.35, ease: 'easeOut' }}
          className="pointer-events-none absolute inset-x-0 top-5 sm:top-7 z-30 flex flex-col items-center text-center px-4"
        >
          <p
            lang="mr"
            className="rounded-full border border-[#C6A15B]/45 bg-[#160D0E]/70 px-4 py-1 text-[11px] sm:text-xs tracking-[0.22em] text-[#E9D4A5] shadow-lg backdrop-blur-sm"
            style={{ fontFamily: 'var(--font-marathi-body)' }}
          >
            || ॐ श्री गणेशाय नमः ||
          </p>
        </motion.div>
      )}

      {/* Stage 1 Only: Opening CTA */}
      <motion.div
        {...ctaFade}
        className={
          isDesktop
            ? 'absolute inset-x-0 bottom-8 z-30 flex justify-center px-4'
            : 'absolute left-1/2 top-[65%] z-30 -translate-x-1/2 -translate-y-1/2'
        }
      >
        <RoyalEntranceButton
          compact={!isDesktop}
          onClick={onOpenGate}
          disabled={isOpening}
          primaryText={INVITATION_META.entranceCta.primary}
          marathiText={INVITATION_META.entranceCta.marathi}
        />
      </motion.div>
    </div>
  );
}
