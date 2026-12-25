import { useEffect, useState } from 'react';

const PRELOADER_SESSION_KEY = 'nas_preloader_seen';

/**
 * Non-blocking top-edge architectural calibration sweep.
 * Renders null during SSR and never obscures the hero LCP image or <h1> on cold
 * loads, preserving instant first paint and zero hydration mismatch while keeping
 * a subtle NAS drafting-line arrival cue on first session visit.
 */
export function Preloader() {
  const [visible, setVisible] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const params = new URLSearchParams(window.location.search);
    if (params.has('ref') || params.has('kw') || params.has('campaign')) return;
    if (window.location.hash && window.location.hash !== '#home') return;

    try {
      if (window.sessionStorage.getItem(PRELOADER_SESSION_KEY) === '1') return;
      window.sessionStorage.setItem(PRELOADER_SESSION_KEY, '1');
    } catch {
      // Ignore storage access restrictions
    }

    setVisible(true);
    const start = performance.now();
    const duration = 520;
    let raf = 0;
    let fadeTimer = 0;
    let unmountTimer = 0;

    const tick = (now: number) => {
      const pct = Math.min(1, (now - start) / duration);
      setProgress(pct);
      if (pct < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        fadeTimer = window.setTimeout(() => setExiting(true), 80);
        unmountTimer = window.setTimeout(() => setVisible(false), 380);
      }
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(unmountTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed top-0 left-0 right-0 z-[100] pointer-events-none transition-opacity duration-300 ${
        exiting ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="h-[3px] w-full bg-nas-midnight/30">
        <div
          className="h-full w-full origin-left bg-gradient-to-r from-nas-navy via-nas-amber to-nas-amber"
          style={{ transform: `scaleX(${progress.toFixed(4)})` }}
        />
      </div>
    </div>
  );
}
