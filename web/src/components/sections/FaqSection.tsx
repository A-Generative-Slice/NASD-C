import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { FAQ_ITEMS } from '../../data/nas';
import { trackEvent } from '../../lib/analytics';
import { useArchitecturalReveal } from '../../hooks/useMotionPrimitives';

export function FaqSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const [allExpanded, setAllExpanded] = useState(false);

  useArchitecturalReveal(sectionRef);

  const syncExpandedState = () => {
    const container = groupRef.current;
    if (!container) return;
    const items = container.querySelectorAll<HTMLDetailsElement>('details.nas-faq-item');
    if (items.length === 0) return;
    setAllExpanded(Array.from(items).every((d) => d.open));
  };

  const handleToggleAll = () => {
    const container = groupRef.current;
    if (!container) return;
    const expand = !allExpanded;
    container.querySelectorAll<HTMLDetailsElement>('details.nas-faq-item').forEach((d) => {
      d.open = expand;
    });
    setAllExpanded(expand);
    trackEvent('faq_toggle', { question: 'toggle_all', open: expand });
  };

  return (
    <section
      id="faq"
      ref={sectionRef}
      aria-labelledby="nas-faq-heading"
      className="py-24 sm:py-32 bg-nas-mist blueprint-grid-light border-b border-nas-navy/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div data-reveal="heading" className="max-w-2xl">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-nas-amber-text mb-3">
              07 // Frequently Asked Questions
            </p>
            <h2
              id="nas-faq-heading"
              className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.025em] text-nas-navy leading-tight"
            >
              Clear Answers Before{' '}
              <span className="font-serif italic font-normal text-nas-amber-text">
                You Build in Chennai.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-nas-slate mt-4 leading-relaxed">
              Direct guidance on Chennai turnkey construction costs, BOQ transparency, passive cooling for West-facing plots, CMDA setbacks, and our Nungambakkam studio workflow.
            </p>
          </div>

          <button
            type="button"
            data-reveal="up"
            aria-expanded={allExpanded}
            onClick={handleToggleAll}
            className="inline-flex items-center gap-2 self-start md:self-auto px-5 py-2.5 rounded-full bg-white border border-nas-navy/18 hover:border-nas-amber text-nas-navy font-mono text-xs font-bold uppercase tracking-wider shadow-sm transition-colors cursor-pointer"
          >
            <span>{allExpanded ? 'Collapse All' : 'Expand All'}</span>
          </button>
        </div>

        <div data-reveal="rule" className="w-full h-px bg-nas-navy/12 mb-10" />

        <div
          ref={groupRef}
          data-reveal="up"
          className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 items-start"
        >
          {FAQ_ITEMS.map((item) => (
            <details
              key={item.id}
              id={item.id}
              className="nas-faq-item rounded-2xl bg-white border border-nas-navy/12 shadow-sm hover:border-nas-amber/70 open:border-nas-amber open:shadow-md transition-[border-color,box-shadow] duration-200 overflow-hidden"
              onToggle={(e) => {
                const target = e.currentTarget;
                syncExpandedState();
                trackEvent('faq_toggle', { question: item.id, open: target.open });
              }}
            >
              <summary className="nas-faq-summary px-5 sm:px-6 py-4 sm:py-5 font-display text-base sm:text-[1.05rem] font-bold text-nas-navy leading-snug cursor-pointer select-none">
                <span className="flex-1">
                  <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-nas-amber-text mb-1">
                    {item.category}
                  </span>
                  {item.question}
                </span>
              </summary>
              <div className="px-5 sm:px-6 pb-5 pt-0 text-sm sm:text-[0.95rem] text-nas-slate leading-relaxed border-t border-slate-100">
                <p className="pt-4">{item.answer}</p>
              </div>
            </details>
          ))}
        </div>

        <div
          data-reveal="up"
          className="mt-10 rounded-2xl bg-white border border-nas-navy/12 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"
        >
          <div>
            <div className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-nas-amber-text">
              Explore Deeper Resources
            </div>
            <p className="text-sm sm:text-base font-medium text-nas-navy mt-0.5">
              Estimate your 2026 Chennai budget, review service scopes, or read engineering guides by neighborhood.
            </p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs font-mono font-bold">
              <a href="/pricing/" className="px-3 py-1.5 rounded-full bg-nas-amber/20 border border-nas-amber/60 text-nas-navy hover:bg-nas-amber">
                Cost Estimator →
              </a>
              <a href="/services/" className="px-3 py-1.5 rounded-full bg-nas-mist border border-nas-navy/15 text-nas-navy hover:border-nas-amber">
                All 6 Services
              </a>
              <a href="/locations/" className="px-3 py-1.5 rounded-full bg-nas-mist border border-nas-navy/15 text-nas-navy hover:border-nas-amber">
                Chennai Areas
              </a>
              <a href="/guides/" className="px-3 py-1.5 rounded-full bg-nas-mist border border-nas-navy/15 text-nas-navy hover:border-nas-amber">
                6 Building Guides
              </a>
            </div>
          </div>
          <a
            href="#contact"
            className="nas-cta-sheen shrink-0 inline-flex items-center justify-center gap-2 bg-nas-navy hover:bg-nas-amber text-white hover:text-nas-navy px-6 py-3 rounded-full font-display text-xs sm:text-sm font-bold transition-colors"
          >
            <span className="relative z-10">Ask the Studio Desk</span>
            <ArrowUpRight className="relative z-10 w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
