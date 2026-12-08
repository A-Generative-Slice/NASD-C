import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight, Pause, Play } from 'lucide-react';
import { HERO_STAGES, STUDIO, TICKER_ITEMS } from '../../data/nas';

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const wrapperRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const rccLayerRef = useRef<HTMLDivElement>(null);
  const interiorLayerRef = useRef<HTMLDivElement>(null);
  const cadLayerRef = useRef<HTMLDivElement>(null);
  const scanLineRef = useRef<HTMLDivElement>(null);
  const [stageIdx, setStageIdx] = useState(0);
  const [scrollPct, setScrollPct] = useState(0);
  const [videoPlaying, setVideoPlaying] = useState(true);
  const [tickerPaused, setTickerPaused] = useState(false);

  const applyStageVisuals = (p: number) => {
    const rccWipe = Math.max(0, Math.min(1, (p - 0.08) / 0.36));
    const intWipe = Math.max(0, Math.min(1, (p - 0.56) / 0.36));
    const cadOpacity = p < 0.5 ? Math.sin(rccWipe * Math.PI) * 0.85 : Math.max(0, (1 - intWipe) * 0.4);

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

    setScrollPct(Math.round(p * 100));
    if (p < 0.34) setStageIdx(0);
    else if (p < 0.72) setStageIdx(1);
    else setStageIdx(2);
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      if (videoRef.current) videoRef.current.pause();
      setVideoPlaying(false);
      applyStageVisuals(0);
      return;
    }

    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        setVideoPlaying(false);
      });
    }

    const el = wrapperRef.current;
    if (!el) return;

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
      return () => trigger.kill();
    });

    return () => mm.revert();
  }, []);

  const toggleVideo = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().then(() => setVideoPlaying(true)).catch(() => {});
    } else {
      v.pause();
      setVideoPlaying(false);
    }
  };

  const jumpToStage = (idx: number) => {
    const targets = [0, 0.5, 0.96];
    applyStageVisuals(targets[idx] ?? 0);
  };

  const activeStage = HERO_STAGES[stageIdx];

  return (
    <section
      id="home"
      ref={wrapperRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-nas-midnight text-white flex flex-col justify-between"
    >
      {/* Layer 1 (Base LCP + Live Architectural Motion Video): Ready for Gemini Omni Flash Swap */}
      <div className="absolute inset-0 z-0">
        <img
          src="img/hero-villa.webp"
          alt="Contemporary Chennai luxury villa designed and engineered by NAS Design & Construction"
          width={1024}
          height={1024}
          fetchPriority="high"
          className="w-full h-full object-cover object-center"
        />
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="img/hero-villa.webp"
          aria-label="NAS Design & Construction architectural showcase reel"
          className="absolute inset-0 w-full h-full object-cover object-center"
        >
          <source src="video/hero-architectural-reel.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Layer 2 (Scroll X-Ray Reveal): Exposed Fair-Faced RCC Concrete Frame */}
      <div
        ref={rccLayerRef}
        className="absolute inset-0 z-[1] will-change-[clip-path]"
        style={{ clipPath: 'inset(0 100% 0 0)' }}
      >
        <img
          src="img/rcc-structure.webp"
          alt="Precision cantilevered RCC concrete structure engineered by NAS Design & Construction"
          width={1376}
          height={768}
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Layer 3 (Final Scroll Reveal): Double-Height Daylight Interior */}
      <div
        ref={interiorLayerRef}
        className="absolute inset-0 z-[2] will-change-[clip-path]"
        style={{ clipPath: 'inset(100% 0 0 0)' }}
      >
        <img
          src="img/interior-daylight.webp"
          alt="Double-height naturally ventilated Chennai living hall by NAS Design & Construction"
          width={1024}
          height={1024}
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Architectural CAD Blueprint Overlay */}
      <div
        ref={cadLayerRef}
        className="absolute inset-0 z-[3] pointer-events-none blueprint-grid-dark transition-opacity duration-200"
        style={{ opacity: 0.14 }}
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
        className="absolute top-0 bottom-0 left-0 w-[2px] z-[4] pointer-events-none bg-nas-amber shadow-[0_0_24px_4px_rgba(253,165,2,0.85)] opacity-0"
      />

      {/* Deep Architectural Gradient Scrim for Contrast */}
      <div
        className="absolute inset-0 z-[5] pointer-events-none"
        style={{
          background:
            'linear-gradient(110deg, rgba(7, 22, 46, 0.86) 0%, rgba(0, 44, 98, 0.54) 48%, rgba(7, 22, 46, 0.70) 100%)',
        }}
      />

      {/* Corner CAD Reticles */}
      <div className="hidden md:block absolute top-24 left-8 w-7 h-7 border-t-2 border-l-2 border-nas-amber/75 z-10 pointer-events-none" />
      <div className="hidden md:block absolute top-24 right-8 w-7 h-7 border-t-2 border-r-2 border-nas-amber/75 z-10 pointer-events-none" />

      {/* Main Hero Editorial Stage */}
      <div className="relative z-10 flex-1 flex items-center pt-28 pb-16 md:pb-12 px-4 sm:px-8">
        <div className="mx-auto max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-nas-midnight/75 border border-nas-amber/45 backdrop-blur-md mb-6 shadow-lg">
              <span className="w-2 h-2 rounded-full bg-nas-amber" />
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-nas-amber">
                {activeStage.kicker}
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.6rem] font-extrabold tracking-[-0.03em] leading-[1.01] text-white">
              {stageIdx === 0 ? (
                <>
                  From Concepts To{' '}
                  <span className="font-serif italic font-normal text-nas-amber tracking-normal">
                    Concrete.
                  </span>
                </>
              ) : (
                <>
                  {activeStage.headline}{' '}
                  <span className="font-serif italic font-normal text-nas-amber tracking-normal">
                    {activeStage.serifWord}
                  </span>{' '}
                  {activeStage.tail}
                </>
              )}
            </h1>

            <p className="mt-6 text-base sm:text-lg lg:text-xl text-slate-200 max-w-2xl leading-relaxed font-normal">
              {activeStage.sub}
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 bg-nas-amber hover:bg-nas-amber-hover text-nas-navy px-7 py-3.5 rounded-full font-display text-sm sm:text-base font-extrabold tracking-tight shadow-[0_14px_34px_rgba(253,165,2,0.34)] transition-all hover:-translate-y-0.5"
              >
                <span>Book Studio Feasibility Review</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#work"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/18 text-white border border-white/30 hover:border-nas-amber px-6 py-3.5 rounded-full font-display text-sm sm:text-base font-bold backdrop-blur-md transition-all"
              >
                <span>Explore Architecture</span>
              </a>
            </div>

            {/* Interactive 3-Stage Switcher + Video Playback Control */}
            <div className="mt-8 flex flex-wrap items-center gap-2">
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
                    onClick={() => jumpToStage(tab.idx)}
                    className={`px-3.5 py-1.5 rounded-full font-mono text-[11px] font-bold tracking-wider uppercase border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-white text-nas-navy border-white shadow-md'
                        : 'bg-nas-midnight/60 text-slate-300 border-white/20 hover:border-nas-amber/70 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={toggleVideo}
                aria-label={videoPlaying ? 'Pause hero video' : 'Play hero video'}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-nas-midnight/70 border border-white/20 hover:border-nas-amber text-slate-200 font-mono text-[11px] font-bold uppercase tracking-wider cursor-pointer"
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

              <span className="hidden md:inline-flex items-center gap-1.5 ml-1 font-mono text-[11px] text-slate-300">
                <ArrowDown className="w-3.5 h-3.5 text-nas-amber" aria-hidden="true" />
                Scroll ({String(scrollPct).padStart(2, '0')}%)
              </span>
            </div>
          </div>

          {/* Right Floating Architectural Glass Telemetry Cards */}
          <div className="lg:col-span-4 flex flex-row lg:flex-col gap-3 sm:gap-4 justify-start lg:items-end">
            <div className="flex-1 lg:flex-none lg:w-64 rounded-2xl bg-nas-midnight/65 border border-white/18 backdrop-blur-md p-4 sm:p-5 shadow-xl">
              <div className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-nas-amber">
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
              <div className="font-mono text-sm sm:text-base font-bold text-nas-amber mt-1.5">
                {activeStage.metric}
              </div>
              <div className="text-xs text-slate-200 mt-1">
                Nungambakkam · {STUDIO.phoneDisplay}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Live Credibility Ticker */}
      <div className="relative z-10 border-t border-white/15 bg-nas-navy/95 backdrop-blur-md">
        <div className="flex items-center">
          <div className="flex-1 overflow-hidden py-3">
            <div
              className={`flex w-max items-center gap-10 animate-nas-marquee ${
                tickerPaused ? 'marquee-paused' : ''
              }`}
            >
              {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
                <div key={i} className="flex items-center gap-3 whitespace-nowrap text-xs">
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
