import { type RefObject, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Tracks whether a section/element is near the viewport so infinite animations,
 * SVG waves, and marquees pause off-screen ("Nothing works when nobody is looking").
 */
export function useInViewport(
  ref: RefObject<HTMLElement | null>,
  rootMargin = '120px 0px'
): boolean {
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { rootMargin, threshold: 0.01 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin]);

  return inView;
}

/**
 * Timed architectural scroll reveals scoped strictly inside a section via gsap.context().
 * Uses declarative data-reveal attributes:
 *  - data-reveal="rule"          : blueprint line scaleX(0 -> 1)
 *  - data-reveal="heading"       : crisp upward heading rise
 *  - data-reveal="up"            : soft content block rise
 *  - data-reveal="clip"          : architectural image clip wipe
 *  - data-reveal="stagger-group" : staggers descendant [data-reveal-item] cards
 *
 * Strictly skips under prefers-reduced-motion so content always stays at its final static state.
 */
export function useArchitecturalReveal(sectionRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      root.querySelectorAll<HTMLElement>('[data-reveal="rule"]').forEach((el) => {
        gsap.fromTo(
          el,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });

      root.querySelectorAll<HTMLElement>('[data-reveal="heading"]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.78,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });

      root.querySelectorAll<HTMLElement>('[data-reveal="up"]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 89%',
              once: true,
            },
          }
        );
      });

      root.querySelectorAll<HTMLElement>('[data-reveal="clip"]').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(10% 0% 0% 0% round 1.25rem)', opacity: 0.35 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 1.25rem)',
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            clearProps: 'clipPath,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      root.querySelectorAll<HTMLElement>('[data-reveal="stagger-group"]').forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>('[data-reveal-item]');
        if (items.length === 0) return;
        gsap.fromTo(
          items,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: group,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [sectionRef]);
}

/**
 * Syncs mobile horizontal snap-scroll strips with React active state AND
 * maintains .more-start / .more-end scrollability hint fallback classes for browsers
 * without CSS scroll-driven animation-timeline: scroll(self inline).
 */
export function useHorizontalSnapSync(
  scrollerRef: RefObject<HTMLElement | null>,
  itemCount: number,
  onSyncIndex: (index: number) => void,
  maxBreakpointPx = 1279
) {
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller || itemCount <= 1 || typeof IntersectionObserver === 'undefined') return;

    const children = Array.from(scroller.children).filter(
      (n): n is HTMLElement => n instanceof HTMLElement
    );
    if (children.length === 0) return;

    // 1. Scrollability edge fallback classes when CSS scroll-driven animations are unsupported
    let edgeObserver: IntersectionObserver | null = null;
    const supportsScrollTimeline =
      typeof CSS !== 'undefined' && CSS.supports?.('animation-timeline', 'scroll()');

    if (!supportsScrollTimeline && children.length >= 2) {
      const first = children[0];
      const last = children[children.length - 1];
      edgeObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.target === first) {
              scroller.classList.toggle('more-start', entry.intersectionRatio < 0.98);
            } else if (entry.target === last) {
              scroller.classList.toggle('more-end', entry.intersectionRatio < 0.98);
            }
          }
        },
        { root: scroller, threshold: 0.98, rootMargin: '1px' }
      );
      edgeObserver.observe(first);
      edgeObserver.observe(last);
    }

    // 2. Sync active card index when horizontally swiping on mobile/tablet
    let isScrolling = false;
    let scrollEndTimer = 0;

    const pickCenteredCard = () => {
      if (window.innerWidth > maxBreakpointPx) return;
      if (scroller.scrollWidth <= scroller.clientWidth + 4) return;
      const scrollerRect = scroller.getBoundingClientRect();
      const center = scrollerRect.left + scrollerRect.width * 0.42;
      let bestIdx = 0;
      let bestDist = Infinity;
      for (let i = 0; i < children.length; i += 1) {
        const rect = children[i].getBoundingClientRect();
        const cardCenter = rect.left + rect.width * 0.5;
        const dist = Math.abs(cardCenter - center);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = i;
        }
      }
      onSyncIndex(bestIdx);
    };

    const onScroll = () => {
      if (window.innerWidth > maxBreakpointPx) return;
      isScrolling = true;
      window.clearTimeout(scrollEndTimer);
      scrollEndTimer = window.setTimeout(() => {
        if (isScrolling) {
          isScrolling = false;
          pickCenteredCard();
        }
      }, 90);
    };

    scroller.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.clearTimeout(scrollEndTimer);
      scroller.removeEventListener('scroll', onScroll);
      edgeObserver?.disconnect();
    };
  }, [scrollerRef, itemCount, onSyncIndex, maxBreakpointPx]);
}

/**
 * Desktop fine-pointer subtle magnetic pull + hover spotlight coordinates.
 * Completely inactive on touch devices and prefers-reduced-motion.
 */
export function useMagneticButton<T extends HTMLElement>(
  ref: RefObject<T | null>,
  strength = 5
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' });
    let rect: DOMRect | null = null;

    const onEnter = () => {
      rect = el.getBoundingClientRect();
    };

    const onMove = (e: PointerEvent) => {
      if (!rect) rect = el.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;
      xTo(relX * strength * 2);
      yTo(relY * strength * 2);
      el.style.setProperty('--mx', `${((relX + 0.5) * 100).toFixed(1)}%`);
      el.style.setProperty('--my', `${((relY + 0.5) * 100).toFixed(1)}%`);
    };

    const onLeave = () => {
      rect = null;
      xTo(0);
      yTo(0);
    };

    el.addEventListener('pointerenter', onEnter);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);

    return () => {
      el.removeEventListener('pointerenter', onEnter);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      gsap.set(el, { clearProps: 'x,y' });
    };
  }, [ref, strength]);
}
