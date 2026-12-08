import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, MapPin, Ruler, X } from 'lucide-react';
import { PROJECTS, type ProjectStudy } from '../../data/nas';

const CATEGORIES = ['All', 'Residential Villa', 'Cool-Roof & Civil', 'Structural Atrium', 'Bespoke Interior'] as const;

export function ProjectsSection() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All');
  const [selected, setSelected] = useState<ProjectStudy | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visibleProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selected && !dialog.open) {
      dialog.showModal();
    } else if (!selected && dialog.open) {
      dialog.close();
    }
  }, [selected]);

  return (
    <section id="work" className="py-24 sm:py-32 bg-nas-navy text-white relative overflow-hidden">
      <div className="absolute inset-0 blueprint-grid-dark opacity-45 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-nas-amber mb-3">
              04 // Selected Studio Work
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.025em] leading-tight">
              Architecture Crafted for{' '}
              <span className="font-serif italic font-normal text-nas-amber">
                Coastal Longevity.
              </span>
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 rounded-full font-mono text-[11px] font-bold uppercase tracking-wider border transition-all cursor-pointer ${
                    active
                      ? 'bg-nas-amber text-nas-navy border-nas-amber shadow-md'
                      : 'bg-white/8 text-slate-200 border-white/15 hover:border-nas-amber/60 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Horizontal Swipe on Mobile, Clean Architectural Grid on Desktop */}
        <div className="flex gap-5 overflow-x-auto no-scrollbar pb-4 md:grid md:grid-cols-2 md:overflow-visible">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="group shrink-0 w-[85vw] sm:w-[70vw] md:w-auto rounded-3xl overflow-hidden bg-nas-midnight border border-white/12 hover:border-nas-amber/75 transition-all shadow-xl flex flex-col"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-nas-midnight">
                <img
                  src={project.image}
                  alt={`${project.title} by NAS Design & Construction`}
                  width={1024}
                  height={640}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-nas-midnight/80 via-transparent to-nas-midnight/25" />
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-nas-midnight/85 border border-nas-amber/50 font-mono text-[10px] font-bold text-nas-amber tracking-wider">
                    {project.code}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/90 text-nas-navy font-mono text-[10px] font-bold uppercase tracking-wider">
                    {project.category}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-5">
                <div>
                  <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-300 mb-2">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-nas-amber" aria-hidden="true" />
                      {project.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Ruler className="w-3.5 h-3.5 text-nas-amber" aria-hidden="true" />
                      {project.area}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white group-hover:text-nas-amber transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-300 mt-2.5 leading-relaxed">{project.summary}</p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="font-mono text-[11px] text-slate-400">
                    {project.engineering.length} Engineering Specs
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-nas-navy hover:bg-nas-amber font-display text-xs font-extrabold transition-colors cursor-pointer"
                  >
                    <span>Open Dossier</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Native Top-Layer Project Dossier Dialog */}
      <dialog
        ref={dialogRef}
        className="nas-dialog"
        onCancel={(e) => {
          e.preventDefault();
          setSelected(null);
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) setSelected(null);
        }}
      >
        {selected && (
          <div className="rounded-3xl overflow-hidden bg-white text-nas-ink shadow-2xl border-2 border-nas-amber/60">
            <div className="relative aspect-[16/9] bg-nas-midnight">
              <img
                src={selected.image}
                alt={selected.title}
                width={1024}
                height={576}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project dossier"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-nas-midnight/85 text-white hover:bg-nas-amber hover:text-nas-navy flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
              <div className="absolute bottom-4 left-5 flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-nas-navy text-nas-amber font-mono text-[11px] font-bold">
                  {selected.code}
                </span>
                <span className="px-3 py-1 rounded-full bg-white text-nas-navy font-mono text-[11px] font-bold">
                  {selected.area}
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="font-mono text-xs font-bold uppercase tracking-wider text-nas-amber-text">
                {selected.category} · {selected.location}
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-nas-navy mt-1">
                {selected.title}
              </h3>
              <p className="text-sm sm:text-base text-nas-slate mt-3 leading-relaxed">
                {selected.summary}
              </p>

              <div className="mt-6 bg-nas-mist rounded-2xl p-5 border border-nas-navy/10">
                <div className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-nas-navy mb-3">
                  Key Architectural &amp; Structural Highlights
                </div>
                <ul className="space-y-2.5">
                  {selected.engineering.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-sm text-nas-ink">
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-nas-amber text-nas-navy flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="px-5 py-2.5 rounded-full border border-slate-300 font-display text-sm font-bold text-nas-slate hover:text-nas-navy cursor-pointer"
                >
                  Close
                </button>
                <a
                  href="#contact"
                  onClick={() => setSelected(null)}
                  className="inline-flex items-center gap-2 bg-nas-navy hover:bg-nas-amber text-white hover:text-nas-navy px-6 py-2.5 rounded-full font-display text-sm font-bold transition-all"
                >
                  <span>Request Similar Feasibility Review</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
