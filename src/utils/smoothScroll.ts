let activeRafId: number | null = null;
let cancelActiveListeners: (() => void) | null = null;

const CANCEL_KEYS = new Set([
  'ArrowUp',
  'ArrowDown',
  'PageUp',
  'PageDown',
  'Home',
  'End',
  ' ',
]);

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function getStickyHeaderOffset(): number {
  const header = document.querySelector('header');
  if (!header) return 72;
  return Math.ceil(header.getBoundingClientRect().height) + 8;
}

export function cancelSmoothScroll(): void {
  if (activeRafId !== null) {
    window.cancelAnimationFrame(activeRafId);
    activeRafId = null;
  }
  if (cancelActiveListeners) {
    cancelActiveListeners();
    cancelActiveListeners = null;
  }
}

export function smoothScrollToY(targetY: number): void {
  cancelSmoothScroll();

  const maxScroll = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight
  );
  const destination = Math.min(Math.max(0, Math.round(targetY)), maxScroll);
  const startY = window.scrollY;
  const distance = destination - startY;

  if (Math.abs(distance) < 2) return;

  if (prefersReducedMotion()) {
    window.scrollTo({ top: destination, behavior: 'auto' });
    return;
  }

  // Scale duration proportionally so short hops stay snappy and long jumps feel graceful
  const duration = Math.min(900, Math.max(420, Math.abs(distance) * 0.4));
  const startTime = performance.now();

  const onUserInterrupt = () => cancelSmoothScroll();
  const onKeyInterrupt = (event: KeyboardEvent) => {
    if (CANCEL_KEYS.has(event.key)) {
      cancelSmoothScroll();
    }
  };

  window.addEventListener('wheel', onUserInterrupt, { passive: true });
  window.addEventListener('touchstart', onUserInterrupt, { passive: true });
  window.addEventListener('pointerdown', onUserInterrupt, { passive: true });
  window.addEventListener('keydown', onKeyInterrupt, { passive: true });

  cancelActiveListeners = () => {
    window.removeEventListener('wheel', onUserInterrupt);
    window.removeEventListener('touchstart', onUserInterrupt);
    window.removeEventListener('pointerdown', onUserInterrupt);
    window.removeEventListener('keydown', onKeyInterrupt);
  };

  const step = (now: number) => {
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / duration);
    const eased = easeInOutCubic(progress);
    const nextY = startY + distance * eased;

    // Bypass CSS scroll-behavior during JS easing frames to avoid double-smoothing
    window.scrollTo({ top: nextY, behavior: 'instant' });

    if (progress < 1) {
      activeRafId = window.requestAnimationFrame(step);
    } else {
      window.scrollTo({ top: destination, behavior: 'instant' });
      cancelSmoothScroll();
    }
  };

  activeRafId = window.requestAnimationFrame(step);
}

export function smoothScrollToTop(): void {
  smoothScrollToY(0);
}

export function smoothScrollToSection(sectionId: string): void {
  if (sectionId === 'home') {
    smoothScrollToY(0);
    return;
  }
  const el = document.getElementById(sectionId);
  if (!el) return;

  const offset = getStickyHeaderOffset();
  const targetY = el.getBoundingClientRect().top + window.scrollY - offset;
  smoothScrollToY(targetY);
}
