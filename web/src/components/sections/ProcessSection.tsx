import { useCallback, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROCESS_STEPS, type InquiryDraft } from '../../data/nas';
import { trackEvent } from '../../lib/analytics';
import {
  useArchitecturalReveal,
  useHorizontalSnapSync,
  useMagneticButton,
} from '../../hooks/useMotionPrimitives';

interface ProcessSectionProps {
  onStartProcess: (draft: Omit<InquiryDraft, 'token'>) => void;
}

export function ProcessSection({ onStartProcess }: ProcessSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const startBtnRef = useRef<HTMLButtonElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const current = PROCESS_STEPS[activeStep];

  useArchitecturalReveal(sectionRef);
  useMagneticButton(startBtnRef, 5);

  const handleSnapSync = useCallback((idx: number) => {
    setActiveStep((prev) => (prev === idx ? prev : idx));
  }, []);

  useHorizontalSnapSync(scrollerRef, PROCESS_STEPS.length, handleSnapSync, 1279);

  const selectStep = (idx: number, scrollMobile = false) => {
    setActiveStep(idx);
    const chosen = PROCESS_STEPS[idx];
    if (chosen) trackEvent('stage_select', { step: chosen.step, phase: chosen.phase });
    if (scrollMobile && scrollerRef.current && window.innerWidth < 1280) {
      const card = scrollerRef.current.children[idx] as HTMLElement | undefined;
      card?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  };

  const triggerStageInquiry = (stepObj: (typeof PROCESS_STEPS)[number]) => {
    onStartProcess({
      sourceLabel: `Stage ${stepObj.step}`,
      title: stepObj.phase,
      scope: 'New Villa / Home Build',
      promptHint: `Ready to start Stage ${stepObj.step} (${stepObj.phase}) for my Chennai project (plot size, locality & floors): `,
    });
  };

  return (
    <section
      id="process"
      ref={sectionRef}
      className="py-24 sm:py-32 bg-nas-alabaster border-b border-nas-navy/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div data-reveal="heading" className="max-w-2xl">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-nas-amber-text mb-3">
              05 // Turnkey Delivery Roadmap
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.025em] text-nas-navy leading-tight">
              Five Disciplined Stages From{' '}
              <span className="font-serif italic font-normal text-nas-amber-text">
                Brief to Keys.
              </span>
            </h2>
          </div>

          <button
            ref={startBtnRef}
            type="button"
            data-reveal="up"
            onClick={() => triggerStageInquiry(PROCESS_STEPS[0])}
            className="nas-cta-sheen inline-flex items-center gap-2 bg-nas-navy hover:bg-nas-amber text-white hover:text-nas-navy px-6 py-3 rounded-full font-display text-xs sm:text-sm font-bold self-start md:self-auto transition-colors cursor-pointer"
          >
            <span className="relative z-10">Start Stage 01 Review</span>
            <ArrowUpRight className="relative z-10 w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Horizontal Progress Bar (Synced on Mobile Swipe & Desktop Click) */}
        <div data-reveal="up" className="flex items-center gap-3 mb-8">
          <div className="flex-1 relative h-1.5 bg-nas-navy/10 rounded-full overflow-hidden">
            <div
              className="h-full w-full bg-nas-amber rounded-full origin-left transition-transform duration-350 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{ transform: `scaleX(${((activeStep + 1) / PROCESS_STEPS.length).toFixed(4)})` }}
            />
          </div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-nas-navy shrink-0">
            Stage {current.step} / 0{PROCESS_STEPS.length}
          </span>
        </div>

        {/* 5-Stage Interactive Architectural Cards (Swipe-Synced below xl, 5-column on xl+) */}
        <div
          ref={scrollerRef}
          data-reveal="stagger-group"
          className="nas-h-scroller flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-4 xl:grid xl:grid-cols-5 xl:overflow-visible"
        >
          {PROCESS_STEPS.map((item, idx) => {
            const isSelected = idx === activeStep;
            return (
              <button
                key={item.step}
                type="button"
                data-reveal-item
                aria-pressed={isSelected}
                onClick={() => selectStep(idx, true)}
                className={`snap-start shrink-0 w-[274px] sm:w-[295px] xl:w-auto rounded-2xl p-5 sm:p-6 text-left border-2 transition-[background-color,border-color,box-shadow,transform] duration-300 flex flex-col justify-between gap-5 cursor-pointer ${
                  isSelected
                    ? 'bg-nas-navy text-white border-nas-amber shadow-[0_18px_40px_rgba(0,44,98,0.22)] xl:-translate-y-1.5'
                    : 'bg-white text-nas-ink border-slate-200 hover:border-nas-navy/40 shadow-sm'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`font-mono text-xs font-bold px-2.5 py-1 rounded-md ${
                        isSelected
                          ? 'bg-nas-amber text-nas-navy'
                          : 'bg-nas-mist text-nas-navy'
                      }`}
                    >
                      STAGE {item.step}
                    </span>
                    <span
                      className={`font-mono text-[10px] font-bold uppercase tracking-wider ${
                        isSelected ? 'text-nas-amber' : 'text-nas-slate'
                      }`}
                    >
                      {item.duration}
                    </span>
                  </div>

                  <h3
                    className={`font-display text-lg font-extrabold leading-snug ${
                      isSelected ? 'text-white' : 'text-nas-navy'
                    }`}
                  >
                    {item.phase}
                  </h3>
                  <p
                    className={`text-xs sm:text-sm mt-2.5 leading-relaxed ${
                      isSelected ? 'text-slate-200' : 'text-nas-slate'
                    }`}
                  >
                    {item.desc}
                  </p>
                </div>

                <div
                  className={`pt-4 border-t font-mono text-[10px] font-bold uppercase tracking-wider ${
                    isSelected
                      ? 'border-white/15 text-nas-amber'
                      : 'border-slate-100 text-nas-amber-text'
                  }`}
                >
                  Output: {item.deliverable}
                </div>
              </button>
            );
          })}
        </div>

        {/* Mobile / Tablet Pagination Dots */}
        <div className="xl:hidden flex items-center justify-between gap-4 mt-1 mb-4">
          <div className="flex items-center gap-1.5" role="group" aria-label="Process stage indicators">
            {PROCESS_STEPS.map((item, idx) => (
              <button
                key={item.step}
                type="button"
                onClick={() => selectStep(idx, true)}
                aria-label={`View Stage ${item.step}: ${item.phase}`}
                aria-current={idx === activeStep ? 'true' : undefined}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === activeStep
                    ? 'w-7 bg-nas-navy'
                    : 'w-2 bg-nas-navy/20 hover:bg-nas-navy/45'
                }`}
              />
            ))}
          </div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-nas-slate">
            Swipe stages
          </span>
        </div>

        {/* Interactive Stage Input -> Deliverable Summary Bar */}
        <div
          data-reveal="up"
          className="mt-4 xl:mt-6 rounded-2xl bg-white border border-nas-navy/12 p-5 sm:p-6 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-5 items-center"
        >
          <div key={`proc-in-${current.step}`} className="md:col-span-4 nas-stage-enter">
            <div className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-nas-amber-text">
              What You Share · Stage {current.step}
            </div>
            <p className="text-sm font-medium text-nas-ink mt-1">{current.clientInput}</p>
          </div>
          <div
            key={`proc-out-${current.step}`}
            className="md:col-span-5 md:border-l md:border-slate-200 md:pl-5 nas-stage-enter"
          >
            <div className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-nas-navy">
              Signed Studio Output ({current.duration})
            </div>
            <p className="text-sm font-bold text-nas-navy mt-1">{current.deliverable}</p>
          </div>
          <div className="md:col-span-3 flex md:justify-end">
            <button
              type="button"
              onClick={() => triggerStageInquiry(current)}
              className="inline-flex items-center gap-2 bg-nas-mist hover:bg-nas-amber text-nas-navy border border-nas-navy/15 px-4 py-2.5 rounded-full font-display text-xs font-extrabold transition-colors cursor-pointer"
            >
              <span>Book Stage {current.step} Desk</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
