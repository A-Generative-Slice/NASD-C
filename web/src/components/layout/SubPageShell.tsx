import type { ReactNode } from 'react';
import { ArrowUpRight, ChevronRight, Phone } from 'lucide-react';
import { STUDIO } from '../../data/nas';
import type { BreadcrumbCrumb } from '../../data/pages';
import { SiteFooter } from './SiteFooter';
import { trackEvent } from '../../lib/analytics';

interface SubPageShellProps {
  activeNav: 'pricing' | 'services' | 'locations' | 'guides';
  breadcrumbs: BreadcrumbCrumb[];
  children: ReactNode;
}

const SUB_NAV = [
  { key: 'services', href: '/services/', label: 'Services', short: 'Services' },
  { key: 'pricing', href: '/pricing/', label: 'Cost Estimator', short: 'Pricing' },
  { key: 'locations', href: '/locations/', label: 'Chennai Areas', short: 'Areas' },
  { key: 'guides', href: '/guides/', label: 'Guides', short: 'Guides' },
] as const;

export function SubPageShell({ activeNav, breadcrumbs, children }: SubPageShellProps) {
  return (
    <div className="min-h-screen flex flex-col bg-nas-alabaster text-nas-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:bg-nas-amber focus:text-nas-navy focus:px-5 focus:py-3 focus:rounded-full focus:font-display focus:text-sm focus:font-extrabold focus:shadow-xl"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-50 px-3 sm:px-6 py-3 bg-nas-alabaster/92 backdrop-blur-xl border-b border-nas-navy/10">
        <div className="mx-auto max-w-7xl flex items-center justify-between gap-3">
          <a href="/" className="flex items-center gap-2.5 shrink-0 group" aria-label="NAS Design & Construction Home">
            <img
              src="/assets/nas-logo-mark.webp"
              alt="NAS Design & Construction"
              width={40}
              height={40}
              className="h-9 w-9 object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <div className="hidden sm:flex flex-col leading-none">
              <span className="font-display font-extrabold text-xs tracking-tight text-nas-navy">
                NAS DESIGN
              </span>
              <span className="font-mono text-[9px] font-bold tracking-[0.14em] text-nas-amber-text uppercase mt-0.5">
                CHENNAI
              </span>
            </div>
          </a>

          <nav aria-label="Secondary Page Navigation" className="hidden md:flex items-center gap-1 bg-nas-mist border border-nas-navy/10 rounded-full p-1">
            <a
              href="/"
              className="px-3.5 py-1.5 rounded-full font-display text-xs font-bold text-nas-navy/75 hover:text-nas-navy transition-colors whitespace-nowrap"
            >
              Home
            </a>
            {SUB_NAV.map((item) => {
              const active = activeNav === item.key;
              return (
                <a
                  key={item.key}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`px-3.5 py-1.5 rounded-full font-display text-xs font-bold transition-colors whitespace-nowrap ${
                    active ? 'bg-nas-navy text-white shadow-sm' : 'text-nas-navy/75 hover:text-nas-navy'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={STUDIO.phoneHref}
              onClick={() => trackEvent('phone_click', { placement: 'subpage_header' })}
              className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-nas-navy/15 bg-white hover:border-nas-amber text-nas-navy font-mono text-xs font-bold transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-nas-amber-text" aria-hidden="true" />
              <span>{STUDIO.phoneDisplay}</span>
            </a>
            <a
              href="/#contact"
              className="inline-flex items-center gap-1.5 bg-nas-navy hover:bg-nas-amber text-white hover:text-nas-navy px-4 py-2 rounded-full font-display text-xs font-bold transition-colors whitespace-nowrap"
            >
              <span>Book Review</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Compact mobile strip — all 5 links visible without horizontal clipping at 360–390px */}
        <nav aria-label="Mobile Section Links" className="md:hidden mt-2.5 flex items-center justify-between gap-1">
          <a
            href="/"
            className="flex-1 text-center px-2 py-1.5 rounded-full bg-white border border-nas-navy/12 font-mono text-[10px] font-bold uppercase tracking-wider text-nas-navy whitespace-nowrap"
          >
            Home
          </a>
          {SUB_NAV.map((item) => {
            const active = activeNav === item.key;
            return (
              <a
                key={item.key}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`flex-1 text-center px-2 py-1.5 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider border whitespace-nowrap ${
                  active
                    ? 'bg-nas-navy text-white border-nas-navy'
                    : 'bg-white text-nas-navy border-nas-navy/12'
                }`}
              >
                {item.short}
              </a>
            );
          })}
        </nav>
      </header>

      <nav aria-label="Breadcrumb" className="bg-nas-mist/70 border-b border-nas-navy/8">
        <ol className="mx-auto max-w-7xl px-4 sm:px-8 py-3 flex flex-wrap items-center gap-1.5 text-xs font-mono text-nas-slate">
          {breadcrumbs.map((crumb, idx) => {
            const isLast = idx === breadcrumbs.length - 1;
            return (
              <li key={crumb.href} className="inline-flex items-center gap-1.5">
                {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-nas-slate/60" aria-hidden="true" />}
                {isLast ? (
                  <span aria-current="page" className="text-nas-navy font-bold">
                    {crumb.name}
                  </span>
                ) : (
                  <a href={crumb.href} className="hover:text-nas-navy hover:underline">
                    {crumb.name}
                  </a>
                )}
              </li>
            );
          })}
        </ol>
      </nav>

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
      </main>

      <SiteFooter />
    </div>
  );
}
