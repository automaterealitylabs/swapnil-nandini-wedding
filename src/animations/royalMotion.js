/**
 * Reusable Framer Motion presets for The Royal Gateway.
 * Provides consistent, GPU-friendly, reduced-motion-aware animation patterns
 * across all sections (Gateway, Sunset Hero, Countdown, Events, Gallery, RSVP).
 */

export const ROYAL_EASE = [0.22, 1, 0.36, 1];

export const ROYAL_VIEWPORT = {
  once: true,
  amount: 0.12,
};

export function createFadeIn(prefersReducedMotion, delay = 0, duration = 0.65) {
  if (prefersReducedMotion) {
    return {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      transition: { duration: 0.2, ease: 'easeOut' },
    };
  }
  return {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration, delay, ease: ROYAL_EASE },
  };
}

export function createFadeUp(
  prefersReducedMotion,
  delay = 0,
  yOffset = 18,
  duration = 0.75,
) {
  if (prefersReducedMotion) {
    return {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      transition: { duration: 0.2, ease: 'easeOut' },
    };
  }
  return {
    initial: { opacity: 0, y: yOffset },
    animate: { opacity: 1, y: 0 },
    transition: { duration, delay, ease: ROYAL_EASE },
  };
}

export function createLetterReveal(
  prefersReducedMotion,
  delay = 0,
  fromTracking = '0.18em',
  toTracking = '0.34em',
  duration = 0.85,
) {
  if (prefersReducedMotion) {
    return {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      transition: { duration: 0.2, ease: 'easeOut' },
    };
  }
  return {
    initial: { opacity: 0, y: 8, letterSpacing: fromTracking },
    animate: { opacity: 1, y: 0, letterSpacing: toTracking },
    transition: { duration, delay, ease: ROYAL_EASE },
  };
}

export function createSectionReveal(prefersReducedMotion) {
  if (prefersReducedMotion) {
    return {
      initial: { opacity: 0 },
      whileInView: { opacity: 1 },
      viewport: ROYAL_VIEWPORT,
      transition: { duration: 0.25 },
    };
  }
  return {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: ROYAL_VIEWPORT,
    transition: { duration: 0.8, ease: ROYAL_EASE },
  };
}

export function createStaggerContainer(
  prefersReducedMotion,
  staggerChildren = 0.14,
  delayChildren = 0.1,
) {
  return {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: prefersReducedMotion
        ? { duration: 0.2 }
        : { staggerChildren, delayChildren },
    },
  };
}

export function createStaggerItem(prefersReducedMotion, yOffset = 16) {
  return {
    hidden: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: yOffset },
    visible: {
      opacity: 1,
      y: 0,
      transition: prefersReducedMotion
        ? { duration: 0.2 }
        : { duration: 0.65, ease: ROYAL_EASE },
    },
  };
}

export function createImageReveal(prefersReducedMotion, delay = 0) {
  if (prefersReducedMotion) {
    return {
      initial: { opacity: 0 },
      whileInView: { opacity: 1 },
      viewport: ROYAL_VIEWPORT,
      transition: { duration: 0.25 },
    };
  }
  return {
    initial: { opacity: 0, scale: 1.04 },
    whileInView: { opacity: 1, scale: 1 },
    viewport: ROYAL_VIEWPORT,
    transition: { duration: 0.9, delay, ease: ROYAL_EASE },
  };
}

export function createOrnamentReveal(prefersReducedMotion, delay = 0.15) {
  if (prefersReducedMotion) {
    return {
      initial: { opacity: 0 },
      whileInView: { opacity: 1 },
      viewport: ROYAL_VIEWPORT,
      transition: { duration: 0.2 },
    };
  }
  return {
    initial: { opacity: 0, scaleX: 0.6 },
    whileInView: { opacity: 1, scaleX: 1 },
    viewport: ROYAL_VIEWPORT,
    transition: { duration: 0.7, delay, ease: ROYAL_EASE },
  };
}

const CLIP_INITIAL_MAP = {
  up: 'inset(100% 0% 0% 0%)',
  down: 'inset(0% 0% 100% 0%)',
  left: 'inset(0% 100% 0% 0%)',
  right: 'inset(0% 0% 0% 100%)',
  center: 'inset(8% 12% 8% 12% round 12px)',
};

export function createClipReveal(
  prefersReducedMotion,
  delay = 0.1,
  direction = 'up',
  duration = 0.9,
) {
  if (prefersReducedMotion) {
    return {
      initial: { opacity: 0 },
      whileInView: { opacity: 1 },
      viewport: ROYAL_VIEWPORT,
      transition: { duration: 0.25 },
    };
  }
  return {
    initial: {
      opacity: 0,
      clipPath: CLIP_INITIAL_MAP[direction] ?? CLIP_INITIAL_MAP.up,
    },
    whileInView: {
      opacity: 1,
      clipPath: 'inset(0% 0% 0% 0%)',
    },
    viewport: ROYAL_VIEWPORT,
    transition: { duration, delay, ease: ROYAL_EASE },
  };
}

export function createSlideReveal(
  prefersReducedMotion,
  delay = 0.1,
  xOffset = 0,
  yOffset = 20,
  duration = 0.8,
) {
  if (prefersReducedMotion) {
    return {
      initial: { opacity: 0 },
      whileInView: { opacity: 1 },
      viewport: ROYAL_VIEWPORT,
      transition: { duration: 0.25 },
    };
  }
  return {
    initial: { opacity: 0, x: xOffset, y: yOffset },
    whileInView: { opacity: 1, x: 0, y: 0 },
    viewport: ROYAL_VIEWPORT,
    transition: { duration, delay, ease: ROYAL_EASE },
  };
}

export function createCardHover(prefersReducedMotion) {
  if (prefersReducedMotion) return {};
  return {
    whileHover: { y: -4, transition: { duration: 0.28, ease: ROYAL_EASE } },
  };
}
