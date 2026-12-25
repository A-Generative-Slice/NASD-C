import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MANIFESTO_WORDS, STUDIO_STATS } from '../../data/nas';
import { useArchitecturalReveal } from '../../hooks/useMotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

const HIGHLIGHT_WORDS = new Set([
  'architectural',
  'structural',
  'NAS',
  'Design',
  '&',
  'Construction,',
  'daylight',
  'cross-ventilation',
  'R.C.C.',
]);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const wordsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const statsRef = useRef<(HTMLSpanElement | null)[]>([]);

  useArchitecturalReveal(sectionRef);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      const validWords = wordsRef.current.filter(Boolean);
      if (!prefersReduced && validWords.length > 0) {
        gsap.fromTo(
          validWords,
          { opacity: 0.2 },
          {
            opacity: 1,
            stagger: 0.04,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 84%',
              end: 'top 28%',
              scrub: 0.45,
            },
          }
        );
      }

      // Count-up studio proof stats
      STUDIO_STATS.forEach((stat, idx) => {
        const el = statsRef.current[idx];
        if (!el) return;
        if (prefersReduced || stat.value === 0) {
          el.textContent = `${stat.value}${stat.suffix}`;
          return;
        }
        const obj = { val: 0 };
        gsap.to(obj, {
          val: stat.value,
          duration: 1.35,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            const decimals = 'decimals' in stat ? stat.decimals : 0;
            el.textContent = `${obj.val.toFixed(decimals)}${stat.suffix}`;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      className="py-24 sm:py-32 bg-nas-alabaster border-b border-nas-navy/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div data-reveal="heading">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-nas-amber-text mb-3">
              01 // Studio Manifesto
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.025em] text-nas-navy leading-tight">
              Design &amp; Structure,{' '}
              <span className="font-serif italic font-normal text-nas-amber-text">
                Never Split.
              </span>
            </h2>
          </div>

          <div
            data-reveal="up"
            className="inline-flex items-center gap-3.5 bg-white border border-nas-navy/12 rounded-2xl px-4 py-3 shadow-sm self-start md:self-auto"
          >
            <img
              src="/assets/nas-logo-mark.webp"
              alt="NAS Seal"
              width={40}
              height={40}
              loading="lazy"
              className="h-10 w-10 object-contain"
            />
            <div className="border-l border-nas-navy/12 pl-3.5">
              <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-nas-amber-text">
                Nungambakkam Studio
              </div>
              <div className="font-display text-sm font-bold text-nas-navy">
                B.Arch + B.Tech Civil
              </div>
            </div>
          </div>
        </div>

        <div data-reveal="rule" className="w-full h-px bg-nas-navy/12 mb-10" />

        {/* Scroll-Scrubbed Word Reveal Manifesto */}
        <div
          data-reveal="up"
          className="bg-white border border-nas-navy/10 rounded-3xl p-7 sm:p-12 lg:p-14 shadow-[0_12px_40px_rgba(7,22,46,0.05)]"
        >
          <p className="font-display text-2xl sm:text-3xl lg:text-[2.35rem] font-bold leading-[1.32] tracking-[-0.02em] text-nas-navy">
            {MANIFESTO_WORDS.map((word, idx) => {
              const isHighlight = HIGHLIGHT_WORDS.has(word);
              return (
                <span
                  key={idx}
                  ref={(el) => {
                    wordsRef.current[idx] = el;
                  }}
                  className={`inline-block mr-[0.28em] ${
                    isHighlight ? 'text-nas-amber-text' : 'text-nas-navy'
                  }`}
                >
                  {word}
                </span>
              );
            })}
          </p>
        </div>

        {/* Animated Engineering Proof Metrics */}
        <div
          data-reveal="stagger-group"
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-8"
        >
          {STUDIO_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              data-reveal-item
              className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-7 shadow-sm hover:border-nas-amber hover:-translate-y-1 hover:shadow-md transition-[border-color,transform,box-shadow] duration-300"
            >
              <div className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-nas-slate mb-2">
                METRIC 0{idx + 1}
              </div>
              <div className="font-display text-3xl sm:text-5xl font-extrabold text-nas-navy tracking-tight">
                <span
                  ref={(el) => {
                    statsRef.current[idx] = el;
                  }}
                >
                  {stat.value}
                  {stat.suffix}
                </span>
              </div>
              <div className="font-display font-bold text-sm sm:text-base text-nas-navy mt-3">
                {stat.label}
              </div>
              <p className="text-xs sm:text-sm text-nas-slate mt-1 leading-snug">{stat.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
