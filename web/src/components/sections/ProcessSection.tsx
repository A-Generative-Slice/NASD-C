import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROCESS_STEPS } from '../../data/nas';

export function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="process" className="py-24 sm:py-32 bg-nas-alabaster border-b border-nas-navy/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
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

          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-nas-navy hover:bg-nas-amber text-white hover:text-nas-navy px-6 py-3 rounded-full font-display text-xs sm:text-sm font-bold self-start md:self-auto transition-all"
          >
            <span>Start Stage 01 Review</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* Horizontal Progress Bar */}
        <div className="hidden lg:block relative h-1 bg-nas-navy/10 rounded-full mb-10">
          <div
            className="h-full bg-nas-amber rounded-full transition-all duration-300"
            style={{ width: `${((activeStep + 1) / PROCESS_STEPS.length) * 100}%` }}
          />
        </div>

        {/* 5-Stage Interactive Architectural Cards (Horizontal swipe on mobile, 5-column on lg) */}
        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4 lg:grid lg:grid-cols-5 lg:overflow-visible">
          {PROCESS_STEPS.map((item, idx) => {
            const isSelected = idx === activeStep;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`shrink-0 w-[265px] lg:w-auto rounded-2xl p-6 text-left border-2 transition-all flex flex-col justify-between gap-5 cursor-pointer ${
                  isSelected
                    ? 'bg-nas-navy text-white border-nas-amber shadow-[0_18px_40px_rgba(0,44,98,0.22)]'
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
      </div>
    </section>
  );
}
