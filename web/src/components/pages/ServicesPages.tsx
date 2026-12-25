import { ArrowUpRight, Check } from 'lucide-react';
import { buildWebpSrcSet } from '../../data/nas';
import { LOCATION_PAGES, SERVICE_PAGES, type ServicePageData } from '../../data/pages';
import { SubPageShell } from '../layout/SubPageShell';

export function ServicesHubPage() {
  return (
    <SubPageShell
      activeNav="services"
      breadcrumbs={[
        { name: 'Home', href: '/' },
        { name: 'Services', href: '/services/' },
      ]}
    >
      <section className="py-14 sm:py-20 bg-nas-midnight text-white blueprint-grid-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="max-w-3xl">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-nas-amber mb-3">
            Six Integrated Disciplines
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-tight">
            Architecture, Turnkey Civil &amp; Interior{' '}
            <span className="font-serif italic font-normal text-nas-amber">Services in Chennai.</span>
          </h1>
          <p className="mt-4 text-sm sm:text-lg text-slate-200 leading-relaxed">
            Every NAS commission brings Principal Architect A. Roshan Sanofar (B.Arch) and Director N. Abdul Hakeem (B.Tech Civil) onto the same drawing set and site schedule.
          </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-nas-alabaster">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICE_PAGES.map((svc) => (
            <article
              key={svc.slug}
              className="group rounded-3xl overflow-hidden bg-white border border-nas-navy/12 hover:border-nas-amber shadow-sm hover:shadow-xl transition-all flex flex-col"
            >
              <div className="aspect-[16/10] overflow-hidden bg-nas-midnight">
                <img
                  src={svc.image}
                  srcSet={buildWebpSrcSet(svc.image)}
                  sizes="(max-width: 767px) 92vw, (max-width: 1023px) 46vw, 380px"
                  alt={svc.title}
                  width={1376}
                  height={768}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-nas-amber-text">
                    {svc.tag}
                  </span>
                  <h2 className="font-display text-xl font-extrabold text-nas-navy mt-1">
                    {svc.title}
                  </h2>
                  <p className="text-sm text-nas-slate mt-2 leading-relaxed">{svc.heroLead}</p>
                </div>
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="font-mono text-[11px] font-bold text-nas-navy">
                    {svc.indicativeRangeLabel}
                  </span>
                  <a
                    href={svc.path}
                    className="inline-flex items-center gap-1 font-display text-xs font-extrabold text-nas-navy hover:text-nas-amber-text"
                  >
                    <span>Explore</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </SubPageShell>
  );
}

export function ServiceDetailPage({ service }: { service: ServicePageData }) {
  const related = SERVICE_PAGES.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <SubPageShell
      activeNav="services"
      breadcrumbs={[
        { name: 'Home', href: '/' },
        { name: 'Services', href: '/services/' },
        { name: service.title, href: service.path },
      ]}
    >
      <section className="py-14 sm:py-20 bg-nas-midnight text-white blueprint-grid-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-nas-amber">
              {service.tag} · CHENNAI STUDIO
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-tight mt-3">
              {service.title}
            </h1>
            <p className="mt-4 text-sm sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
              {service.heroLead}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="/#contact"
                className="inline-flex items-center gap-2 bg-nas-amber hover:bg-nas-amber-hover text-nas-navy px-6 py-3 rounded-full font-display text-sm font-extrabold transition-colors"
              >
                <span>Request Feasibility Review</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="/pricing/"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/25 text-white px-6 py-3 rounded-full font-display text-sm font-bold transition-colors"
              >
                <span>Open Cost Estimator</span>
              </a>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border border-white/15 shadow-2xl aspect-[16/10] bg-nas-navy">
              <img
                src={service.image}
                srcSet={buildWebpSrcSet(service.image)}
                sizes="(max-width: 1023px) 92vw, 520px"
                alt={service.title}
                width={1376}
                height={768}
                fetchPriority="high"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-b border-nas-navy/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-8">
            <div className="rounded-3xl bg-nas-mist border border-nas-navy/10 p-6 sm:p-8">
              <h2 className="font-display text-2xl font-extrabold text-nas-navy mb-4">
                Included Deliverables
              </h2>
              <ul className="space-y-3">
                {service.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-3 text-sm sm:text-base text-nas-ink">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-nas-navy text-nas-amber flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-nas-alabaster border border-slate-200 p-6 sm:p-8">
              <h2 className="font-display text-2xl font-extrabold text-nas-navy mb-4">
                Chennai Engineering Edge
              </h2>
              <ul className="space-y-3">
                {service.chennaiEdge.map((pt) => (
                  <li key={pt} className="flex items-start gap-3 text-sm sm:text-base text-nas-ink">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-nas-amber text-nas-navy flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-nas-navy text-white p-6 sm:p-8 shadow-lg">
              <div className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-nas-amber">
                Indicative Chennai Range
              </div>
              <div className="font-display text-2xl font-extrabold mt-1">
                {service.indicativeRangeLabel}
              </div>
              <p className="text-xs sm:text-sm text-slate-300 mt-3 leading-relaxed">
                {service.indicativeRangeNote}
              </p>
              <a
                href="/pricing/"
                className="mt-5 inline-flex items-center gap-2 bg-nas-amber text-nas-navy px-5 py-2.5 rounded-full font-display text-xs font-extrabold"
              >
                <span>Estimate Your Area</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8">
              <h2 className="font-display text-lg font-extrabold text-nas-navy mb-3">
                Ideal For
              </h2>
              <ul className="space-y-2.5 text-sm text-nas-slate">
                {service.idealFor.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-nas-amber mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-nas-mist border border-nas-navy/10 p-6">
              <div className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-nas-amber-text mb-3">
                Neighborhoods Served
              </div>
              <div className="flex flex-wrap gap-2">
                {LOCATION_PAGES.slice(0, 6).map((loc) => (
                  <a
                    key={loc.slug}
                    href={loc.path}
                    className="px-3 py-1 rounded-full bg-white border border-nas-navy/12 text-xs font-bold text-nas-navy hover:border-nas-amber"
                  >
                    {loc.name}
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="py-14 bg-nas-mist border-b border-nas-navy/10">
        <div className="mx-auto max-w-4xl px-4 sm:px-8 space-y-4">
          <h2 className="font-display text-2xl font-extrabold text-nas-navy mb-4">
            Common Questions
          </h2>
          {service.faqs.map((faq) => (
            <details key={faq.question} className="nas-faq-item rounded-2xl bg-white border border-nas-navy/12 overflow-hidden" open>
              <summary className="nas-faq-summary px-5 py-4 font-display text-base font-bold text-nas-navy cursor-pointer">
                {faq.question}
              </summary>
              <p className="px-5 pb-5 text-sm text-nas-slate leading-relaxed">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <h2 className="font-display text-2xl font-extrabold text-nas-navy mb-6">
            Related Studio Disciplines
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {related.map((r) => (
              <a
                key={r.slug}
                href={r.path}
                className="rounded-2xl bg-nas-alabaster border border-slate-200 hover:border-nas-amber p-5 transition-colors"
              >
                <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-nas-amber-text">
                  {r.tag}
                </div>
                <div className="font-display text-lg font-extrabold text-nas-navy mt-1">{r.title}</div>
                <div className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-nas-navy">
                  <span>View Scope</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </SubPageShell>
  );
}
