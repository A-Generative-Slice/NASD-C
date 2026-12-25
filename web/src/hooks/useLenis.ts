import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

let activeLenis: Lenis | null = null;
let scrollLockCount = 0;
let savedPaddingRight = '';

export function lockScroll() {
  scrollLockCount += 1;
  if (scrollLockCount === 1) {
    activeLenis?.stop();
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    savedPaddingRight = document.documentElement.style.paddingRight;
    if (scrollbarWidth > 0) {
      document.documentElement.style.paddingRight = `${scrollbarWidth}px`;
    }
    document.documentElement.style.overflow = 'hidden';
  }
}

export function unlockScroll() {
  if (scrollLockCount === 0) return;
  scrollLockCount -= 1;
  if (scrollLockCount === 0) {
    document.documentElement.style.overflow = '';
    document.documentElement.style.paddingRight = savedPaddingRight;
    savedPaddingRight = '';
    activeLenis?.start();
  }
}

export function scrollToTarget(
  target: HTMLElement | number,
  options?: { offset?: number; duration?: number; immediate?: boolean }
) {
  const offset = options?.offset ?? 0;

  if (activeLenis) {
    activeLenis.scrollTo(target, {
      offset,
      duration: options?.immediate ? 0 : (options?.duration ?? 0.9),
      immediate: options?.immediate ?? false,
    });
    return;
  }

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const behavior: ScrollBehavior = options?.immediate || prefersReduced ? 'auto' : 'smooth';

  if (typeof target === 'number') {
    window.scrollTo({ top: Math.max(0, target + offset), behavior });
  } else {
    const top = target.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top: Math.max(0, top), behavior });
  }
}

function isTouchPrimaryDevice(): boolean {
  if (typeof window === 'undefined') return false;
  const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
  const noHover = window.matchMedia('(hover: none)').matches;
  return coarsePointer && noHover;
}

export function useLenis() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const touchPrimary = isTouchPrimaryDevice();

    // Handle smooth anchor jumps consistently on both desktop (Lenis) and mobile (native smooth)
    const onAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!target) return;
      const hash = target.getAttribute('href');
      if (!hash || hash === '#') return;
      const dest = document.querySelector<HTMLElement>(hash);
      if (!dest) return;

      e.preventDefault();
      const isTopOrSkip = hash === '#home' || hash === '#main-content';
      const offset = isTopOrSkip ? 0 : -84;
      scrollToTarget(dest, {
        offset,
        duration: hash === '#main-content' ? 0.35 : 0.95,
        immediate: prefersReduced,
      });

      if (window.location.hash !== hash) {
        window.history.replaceState(null, '', hash);
      }

      if (e.detail === 0 || hash === '#main-content') {
        if (!dest.hasAttribute('tabindex')) {
          dest.setAttribute('tabindex', '-1');
        }
        dest.focus({ preventScroll: true });
      }
    };
    document.addEventListener('click', onAnchorClick);

    // Keep native OS touch momentum scrolling on phones/tablets; run Lenis only for mouse wheel / trackpad
    if (prefersReduced || touchPrimary) {
      ScrollTrigger.refresh();
      return () => {
        document.removeEventListener('click', onAnchorClick);
      };
    }

    let cancelled = false;
    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;
    let fallbackTimer = 0;

    // Defer Lenis until webfonts finish loading to avoid CLS & ScrollTrigger offset drift
    const startLenis = () => {
      if (cancelled || lenis) return;
      if (fallbackTimer) {
        window.clearTimeout(fallbackTimer);
        fallbackTimer = 0;
      }

      lenis = new Lenis({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        syncTouch: false,
      });
      activeLenis = lenis;
      if (scrollLockCount > 0) lenis.stop();

      lenis.on('scroll', ScrollTrigger.update);

      tick = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      ScrollTrigger.refresh();
    };

    if (document.fonts && typeof document.fonts.ready?.then === 'function') {
      document.fonts.ready.then(startLenis).catch(startLenis);
      fallbackTimer = window.setTimeout(startLenis, 1500);
    } else {
      startLenis();
    }

    return () => {
      cancelled = true;
      if (fallbackTimer) window.clearTimeout(fallbackTimer);
      document.removeEventListener('click', onAnchorClick);
      if (tick) gsap.ticker.remove(tick);
      if (lenis) {
        lenis.destroy();
        if (activeLenis === lenis) activeLenis = null;
      }
    };
  }, []);
}
