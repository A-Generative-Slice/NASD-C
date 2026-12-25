import { type CSSProperties, type PointerEvent, useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Pause, Play } from 'lucide-react';
import { buildWebpSrcSet, DISCIPLINES, type InquiryDraft } from '../../data/nas';
import { trackEvent } from '../../lib/analytics';
import {
  useArchitecturalReveal,
  useHorizontalSnapSync,
  useInViewport,
  useMagneticButton,
} from '../../hooks/useMotionPrimitives';

interface ServicesArcSectionProps {
  onDiscussDiscipline: (draft: Omit<InquiryDraft, 'token'>) => void;
}

const RIBBON_PHRASE =
  'SIX DISCIPLINES · ONE ACCOUNTABLE STUDIO   ✦   WE PLAN, ENGINEER & HAND IT OVER   ✦   ARCHITECTURE + CIVIL ENGINEERING IN CHENNAI   ✦   ';

function buildWavePath(phase: number, amplitude: number, pointerXRatio: number, pointerPull: number): string {
  const width = 1440;
  const centerY = 40;
  const segments = 24;
  const pts: { x: number; y: number }[] = [];

  for (let i = 0; i <= segments; i += 1) {
    const t = i / segments;
    const x = t * width;
    const baseWave = Math.sin(t * Math.PI * 4 + phase) * amplitude;
    const dist = Math.abs(t - pointerXRatio);
    const poke = Math.exp(-dist * dist * 26) * pointerPull;
    pts.push({ x, y: centerY + baseWave + poke });
  }

  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 1; i < pts.length - 1; i += 1) {
    const mx = (pts[i].x + pts[i + 1].x) / 2;
    const my = (pts[i].y + pts[i + 1].y) / 2;
    d += ` Q ${pts[i].x.toFixed(1)} ${pts[i].y.toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
  }
  const last = pts[pts.length - 1];
  d += ` L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
  return d;
}

