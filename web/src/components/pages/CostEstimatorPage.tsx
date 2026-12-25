import { useState } from 'react';
import { ArrowUpRight, Calculator, Check, MessageCircle, ShieldCheck } from 'lucide-react';
import { STUDIO } from '../../data/nas';
import { MATERIAL_COMPARISON_ROWS } from '../../data/pages';
import { SubPageShell } from '../layout/SubPageShell';
import { trackEvent } from '../../lib/analytics';

type ScopeId = 'construction' | 'interiors' | 'design';
type TierId = 'basic' | 'standard' | 'luxury';

const SCOPE_CONFIG: Record<
  ScopeId,
  {
    label: string;
    short: string;
    tiers: Record<TierId, { name: string; min: number; max: number; desc: string }>;
  }
> = {
  construction: {
    label: 'Turnkey House / Villa Build',
    short: 'Civil + Structure + Finishes',
    tiers: {
      basic: {
        name: 'Basic / Essential',
        min: 1850,
        max: 2250,
        desc: 'Standard ISI steel & cement, 2×2 tiles, essential fixtures',
      },
      standard: {
        name: 'Standard / Premium',
        min: 2300,
        max: 2850,
        desc: 'Fe-550D TMT, M25 checks, mesh UPVC, 2-stage waterproofing',
      },
      luxury: {
        name: 'Luxury / Bespoke Villa',
        min: 2900,
        max: 4000,
        desc: 'Large-format stone/tiles, teak doors, acoustic glazing, facades',
      },
    },
  },
  interiors: {
    label: 'Turnkey Home Interiors',
    short: 'Modular Kitchen + Wardrobes + Ceiling',
    tiers: {
      basic: {
        name: 'Essential Functional',
        min: 1400,
        max: 1800,
        desc: 'Dry-zone MR ply + laminate finishes + basic hardware',
      },
      standard: {
        name: 'Premium Coastal BWP',
        min: 1900,
        max: 2500,
        desc: 'BWP marine ply + WPC wet zones + soft-close tandem hardware',
      },
      luxury: {
        name: 'Bespoke Architectural',
        min: 2600,
        max: 3200,
        desc: 'Fluted teak/veneer, PU finishes, cove & magnetic lighting',
      },
    },
  },
  design: {
    label: 'Architecture & Drawing Scope',
    short: '2D Plans + 3D + GFC / RCC / MEP',
    tiers: {
      basic: {
        name: 'Concept 2D + 3D',
        min: 35,
        max: 55,
        desc: 'Vastu zoning, floor plans & exterior 3D elevation massing',
      },
      standard: {
        name: 'Complete GFC + RCC + MEP',
        min: 65,
        max: 95,
        desc: 'Full working drawings, structural grid, electrical & plumbing',
      },
      luxury: {
        name: 'Architecture + Interiors',
        min: 95,
        max: 130,
        desc: 'End-to-end architectural GFC plus complete 3D interior detailing',
      },
    },
  },
};

const CONSTRUCTION_ADDONS = [
  { id: 'soil', label: 'Geotechnical Soil Test', min: 18000, max: 35000, note: 'Typical 1–2 borehole test' },
  { id: 'sump', label: 'Underground Sump & OHT (10k L)', min: 180000, max: 260000, note: 'Waterproofed RCC/tank allowance' },
  { id: 'compound', label: 'Compound Wall & Gate Allowance', min: 220000, max: 380000, note: 'Typical 30×40 urban plot perimeter' },
  { id: 'coolroof', label: 'High-SRI Cool-Roof Terrace System', min: 110000, max: 210000, note: 'Elastomeric coat + reflective tiles' },
] as const;

function formatINR(value: number): string {
  if (value >= 10000000) {
    return `₹${(value / 10000000).toFixed(2)} Cr`;
  }
  if (value >= 100000) {
    return `₹${(value / 100000).toFixed(1)} L`;
  }
  return `₹${Math.round(value).toLocaleString('en-IN')}`;
}

