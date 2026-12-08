import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function Preloader() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) return;
    let raf = 0;
    const start = performance.now();
    const duration = 900;

    const step = (now: number) => {
      const pct = Math.min(100, Math.round(((now - start) / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(step);
      } else {
        setTimeout(() => setVisible(false), 180);
      }
    };
    raf = requestAnimationFrame(step);

    return () => cancelAnimationFrame(raf);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -18 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-nas-midnight blueprint-grid-dark text-white px-6"
          aria-hidden="true"
        >
          {/* Architectural Cantilever Elevation Line Drawing */}
          <svg
            viewBox="0 0 280 120"
            className="w-60 sm:w-72 h-auto mb-6"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <motion.path
              d="M22 96 H258 M44 96 V50 H164 V96 M86 50 V26 H232 V62 H164 M114 96 V64 H142 V96 M182 62 V96 M218 62 V96"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0.4 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.85, ease: 'easeInOut' }}
            />
            <motion.path
              d="M84 26 H234 M44 50 H166"
              stroke="#FDA502"
              strokeWidth="3"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.75, delay: 0.15, ease: 'easeOut' }}
            />
            <circle cx="86" cy="26" r="3" fill="#FDA502" />
            <circle cx="232" cy="26" r="3" fill="#FDA502" />
          </svg>

          <div className="flex items-center gap-3 mb-5">
            <span className="w-9 h-9 rounded-lg bg-white p-1 flex items-center justify-center shadow-lg">
              <img src="assets/nas-logo-mark.png" alt="" className="w-full h-full object-contain" />
            </span>
            <div className="text-left">
              <div className="font-display font-extrabold text-sm tracking-[0.12em] uppercase text-white">
                NAS Design &amp; Construction
              </div>
              <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-nas-amber">
                From Concepts to Concrete
              </div>
            </div>
          </div>

          <div className="w-56 h-[2px] bg-white/15 rounded-full overflow-hidden">
            <div
              className="h-full bg-nas-amber transition-all duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-2.5 font-mono text-[11px] tracking-[0.2em] text-slate-400">
            CALIBRATING STUDIO // {String(progress).padStart(3, '0')}%
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
