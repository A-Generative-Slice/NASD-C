import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { CHENNAI_SERVICE_AREAS, STUDIO } from '../../data/nas';
import { trackEvent } from '../../lib/analytics';

const FOOTER_LINKS = [
  { href: '/services/', label: 'Services Hub' },
  { href: '/pricing/', label: 'Cost Estimator' },
  { href: '/locations/', label: 'Chennai Areas' },
  { href: '/guides/', label: 'Homeowner Guides' },
  { href: '/#spatial-audit', label: 'Light & Flow Lab' },
  { href: '/#work', label: 'Selected Work' },
  { href: '/#faq', label: 'Chennai FAQ' },
  { href: '/#contact', label: 'Book Consultation' },
] as const;

export function SiteFooter() {
  return (
    <footer className="relative bg-nas-midnight text-white overflow-hidden pt-14 pb-24 md:pb-14 border-t border-white/12">
      <div className="absolute inset-0 blueprint-grid-dark opacity-50 pointer-events-none" />
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -bottom-10 right-4 font-serif italic text-[14rem] sm:text-[22rem] leading-none text-white/[0.035] tracking-tight"
      >
        NAS
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Brand & Socials */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-4">
              <img
                src="/assets/nas-logo-dark-badge.webp"
                alt="NAS Design & Construction"
                width={180}
                height={169}
                loading="lazy"
                className="h-14 w-auto rounded-xl shadow-md"
              />
              <div>
                <div className="font-display font-extrabold text-sm tracking-tight text-white">
                  NAS DESIGN &amp; CONSTRUCTION
                </div>
                <div className="font-mono text-[11px] text-slate-400 mt-0.5">
                  B.Arch + B.Tech Civil · Turnkey Studio, Chennai
                </div>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-sm">
              Integrated residential architecture, climate-responsive passive cooling, bespoke interiors, and disciplined turnkey civil construction from Nungambakkam, Chennai.
            </p>

            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              <a
                href={STUDIO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-full bg-white/8 border border-white/12 hover:bg-nas-amber hover:text-nas-navy hover:border-nas-amber transition-all"
              >
                Instagram
              </a>
              <a
                href={STUDIO.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-full bg-white/8 border border-white/12 hover:bg-nas-amber hover:text-nas-navy hover:border-nas-amber transition-all"
              >
                Facebook
              </a>
              <a
                href={STUDIO.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-full bg-white/8 border border-white/12 hover:bg-nas-amber hover:text-nas-navy hover:border-nas-amber transition-all"
              >
                YouTube
              </a>
              <a
                href={STUDIO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { placement: 'footer' })}
                className="px-3 py-1.5 rounded-full bg-nas-amber/15 border border-nas-amber/40 text-nas-amber hover:bg-nas-amber hover:text-nas-navy transition-all"
              >
                WhatsApp
              </a>
            </div>
          </div>

          {/* Quick Studio Navigation */}
          <nav aria-label="Footer Navigation" className="md:col-span-3">
            <div className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-nas-amber mb-4">
              Explore Studio
            </div>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-y-2.5 gap-x-4 text-xs sm:text-sm text-slate-300">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-nas-amber transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Local SEO NAP Ledger */}
          <address className="md:col-span-4 not-italic">
            <div className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-nas-amber mb-4">
              Nungambakkam Studio Desk
            </div>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-nas-amber shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="block">{STUDIO.address}</span>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1">
                    <a
                      href={STUDIO.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-nas-amber hover:underline"
                    >
                      <span>Google Maps</span>
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </a>
                    <a
                      href={STUDIO.reviewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-slate-200 hover:text-nas-amber hover:underline"
                    >
                      <span>Leave a Review</span>
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-nas-amber shrink-0" aria-hidden="true" />
                <a
                  href={STUDIO.phoneHref}
                  onClick={() => trackEvent('phone_click', { placement: 'footer' })}
                  className="hover:text-nas-amber transition-colors font-mono"
                >
                  {STUDIO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-nas-amber shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${STUDIO.primaryEmail}`}
                  onClick={() => trackEvent('email_click', { placement: 'footer' })}
                  className="hover:text-nas-amber transition-colors break-all"
                >
                  {STUDIO.primaryEmail}
                </a>
              </li>
              <li className="text-[11px] font-mono text-slate-400 pt-1 leading-relaxed">
                Hours: {STUDIO.hoursDetail} (IST, by appointment)
              </li>
            </ul>
          </address>
        </div>

        {/* Service Area Coverage */}
        <div className="py-5 border-b border-white/10 text-[11px] text-slate-400 leading-relaxed">
          <span className="font-mono font-bold uppercase tracking-[0.14em] text-slate-300 mr-2">
            Areas Served:
          </span>
          {CHENNAI_SERVICE_AREAS.join(' · ')}
        </div>

        {/* Copyright & Legal Links */}
        <div className="mt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-400">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-2">
            <p>&copy; 2026 NAS Design &amp; Construction. All Rights Reserved.</p>
            <span aria-hidden="true" className="hidden sm:inline text-white/20">
              |
            </span>
            <a
              href={STUDIO.privacyPolicyUrl}
              onClick={() => trackEvent('privacy_policy_click', { placement: 'footer' })}
              className="text-slate-300 hover:text-nas-amber underline underline-offset-4 transition-colors"
            >
              Privacy Policy
            </a>
          </div>
          <p>
            Crafted with{' '}
            <a
              href="https://a-generative-slice.github.io/A-generative-slice/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-nas-amber hover:underline font-medium"
            >
              A Generative Slice
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
