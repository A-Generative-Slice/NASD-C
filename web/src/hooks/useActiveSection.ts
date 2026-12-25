import { useEffect, useRef, useState } from 'react';

export const SECTION_IDS = [
  'home',
  'manifesto',
  'disciplines',
  'spatial-audit',
  'work',
  'process',
  'leadership',
  'faq',
  'contact',
] as const;

export type SectionId = (typeof SECTION_IDS)[number];

export interface ActiveSectionState {
  activeId: SectionId;
  scrolled: boolean;
  navHidden: boolean;
  scrollProgress: number;
}

/**
 * Zero-reflow scrollspy + compact header direction tracker.
 * Pre-measures section offsets once and refreshes only on ResizeObserver/load,
 * eliminating per-scroll-frame getBoundingClientRect() layout thrashing.
 */
export function useActiveSection(): ActiveSectionState {
  const [activeId, setActiveId] = useState<SectionId>('home');
  const [scrolled, setScrolled] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const offsetsRef = useRef<{ id: SectionId; top: number }[]>([]);
  const maxScrollRef = useRef(1);
  const lastYRef = useRef(0);
  const rafRef = useRef(0);

  useEffect(() => {
    const measureSections = () => {
      const y = window.scrollY;
      const list: { id: SectionId; top: number }[] = [];
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el) {
          list.push({ id, top: el.getBoundingClientRect().top + y });
        }
      }
      list.sort((a, b) => a.top - b.top);
      offsetsRef.current = list;
      maxScrollRef.current = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
    };

    const computeState = () => {
      rafRef.current = 0;
      const y = window.scrollY;
      const maxS = maxScrollRef.current;

      setScrolled((prev) => {
        const next = y > 40;
        return prev === next ? prev : next;
      });

      const delta = y - lastYRef.current;
      lastYRef.current = y;
      if (y <= 180) {
        setNavHidden((prev) => (prev ? false : prev));
      } else if (delta > 8) {
        setNavHidden((prev) => (prev ? prev : true));
      } else if (delta < -6) {
        setNavHidden((prev) => (prev ? false : prev));
      }

      const nextPct = Math.max(0, Math.min(1, y / maxS));
      setScrollProgress((prev) => (Math.abs(prev - nextPct) > 0.002 ? nextPct : prev));

      if (y >= maxS - 64) {
        setActiveId((prev) => (prev === 'contact' ? prev : 'contact'));
        return;
      }

      const probe = y + 200;
      let current: SectionId = 'home';
      const offsets = offsetsRef.current;
      for (let i = 0; i < offsets.length; i += 1) {
        if (offsets[i].top <= probe) {
          current = offsets[i].id;
        }
      }
      setActiveId((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (!rafRef.current) {
        rafRef.current = window.requestAnimationFrame(computeState);
      }
    };

    measureSections();
    computeState();

    // Re-measure after GSAP ScrollTrigger pin spacers settle and on document resize
    const settleTimer = window.setTimeout(() => {
      measureSections();
      computeState();
    }, 350);

    const ro = new ResizeObserver(() => {
      measureSections();
      computeState();
    });
    ro.observe(document.documentElement);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measureSections, { passive: true });

    return () => {
      window.clearTimeout(settleTimer);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measureSections);
    };
  }, []);

  return { activeId, scrolled, navHidden, scrollProgress };
}
