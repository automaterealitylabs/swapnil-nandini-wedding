import Lenis from 'lenis';

let activeLenis = null;

function easeOutQuart(t) {
  return 1 - Math.pow(1 - t, 4);
}

/**
 * Initializes luxury inertia wheel/trackpad scrolling via Lenis while
 * preserving 100% native touch scrolling on mobile devices (syncTouch: false).
 */
export function initSmoothScroll(prefersReducedMotion) {
  if (typeof window === 'undefined' || prefersReducedMotion) {
    return () => {};
  }

  const lenis = new Lenis({
    lerp: 0.085,
    smoothWheel: true,
    wheelMultiplier: 0.92,
    syncTouch: false,
    easing: easeOutQuart,
  });

  activeLenis = lenis;
  let rafId = 0;

  const raf = (time) => {
    lenis.raf(time);
    rafId = window.requestAnimationFrame(raf);
  };

  rafId = window.requestAnimationFrame(raf);

  return () => {
    window.cancelAnimationFrame(rafId);
    if (activeLenis === lenis) {
      activeLenis = null;
    }
    lenis.destroy();
  };
}

export function smoothScrollToId(id, prefersReducedMotion = false) {
  const target = document.getElementById(id);
  if (!target) return;

  if (activeLenis && !prefersReducedMotion) {
    activeLenis.scrollTo(target, {
      duration: 1.35,
      easing: easeOutQuart,
    });
    return;
  }

  target.scrollIntoView({
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
    block: 'start',
  });
}

export function smoothScrollToTop(prefersReducedMotion = false) {
  if (activeLenis && !prefersReducedMotion) {
    activeLenis.scrollTo(0, {
      duration: 1.5,
      easing: easeOutQuart,
    });
    return;
  }

  window.scrollTo({
    top: 0,
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
  });
}