export function CostEstimatorPage() {
  const [scope, setScope] = useState<ScopeId>('construction');
  const [tier, setTier] = useState<TierId>('standard');
  const [area, setArea] = useState<number>(2000);
  const [addons, setAddons] = useState<Record<string, boolean>>({
    soil: true,
    coolroof: true,
  });

  const activeScope = SCOPE_CONFIG[scope];
  const activeTier = activeScope.tiers[tier];

  const baseMin = area * activeTier.min;
  const baseMax = area * activeTier.max;

  const addonTotals =
    scope === 'construction'
      ? CONSTRUCTION_ADDONS.reduce(
          (acc, item) =>
            addons[item.id]
              ? { min: acc.min + item.min, max: acc.max + item.max, names: [...acc.names, item.label] }
              : acc,
          { min: 0, max: 0, names: [] as string[] }
        )
      : { min: 0, max: 0, names: [] as string[] };

  const totalMin = baseMin + addonTotals.min;
  const totalMax = baseMax + addonTotals.max;

  const waMessage = [
    'Hello NAS Design & Construction,',
    `I used the Chennai Cost Estimator:`,
    `Scope: ${activeScope.label}`,
    `Tier: ${activeTier.name} (₹${activeTier.min.toLocaleString('en-IN')}–₹${activeTier.max.toLocaleString('en-IN')}/sq.ft)`,
    `Area: ${area.toLocaleString('en-IN')} sq.ft`,
    addonTotals.names.length > 0 ? `Add-ons: ${addonTotals.names.join(', ')}` : '',
    `Indicative Range: ${formatINR(totalMin)} – ${formatINR(totalMax)}`,
    'Please share a plot-specific Stage 01 feasibility & line-item BOQ walkthrough.',
  ]
    .filter(Boolean)
    .join('\n');

  const waHref = `https://wa.me/919952240055?text=${encodeURIComponent(waMessage)}`;

  return (
    <SubPageShell
      activeNav="pricing"
      breadcrumbs={[
        { name: 'Home', href: '/' },
        { name: 'Cost Estimator', href: '/pricing/' },
      ]}
    >
      {/* Hero */}
      <section className="py-14 sm:py-20 bg-nas-midnight text-white blueprint-grid-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-nas-amber mb-3 inline-flex items-center gap-2">
              <Calculator className="w-4 h-4" aria-hidden="true" />
              <span>2026 Chennai Planning Tool</span>
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-tight">
              Chennai Construction &amp; Interiors{' '}
              <span className="font-serif italic font-normal text-nas-amber">Cost Estimator.</span>
            </h1>
            <p className="mt-4 text-sm sm:text-lg text-slate-200 leading-relaxed">
              Preview realistic 2026 indicative ranges for turnkey civil construction, coastal BWP interiors, or architectural GFC drawings in Chennai—before requesting a site-specific line-item BOQ from our Nungambakkam principals.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Calculator */}
      <section className="py-14 sm:py-20 bg-nas-alabaster border-b border-nas-navy/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-nas-navy/12 p-6 sm:p-9 shadow-sm space-y-8">
            {/* Step 1: Scope */}
            <fieldset>
              <legend className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-nas-amber-text mb-3">
                01 // Project Scope
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {(Object.keys(SCOPE_CONFIG) as ScopeId[]).map((key) => {
                  const item = SCOPE_CONFIG[key];
                  const active = scope === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setScope(key);
                        trackEvent('cad_lab_interact', { action: 'estimator_scope', value: key });
                      }}
                      className={`p-4 rounded-2xl text-left border-2 transition-all cursor-pointer ${
                        active
                          ? 'bg-nas-navy text-white border-nas-amber shadow-md'
                          : 'bg-nas-mist/60 text-nas-navy border-transparent hover:border-nas-navy/25'
                      }`}
                    >
                      <div className="font-display text-sm font-extrabold">{item.label}</div>
                      <div className={`text-[11px] mt-1 ${active ? 'text-slate-200' : 'text-nas-slate'}`}>
                        {item.short}
                      </div>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Step 2: Built-up Area */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <label
                  htmlFor="nas-area-input"
                  className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-nas-amber-text"
                >
                  02 // Built-Up / Scope Area (sq.ft)
                </label>
                <div className="inline-flex items-center gap-2">
                  <input
                    id="nas-area-input"
                    type="number"
                    min={400}
                    max={12000}
                    step={50}
                    value={area}
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      if (Number.isFinite(v)) setArea(Math.max(400, Math.min(12000, v)));
                    }}
                    className="w-28 px-3 py-1.5 rounded-lg border border-nas-navy/20 bg-nas-mist font-mono text-sm font-bold text-nas-navy text-right"
                  />
                  <span className="font-mono text-xs text-nas-slate font-bold">sq.ft</span>
                </div>
              </div>
              <input
                type="range"
                min={600}
                max={8000}
                step={100}
                value={Math.min(8000, Math.max(600, area))}
                onChange={(e) => setArea(Number(e.target.value))}
                aria-label="Adjust built-up area in square feet"
                className="w-full h-2 accent-[#002C62] bg-nas-navy/15 rounded-full cursor-pointer"
              />
              <div className="flex justify-between font-mono text-[10px] text-nas-slate mt-1.5">
                <span>600 sq.ft</span>
                <span>2,000 sq.ft (typical G+1)</span>
                <span>8,000 sq.ft</span>
              </div>
            </div>

            {/* Step 3: Specification Tier */}
            <fieldset>
              <legend className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-nas-amber-text mb-3">
                03 // Specification Tier
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {(['basic', 'standard', 'luxury'] as TierId[]).map((t) => {
                  const info = activeScope.tiers[t];
                  const active = tier === t;
                  return (
                    <button
                      key={t}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setTier(t);
                        trackEvent('cad_lab_interact', { action: 'estimator_tier', value: t });
                      }}
                      className={`p-4 rounded-2xl text-left border-2 transition-all cursor-pointer ${
                        active
                          ? 'bg-nas-amber/15 border-nas-amber text-nas-navy shadow-sm'
                          : 'bg-white border-slate-200 text-nas-ink hover:border-nas-navy/35'
                      }`}
                    >
                      <div className="font-display text-sm font-extrabold text-nas-navy">{info.name}</div>
                      <div className="font-mono text-xs font-bold text-nas-amber-text mt-1">
                        ₹{info.min.toLocaleString('en-IN')}–₹{info.max.toLocaleString('en-IN')}/sq.ft
                      </div>
                      <p className="text-[11px] text-nas-slate mt-1.5 leading-snug">{info.desc}</p>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Step 4: Construction Site Add-ons */}
            {scope === 'construction' && (
              <fieldset>
                <legend className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-nas-amber-text mb-3">
                  04 // Optional Chennai Site Allowances
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {CONSTRUCTION_ADDONS.map((item) => {
                    const checked = Boolean(addons[item.id]);
                    return (
                      <label
                        key={item.id}
                        className={`flex items-start gap-3 p-3.5 rounded-2xl border cursor-pointer transition-colors ${
                          checked ? 'bg-nas-mist border-nas-navy/35' : 'bg-white border-slate-200 hover:border-nas-navy/20'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(e) =>
                            setAddons((prev) => ({ ...prev, [item.id]: e.target.checked }))
                          }
                          className="mt-0.5 w-4 h-4 accent-[#002C62]"
                        />
                        <div className="text-xs">
                          <div className="font-bold text-nas-navy">{item.label}</div>
                          <div className="font-mono text-[10px] text-nas-amber-text font-bold mt-0.5">
                            {formatINR(item.min)} – {formatINR(item.max)}
                          </div>
                          <div className="text-nas-slate mt-0.5">{item.note}</div>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            )}
          </div>

          {/* Live Estimate Summary */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-nas-navy text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-nas-amber/40">
            <div className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-nas-amber">
              Indicative Estimate Range
            </div>
            <div className="font-display text-3xl sm:text-4xl font-extrabold mt-2 tracking-tight">
              {formatINR(totalMin)} – {formatINR(totalMax)}
            </div>
            <p className="text-xs text-slate-300 mt-2">
              {area.toLocaleString('en-IN')} sq.ft · {activeTier.name} ({activeScope.label})
            </p>

            <div className="mt-6 pt-5 border-t border-white/12 space-y-2.5 text-xs sm:text-sm">
              <div className="flex justify-between gap-2">
                <span className="text-slate-300">Base scope range</span>
                <span className="font-mono font-bold">
                  {formatINR(baseMin)} – {formatINR(baseMax)}
                </span>
              </div>
              {scope === 'construction' && (
                <div className="flex justify-between gap-2">
                  <span className="text-slate-300">Selected site allowances ({addonTotals.names.length})</span>
                  <span className="font-mono font-bold">
                    {formatINR(addonTotals.min)} – {formatINR(addonTotals.max)}
                  </span>
                </div>
              )}
              <div className="flex justify-between gap-2 text-slate-300">
                <span>Indicative unit rate</span>
                <span className="font-mono">
                  ₹{activeTier.min.toLocaleString('en-IN')}–₹{activeTier.max.toLocaleString('en-IN')}/sq.ft
                </span>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { placement: 'cost_estimator' })}
                className="w-full inline-flex items-center justify-center gap-2 bg-nas-amber hover:bg-nas-amber-hover text-nas-navy py-3.5 px-6 rounded-full font-display text-sm font-extrabold transition-colors shadow-md"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Send Estimate on WhatsApp</span>
              </a>
              <a
                href="/?ref=BUDGET#contact"
                className="w-full inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/25 text-white py-3 px-6 rounded-full font-display text-xs sm:text-sm font-bold transition-colors"
              >
                <span>Request Line-Item BOQ Audit</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-6 rounded-2xl bg-nas-midnight/60 border border-white/12 p-4 text-[11px] text-slate-300 leading-relaxed flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-nas-amber shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                <strong>Budget planning note:</strong> Ranges reflect indicative 2026 Chennai market bands—excluding GST, statutory EB/CMWSSB/CMDA fees, and site-specific piling if needed. Exact pricing is confirmed in a written line-item BOQ after Stage 01 feasibility &amp; soil testing.
              </span>
            </div>
          </aside>
        </div>
      </section>

      {/* Material Transparency Matrix */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="max-w-2xl mb-6">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-nas-amber-text mb-2">
              Specification Transparency
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-nas-navy tracking-tight">
              Typical Material Specifications by Tier
            </h2>
            <p className="text-sm text-nas-slate mt-2">
              Final approved brands and unit rates are locked explicitly in your signed NAS Bill of Quantities prior to site mobilization.
            </p>
            <p className="md:hidden mt-2 font-mono text-[10px] font-bold uppercase tracking-wider text-nas-amber-text">
              ← Swipe table to compare all tiers →
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-nas-navy/12 shadow-sm">
            <table className="w-full min-w-[680px] text-left border-collapse text-sm">
              <thead className="bg-nas-navy text-white font-mono text-xs uppercase tracking-wider">
                <tr>
                  <th className="py-4 px-5">Category</th>
                  <th className="py-4 px-5">Basic / Essential</th>
                  <th className="py-4 px-5 text-nas-amber">Standard / Premium</th>
                  <th className="py-4 px-5">Luxury / Bespoke</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {MATERIAL_COMPARISON_ROWS.map(([category, basic, standard, luxury]) => (
                  <tr key={category} className="hover:bg-nas-mist/50">
                    <td className="py-4 px-5 font-display font-bold text-nas-navy">{category}</td>
                    <td className="py-4 px-5 text-nas-slate">{basic}</td>
                    <td className="py-4 px-5 font-medium text-nas-navy bg-nas-amber/5">
                      <span className="inline-flex items-start gap-2">
                        <Check className="w-4 h-4 text-nas-amber-text shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{standard}</span>
                      </span>
                    </td>
                    <td className="py-4 px-5 text-nas-slate">{luxury}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-nas-slate mt-3">
            *Interior woodwork/modular kitchens are scoped separately from base civil structure rates. Need clarity? Read{' '}
            <a href="/guides/boq-vs-per-sqft-package-chennai/" className="text-nas-navy font-bold underline">
              BOQ vs. Per-Sq.Ft Packages in Chennai
            </a>{' '}
            or call <a href={STUDIO.phoneHref} className="text-nas-navy font-bold">{STUDIO.phoneDisplay}</a>.
          </p>
        </div>
      </section>
    </SubPageShell>
  );
}
