import { LEADERS } from '../../data/nas';

export function LeadershipSection() {
  return (
    <section id="leadership" className="py-24 sm:py-32 bg-white border-b border-nas-navy/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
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

          <div className="font-mono text-xs font-bold text-nas-navy bg-nas-mist border border-nas-navy/12 px-4 py-2.5 rounded-full self-start md:self-auto">
            DUAL REVIEW ON EVERY DRAWING
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {LEADERS.map((leader) => (
            <article
              key={leader.name}
              className="group rounded-3xl overflow-hidden bg-nas-alabaster border border-slate-200 hover:border-nas-amber transition-all shadow-sm hover:shadow-xl flex flex-col"
            >
              <div className="relative aspect-[4/3] sm:aspect-[16/11] bg-nas-mist overflow-hidden border-b border-slate-200">
                <img
                  src={leader.image}
                  alt={`${leader.name}, ${leader.role} at NAS Design & Construction`}
                  width={leader.width}
                  height={leader.height}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-nas-midnight/90 via-nas-midnight/20 to-transparent" />
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="inline-flex items-center bg-nas-navy text-white border border-nas-amber/65 px-3 py-1 rounded-full font-mono text-xs font-bold tracking-wide shadow">
                    {leader.credential}
                  </span>
                  <span className="font-mono text-[11px] font-bold bg-white/90 text-nas-navy px-2.5 py-1 rounded-md shadow-sm">
                    {leader.code}
                  </span>
                </div>
                <div className="absolute bottom-5 left-6 right-6 text-white">
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
                    {leader.name}
                  </h3>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-nas-amber font-bold mt-1">
                    {leader.role}
                  </p>
                </div>
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-5">
                <p className="text-sm sm:text-base text-nas-slate leading-relaxed">{leader.bio}</p>
                <div className="flex flex-wrap gap-2 pt-3 border-t border-slate-200/80">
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
