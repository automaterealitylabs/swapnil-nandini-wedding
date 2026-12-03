import { useReducedMotion } from 'framer-motion';

/**
 * Wrapper around Framer Motion's reduced-motion hook so all animations
 * consistently honor the user's OS accessibility preference.
 */
export function usePrefersReducedMotion() {
  return Boolean(useReducedMotion());
}
