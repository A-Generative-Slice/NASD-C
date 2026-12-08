import { useState } from 'react';
import { Check, Grid3X3, Sun, Wind } from 'lucide-react';

type AuditView = 'compare' | 'before' | 'after';

export function SpatialAuditSection() {
  const [mode, setMode] = useState<AuditView>('compare');
  const [showSun, setShowSun] = useState(true);
  const [showWind, setShowWind] = useState(true);
  const [showGrid, setShowGrid] = useState(true);

  return (
    <section
      id="spatial-audit"
      className="py-24 sm:py-32 bg-nas-mist blueprint-grid-light border-b border-nas-navy/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Section Header + Mode Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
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
              Toggle the live CAD engineering layers below to inspect how NAS resolves Chennai coastal heat soak, dead passages, and off-grid column clashes before excavation starts.
            </p>
          </div>

          <div
            className="inline-flex items-center gap-1 bg-white p-1.5 rounded-full border border-nas-navy/15 shadow-sm self-start lg:self-auto"
            role="tablist"
            aria-label="Spatial Audit Comparison Mode"
          >
            {(
              [
                { id: 'compare', label: 'Split Audit' },
                { id: 'before', label: 'Plot Mistakes' },
                { id: 'after', label: 'With NAS' },
              ] as const
            ).map((tab) => {
              const active = mode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMode(tab.id)}
                  className={`px-4 py-2 rounded-full font-mono text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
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
        <div className="flex flex-wrap items-center gap-2.5 mb-8">
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-nas-slate mr-1">
            CAD Layers:
          </span>
          <button
            type="button"
            onClick={() => setShowSun((s) => !s)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-mono text-xs font-bold border transition-all cursor-pointer ${
              showSun
                ? 'bg-nas-amber/20 border-nas-amber text-nas-navy'
                : 'bg-white border-slate-200 text-slate-400'
            }`}
          >
            <Sun className="w-3.5 h-3.5 text-nas-amber-text" aria-hidden="true" />
            <span>Solar Heat Buffer</span>
          </button>
          <button
            type="button"
            onClick={() => setShowWind((w) => !w)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-mono text-xs font-bold border transition-all cursor-pointer ${
              showWind
                ? 'bg-nas-navy text-white border-nas-navy'
                : 'bg-white border-slate-200 text-slate-400'
            }`}
          >
            <Wind className="w-3.5 h-3.5 text-nas-amber" aria-hidden="true" />
            <span>Cross-Ventilation</span>
          </button>
          <button
            type="button"
            onClick={() => setShowGrid((g) => !g)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-mono text-xs font-bold border transition-all cursor-pointer ${
              showGrid
                ? 'bg-nas-navy/10 border-nas-navy/40 text-nas-navy'
                : 'bg-white border-slate-200 text-slate-400'
            }`}
          >
            <Grid3X3 className="w-3.5 h-3.5 text-nas-navy" aria-hidden="true" />
            <span>RCC Column Grid</span>
          </button>
        </div>

        {/* Comparison Cards */}
        <div
          className={`grid gap-6 sm:gap-8 ${
            mode === 'compare' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1 max-w-3xl mx-auto'
          }`}
        >
          {/* BEFORE Card */}
          {mode !== 'after' && (
            <div className="bg-white rounded-3xl border-2 border-nas-coral/35 p-6 sm:p-8 shadow-sm">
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
                <svg
                  viewBox="0 0 420 200"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Uncoordinated floor plan with west wall heat gain, dead corridor, and off-grid structural columns"
                >
                  <rect x="16" y="16" width="388" height="168" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />

                  {showSun && (
                    <g>
                      <rect
                        x="18"
                        y="18"
                        width="112"
                        height="164"
                        fill="#E05A47"
                        fillOpacity="0.18"
                        stroke="#E05A47"
                        strokeDasharray="5 4"
                        strokeWidth="1.5"
                      />
                      <text x="74" y="92" textAnchor="middle" fill="#E05A47" fontFamily="JetBrains Mono" fontSize="10" fontWeight="700">
                        WEST SUN SOAK
                      </text>
                      <text x="74" y="108" textAnchor="middle" fill="#E05A47" fontFamily="JetBrains Mono" fontSize="9">
                        UNSHADED BEDROOM
                      </text>
                    </g>
                  )}

                  {/* Dead corridor */}
                  <rect x="130" y="76" width="184" height="40" fill="#E05A47" fillOpacity="0.12" stroke="#E05A47" strokeWidth="1.2" />
                  <text x="222" y="100" textAnchor="middle" fill="#E05A47" fontFamily="JetBrains Mono" fontSize="10" fontWeight="700">
                    18% DEAD CORRIDOR
                  </text>

                  {showWind && (
                    <g>
                      <path d="M 358 46 L 358 134" stroke="#E05A47" strokeWidth="2.2" strokeDasharray="4 3" />
                      <path d="M 347 124 L 369 146 M 369 124 L 347 146" stroke="#E05A47" strokeWidth="2.5" />
                      <text x="358" y="36" textAnchor="middle" fill="#475569" fontFamily="JetBrains Mono" fontSize="9" fontWeight="700">
                        STAGNANT AIR
                      </text>
                    </g>
                  )}

                  {showGrid && (
                    <g>
                      <rect x="154" y="42" width="14" height="14" fill="#E05A47" />
                      <circle cx="161" cy="49" r="14" fill="none" stroke="#E05A47" strokeDasharray="3 3" strokeWidth="1.4" />
                      <rect x="266" y="138" width="14" height="14" fill="#E05A47" />
                      <circle cx="273" cy="145" r="14" fill="none" stroke="#E05A47" strokeDasharray="3 3" strokeWidth="1.4" />
                      <text x="222" y="172" textAnchor="middle" fill="#64748B" fontFamily="JetBrains Mono" fontSize="8.5" fontWeight="700">
                        OFF-GRID COLUMNS CLASHING INTO ROOMS
                      </text>
                    </g>
                  )}
                </svg>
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
                    <strong>Site Rework &amp; Chipped Walls:</strong> Columns and MEP lines discovered late force beam revisions during construction.
                  </span>
                </li>
              </ul>
            </div>
          )}

          {/* AFTER Card */}
          {mode !== 'before' && (
            <div className="bg-white rounded-3xl border-2 border-nas-navy/25 p-6 sm:p-8 shadow-lg relative overflow-hidden">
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
                <svg
                  viewBox="0 0 420 200"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Optimized NAS architectural floor plan with west thermal buffer, cross-ventilation breeze axis, and flush RCC column grid"
                >
                  <rect x="16" y="16" width="388" height="168" fill="#FFFFFF" stroke="#002C62" strokeWidth="2.5" />

                  {showGrid && (
                    <g>
                      <line x1="16" y1="100" x2="404" y2="100" stroke="rgba(0,44,98,0.22)" strokeDasharray="5 5" strokeWidth="1" />
                      <line x1="104" y1="16" x2="104" y2="184" stroke="rgba(0,44,98,0.22)" strokeDasharray="5 5" strokeWidth="1" />
                      <line x1="254" y1="16" x2="254" y2="184" stroke="rgba(0,44,98,0.22)" strokeDasharray="5 5" strokeWidth="1" />
                    </g>
                  )}

                  {showSun && (
                    <g>
                      <rect x="18" y="18" width="86" height="164" fill="#002C62" fillOpacity="0.08" stroke="#002C62" strokeWidth="1.2" />
                      <text x="61" y="92" textAnchor="middle" fill="#002C62" fontFamily="JetBrains Mono" fontSize="9.5" fontWeight="700">
                        SERVICE
                      </text>
                      <text x="61" y="106" textAnchor="middle" fill="#B45309" fontFamily="JetBrains Mono" fontSize="9" fontWeight="700">
                        HEAT BUFFER
                      </text>
                    </g>
                  )}

                  {/* Daylight Courtyard & Living Axis */}
                  <rect x="148" y="48" width="142" height="104" fill="#FDA502" fillOpacity="0.16" stroke="#FDA502" strokeWidth="1.8" />
                  <text x="219" y="94" textAnchor="middle" fill="#002C62" fontFamily="JetBrains Mono" fontSize="10.5" fontWeight="700">
                    OPEN LIVING
                  </text>
                  <text x="219" y="110" textAnchor="middle" fill="#B45309" fontFamily="JetBrains Mono" fontSize="9" fontWeight="700">
                    DAYLIGHT AXIS
                  </text>

                  {showWind && (
                    <g>
                      <path d="M 114 100 L 382 100" stroke="#FDA502" strokeWidth="2.8" strokeDasharray="7 4" />
                      <polygon points="390,100 376,93 376,107" fill="#FDA502" />
                      <text x="342" y="88" textAnchor="middle" fill="#002C62" fontFamily="JetBrains Mono" fontSize="8.5" fontWeight="700">
                        SEA BREEZE
                      </text>
                    </g>
                  )}

                  {showGrid && (
                    <g fill="#002C62">
                      {[16, 104, 254, 404].map((cx) =>
                        [16, 100, 184].map((cy) => (
                          <rect key={`${cx}-${cy}`} x={cx - 4.5} y={cy - 4.5} width="9" height="9" />
                        ))
                      )}
                    </g>
                  )}
                </svg>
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
                    <strong>Active Cross-Ventilation:</strong> Opposite glazed openings pull Chennai coastal breeze cleanly across shared halls.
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
      </div>
    </section>
  );
}
