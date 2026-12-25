import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight, MoveHorizontal, Pause, Play } from 'lucide-react';
import { buildWebpSrcSet, HERO_STAGES, STUDIO, TICKER_ITEMS } from '../../data/nas';
import { scrollToTarget } from '../../hooks/useLenis';
import { useMagneticButton } from '../../hooks/useMotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

const STAGE_TARGETS = [0, 0.5, 0.96] as const;

function pickHeroVideoSrc(): string | null {
  if (typeof window === 'undefined') return 'video/hero-architectural-reel.mp4';
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (conn?.saveData) return null;
  const isSmallScreen = window.matchMedia('(max-width: 767px)').matches;
  return isSmallScreen
    ? '/video/hero-architectural-reel-mobile.mp4'
    : '/video/hero-architectural-reel.mp4';
}

export function HeroSection() {
  const wrapperRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const rccLayerRef = useRef<HTMLDivElement>(null);
  const interiorLayerRef = useRef<HTMLDivElement>(null);
  const cadLayerRef = useRef<HTMLDivElement>(null);
  const scanLineRef = useRef<HTMLDivElement>(null);
  const scrollPctRef = useRef<HTMLSpanElement>(null);
  const primaryCtaRef = useRef<HTMLAnchorElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const stageIdxRef = useRef(0);
  const progressRef = useRef(0);
  const userPausedVideoRef = useRef(false);
  const heroInViewRef = useRef(true);
  const prefersReducedRef = useRef(false);

  const [stageIdx, setStageIdx] = useState(0);
  const [mobileScrubPct, setMobileScrubPct] = useState(0);
  const [heroInView, setHeroInView] = useState(true);
  // Defer video source selection until post-hydration client mount so SSR HTML
  // never mismatches mobile/desktop sources and the LCP hero image loads uncontested.
  const [videoSrc, setVideoSrc] = useState<string | null>(null);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [tickerPaused, setTickerPaused] = useState(false);

  useMagneticButton(primaryCtaRef, 5);

  const syncVideoPlayback = useCallback((progress: number) => {
    const v = videoRef.current;
    if (!v || !videoSrc) return;
    const shouldPlay =
      !prefersReducedRef.current &&
      !userPausedVideoRef.current &&
      heroInViewRef.current &&
      progress < 0.42;

    if (shouldPlay) {
      if (v.paused) {
        v.play()
          .then(() => setVideoPlaying(true))
          .catch(() => setVideoPlaying(false));
      }
    } else if (!v.paused) {
      v.pause();
      setVideoPlaying(false);
    }
  }, [videoSrc]);

  const applyStageVisuals = useCallback(
    (p: number, syncSlider = false) => {
      const clamped = Math.max(0, Math.min(1, p));
      progressRef.current = clamped;
      const rccWipe = Math.max(0, Math.min(1, (clamped - 0.08) / 0.36));
      const intWipe = Math.max(0, Math.min(1, (clamped - 0.56) / 0.36));
      const cadOpacity =
        clamped < 0.5 ? Math.sin(rccWipe * Math.PI) * 0.85 : Math.max(0, (1 - intWipe) * 0.4);

      if (rccLayerRef.current) {
        const rightInset = (1 - rccWipe) * 100;
        rccLayerRef.current.style.clipPath = `inset(0 ${rightInset.toFixed(2)}% 0 0)`;
      }
      if (interiorLayerRef.current) {
        const topInset = (1 - intWipe) * 100;
        interiorLayerRef.current.style.clipPath = `inset(${topInset.toFixed(2)}% 0 0 0)`;
      }
      if (cadLayerRef.current) {
        cadLayerRef.current.style.opacity = cadOpacity.toFixed(3);
      }
      if (scanLineRef.current) {
        const showScan = rccWipe > 0.02 && rccWipe < 0.98;
        scanLineRef.current.style.opacity = showScan ? '1' : '0';
        scanLineRef.current.style.transform = `translate3d(${(rccWipe * 100).toFixed(2)}vw, 0, 0)`;
      }
      if (scrollPctRef.current) {
        scrollPctRef.current.textContent = String(Math.round(clamped * 100)).padStart(2, '0');
      }
      if (syncSlider) {
        setMobileScrubPct(Math.round(clamped * 100));
      }

      const nextStage = clamped < 0.34 ? 0 : clamped < 0.72 ? 1 : 2;
      if (nextStage !== stageIdxRef.current) {
        stageIdxRef.current = nextStage;
        setStageIdx(nextStage);
      }

      syncVideoPlayback(clamped);
    },
    [syncVideoPlayback]
  );

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    prefersReducedRef.current = prefersReduced;

    if (prefersReduced) {
      setVideoSrc(null);
      setVideoPlaying(false);
      applyStageVisuals(0, true);
      return;
    }

    const chosenSrc = pickHeroVideoSrc();
    let idleId = 0;
    let delayTimer = 0;
    const attachVideo = () => {
      if (chosenSrc) setVideoSrc(chosenSrc);
    };
    // Let the hero LCP WebP paint cleanly before fetching background MP4 bytes
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof win.requestIdleCallback === 'function') {
      idleId = win.requestIdleCallback(attachVideo, { timeout: 600 });
    } else {
      delayTimer = window.setTimeout(attachVideo, 250);
    }

    const el = wrapperRef.current;
    if (!el) {
      return () => {
        if (idleId && typeof win.cancelIdleCallback === 'function') win.cancelIdleCallback(idleId);
        if (delayTimer) window.clearTimeout(delayTimer);
      };
    }

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        heroInViewRef.current = entry.isIntersecting;
        setHeroInView(entry.isIntersecting);
        syncVideoPlayback(progressRef.current);
      },
      { threshold: 0.02 }
    );
    io.observe(el);

    const mm = gsap.matchMedia();
    mm.add('(min-width: 768px)', () => {
      const trigger = ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: '+=160%',
        pin: true,
        scrub: 0.45,
        anticipatePin: 1,
        onUpdate: (self) => {
          applyStageVisuals(self.progress);
        },
      });
      triggerRef.current = trigger;
      return () => {
        if (triggerRef.current === trigger) triggerRef.current = null;
        trigger.kill();
      };
    });

    return () => {
      if (idleId && typeof win.cancelIdleCallback === 'function') win.cancelIdleCallback(idleId);
      if (delayTimer) window.clearTimeout(delayTimer);
      io.disconnect();
      mm.revert();
    };
  }, [applyStageVisuals, syncVideoPlayback]);

  useEffect(() => {
    if (!videoSrc || prefersReducedRef.current || userPausedVideoRef.current) return;
    if (heroInViewRef.current && progressRef.current < 0.42 && videoRef.current) {
      videoRef.current
        .play()
        .then(() => setVideoPlaying(true))
        .catch(() => setVideoPlaying(false));
    }
  }, [videoSrc]);

  const toggleVideo = () => {
    const v = videoRef.current;
    if (!v || !videoSrc) return;
    if (v.paused) {
      userPausedVideoRef.current = false;
      v.play()
        .then(() => setVideoPlaying(true))
        .catch(() => {});
    } else {
      userPausedVideoRef.current = true;
      v.pause();
      setVideoPlaying(false);
    }
  };

  const jumpToStage = (idx: number) => {
    const targetP = STAGE_TARGETS[idx] ?? 0;
    const trigger = triggerRef.current;
    if (trigger && trigger.end > trigger.start) {
      const targetY = trigger.start + (trigger.end - trigger.start) * targetP;
      scrollToTarget(targetY, { duration: 0.75 });
    } else {
      applyStageVisuals(targetP, true);
    }
  };

  const handleMobileScrub = (val: number) => {
    setMobileScrubPct(val);
    applyStageVisuals(val / 100, false);
  };

  const activeStage = HERO_STAGES[stageIdx];

  return (
    <section
      id="home"
      ref={wrapperRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-nas-midnight text-white flex flex-col justify-between pb-[calc(4.25rem+env(safe-area-inset-bottom))] md:pb-0"
    >
      {/* Full-Viewport 100lvh Media Backdrop Stack (prevents white gap when mobile address bar collapses) */}
      <div className="absolute inset-x-0 top-0 h-[100lvh] min-h-full z-0 pointer-events-none">
        {/* Layer 1 (Base LCP + Live Architectural Motion Video) */}
        <div className="absolute inset-0 z-0">
          <img
            src="/img/hero-villa.webp"
            srcSet={buildWebpSrcSet('/img/hero-villa.webp')}
            sizes="100vw"
            alt="Contemporary Chennai coastal luxury villa designed and engineered by NAS Design & Construction"
            width={1376}
            height={768}
            fetchPriority="high"
            className="w-full h-full object-cover object-center"
          />
          {videoSrc && (
            <video
              ref={videoRef}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              width={1280}
              height={720}
              poster="/img/hero-villa.webp"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover object-center"
            >
              <source src={videoSrc} type="video/mp4" />
            </video>
          )}
        </div>

        {/* Layer 2 (Scroll / Mobile Scrub X-Ray Reveal): Exposed Fair-Faced RCC Concrete Frame */}
        <div
          ref={rccLayerRef}
          className="absolute inset-0 z-[1] will-change-[clip-path]"
          style={{ clipPath: 'inset(0 100% 0 0)' }}
        >
          <img
            src="/img/rcc-structure.webp"
            srcSet={buildWebpSrcSet('/img/rcc-structure.webp')}
            sizes="100vw"
            alt="Precision cantilevered RCC concrete structure engineered by NAS Design & Construction"
            width={1376}
            height={768}
            fetchPriority="low"
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Layer 3 (Final Reveal): Double-Height Daylight Interior */}
        <div
          ref={interiorLayerRef}
          className="absolute inset-0 z-[2] will-change-[clip-path]"
          style={{ clipPath: 'inset(100% 0 0 0)' }}
        >
          <img
            src="/img/interior-daylight.webp"
            srcSet={buildWebpSrcSet('/img/interior-daylight.webp')}
            sizes="100vw"
            alt="Double-height naturally ventilated Adyar Chennai living hall opening onto a tropical garden by NAS Design & Construction"
            width={1376}
            height={768}
            fetchPriority="low"
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Architectural CAD Blueprint Overlay */}
        <div
          ref={cadLayerRef}
          className="absolute inset-0 z-[3] blueprint-grid-dark transition-opacity duration-200"
          style={{ opacity: 0 }}
          aria-hidden="true"
        >
          <svg viewBox="0 0 1440 900" className="w-full h-full opacity-55" preserveAspectRatio="none">
            <line x1="220" y1="0" x2="220" y2="900" stroke="#FDA502" strokeWidth="1" strokeDasharray="6 8" />
            <line x1="720" y1="0" x2="720" y2="900" stroke="#FDA502" strokeWidth="1" strokeDasharray="6 8" />
            <line x1="1220" y1="0" x2="1220" y2="900" stroke="#FDA502" strokeWidth="1" strokeDasharray="6 8" />
            <line x1="0" y1="240" x2="1440" y2="240" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
            <line x1="0" y1="680" x2="1440" y2="680" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
            <circle cx="220" cy="240" r="6" fill="#FDA502" />
            <circle cx="720" cy="240" r="6" fill="#FDA502" />
            <circle cx="1220" cy="240" r="6" fill="#FDA502" />
            <circle cx="220" cy="680" r="6" fill="#FDA502" />
            <circle cx="1220" cy="680" r="6" fill="#FDA502" />
          </svg>
        </div>

        {/* Glowing Amber Laser Scanline Tracking the X-Ray Sweep */}
        <div
          ref={scanLineRef}
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-0 w-[2px] z-[4] bg-nas-amber shadow-[0_0_24px_4px_rgba(253,165,2,0.85)] opacity-0 will-change-transform"
        />

        {/* Deep Architectural Gradient Scrim for Contrast */}
        <div
          className="absolute inset-0 z-[5]"
          style={{
            background:
              'linear-gradient(110deg, rgba(7, 22, 46, 0.86) 0%, rgba(0, 44, 98, 0.54) 48%, rgba(7, 22, 46, 0.72) 100%)',
          }}
        />
      </div>

      {/* Corner CAD Reticles */}
      <div className="hidden md:block absolute top-24 left-8 w-7 h-7 border-t-2 border-l-2 border-nas-amber/75 z-10 pointer-events-none" />
      <div className="hidden md:block absolute top-24 right-8 w-7 h-7 border-t-2 border-r-2 border-nas-amber/75 z-10 pointer-events-none" />

      {/* Main Hero Editorial Stage (fits comfortably inside 100svh) */}
      <div className="nas-hero-stage relative z-10 flex-1 flex items-center pt-22 sm:pt-28 pb-6 sm:pb-12 px-4 sm:px-8">
        <div className="mx-auto max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-end">
          <div className="lg:col-span-8">
            {/* Permanent keyword-anchored semantic H1 so SEO/GEO/AEO see a stable primary heading */}
            <h1 className="nas-hero-title font-display text-[2.35rem] sm:text-6xl lg:text-[4.5rem] font-extrabold tracking-[-0.03em] leading-[1.02] text-white">
              From Concepts To{' '}
              <span className="font-serif italic font-normal text-nas-amber tracking-normal">
                Concrete.
              </span>
              <span className="block mt-2.5 sm:mt-3 font-mono text-[10px] sm:text-xs font-bold uppercase tracking-[0.14em] sm:tracking-[0.18em] text-nas-amber/95 leading-relaxed">
                Architecture &amp; Turnkey Civil Construction · Nungambakkam, Chennai
              </span>
            </h1>

            <div
              key={`stage-copy-${stageIdx}`}
              className="nas-stage-enter mt-4 sm:mt-6"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-nas-midnight/75 border border-nas-amber/45 backdrop-blur-md shadow-lg">
                <span className="w-2 h-2 rounded-full bg-nas-amber shrink-0" />
                <span className="font-mono text-[9.5px] sm:text-[11px] font-bold uppercase tracking-[0.11em] sm:tracking-[0.18em] text-nas-amber whitespace-nowrap">
                  {activeStage.kicker}
                </span>
              </div>

              {stageIdx > 0 && (
                <p className="mt-3 font-display text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                  {activeStage.headline}{' '}
                  <span className="font-serif italic font-normal text-nas-amber tracking-normal">
                    {activeStage.serifWord}
                  </span>
                  {activeStage.tail ? ` ${activeStage.tail}` : ''}
                </p>
              )}

              <p className="mt-3 sm:mt-4 text-sm sm:text-lg lg:text-xl text-slate-200 max-w-2xl leading-relaxed font-normal">
                {activeStage.sub}
              </p>
            </div>

            {/* Primary CTAs */}
            <div className="mt-5 sm:mt-8 flex flex-wrap items-center gap-3">
              <a
                ref={primaryCtaRef}
                href="#contact"
                className="nas-cta-sheen inline-flex items-center gap-2.5 bg-nas-amber hover:bg-nas-amber-hover text-nas-navy px-6 sm:px-7 py-3 sm:py-3.5 rounded-full font-display text-sm sm:text-base font-extrabold tracking-tight shadow-[0_14px_34px_rgba(253,165,2,0.34)] transition-colors"
              >
                <span className="relative z-10">Book Studio Feasibility Review</span>
                <ArrowUpRight className="relative z-10 w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#work"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/18 text-white border border-white/30 hover:border-nas-amber px-5 sm:px-6 py-3 sm:py-3.5 rounded-full font-display text-sm sm:text-base font-bold backdrop-blur-md transition-all"
              >
                <span>Explore Architecture</span>
              </a>
            </div>

            {/* Mobile-Native Interactive X-Ray Scrub Slider (visible below md where desktop pin is disabled) */}
            <div className="mt-4 md:hidden rounded-2xl bg-nas-midnight/70 border border-white/18 backdrop-blur-md p-3">
              <div className="flex items-center justify-between gap-2 mb-2">
                <label
                  htmlFor="mobile-xray-scrubber"
                  className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-nas-amber"
                >
                  <MoveHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Slide to Peel Architectural X-Ray</span>
                </label>
                <span className="font-mono text-[10px] font-bold text-slate-200">
                  {String(mobileScrubPct).padStart(2, '0')}%
                </span>
              </div>
              <input
                id="mobile-xray-scrubber"
                type="range"
                min={0}
                max={100}
                value={mobileScrubPct}
                onChange={(e) => handleMobileScrub(Number(e.target.value))}
                aria-label="Scrub architectural X-Ray layers from exterior villa to RCC frame to daylight interior"
                className="w-full h-2 accent-[#FDA502] bg-white/20 rounded-full cursor-pointer"
              />
            </div>

            {/* Interactive 3-Stage Switcher + Video Playback Control */}
            <div className="mt-4 md:mt-8 flex flex-wrap items-center gap-2">
              {[
                { idx: 0, label: '01 Motion Reel' },
                { idx: 1, label: '02 RCC X-Ray' },
                { idx: 2, label: '03 Interior Flow' },
              ].map((tab) => {
                const isActive = stageIdx === tab.idx;
                return (
                  <button
                    key={tab.idx}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => jumpToStage(tab.idx)}
                    className={`min-h-[38px] px-3.5 py-1.5 rounded-full font-mono text-[11px] font-bold tracking-wider uppercase border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-white text-nas-navy border-white shadow-md'
                        : 'bg-nas-midnight/60 text-slate-300 border-white/20 hover:border-nas-amber/70 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}

              {stageIdx === 0 && videoSrc && (
                <button
                  type="button"
                  onClick={toggleVideo}
                  aria-label={videoPlaying ? 'Pause hero video' : 'Play hero video'}
                  className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-nas-midnight/70 border border-white/20 hover:border-nas-amber text-slate-200 font-mono text-[11px] font-bold uppercase tracking-wider cursor-pointer"
                >
                  {videoPlaying ? (
                    <>
                      <Pause className="w-3 h-3 text-nas-amber" aria-hidden="true" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3 h-3 text-nas-amber" aria-hidden="true" />
                      <span>Play</span>
                    </>
                  )}
                </button>
              )}

              <span className="hidden md:inline-flex items-center gap-1.5 ml-1 font-mono text-[11px] text-slate-300">
                <ArrowDown className="w-3.5 h-3.5 text-nas-amber" aria-hidden="true" />
                <span>
                  Scroll (<span ref={scrollPctRef}>00</span>%)
                </span>
              </span>
            </div>
          </div>

          {/* Right Floating Architectural Glass Telemetry Cards (tablet/desktop so mobile stays crisp above the fold) */}
          <div className="hidden sm:flex lg:col-span-4 flex-row lg:flex-col gap-3 sm:gap-4 justify-start lg:items-end">
            <div className="flex-1 lg:flex-none lg:w-64 rounded-2xl bg-nas-midnight/65 border border-white/18 backdrop-blur-md p-4 sm:p-5 shadow-xl">
              <div
                key={`badge-${stageIdx}`}
                className="nas-stage-enter font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-nas-amber"
              >
                {activeStage.badge}
              </div>
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-1">
                B.Arch + B.Tech
              </div>
              <div className="text-xs text-slate-300 mt-1">
                Architecture &amp; Civil Engineering unified in one Chennai studio.
              </div>
            </div>

            <div className="flex-1 lg:flex-none lg:w-64 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md p-4 sm:p-5 shadow-xl">
              <div className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-slate-300">
                STUDIO COORDINATE
              </div>
              <div
                key={`metric-${stageIdx}`}
                className="nas-stage-enter font-mono text-sm sm:text-base font-bold text-nas-amber mt-1.5"
              >
                {activeStage.metric}
              </div>
              <div className="text-xs text-slate-200 mt-1">
                Nungambakkam · {STUDIO.phoneDisplay}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Live Credibility Ticker (seamless 50% loop + off-screen auto-pause + WCAG 2.2.2 control) */}
      <div className="relative z-10 border-t border-white/15 bg-nas-navy/95 backdrop-blur-md">
        <div className="flex items-center">
          <div className="flex-1 overflow-hidden py-3">
            <div
              className={`flex w-max items-center animate-nas-marquee ${
                tickerPaused || !heroInView ? 'marquee-paused' : ''
              }`}
            >
              {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
                <div key={i} className="flex items-center gap-3 pr-10 whitespace-nowrap text-xs">
                  <span className="font-mono font-bold text-nas-amber tracking-wider">
                    ◆ {item.label}
                  </span>
                  <span className="text-slate-200 font-medium">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setTickerPaused((p) => !p)}
            aria-label={tickerPaused ? 'Play ticker' : 'Pause ticker'}
            className="shrink-0 h-full px-3.5 py-3 border-l border-white/15 bg-nas-midnight/80 hover:bg-nas-amber hover:text-nas-navy text-slate-200 transition-colors flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider cursor-pointer"
          >
            {tickerPaused ? (
              <>
                <Play className="w-3 h-3" aria-hidden="true" />
                <span className="hidden sm:inline">Play</span>
              </>
            ) : (
              <>
                <Pause className="w-3 h-3" aria-hidden="true" />
                <span className="hidden sm:inline">Pause</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
