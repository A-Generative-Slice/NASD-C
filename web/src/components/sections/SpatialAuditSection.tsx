import { type KeyboardEvent, type PointerEvent, useRef, useState } from 'react';
import { Check, Grid3X3, MoveHorizontal, Sun, Wind } from 'lucide-react';
import { useArchitecturalReveal, useInViewport } from '../../hooks/useMotionPrimitives';
import { trackEvent } from '../../lib/analytics';

type AuditView = 'compare' | 'wipe' | 'before' | 'after';

const AUDIT_TABS: readonly { id: AuditView; label: string }[] = [
  { id: 'compare', label: 'Split Audit' },
  { id: 'wipe', label: 'Wipe Slider' },
  { id: 'before', label: 'Plot Mistakes' },
  { id: 'after', label: 'With NAS' },
];

interface PlanSvgProps {
  showSun: boolean;
  showWind: boolean;
  showGrid: boolean;
  paused: boolean;
}

function BeforePlanSvg({ showSun, showWind, showGrid, paused }: PlanSvgProps) {
  return (
    <svg
      viewBox="0 0 440 218"
      className="w-full h-auto block"
      role="img"
      aria-label="Uncoordinated Chennai floor plan showing unshaded west bedroom heat gain, 18 percent dead corridor, blocked east sea breeze, and off-grid structural columns"
    >
      <text x="26" y="13" fill="#64748B" fontFamily="JetBrains Mono" fontSize="8" fontWeight="700">
        W · AFTERNOON SUN
      </text>
      <text x="220" y="13" textAnchor="middle" fill="#64748B" fontFamily="JetBrains Mono" fontSize="8" fontWeight="700">
        ↑ NORTH
      </text>
      <text x="414" y="13" textAnchor="end" fill="#64748B" fontFamily="JetBrains Mono" fontSize="8" fontWeight="700">
        E · BAY OF BENGAL
      </text>

      <rect x="26" y="22" width="388" height="174" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
      <line x1="138" y1="22" x2="138" y2="196" stroke="#CBD5E1" strokeWidth="1.5" />
      <line x1="316" y1="22" x2="316" y2="196" stroke="#CBD5E1" strokeWidth="1.5" />
      <line x1="138" y1="84" x2="316" y2="84" stroke="#CBD5E1" strokeWidth="1.5" />
      <line x1="138" y1="126" x2="316" y2="126" stroke="#CBD5E1" strokeWidth="1.5" />

      <g className={`transition-opacity duration-300 ${showSun ? 'opacity-100' : 'opacity-0'}`}>
        <rect
          x="28"
          y="24"
          width="109"
          height="170"
          fill="#E05A47"
          stroke="#E05A47"
          strokeDasharray="5 4"
          strokeWidth="1.5"
          className={`nas-heat-pulse ${paused ? 'anim-paused' : ''}`}
        />
        <text x="82" y="102" textAnchor="middle" fill="#B91C1C" fontFamily="JetBrains Mono" fontSize="9.5" fontWeight="700">
          WEST SUN SOAK
        </text>
        <text x="82" y="117" textAnchor="middle" fill="#B91C1C" fontFamily="JetBrains Mono" fontSize="8.5">
          UNSHADED BEDROOM
        </text>
      </g>

      <rect x="139" y="85" width="176" height="40" fill="#E05A47" fillOpacity="0.12" stroke="#E05A47" strokeWidth="1.2" />
      <text x="227" y="108" textAnchor="middle" fill="#B91C1C" fontFamily="JetBrains Mono" fontSize="9.5" fontWeight="700">
        18% DEAD CORRIDOR
      </text>

      <g className={`transition-opacity duration-300 ${showWind ? 'opacity-100' : 'opacity-0'}`}>
        <path
          d="M 426 105 L 352 105"
          stroke="#E05A47"
          strokeWidth="2.2"
          strokeDasharray="6 5"
          className={`nas-breeze-flow ${paused ? 'anim-paused' : ''}`}
        />
        <polygon points="348,105 358,100 358,110" fill="#E05A47" />
        <path d="M 326 95 L 344 115 M 344 95 L 326 115" stroke="#B91C1C" strokeWidth="2.5" />
        <text x="366" y="76" textAnchor="middle" fill="#475569" fontFamily="JetBrains Mono" fontSize="8.5" fontWeight="700">
          BLOCKED
        </text>
        <text x="366" y="88" textAnchor="middle" fill="#475569" fontFamily="JetBrains Mono" fontSize="8.5" fontWeight="700">
          SEA BREEZE
        </text>
      </g>

      <g className={`transition-opacity duration-300 ${showGrid ? 'opacity-100' : 'opacity-0'}`}>
        <rect x="164" y="48" width="14" height="14" fill="#E05A47" />
        <circle cx="171" cy="55" r="14" fill="none" stroke="#E05A47" strokeDasharray="3 3" strokeWidth="1.4" />
        <rect x="272" y="148" width="14" height="14" fill="#E05A47" />
        <circle cx="279" cy="155" r="14" fill="none" stroke="#E05A47" strokeDasharray="3 3" strokeWidth="1.4" />
        <text x="276" y="185" textAnchor="middle" fill="#475569" fontFamily="JetBrains Mono" fontSize="7.6" fontWeight="700">
          OFF-GRID COLUMNS CLASHING IN ROOMS
        </text>
      </g>
    </svg>
  );
}

