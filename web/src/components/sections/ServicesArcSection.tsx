import { type CSSProperties, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { DISCIPLINES } from '../../data/nas';

export function ServicesArcSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = DISCIPLINES[activeIndex];

  const prev = () => setActiveIndex((i) => (i - 1 + DISCIPLINES.length) % DISCIPLINES.length);
  const next = () => setActiveIndex((i) => (i + 1) % DISCIPLINES.length);

  return (
    <section
      id="disciplines"
      className="py-24 sm:py-32 bg-white overflow-hidden relative border-b border-nas-navy/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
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

          <div className="flex items-center gap-3 self-start md:self-auto">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-nas-slate hidden sm:inline">
              Select or cycle cards
            </span>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous discipline"
              className="w-10 h-10 rounded-full border border-nas-navy/18 bg-nas-mist hover:bg-nas-navy hover:text-white text-nas-navy flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next discipline"
              className="w-10 h-10 rounded-full border border-nas-navy/18 bg-nas-mist hover:bg-nas-navy hover:text-white text-nas-navy flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Vinara-Inspired Curved Services Arc (Flat Horizontal Swipe on Mobile, Curved Fan on Desktop) */}
        <div className="flex gap-4 sm:gap-5 overflow-x-auto no-scrollbar pb-6 pt-3 lg:grid lg:grid-cols-6 lg:overflow-visible lg:items-end lg:pb-10 lg:pt-6">
          {DISCIPLINES.map((item, idx) => {
            const isSelected = idx === activeIndex;
            const arcOffset = Math.abs(idx - 2.5);
            const yDrop = Math.round(arcOffset * arcOffset * 5);
            const rotDeg = (idx - 2.5) * 1.7;

            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                style={
                  {
                    '--arc-transform': `translateY(${yDrop}px) rotate(${rotDeg}deg)`,
                  } as CSSProperties
                }
                className={`group relative shrink-0 w-[235px] sm:w-[250px] lg:w-auto h-[320px] sm:h-[340px] rounded-2xl overflow-hidden text-left border-2 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-nas-amber lg:[transform:var(--arc-transform)] ${
                  isSelected
                    ? 'border-nas-amber shadow-[0_22px_50px_rgba(0,44,98,0.28)] z-10'
                    : 'border-slate-200 hover:border-nas-navy/40 shadow-md opacity-92 hover:opacity-100'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  width={600}
                  height={600}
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
              </motion.button>
            );
          })}
        </div>

        {/* Active Discipline Detail Panel (Vinara Service-Detail Inspiration) */}
        <div className="mt-10 rounded-3xl bg-nas-mist border border-nas-navy/12 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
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
              <span className="w-2 h-2 rounded-full bg-nas-amber" />
              <span>{active.highlight}</span>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-sm">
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
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-nas-navy hover:bg-nas-amber text-white hover:text-nas-navy px-5 py-2.5 rounded-full font-display text-xs sm:text-sm font-bold transition-all"
              >
                <span>Discuss {active.title}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Vinara-Inspired Studio Ribbon Strip Below the Arc */}
      <div className="mt-14 -rotate-[0.75deg] bg-nas-navy text-white py-3.5 border-y-2 border-nas-amber overflow-hidden shadow-md">
        <div className="flex w-max items-center gap-10 animate-nas-marquee-slow">
          {[0, 1, 2, 3].map((k) => (
            <div key={k} className="flex items-center gap-8 whitespace-nowrap font-display font-bold text-sm sm:text-base tracking-tight">
              <span>Six disciplines. One accountable studio.</span>
              <span className="text-nas-amber">✦</span>
              <span>We plan, engineer, and hand it over.</span>
              <span className="text-nas-amber">✦</span>
              <span>Architecture + Civil Engineering in Chennai.</span>
              <span className="text-nas-amber">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