export function ServicesArcSection({ onDiscussDiscipline }: ServicesArcSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const ribbonWrapRef = useRef<HTMLDivElement>(null);
  const wavePathRef = useRef<SVGPathElement>(null);
  const textPathRef = useRef<SVGTextPathElement>(null);
  const measureTextRef = useRef<SVGTextElement>(null);
  const discussBtnRef = useRef<HTMLButtonElement>(null);
  const pointerStateRef = useRef({ xRatio: 0.5, targetPull: 0, currentPull: 0, hovered: false });
  const ribbonRectRef = useRef<DOMRect | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [ribbonPaused, setRibbonPaused] = useState(false);

  const ribbonInView = useInViewport(ribbonWrapRef, '80px 0px');
  useArchitecturalReveal(sectionRef);
  useMagneticButton(discussBtnRef, 5);

  const handleSnapSync = useCallback((idx: number) => {
    setActiveIndex((prev) => (prev === idx ? prev : idx));
  }, []);

  useHorizontalSnapSync(scrollerRef, DISCIPLINES.length, handleSnapSync, 1279);

  const selectCard = (idx: number, scrollMobile = false) => {
    setActiveIndex(idx);
    const chosen = DISCIPLINES[idx];
    if (chosen) trackEvent('discipline_select', { id: chosen.id, title: chosen.title });
    if (scrollMobile && scrollerRef.current && window.innerWidth < 1280) {
      const card = scrollerRef.current.children[idx] as HTMLElement | undefined;
      card?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  };

  const prev = () => selectCard((activeIndex - 1 + DISCIPLINES.length) % DISCIPLINES.length, true);
  const next = () => selectCard((activeIndex + 1) % DISCIPLINES.length, true);

  // Reactive SVG Wave Ribbon loop (exact pixel-width wrap for mathematically seamless looping)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || ribbonPaused || !ribbonInView) return;

    let raf = 0;
    let last = performance.now();
    let phase = 0;
    let offsetPx = 0;
    const measured = measureTextRef.current?.getComputedTextLength() ?? 0;
    const oneCopyLen = measured > 100 ? measured : 1180;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      const ps = pointerStateRef.current;
      const pace = ps.hovered ? 0.25 : 1;
      phase += dt * 1.35 * pace;
      offsetPx -= dt * 56 * pace;
      if (offsetPx <= -oneCopyLen) offsetPx += oneCopyLen;

      ps.currentPull += (ps.targetPull - ps.currentPull) * Math.min(1, dt * 8);

      if (wavePathRef.current) {
        wavePathRef.current.setAttribute(
          'd',
          buildWavePath(phase, 7.5, ps.xRatio, ps.currentPull)
        );
      }
      if (textPathRef.current) {
        textPathRef.current.setAttribute('startOffset', `${offsetPx.toFixed(1)}`);
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [ribbonInView, ribbonPaused]);

  const onRibbonEnter = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    ribbonRectRef.current = e.currentTarget.getBoundingClientRect();
    pointerStateRef.current.hovered = true;
  };

  const onRibbonMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = ribbonRectRef.current ?? e.currentTarget.getBoundingClientRect();
    ribbonRectRef.current = rect;
    const xRatio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const yRatio = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    pointerStateRef.current.xRatio = xRatio;
    pointerStateRef.current.targetPull = yRatio * 14;
  };

  const onRibbonLeave = () => {
    ribbonRectRef.current = null;
    pointerStateRef.current.hovered = false;
    pointerStateRef.current.targetPull = 0;
  };

  const active = DISCIPLINES[activeIndex];

  return (
    <section
      id="disciplines"
      ref={sectionRef}
      className="py-24 sm:py-32 bg-white overflow-hidden relative border-b border-nas-navy/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div data-reveal="heading">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-nas-amber-text mb-3">
              02 // Comprehensive Disciplines
            </p>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-[-0.03em] text-nas-navy leading-[1.06]">
              One studio.{' '}
              <span className="text-nas-navy/85">Every </span>
              <span className="font-serif italic font-normal text-nas-amber-text">
                discipline.
              </span>
            </h2>
          </div>

          <div data-reveal="up" className="flex items-center gap-3 self-start md:self-auto">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-nas-slate hidden sm:inline">
              Select or cycle cards
            </span>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous discipline"
              className="w-11 h-11 rounded-full border border-nas-navy/18 bg-nas-mist hover:bg-nas-navy hover:text-white text-nas-navy flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next discipline"
              className="w-11 h-11 rounded-full border border-nas-navy/18 bg-nas-mist hover:bg-nas-navy hover:text-white text-nas-navy flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div data-reveal="rule" className="w-full h-px bg-nas-navy/10 mb-8" />

        {/* Curved Services Arc (Swipe-synced Snap Scroller below xl, Curved Fan on xl+) */}
        <div
          ref={scrollerRef}
          data-reveal="stagger-group"
          className="nas-h-scroller flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-6 pt-3 xl:grid xl:grid-cols-6 xl:overflow-visible xl:items-end xl:pb-10 xl:pt-6"
        >
          {DISCIPLINES.map((item, idx) => {
            const isSelected = idx === activeIndex;
            const arcOffset = Math.abs(idx - 2.5);
            const yDrop = Math.round(arcOffset * arcOffset * 5);
            const rotDeg = (idx - 2.5) * 1.7;

            return (
              <button
                key={item.id}
                type="button"
                data-reveal-item
                aria-pressed={isSelected}
                onClick={() => selectCard(idx, true)}
                style={
                  {
                    '--arc-y': `${yDrop}px`,
                    '--arc-rot': `${rotDeg}deg`,
                  } as CSSProperties
                }
                className={`nas-arc-card snap-start group relative shrink-0 w-[256px] sm:w-[270px] xl:w-auto h-[325px] sm:h-[345px] rounded-2xl overflow-hidden text-left border-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-nas-amber ${
                  isSelected
                    ? 'border-nas-amber shadow-[0_22px_50px_rgba(0,44,98,0.28)] z-10'
                    : 'border-slate-200 hover:border-nas-navy/40 shadow-md opacity-92 hover:opacity-100'
                }`}
              >
                <img
                  src={item.image}
                  srcSet={buildWebpSrcSet(item.image)}
                  sizes="(max-width: 1279px) 270px, 220px"
                  alt={item.title}
                  width={1376}
                  height={768}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                />
                <div
                  className={`absolute inset-0 transition-opacity ${
                    isSelected
                      ? 'bg-gradient-to-t from-nas-midnight via-nas-navy/65 to-nas-midnight/20'
                      : 'bg-gradient-to-t from-nas-midnight/92 via-nas-midnight/50 to-nas-midnight/15'
                  }`}
                />

                {/* Top Number Badge Pinned Cleanly to Card Top */}
                <div className="absolute top-0 inset-x-0 z-10 p-4 flex items-center justify-between">
                  <span
                    className={`w-8 h-8 rounded-full font-mono text-xs font-bold flex items-center justify-center ${
                      isSelected
                        ? 'bg-nas-amber text-nas-navy shadow'
                        : 'bg-nas-midnight/75 text-white border border-white/20'
                    }`}
                  >
                    {item.num}
                  </span>
                  {isSelected && (
                    <span className="px-2.5 py-0.5 rounded-full bg-nas-amber/20 border border-nas-amber/60 font-mono text-[9px] font-bold uppercase tracking-wider text-nas-amber">
                      ACTIVE
                    </span>
                  )}
                </div>

                {/* Bottom Card Copy */}
                <div className="absolute inset-x-0 bottom-0 z-10 p-4 sm:p-5 text-white">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-nas-amber mb-1">
                    {item.tag}
                  </div>
                  <h3 className="font-display text-lg font-extrabold leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-200 mt-1.5 line-clamp-2 leading-relaxed">
                    {item.short}
                  </p>
                  <div className="mt-3 inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-wider text-nas-amber">
                    <span>Inspect Scope</span>
                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Mobile / Tablet Live Swipe Pagination Indicator */}
        <div className="xl:hidden flex items-center justify-between gap-4 mt-1 mb-4">
          <div className="flex items-center gap-1.5" role="group" aria-label="Discipline pagination">
            {DISCIPLINES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => selectCard(idx, true)}
                aria-label={`View ${item.title}`}
                aria-current={idx === activeIndex ? 'true' : undefined}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex
                    ? 'w-7 bg-nas-navy'
                    : 'w-2 bg-nas-navy/20 hover:bg-nas-navy/45'
                }`}
              />
            ))}
          </div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-nas-slate">
            Swipe · {active.num} / 0{DISCIPLINES.length}
          </span>
        </div>

        {/* Active Discipline Detail Panel (Live-synced & choreographed transition) */}
        <div
          data-reveal="up"
          className="mt-6 xl:mt-10 rounded-3xl bg-nas-mist border border-nas-navy/12 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div key={`disc-left-${active.id}`} className="lg:col-span-5 nas-stage-enter">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-nas-navy text-white font-mono text-[11px] font-bold uppercase tracking-wider mb-4">
              <span className="text-nas-amber">{active.num} //</span>
              <span>{active.tag}</span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-nas-navy tracking-tight">
              {active.title}
            </h3>
            <p className="text-sm sm:text-base text-nas-slate mt-3 leading-relaxed">
              {active.short}
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white border border-nas-amber/50 px-3.5 py-2 text-xs font-mono font-bold text-nas-navy">
              <span className="w-2 h-2 rounded-full bg-nas-amber shrink-0" />
              <span>{active.highlight}</span>
            </div>
          </div>

          <div
            key={`disc-right-${active.id}`}
            className="lg:col-span-7 nas-stage-enter bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-sm"
          >
            <div className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-nas-amber-text mb-4">
              Included Scope &amp; Deliverables
            </div>
            <ul className="space-y-3">
              {active.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-3 text-sm sm:text-base text-nas-ink">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-nas-navy text-nas-amber flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
              <span className="font-mono text-xs text-nas-slate">
                Led jointly by B.Arch &amp; B.Tech Civil directors
              </span>
              <button
                ref={discussBtnRef}
                type="button"
                onClick={() =>
                  onDiscussDiscipline({
                    sourceLabel: `Discipline ${active.num}`,
                    title: active.title,
                    scope: active.inquiryScope,
                    promptHint: `Interested in ${active.title} for my Chennai project (plot/area, locality & timeline): `,
                  })
                }
                className="nas-cta-sheen inline-flex items-center gap-2 bg-nas-navy hover:bg-nas-amber text-white hover:text-nas-navy px-5 py-2.5 rounded-full font-display text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                <span className="relative z-10">Discuss {active.title}</span>
                <ArrowUpRight className="relative z-10 w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Reactive SVG Wave Studio Ribbon (Vinara / The Wok inspired, off-screen paused, WCAG 2.2.2) */}
      <div
        ref={ribbonWrapRef}
        onPointerEnter={onRibbonEnter}
        onPointerMove={onRibbonMove}
        onPointerLeave={onRibbonLeave}
        className="mt-14 -mx-4 w-[calc(100%+2rem)] -rotate-[0.65deg] bg-nas-navy text-white border-y-2 border-nas-amber overflow-hidden shadow-md"
      >
        <div className="flex items-center">
          <div className="flex-1 overflow-hidden">
            <svg
              viewBox="0 0 1440 80"
              preserveAspectRatio="xMidYMid slice"
              className="w-full h-14 sm:h-16 block select-none"
              aria-label="Six disciplines. One accountable studio. We plan, engineer and hand it over. Architecture and Civil Engineering in Chennai."
              role="img"
            >
              <defs>
                <path
                  id="nas-wave-ribbon-path"
                  ref={wavePathRef}
                  d={buildWavePath(0, 7.5, 0.5, 0)}
                />
              </defs>
              {/* Hidden single-copy ruler for exact pixel wrap measurement */}
              <text
                ref={measureTextRef}
                aria-hidden="true"
                x="-9999"
                y="-9999"
                opacity="0"
                className="font-display font-bold uppercase tracking-[0.14em]"
                fontSize="16"
              >
                {RIBBON_PHRASE}
              </text>
              <text
                fill="#FFFFFF"
                className="font-display font-bold uppercase tracking-[0.14em]"
                fontSize="16"
                dominantBaseline="middle"
              >
                <textPath
                  ref={textPathRef}
                  href="#nas-wave-ribbon-path"
                  startOffset="0"
                >
                  {RIBBON_PHRASE.repeat(4)}
                </textPath>
              </text>
            </svg>
          </div>

          <button
            type="button"
            onClick={() => setRibbonPaused((p) => !p)}
            aria-label={ribbonPaused ? 'Play studio banner' : 'Pause studio banner'}
            className="shrink-0 mr-4 px-3.5 py-4 border-l border-white/15 bg-nas-midnight/90 hover:bg-nas-amber hover:text-nas-navy text-slate-200 transition-colors flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider cursor-pointer"
          >
            {ribbonPaused ? (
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