function AfterPlanSvg({ showSun, showWind, showGrid, paused }: PlanSvgProps) {
  return (
    <svg
      viewBox="0 0 440 218"
      className="w-full h-auto block"
      role="img"
      aria-label="Optimized NAS Chennai floor plan with West service heat buffer, East coastal sea breeze entering glazed facade across open living hall to North courtyard vent, and flush RCC column grid"
    >
      <text x="26" y="13" fill="#002C62" fontFamily="JetBrains Mono" fontSize="8" fontWeight="700">
        W · BUFFERED
      </text>
      <text x="220" y="13" textAnchor="middle" fill="#002C62" fontFamily="JetBrains Mono" fontSize="8" fontWeight="700">
        ↑ NORTH VENT
      </text>
      <text x="414" y="13" textAnchor="end" fill="#002C62" fontFamily="JetBrains Mono" fontSize="8" fontWeight="700">
        E · BAY OF BENGAL
      </text>

      <rect x="26" y="22" width="388" height="174" fill="#FFFFFF" stroke="#002C62" strokeWidth="2.5" />
      <line x1="114" y1="22" x2="114" y2="196" stroke="#CBD5E1" strokeWidth="1.5" />
      <line x1="306" y1="22" x2="306" y2="66" stroke="#CBD5E1" strokeWidth="1.5" />
      <line x1="306" y1="150" x2="306" y2="196" stroke="#CBD5E1" strokeWidth="1.5" />

      <line x1="414" y1="68" x2="414" y2="148" stroke="#FFFFFF" strokeWidth="4" />
      <line x1="412" y1="68" x2="412" y2="148" stroke="#0284C7" strokeWidth="2" />
      <line x1="416" y1="68" x2="416" y2="148" stroke="#0284C7" strokeWidth="2" />

      <line x1="176" y1="22" x2="256" y2="22" stroke="#FFFFFF" strokeWidth="4" />
      <line x1="176" y1="20" x2="256" y2="20" stroke="#0284C7" strokeWidth="2" />
      <line x1="176" y1="24" x2="256" y2="24" stroke="#0284C7" strokeWidth="2" />

      <g className={`transition-opacity duration-300 ${showGrid ? 'opacity-100' : 'opacity-0'}`}>
        <line x1="26" y1="109" x2="414" y2="109" stroke="rgba(0,44,98,0.2)" strokeDasharray="5 5" strokeWidth="1" />
        <line x1="114" y1="22" x2="114" y2="196" stroke="rgba(0,44,98,0.2)" strokeDasharray="5 5" strokeWidth="1" />
        <line x1="264" y1="22" x2="264" y2="196" stroke="rgba(0,44,98,0.2)" strokeDasharray="5 5" strokeWidth="1" />
      </g>

      <g className={`transition-opacity duration-300 ${showSun ? 'opacity-100' : 'opacity-0'}`}>
        <rect x="28" y="24" width="85" height="170" fill="#002C62" fillOpacity="0.08" stroke="#002C62" strokeWidth="1.2" />
        <text x="70" y="102" textAnchor="middle" fill="#002C62" fontFamily="JetBrains Mono" fontSize="9.5" fontWeight="700">
          SERVICE
        </text>
        <text x="70" y="116" textAnchor="middle" fill="#B45309" fontFamily="JetBrains Mono" fontSize="8.5" fontWeight="700">
          HEAT BUFFER
        </text>
      </g>

      <rect x="148" y="56" width="144" height="104" fill="#FDA502" fillOpacity="0.16" stroke="#FDA502" strokeWidth="1.8" />
      <text x="220" y="79" textAnchor="middle" fill="#002C62" fontFamily="JetBrains Mono" fontSize="10" fontWeight="700">
        OPEN LIVING
      </text>
      <text x="220" y="93" textAnchor="middle" fill="#B45309" fontFamily="JetBrains Mono" fontSize="8" fontWeight="700">
        DAYLIGHT AXIS
      </text>

      <g className={`transition-opacity duration-300 ${showWind ? 'opacity-100' : 'opacity-0'}`}>
        <path
          d="M 426 109 L 250 109 Q 216 109 216 74 L 216 34"
          fill="none"
          stroke="#0284C7"
          strokeWidth="2.8"
          strokeDasharray="7 4"
          className={`nas-breeze-flow ${paused ? 'anim-paused' : ''}`}
        />
        <polygon points="326,109 340,102 340,116" fill="#0284C7" />
        <polygon points="216,27 209,40 223,40" fill="#0284C7" />
        <text x="358" y="96" textAnchor="middle" fill="#002C62" fontFamily="JetBrains Mono" fontSize="8.5" fontWeight="700">
          SEA BREEZE
        </text>
        <text x="358" y="128" textAnchor="middle" fill="#0284C7" fontFamily="JetBrains Mono" fontSize="8" fontWeight="700">
          E → N FLOW
        </text>
      </g>

      <g fill="#002C62" className={`transition-opacity duration-300 ${showGrid ? 'opacity-100' : 'opacity-0'}`}>
        {[26, 114, 264, 414].map((cx) =>
          [22, 109, 196].map((cy) => (
            <rect key={`${cx}-${cy}`} x={cx - 4.5} y={cy - 4.5} width="9" height="9" />
          ))
        )}
      </g>
    </svg>
  );
}

