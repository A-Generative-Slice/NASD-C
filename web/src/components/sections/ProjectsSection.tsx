import { type PointerEvent, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { ArrowUpRight, Check, MapPin, Ruler, X } from 'lucide-react';
import { buildWebpSrcSet, PROJECTS, type InquiryDraft, type ProjectStudy } from '../../data/nas';
import { lockScroll, unlockScroll } from '../../hooks/useLenis';
import { trackEvent } from '../../lib/analytics';
import { useArchitecturalReveal, useHorizontalSnapSync } from '../../hooks/useMotionPrimitives';

gsap.registerPlugin(Flip);

const FILTER_GROUPS = ['All', 'Villas & Structure', 'Climate & Interiors'] as const;

interface ProjectsSectionProps {
  onRequestSimilar: (draft: Omit<InquiryDraft, 'token'>) => void;
}

export function ProjectsSection({ onRequestSimilar }: ProjectsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const flipStateRef = useRef<Flip.FlipState | null>(null);
  const cardRectsRef = useRef<WeakMap<HTMLElement, DOMRect>>(new WeakMap());

  const [filter, setFilter] = useState<(typeof FILTER_GROUPS)[number]>('All');
  const [selected, setSelected] = useState<ProjectStudy | null>(null);
  const [mobileIdx, setMobileIdx] = useState(0);

  const visibleProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.filterGroup === filter);

  useArchitecturalReveal(sectionRef);

  const handleMobileSync = useCallback((idx: number) => {
    setMobileIdx((prev) => (prev === idx ? prev : idx));
  }, []);

  useHorizontalSnapSync(gridRef, visibleProjects.length, handleMobileSync, 767);

  const handleFilterChange = (cat: (typeof FILTER_GROUPS)[number]) => {
    if (cat === filter) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced && gridRef.current && window.innerWidth >= 768) {
      const cards = gridRef.current.querySelectorAll<HTMLElement>('[data-project-card]');
      if (cards.length > 0) {
        gsap.set(cards, { clearProps: 'opacity,y' });
        flipStateRef.current = Flip.getState(cards);
      }
    }
    setMobileIdx(0);
    setFilter(cat);
    if (gridRef.current && window.innerWidth < 768) {
      gridRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  };

  useLayoutEffect(() => {
    const state = flipStateRef.current;
    if (!state) return;
    flipStateRef.current = null;

    Flip.from(state, {
      duration: 0.52,
      ease: 'power3.out',
      stagger: 0.04,
      simple: true,
      onEnter: (elements) =>
        gsap.fromTo(
          elements,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out', clearProps: 'transform,opacity' }
        ),
    });
  }, [filter]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selected) {
      if (!dialog.open) dialog.showModal();
      lockScroll();
      return () => {
        unlockScroll();
      };
    }
    if (dialog.open) {
      dialog.close();
    }
  }, [selected]);

  // Subtle desktop fine-pointer 3D card tilt (cached rect on pointerenter — zero scroll thrash)
  const onCardEnter = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    cardRectsRef.current.set(e.currentTarget, e.currentTarget.getBoundingClientRect());
  };

  const onCardMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = e.currentTarget;
    const rect = cardRectsRef.current.get(el) ?? el.getBoundingClientRect();
    cardRectsRef.current.set(el, rect);
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -5.5;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 5.5;
    gsap.to(el, {
      rotateX: rx,
      rotateY: ry,
      transformPerspective: 1000,
      duration: 0.35,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  const onCardLeave = (e: PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    cardRectsRef.current.delete(el);
    gsap.to(el, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.55,
      ease: 'power3.out',
      clearProps: 'transform',
      overwrite: 'auto',
    });
  };

  const handleRequestSimilar = (project: ProjectStudy) => {
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    }
    setSelected(null);
    window.requestAnimationFrame(() => {
      onRequestSimilar({
        sourceLabel: `Study ${project.code}`,
        title: project.title,
        scope: project.inquiryScope,
        promptHint: `Looking for a similar feasibility study to "${project.title}" (${project.area}) for my Chennai site (plot size & locality): `,
      });
    });
  };

  const scrollToMobileProject = (idx: number) => {
    setMobileIdx(idx);
    const card = gridRef.current?.children[idx] as HTMLElement | undefined;
    card?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      className="py-24 sm:py-32 bg-nas-navy text-white relative overflow-hidden"
    >
      <div className="absolute inset-0 blueprint-grid-dark opacity-45 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div data-reveal="heading">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-nas-amber mb-3">
              04 // Selected Architectural Studies
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.025em] leading-tight">
              Architecture Crafted for{' '}
              <span className="font-serif italic font-normal text-nas-amber">
                Coastal Longevity.
              </span>
            </h2>
          </div>

          {/* Balanced Filter Pills (single clean row on desktop) */}
          <div data-reveal="up" className="flex flex-wrap lg:flex-nowrap gap-2 shrink-0">
            {FILTER_GROUPS.map((cat) => {
              const active = filter === cat;
              const count =
                cat === 'All'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.filterGroup === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleFilterChange(cat)}
                  className={`whitespace-nowrap min-h-[40px] px-3.5 sm:px-4 py-2 rounded-full font-mono text-[11px] font-bold uppercase tracking-wider border transition-all cursor-pointer ${
                    active
                      ? 'bg-nas-amber text-nas-navy border-nas-amber shadow-md'
                      : 'bg-white/8 text-slate-200 border-white/15 hover:border-nas-amber/60 hover:text-white'
                  }`}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>
        </div>

        <div data-reveal="rule" className="w-full h-px bg-white/12 mb-10" />

        {/* Horizontal Swipe on Mobile, Balanced 2-Column Architectural Grid on Desktop */}
        <div
          ref={gridRef}
          data-reveal="stagger-group"
          className="nas-h-scroller flex gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-4 md:grid md:grid-cols-2 md:overflow-visible"
        >
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              data-project-card
              data-reveal-item
              onPointerEnter={onCardEnter}
              onPointerMove={onCardMove}
              onPointerLeave={onCardLeave}
              className="snap-start group shrink-0 w-[84vw] sm:w-[70vw] md:w-auto rounded-3xl overflow-hidden bg-nas-midnight border border-white/12 hover:border-nas-amber/75 transition-[border-color,box-shadow] duration-300 shadow-xl flex flex-col will-change-transform"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-nas-midnight">
                <img
                  src={project.image}
                  srcSet={buildWebpSrcSet(project.image)}
                  sizes="(max-width: 767px) 84vw, (max-width: 1279px) 46vw, 600px"
                  alt={`${project.title} by NAS Design & Construction`}
                  width={1376}
                  height={768}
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
                    {project.engineering.length} Technical Specs
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSelected(project);
                      trackEvent('dossier_open', { project_id: project.id, title: project.title });
                    }}
                    className="nas-cta-sheen inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-nas-navy hover:bg-nas-amber font-display text-xs font-extrabold transition-colors cursor-pointer"
                  >
                    <span className="relative z-10">Open Dossier</span>
                    <ArrowUpRight className="relative z-10 w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Mobile Swipe Pagination Dots */}
        {visibleProjects.length > 1 && (
          <div className="md:hidden flex items-center justify-between gap-4 mt-2">
            <div className="flex items-center gap-1.5" role="group" aria-label="Project slide indicators">
              {visibleProjects.map((proj, idx) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => scrollToMobileProject(idx)}
                  aria-label={`View ${proj.title}`}
                  aria-current={idx === mobileIdx ? 'true' : undefined}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === mobileIdx
                      ? 'w-7 bg-nas-amber'
                      : 'w-2 bg-white/25 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-300">
              Swipe · 0{Math.min(mobileIdx + 1, visibleProjects.length)} / 0{visibleProjects.length}
            </span>
          </div>
        )}
      </div>

      {/* Native Top-Layer Project Dossier Dialog */}
      <dialog
        ref={dialogRef}
        aria-labelledby="nas-dossier-title"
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
          <div className="rounded-3xl overflow-hidden bg-white text-nas-ink shadow-2xl border-2 border-nas-amber/60 max-h-[90svh] flex flex-col">
            <div className="relative aspect-[16/9] sm:aspect-[21/9] max-h-[265px] bg-nas-midnight shrink-0">
              <img
                src={selected.image}
                srcSet={buildWebpSrcSet(selected.image)}
                sizes="(max-width: 900px) 92vw, 832px"
                alt={selected.title}
                width={1376}
                height={768}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project dossier"
                className="absolute top-4 right-4 w-11 h-11 rounded-full bg-nas-midnight/85 text-white hover:bg-nas-amber hover:text-nas-navy flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
              <div className="absolute bottom-4 left-5 flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-nas-navy text-nas-amber font-mono text-[11px] font-bold">
                  {selected.code}
                </span>
                <span className="px-3 py-1 rounded-full bg-white text-nas-navy font-mono text-[11px] font-bold">
                  {selected.area}
                </span>
                <span className="px-3 py-1 rounded-full bg-nas-midnight/85 border border-white/20 text-slate-200 font-mono text-[10px] font-bold uppercase tracking-wider">
                  NAS Concept &amp; Technical Study
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto">
              <div className="font-mono text-xs font-bold uppercase tracking-wider text-nas-amber-text">
                {selected.category} · {selected.location}
              </div>
              <h3
                id="nas-dossier-title"
                className="font-display text-2xl sm:text-3xl font-extrabold text-nas-navy mt-1"
              >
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
                <button
                  type="button"
                  onClick={() => handleRequestSimilar(selected)}
                  className="inline-flex items-center gap-2 bg-nas-navy hover:bg-nas-amber text-white hover:text-nas-navy px-6 py-2.5 rounded-full font-display text-sm font-bold transition-all cursor-pointer"
                >
                  <span>Request Similar Feasibility Review</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
