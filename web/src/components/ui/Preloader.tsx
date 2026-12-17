import { useEffect, useRef, useState } from 'react';
import { lockScroll, unlockScroll } from '../../hooks/useLenis';

const PRELOADER_SESSION_KEY = 'nas_preloader_seen';

function shouldShowPreloader(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;

  // Skip preloader for deep-link traffic (?ref=, ?kw=, ?campaign=, or section hashes)
  const params = new URLSearchParams(window.location.search);
  if (params.has('ref') || params.has('kw') || params.has('campaign')) return false;
  if (window.location.hash && window.location.hash !== '#home') return false;

  try {
    if (window.sessionStorage.getItem(PRELOADER_SESSION_KEY) === '1') return false;
  } catch {
    // Ignore storage access restrictions
  }
  return true;
}

export function Preloader() {
  const [mounted, setMounted] = useState(shouldShowPreloader);
  const [exiting, setExiting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [dockTransform, setDockTransform] = useState<string | null>(null);
  const logoBadgeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!mounted) return;

    lockScroll();
    try {
      window.sessionStorage.setItem(PRELOADER_SESSION_KEY, '1');
    } catch {
      // Ignore storage access restrictions
    }

    let raf = 0;
    let exitTimer = 0;
    let unmountTimer = 0;
    const start = performance.now();
    const duration = 520;

    const triggerDockExit = () => {
      const badgeEl = logoBadgeRef.current;
      const targetEl = document.getElementById('nas-nav-logo');
      if (badgeEl && targetEl) {
        const from = badgeEl.getBoundingClientRect();
        const to = targetEl.getBoundingClientRect();
        if (to.width > 0 && from.width > 0) {
          const dx = to.left + to.width / 2 - (from.left + from.width / 2);
          const dy = to.top + to.height / 2 - (from.top + from.height / 2);
          const scale = to.width / from.width;
          setDockTransform(`translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`);
        }
      }
      setExiting(true);
      unmountTimer = window.setTimeout(() => setMounted(false), 420);
    };

    const step = (now: number) => {
      const pct = Math.min(100, Math.round(((now - start) / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(step);
      } else {
        exitTimer = window.setTimeout(triggerDockExit, 70);
      }
    };
    raf = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(exitTimer);
      window.clearTimeout(unmountTimer);
      unlockScroll();
    };
  }, [mounted]);

  if (!mounted) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 pointer-events-none"
      aria-hidden="true"
    >
      {/* Drafting Sheet Backdrop (fades cleanly while the logo docks into the navbar) */}
      <div
        className={`absolute inset-0 bg-nas-midnight blueprint-grid-dark transition-opacity duration-400 ease-out ${
          exiting ? 'opacity-0' : 'opacity-100 pointer-events-auto'
        }`}
      >
        {/* Architectural Sheet Corner Reticles */}
        <div className="absolute top-6 left-6 w-7 h-7 border-t-2 border-l-2 border-nas-amber/60" />
        <div className="absolute top-6 right-6 w-7 h-7 border-t-2 border-r-2 border-nas-amber/60" />
        <div className="absolute bottom-6 left-6 w-7 h-7 border-b-2 border-l-2 border-nas-amber/60" />
        <div className="absolute bottom-6 right-6 w-7 h-7 border-b-2 border-r-2 border-nas-amber/60" />

        <div className="hidden sm:flex absolute top-7 left-16 right-16 justify-between font-mono text-[10px] tracking-[0.2em] uppercase text-slate-400">
          <span>SHEET 00 // ELEVATION CALIBRATION</span>
          <span>13.06°N · 80.24°E · NUNGAMBAKKAM, CHENNAI</span>
        </div>
      </div>

      {/* Elevation Line Drawing */}
      <div
        className={`relative z-10 flex flex-col items-center transition-[opacity,transform] duration-300 ease-out ${
          exiting ? 'opacity-0 -translate-y-3' : 'opacity-100 translate-y-0'
        }`}
      >
        <svg
          viewBox="0 0 280 120"
          className="w-60 sm:w-72 h-auto mb-6"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M22 96 H258 M44 96 V50 H164 V96 M86 50 V26 H232 V62 H164 M114 96 V64 H142 V96 M182 62 V96 M218 62 V96"
            pathLength={1}
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="nas-preloader-stroke"
          />
          <path
            d="M84 26 H234 M44 50 H166"
            pathLength={1}
            stroke="#FDA502"
            strokeWidth="3"
            strokeLinecap="round"
            className="nas-preloader-stroke nas-preloader-stroke-accent"
          />
          <circle cx="86" cy="26" r="3" fill="#FDA502" />
          <circle cx="232" cy="26" r="3" fill="#FDA502" />
        </svg>
      </div>

      {/* Brand Lockup — Logo Mark FLIP-Docks into Navbar Slot on Exit */}
      <div className="relative z-20 flex items-center gap-3 mb-5">
        <span
          ref={logoBadgeRef}
          style={{
            transform: dockTransform ?? 'translate3d(0, 0, 0) scale(1)',
            transition: 'transform 0.42s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.2s ease 0.24s',
            opacity: exiting ? 0.15 : 1,
          }}
          className="w-10 h-10 rounded-xl bg-white p-1.5 flex items-center justify-center shadow-lg will-change-transform"
        >
          <img src="assets/nas-logo-mark.png" alt="" className="w-full h-full object-contain" />
        </span>
        <div
          className={`text-left transition-opacity duration-250 ${
            exiting ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <div className="font-display font-extrabold text-sm tracking-[0.12em] uppercase text-white">
            NAS Design &amp; Construction
          </div>
          <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-nas-amber">
            From Concepts to Concrete
          </div>
        </div>
      </div>

      {/* Progress Bar & Readout */}
      <div
        className={`relative z-10 flex flex-col items-center transition-opacity duration-250 ${
          exiting ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="w-56 h-[2px] bg-white/15 rounded-full overflow-hidden">
          <div
            className="h-full bg-nas-amber origin-left transition-transform duration-75"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>
        <div className="mt-2.5 font-mono text-[11px] tracking-[0.2em] text-slate-400">
          CALIBRATING STUDIO // {String(progress).padStart(3, '0')}%
        </div>
      </div>
    </div>
  );
}
