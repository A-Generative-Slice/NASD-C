import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { buildWebpSrcSet, LEADERS } from '../../data/nas';
import { useArchitecturalReveal } from '../../hooks/useMotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

export function LeadershipSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRefs = useRef<(HTMLImageElement | null)[]>([]);

  useArchitecturalReveal(sectionRef);

  // Subtle compositor vertical portrait parallax on desktop only
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      portraitRefs.current.forEach((img) => {
        if (!img) return;
        gsap.fromTo(
          img,
          { yPercent: -3, scale: 1.06 },
          {
            yPercent: 3,
            scale: 1.06,
            ease: 'none',
            scrollTrigger: {
              trigger: img.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.4,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="leadership"
      ref={sectionRef}
      className="py-24 sm:py-32 bg-white border-b border-nas-navy/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div data-reveal="heading" className="max-w-2xl">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-nas-amber-text mb-3">
              06 // Principal Leadership
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.025em] text-nas-navy leading-tight">
              The People{' '}
              <span className="font-serif italic font-normal text-nas-amber-text">
                Behind the Build.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-nas-slate mt-4 leading-relaxed">
              Every NAS project in Chennai is led directly by a licensed Architect and a Civil Engineer working side by side, never delegated away to unverified subcontractors.
            </p>
          </div>

          <div
            data-reveal="up"
            className="font-mono text-xs font-bold text-nas-navy bg-nas-mist border border-nas-navy/12 px-4 py-2.5 rounded-full self-start md:self-auto"
          >
            DUAL REVIEW ON EVERY DRAWING
          </div>
        </div>

        <div data-reveal="rule" className="w-full h-px bg-nas-navy/10 mb-12" />

        {/* Clean Uncropped 4:5 Portrait Cards (Zero Overlay Covering Faces or Attire) */}
        <div data-reveal="stagger-group" className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {LEADERS.map((leader, idx) => (
            <article
              key={leader.name}
              data-reveal-item
              className="group rounded-3xl overflow-hidden bg-nas-alabaster border border-slate-200 hover:border-nas-amber transition-[border-color,box-shadow] duration-300 shadow-sm hover:shadow-xl grid grid-cols-1 sm:grid-cols-12"
            >
              {/* Full Clear 4:5 Portrait Frame with Zero Text or Gradient Over Subject */}
              <div
                data-reveal="clip"
                className="sm:col-span-5 relative aspect-[4/5] sm:aspect-auto sm:min-h-[340px] bg-[#E2E6EC] overflow-hidden border-b sm:border-b-0 sm:border-r border-slate-200"
              >
                <img
                  ref={(img) => {
                    portraitRefs.current[idx] = img;
                  }}
                  src={leader.image}
                  srcSet={buildWebpSrcSet(leader.image, leader.width)}
                  sizes="(max-width: 639px) 92vw, (max-width: 1023px) 40vw, 260px"
                  alt={`${leader.name}, ${leader.role} at NAS Design & Construction`}
                  width={leader.width}
                  height={leader.height}
                  loading="lazy"
                  className="w-full h-full object-cover object-top will-change-transform transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>

              {/* Clean Editorial Details Panel Beside / Below Portrait */}
              <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-5">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center bg-nas-navy text-white border border-nas-amber/65 px-3 py-1 rounded-full font-mono text-[11px] font-bold tracking-wide">
                      {leader.credential}
                    </span>
                    <span className="font-mono text-[11px] font-bold text-nas-slate bg-white border border-slate-200 px-2.5 py-1 rounded-md">
                      {leader.code}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-[1.75rem] font-extrabold text-nas-navy tracking-tight leading-tight">
                    {leader.name}
                  </h3>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-nas-amber-text font-bold mt-1.5">
                    {leader.role}
                  </p>

                  <div className="w-10 h-[2px] bg-nas-amber my-4" />

                  <p className="text-sm text-nas-slate leading-relaxed">{leader.bio}</p>
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-200/80">
                  {leader.focus.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-white border border-nas-navy/12 font-mono text-[11px] font-bold text-nas-navy"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
