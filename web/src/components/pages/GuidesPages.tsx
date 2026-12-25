import { ArrowUpRight, BookOpen, Check } from 'lucide-react';
import { GUIDE_PAGES, type GuidePageData } from '../../data/pages';
import { SubPageShell } from '../layout/SubPageShell';

export function GuidesHubPage() {
  return (
    <SubPageShell
      activeNav="guides"
      breadcrumbs={[
        { name: 'Home', href: '/' },
        { name: 'Guides', href: '/guides/' },
      ]}
    >
      <section className="py-14 sm:py-20 bg-nas-midnight text-white blueprint-grid-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="max-w-3xl">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-nas-amber mb-3 inline-flex items-center gap-2">
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            <span>Homeowner Knowledge Hub</span>
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-tight">
            Practical Chennai Building &amp;{' '}
            <span className="font-serif italic font-normal text-nas-amber">Architecture Guides.</span>
          </h1>
          <p className="mt-4 text-sm sm:text-lg text-slate-200 leading-relaxed">
            Direct, engineering-grounded answers on turnkey costs, BOQ transparency, passive cooling for West-facing plots, CMDA checklists, coastal plywood durability, and Chennai soil conditions.
          </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-nas-alabaster">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {GUIDE_PAGES.map((guide) => (
            <article
              key={guide.slug}
              className="group rounded-3xl bg-white border border-nas-navy/12 hover:border-nas-amber p-6 sm:p-7 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-[10px] font-bold uppercase tracking-wider text-nas-amber-text">
                  <span>{guide.category}</span>
                  <span className="text-nas-slate">{guide.readTime}</span>
                </div>
                <h2 className="font-display text-xl font-extrabold text-nas-navy mt-2 group-hover:text-nas-amber-text transition-colors leading-snug">
                  {guide.title}
                </h2>
                <p className="text-sm text-nas-slate mt-3 leading-relaxed line-clamp-3">
                  {guide.quickAnswer}
                </p>
              </div>
              <a
                href={guide.path}
                className="inline-flex items-center gap-1.5 font-display text-xs font-extrabold text-nas-navy pt-4 border-t border-slate-100"
              >
                <span>Read Full Guide</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </section>
    </SubPageShell>
  );
}

export function GuideDetailPage({ guide }: { guide: GuidePageData }) {
  const related = GUIDE_PAGES.filter((g) => guide.relatedGuideSlugs.includes(g.slug));

  return (
    <SubPageShell
      activeNav="guides"
      breadcrumbs={[
        { name: 'Home', href: '/' },
        { name: 'Guides', href: '/guides/' },
        { name: guide.shortTitle, href: guide.path },
      ]}
    >
      <article>
        <header className="py-14 sm:py-18 bg-nas-midnight text-white blueprint-grid-dark">
          <div className="mx-auto max-w-4xl px-4 sm:px-8">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-nas-amber mb-3">
              <span>{guide.category}</span>
              <span aria-hidden="true" className="text-white/30">·</span>
              <span className="text-slate-300">{guide.readTime}</span>
              <span aria-hidden="true" className="text-white/30">·</span>
              <span className="text-slate-300">Updated {guide.updatedDate}</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-tight">
              {guide.title}
            </h1>
            <p className="text-xs font-mono text-slate-300 mt-4">
              Reviewed by A. Roshan Sanofar (B.Arch) &amp; N. Abdul Hakeem (B.Tech Civil) · Nungambakkam, Chennai
            </p>
          </div>
        </header>

        <div className="mx-auto max-w-4xl px-4 sm:px-8 py-12 sm:py-16 space-y-10">
          {/* Direct Answer-First Summary (AEO / GEO block) */}
          <div className="rounded-3xl bg-nas-mist border-l-4 border-nas-amber p-6 sm:p-8">
            <div className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-nas-amber-text mb-2">
              Quick Answer
            </div>
            <p className="text-base sm:text-lg font-medium text-nas-navy leading-relaxed">
              {guide.quickAnswer}
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 p-6">
            <h2 className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-nas-navy mb-3">
              Key Takeaways
            </h2>
            <ul className="space-y-2.5 text-sm text-nas-ink">
              {guide.keyTakeaways.map((t) => (
                <li key={t} className="flex items-start gap-2.5">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-nas-amber text-nas-navy flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          {guide.sections.map((sec) => (
            <section key={sec.heading} className="space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-nas-navy tracking-tight">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((p) => (
                <p key={p} className="text-sm sm:text-base text-nas-slate leading-relaxed">
                  {p}
                </p>
              ))}
              {sec.bullets && (
                <ul className="space-y-2.5 pt-1 text-sm sm:text-base text-nas-ink">
                  {sec.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <span className="w-2 h-2 rounded-full bg-nas-amber mt-2 shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
              {sec.table && (
                <div className="overflow-x-auto rounded-2xl border border-nas-navy/12 shadow-sm mt-4">
                  <table className="w-full min-w-[560px] text-left border-collapse text-sm">
                    <caption className="sr-only">{sec.table.caption}</caption>
                    <thead className="bg-nas-navy text-white font-mono text-xs uppercase tracking-wider">
                      <tr>
                        {sec.table.headers.map((h) => (
                          <th key={h} className="py-3.5 px-4">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                      {sec.table.rows.map((row) => (
                        <tr key={row[0]} className="hover:bg-nas-mist/50">
                          {row.map((cell, idx) => (
                            <td
                              key={`${row[0]}-${idx}`}
                              className={`py-3.5 px-4 ${idx === 0 ? 'font-display font-bold text-nas-navy' : 'text-nas-slate'}`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}

          <section className="space-y-3 pt-4">
            <h2 className="font-display text-2xl font-extrabold text-nas-navy">
              Frequently Asked Questions
            </h2>
            {guide.faqs.map((faq) => (
              <details key={faq.question} className="nas-faq-item rounded-2xl bg-white border border-nas-navy/12 overflow-hidden" open>
                <summary className="nas-faq-summary px-5 py-4 font-display text-base font-bold text-nas-navy cursor-pointer">
                  {faq.question}
                </summary>
                <p className="px-5 pb-5 text-sm text-nas-slate leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </section>

          <div className="rounded-3xl bg-nas-navy text-white p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <div className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-nas-amber">
                Next Step
              </div>
              <p className="font-display text-lg sm:text-xl font-bold mt-1">{guide.ctaText}</p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href="/pricing/"
                className="inline-flex items-center gap-2 bg-nas-amber text-nas-navy px-5 py-2.5 rounded-full font-display text-xs sm:text-sm font-extrabold"
              >
                <span>Cost Estimator</span>
              </a>
              <a
                href="/#contact"
                className="inline-flex items-center gap-2 bg-white/12 border border-white/25 text-white px-5 py-2.5 rounded-full font-display text-xs sm:text-sm font-bold"
              >
                <span>Contact Studio</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {related.length > 0 && (
            <section className="pt-4">
              <h2 className="font-display text-xl font-extrabold text-nas-navy mb-4">Related Guides</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {related.map((r) => (
                  <a
                    key={r.slug}
                    href={r.path}
                    className="rounded-2xl bg-nas-mist border border-nas-navy/10 hover:border-nas-amber p-5 transition-colors"
                  >
                    <div className="font-mono text-[10px] font-bold uppercase text-nas-amber-text">{r.category}</div>
                    <div className="font-display text-base font-extrabold text-nas-navy mt-1">{r.title}</div>
                  </a>
                ))}
              </div>
            </section>
          )}
        </div>
      </article>
    </SubPageShell>
  );
}
