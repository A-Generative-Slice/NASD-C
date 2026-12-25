import { ArrowUpRight, Compass, MapPin, ShieldCheck, Sun } from 'lucide-react';
import { LOCATION_PAGES, SERVICE_PAGES, type LocationPageData } from '../../data/pages';
import { SubPageShell } from '../layout/SubPageShell';

export function LocationsHubPage() {
  return (
    <SubPageShell
      activeNav="locations"
      breadcrumbs={[
        { name: 'Home', href: '/' },
        { name: 'Chennai Locations', href: '/locations/' },
      ]}
    >
      <section className="py-14 sm:py-20 bg-nas-midnight text-white blueprint-grid-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="max-w-3xl">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-nas-amber mb-3">
            Chennai Neighborhood Coverage
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-tight">
            Architecture &amp; Turnkey Builds Across{' '}
            <span className="font-serif italic font-normal text-nas-amber">Chennai.</span>
          </h1>
          <p className="mt-4 text-sm sm:text-lg text-slate-200 leading-relaxed">
            Every Chennai neighborhood has distinct soil profiles, sea-breeze exposure, water tables, and plot geometry. Select your locality below for practical engineering notes from our Nungambakkam studio.
          </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-nas-alabaster">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {LOCATION_PAGES.map((loc) => (
            <a
              key={loc.slug}
              href={loc.path}
              className="group rounded-3xl bg-white border border-nas-navy/12 hover:border-nas-amber p-6 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between gap-4"
            >
              <div>
                <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-nas-amber-text">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{loc.zone}</span>
                </div>
                <h2 className="font-display text-2xl font-extrabold text-nas-navy mt-2 group-hover:text-nas-amber-text transition-colors">
                  {loc.name}
                </h2>
                <p className="text-xs sm:text-sm text-nas-slate mt-2 leading-relaxed">
                  {loc.heroLead}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 font-display text-xs font-extrabold text-nas-navy">
                <span>View Local Notes</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </section>
    </SubPageShell>
  );
}

export function LocationDetailPage({ location }: { location: LocationPageData }) {
  const focusSvcs = SERVICE_PAGES.filter((s) => location.focusServices.includes(s.slug));
  const otherLocs = LOCATION_PAGES.filter((l) => l.slug !== location.slug).slice(0, 4);

  return (
    <SubPageShell
      activeNav="locations"
      breadcrumbs={[
        { name: 'Home', href: '/' },
        { name: 'Chennai Locations', href: '/locations/' },
        { name: location.name, href: location.path },
      ]}
    >
      <section className="py-14 sm:py-20 bg-nas-midnight text-white blueprint-grid-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="max-w-3xl">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-nas-amber mb-3 inline-flex items-center gap-2">
            <MapPin className="w-4 h-4" aria-hidden="true" />
            <span>{location.zone}</span>
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-tight">
            Architects &amp; Turnkey Construction in{' '}
            <span className="font-serif italic font-normal text-nas-amber">{location.name}, Chennai.</span>
          </h1>
          <p className="mt-4 text-sm sm:text-lg text-slate-200 leading-relaxed">{location.heroLead}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="/#contact"
              className="inline-flex items-center gap-2 bg-nas-amber hover:bg-nas-amber-hover text-nas-navy px-6 py-3 rounded-full font-display text-sm font-extrabold"
            >
              <span>Book Site Feasibility</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="/pricing/"
              className="inline-flex items-center gap-2 bg-white/10 border border-white/25 text-white px-6 py-3 rounded-full font-display text-sm font-bold hover:bg-white/20"
            >
              <span>Estimate Construction Cost</span>
            </a>
          </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-b border-nas-navy/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-3xl bg-nas-mist border border-nas-navy/10 p-6 sm:p-8">
            <Compass className="w-6 h-6 text-nas-amber-text mb-3" aria-hidden="true" />
            <h2 className="font-display text-xl font-extrabold text-nas-navy">Plot &amp; Architecture Profile</h2>
            <p className="text-sm text-nas-slate mt-2 leading-relaxed">{location.plotProfile}</p>
          </div>
          <div className="rounded-3xl bg-nas-mist border border-nas-navy/10 p-6 sm:p-8">
            <ShieldCheck className="w-6 h-6 text-nas-amber-text mb-3" aria-hidden="true" />
            <h2 className="font-display text-xl font-extrabold text-nas-navy">Soil &amp; Foundation Considerations</h2>
            <p className="text-sm text-nas-slate mt-2 leading-relaxed">{location.soilNote}</p>
          </div>
          <div className="rounded-3xl bg-nas-mist border border-nas-navy/10 p-6 sm:p-8">
            <Sun className="w-6 h-6 text-nas-amber-text mb-3" aria-hidden="true" />
            <h2 className="font-display text-xl font-extrabold text-nas-navy">Climate, Heat &amp; Ventilation</h2>
            <p className="text-sm text-nas-slate mt-2 leading-relaxed">{location.climateNote}</p>
          </div>
          <div className="rounded-3xl bg-nas-mist border border-nas-navy/10 p-6 sm:p-8">
            <MapPin className="w-6 h-6 text-nas-amber-text mb-3" aria-hidden="true" />
            <h2 className="font-display text-xl font-extrabold text-nas-navy">Approvals &amp; Studio Access</h2>
            <p className="text-sm text-nas-slate mt-2 leading-relaxed">{location.cmdaNote}</p>
            <p className="text-xs font-mono font-bold text-nas-navy mt-3">{location.distanceNote}</p>
          </div>
        </div>
      </section>

      <section className="py-14 bg-nas-alabaster border-b border-nas-navy/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <h2 className="font-display text-2xl font-extrabold text-nas-navy mb-6">
            Core Services Available in {location.name}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {focusSvcs.map((svc) => (
              <a
                key={svc.slug}
                href={svc.path}
                className="rounded-2xl bg-white border border-slate-200 hover:border-nas-amber p-5 transition-colors"
              >
                <div className="font-mono text-[10px] font-bold uppercase text-nas-amber-text">{svc.tag}</div>
                <div className="font-display text-base font-extrabold text-nas-navy mt-1">{svc.title}</div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-nas-navy">
                  <span>View Scope</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>

          <div className="mt-10 space-y-3 max-w-3xl">
            {location.faqs.map((faq) => (
              <details key={faq.question} className="nas-faq-item rounded-2xl bg-white border border-nas-navy/12 overflow-hidden" open>
                <summary className="nas-faq-summary px-5 py-4 font-display text-base font-bold text-nas-navy cursor-pointer">
                  {faq.question}
                </summary>
                <p className="px-5 pb-5 text-sm text-nas-slate leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 flex flex-wrap items-center gap-2.5">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-nas-slate mr-2">
            Other Chennai Areas:
          </span>
          {otherLocs.map((l) => (
            <a
              key={l.slug}
              href={l.path}
              className="px-3.5 py-1.5 rounded-full bg-nas-mist border border-nas-navy/12 hover:border-nas-amber text-xs font-bold text-nas-navy"
            >
              {l.name}
            </a>
          ))}
        </div>
      </section>
    </SubPageShell>
  );
}