export function SpatialAuditSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const wipeContainerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [mode, setMode] = useState<AuditView>('compare');
  const [wipePos, setWipePos] = useState(52);
  const [showSun, setShowSun] = useState(true);
  const [showWind, setShowWind] = useState(true);
  const [showGrid, setShowGrid] = useState(true);

  const sectionInView = useInViewport(sectionRef, '100px 0px');
  useArchitecturalReveal(sectionRef);

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft' && e.key !== 'Home' && e.key !== 'End') {
      return;
    }
    e.preventDefault();
    let nextIdx = idx;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % AUDIT_TABS.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + AUDIT_TABS.length) % AUDIT_TABS.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = AUDIT_TABS.length - 1;

    setMode(AUDIT_TABS[nextIdx].id);
    tabRefs.current[nextIdx]?.focus();
  };

  const updateWipeFromClientX = (clientX: number) => {
    const el = wipeContainerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = Math.max(4, Math.min(96, ((clientX - rect.left) / rect.width) * 100));
    setWipePos(Math.round(pct));
  };

  const onWipePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateWipeFromClientX(e.clientX);
  };

  const onWipePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateWipeFromClientX(e.clientX);
  };

  const onWipePointerUp = () => {
    draggingRef.current = false;
  };

  const svgProps: PlanSvgProps = {
    showSun,
    showWind,
    showGrid,
    paused: !sectionInView,
  };

  return (
    <section
      id="spatial-audit"
      ref={sectionRef}
      className="py-24 sm:py-32 bg-nas-mist blueprint-grid-light border-b border-nas-navy/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Section Header + Mode Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div data-reveal="heading" className="max-w-2xl">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-nas-amber-text mb-3">
              03 // Interactive Building Physics Lab
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.025em] text-nas-navy leading-tight">
              Light &amp; Flow Before{' '}
              <span className="font-serif italic font-normal text-nas-amber-text">
                Concrete Is Poured.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-nas-slate mt-4 leading-relaxed">
              Toggle the live CAD engineering layers below or switch to the interactive Wipe Slider to inspect how NAS buffers West afternoon heat, channels Chennai&apos;s East coastal sea breeze, and locks flush RCC columns before excavation starts.
            </p>
          </div>

          <div
            data-reveal="up"
            className="w-full sm:w-auto grid grid-cols-2 sm:inline-flex items-center gap-1 bg-white p-1.5 rounded-2xl sm:rounded-full border border-nas-navy/15 shadow-sm self-start lg:self-auto"
            role="tablist"
            aria-label="Spatial Audit Comparison Mode"
          >
            {AUDIT_TABS.map((tab, idx) => {
              const active = mode === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  id={`spatial-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  tabIndex={active ? 0 : -1}
                  aria-selected={active}
                  aria-controls="spatial-audit-panel"
                  onClick={() => {
                    setMode(tab.id);
                    trackEvent('cad_lab_interact', { action: 'mode', value: tab.id });
                  }}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`whitespace-nowrap px-3 sm:px-4 py-2 rounded-xl sm:rounded-full font-mono text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    active
                      ? tab.id === 'before'
                        ? 'bg-nas-coral text-white shadow-sm'
                        : 'bg-nas-navy text-white shadow-sm'
                      : 'text-nas-navy/75 hover:bg-nas-mist'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive CAD Layer Controls */}
        <div data-reveal="up" className="flex flex-wrap items-center gap-2.5 mb-8">
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-nas-slate mr-1">
            CAD Layers:
          </span>
          <button
            type="button"
            aria-pressed={showSun}
            onClick={() => {
              setShowSun((s) => {
                trackEvent('cad_lab_interact', { action: 'toggle_sun', value: String(!s) });
                return !s;
              });
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full font-mono text-xs font-bold border transition-all cursor-pointer ${
              showSun
                ? 'bg-nas-amber/20 border-nas-amber text-nas-navy'
                : 'bg-white border-slate-300 text-nas-slate'
            }`}
          >
            <Sun className="w-3.5 h-3.5 text-nas-amber-text" aria-hidden="true" />
            <span>Solar Heat Buffer</span>
          </button>
          <button
            type="button"
            aria-pressed={showWind}
            onClick={() => {
              setShowWind((w) => {
                trackEvent('cad_lab_interact', { action: 'toggle_wind', value: String(!w) });
                return !w;
              });
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full font-mono text-xs font-bold border transition-all cursor-pointer ${
              showWind
                ? 'bg-nas-navy text-white border-nas-navy'
                : 'bg-white border-slate-300 text-nas-slate'
            }`}
          >
            <Wind className="w-3.5 h-3.5 text-nas-amber" aria-hidden="true" />
            <span>East Sea Breeze</span>
          </button>
          <button
            type="button"
            aria-pressed={showGrid}
            onClick={() => {
              setShowGrid((g) => {
                trackEvent('cad_lab_interact', { action: 'toggle_grid', value: String(!g) });
                return !g;
              });
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full font-mono text-xs font-bold border transition-all cursor-pointer ${
              showGrid
                ? 'bg-nas-navy/10 border-nas-navy/40 text-nas-navy'
                : 'bg-white border-slate-300 text-nas-slate'
            }`}
          >
            <Grid3X3 className="w-3.5 h-3.5 text-nas-navy" aria-hidden="true" />
            <span>RCC Column Grid</span>
          </button>
        </div>

        {/* Interactive Panel */}
        <div
          id="spatial-audit-panel"
          role="tabpanel"
          aria-labelledby={`spatial-tab-${mode}`}
          data-reveal="up"
        >
          {mode === 'wipe' ? (
            <div className="nas-stage-enter bg-white rounded-3xl border-2 border-nas-navy/20 p-5 sm:p-8 shadow-lg max-w-4xl mx-auto">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-nas-coral/12 text-nas-coral font-mono text-xs font-bold uppercase tracking-wider border border-nas-coral/30">
                  Left: Uncoordinated (+4.2°C)
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-nas-slate">
                  <MoveHorizontal className="w-4 h-4 text-nas-amber-text" aria-hidden="true" />
                  <span>Drag Curtain · {wipePos}%</span>
                </span>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-nas-navy text-white font-mono text-xs font-bold uppercase tracking-wider">
                  Right: With NAS (92% Usable)
                </span>
              </div>

              <div
                ref={wipeContainerRef}
                onPointerDown={onWipePointerDown}
                onPointerMove={onWipePointerMove}
                onPointerUp={onWipePointerUp}
                onPointerCancel={onWipePointerUp}
                className="relative rounded-2xl overflow-hidden border border-nas-navy/18 bg-nas-mist p-3 sm:p-5 select-none touch-pan-y cursor-ew-resize"
              >
                {/* Base Layer: Engineered With NAS */}
                <div className="w-full">
                  <AfterPlanSvg {...svgProps} />
                </div>

                {/* Top Clipped Layer: Uncoordinated Plan */}
                <div
                  className="absolute inset-0 bg-nas-alabaster p-3 sm:p-5 pointer-events-none"
                  style={{ clipPath: `inset(0 ${(100 - wipePos).toFixed(1)}% 0 0)` }}
                >
                  <BeforePlanSvg {...svgProps} />
                </div>

                {/* Tactile Amber Curtain Divider */}
                <div
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 w-[2px] bg-nas-amber shadow-[0_0_16px_rgba(253,165,2,0.85)] pointer-events-none"
                  style={{ left: `${wipePos}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-nas-navy border-2 border-nas-amber text-nas-amber shadow-lg flex items-center justify-center">
                    <MoveHorizontal className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {/* Accessible Range Control for Keyboard & One-Handed Mobile Scrubbing */}
              <div className="mt-5 flex items-center gap-4">
                <label htmlFor="cad-wipe-range" className="font-mono text-[11px] font-bold uppercase tracking-wider text-nas-navy shrink-0">
                  Compare Split
                </label>
                <input
                  id="cad-wipe-range"
                  type="range"
                  min={4}
                  max={96}
                  value={wipePos}
                  onChange={(e) => setWipePos(Number(e.target.value))}
                  aria-label="Slide to compare uncoordinated floor plan with engineered NAS floor plan"
                  className="w-full h-2 accent-[#002C62] bg-nas-navy/15 rounded-full cursor-pointer"
                />
              </div>
            </div>
          ) : (
            <div
              className={`grid gap-6 sm:gap-8 ${
                mode === 'compare' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1 max-w-3xl mx-auto'
              }`}
            >
              {/* BEFORE Card */}
              {mode !== 'after' && (
                <div className="nas-stage-enter bg-white rounded-3xl border-2 border-nas-coral/35 p-6 sm:p-8 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-nas-coral/12 text-nas-coral font-mono text-xs font-bold uppercase tracking-wider border border-nas-coral/30">
                      <span className="w-2 h-2 rounded-full bg-nas-coral" />
                      Uncoordinated Plan
                    </span>
                    <span className="font-mono text-xs font-bold text-nas-coral">
                      WEST HEAT GAIN +4.2°C
                    </span>
                  </div>

                  <div className="bg-nas-alabaster border border-nas-coral/25 rounded-2xl p-4 mb-6">
                    <BeforePlanSvg {...svgProps} />
                  </div>

                  <ul className="space-y-3 text-sm sm:text-base text-nas-ink">
                    <li className="flex items-start gap-3">
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-nas-coral/15 text-nas-coral font-bold text-xs flex items-center justify-center shrink-0">
                        !
                      </span>
                      <span>
                        <strong>Harsh Afternoon Heat Soak:</strong> Primary suites placed directly on the West facade without thermal utility buffers.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-nas-coral/15 text-nas-coral font-bold text-xs flex items-center justify-center shrink-0">
                        !
                      </span>
                      <span>
                        <strong>Wasted Plinth Budget:</strong> Dark internal passages burn 18% of construction spend without adding usable room space.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-nas-coral/15 text-nas-coral font-bold text-xs flex items-center justify-center shrink-0">
                        !
                      </span>
                      <span>
                        <strong>Stagnant Coastal Air &amp; Site Rework:</strong> Blocked East-to-North breeze paths and off-grid columns force AC overload and beam revisions.
                      </span>
                    </li>
                  </ul>
                </div>
              )}

              {/* AFTER Card */}
              {mode !== 'before' && (
                <div className="nas-stage-enter bg-white rounded-3xl border-2 border-nas-navy/25 p-6 sm:p-8 shadow-lg relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-nas-amber/12 rounded-bl-full pointer-events-none" />
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-nas-navy text-white font-mono text-xs font-bold uppercase tracking-wider">
                      <span className="w-2 h-2 rounded-full bg-nas-amber" />
                      Engineered With NAS
                    </span>
                    <span className="font-mono text-xs font-bold text-nas-navy bg-nas-amber/20 px-2.5 py-1 rounded-md">
                      92% USABLE PLINTH
                    </span>
                  </div>

                  <div className="bg-nas-mist border border-nas-navy/18 rounded-2xl p-4 mb-6">
                    <AfterPlanSvg {...svgProps} />
                  </div>

                  <ul className="space-y-3 text-sm sm:text-base text-nas-ink">
                    <li className="flex items-start gap-3">
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-nas-amber text-nas-navy flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                      <span>
                        <strong>West Thermal Shielding:</strong> Staircases, toilets, and wardrobes absorb afternoon glare so bedrooms stay naturally cooler.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-nas-amber text-nas-navy flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                      <span>
                        <strong>East-to-North Sea Breeze Axis:</strong> Glazed East openings pull Bay of Bengal breeze across living halls and exhaust warm air north.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-nas-amber text-nas-navy flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                      <span>
                        <strong>100% Flush RCC Column Grid:</strong> Every structural bay and conduit sleeve locks cleanly inside wall thicknesses before site pour.
                      </span>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
