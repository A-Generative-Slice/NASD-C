import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react';
import { STUDIO } from '../../data/nas';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'manifesto', label: 'Studio' },
  { id: 'disciplines', label: 'Disciplines' },
  { id: 'spatial-audit', label: 'Light & Flow' },
  { id: 'work', label: 'Work' },
  { id: 'process', label: 'Process' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'contact', label: 'Contact' },
] as const;

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const y = window.scrollY + 180;
      let current = 'home';
      for (const item of NAV_LINKS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= y) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
        <div
          className={`pointer-events-auto mx-auto max-w-7xl rounded-full transition-all duration-300 px-3 sm:px-4 py-2 flex items-center justify-between gap-2 ${
            scrolled
              ? 'bg-white/95 backdrop-blur-xl shadow-[0_12px_36px_rgba(7,22,46,0.14)] border border-nas-navy/12'
              : 'bg-white/90 backdrop-blur-lg shadow-[0_8px_28px_rgba(7,22,46,0.18)] border border-white/60'
          }`}
        >
          {/* Brand Logo Lockup */}
          <a
            href="#home"
            className="flex items-center gap-2.5 pl-1 pr-2 shrink-0 group"
            aria-label="NAS Design & Construction Home"
          >
            <img
              src="assets/nas-logo-light.png"
              alt="NAS Design & Construction"
              width={44}
              height={40}
              className="h-9 sm:h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <div className="hidden xl:flex flex-col leading-none">
              <span className="font-display font-extrabold text-xs tracking-tight text-nas-navy">
                NAS DESIGN
              </span>
              <span className="font-mono text-[9px] font-bold tracking-[0.14em] text-nas-amber-text uppercase mt-0.5">
                CHENNAI
              </span>
            </div>
          </a>

          {/* Centered Floating Pill Navigation (Desktop) */}
          <nav
            className="hidden lg:flex items-center gap-0.5 bg-nas-mist/80 border border-nas-navy/8 rounded-full p-1"
            aria-label="Primary Navigation"
          >
            {NAV_LINKS.slice(0, 7).map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`px-3.5 py-1.5 rounded-full font-display text-xs font-bold tracking-tight transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-nas-navy text-white shadow-sm'
                      : 'text-nas-navy/75 hover:text-nas-navy hover:bg-white/80'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right Action Pills */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={STUDIO.phoneHref}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-nas-navy/15 bg-nas-mist/80 hover:border-nas-amber text-nas-navy font-mono text-xs font-bold transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-nas-amber-text" aria-hidden="true" />
              <span>{STUDIO.phoneDisplay}</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 bg-nas-navy hover:bg-nas-amber text-white hover:text-nas-navy px-4 py-2 rounded-full font-display text-xs sm:text-sm font-bold tracking-tight transition-all shadow-sm whitespace-nowrap"
            >
              <span>Book Review</span>
              <span className="w-5 h-5 rounded-full bg-nas-amber text-nas-navy flex items-center justify-center">
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open Navigation Menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-studio-drawer"
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-nas-mist border border-nas-navy/15 text-nas-navy hover:border-nas-amber transition-colors"
            >
              <Menu className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Midnight Oxford Mobile Drawer */}
      <div
        id="mobile-studio-drawer"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-[80] bg-nas-midnight blueprint-grid-dark text-white flex flex-col justify-between p-6 sm:p-10 transition-transform duration-400 ease-out overflow-y-auto ${
          menuOpen ? 'translate-x-0 pointer-events-auto' : 'translate-x-full pointer-events-none'
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/12 pb-5">
          <img
            src="assets/nas-logo-dark-badge.png"
            alt="NAS Design & Construction"
            width={160}
            height={56}
            className="h-12 w-auto rounded-lg"
          />
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close Navigation Menu"
            className="w-11 h-11 rounded-full bg-white/10 border border-white/15 flex items-center justify-center hover:bg-nas-amber hover:text-nas-navy transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <nav className="flex flex-col gap-3 my-auto py-8" aria-label="Mobile Navigation">
          {NAV_LINKS.map((item, idx) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setMenuOpen(false)}
              className="group flex items-baseline gap-4 py-1 font-display text-3xl sm:text-4xl font-extrabold tracking-tight hover:text-nas-amber transition-colors"
            >
              <span className="font-mono text-xs text-nas-amber font-bold">
                {String(idx + 1).padStart(2, '0')} //
              </span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="border-t border-white/15 pt-5 flex flex-col gap-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-nas-amber font-bold">
            Nungambakkam Studio Desk
          </p>
          <p className="text-sm text-slate-300">{STUDIO.address}</p>
          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href={STUDIO.phoneHref}
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2.5 rounded-full font-mono text-xs font-bold text-white"
            >
              {STUDIO.phoneDisplay}
            </a>
            <a
              href={STUDIO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-nas-amber text-nas-navy px-4 py-2.5 rounded-full font-mono text-xs font-bold hover:bg-nas-amber-hover"
            >
              WhatsApp Studio
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
