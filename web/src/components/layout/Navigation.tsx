import { type PointerEvent, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react';
import { STUDIO } from '../../data/nas';
import { lockScroll, unlockScroll } from '../../hooks/useLenis';
import type { SectionId } from '../../hooks/useActiveSection';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'manifesto', label: 'Studio' },
  { id: 'disciplines', label: 'Disciplines' },
  { id: 'spatial-audit', label: 'Light & Flow' },
  { id: 'work', label: 'Work' },
  { id: 'process', label: 'Process' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
] as const;

const DESKTOP_LINKS = NAV_LINKS.slice(0, 7);

interface NavigationProps {
  activeId: SectionId;
  scrolled: boolean;
  navHidden: boolean;
  scrollProgress: number;
}

export function Navigation({ activeId, scrolled, navHidden, scrollProgress }: NavigationProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const [pillRect, setPillRect] = useState<{ left: number; width: number; visible: boolean }>({
    left: 0,
    width: 0,
    visible: false,
  });

  const barRef = useRef<HTMLDivElement>(null);
  const barBoundsRef = useRef<DOMRect | null>(null);
  const navTrackRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  // Sync sliding active pill position on activeId change or resize (zero scroll-frame layout reads)
  useLayoutEffect(() => {
    const updatePill = () => {
      const activeLink = linkRefs.current[activeId];
      if (!activeLink || !navTrackRef.current) {
        setPillRect((prev) => (prev.visible ? { ...prev, visible: false } : prev));
        return;
      }
      const nextLeft = activeLink.offsetLeft;
      const nextWidth = activeLink.offsetWidth;
      if (nextWidth <= 0) return;
      setPillRect({ left: nextLeft, width: nextWidth, visible: true });
    };

    updatePill();
    const track = navTrackRef.current;
    if (!track || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(updatePill);
    ro.observe(track);
    return () => ro.disconnect();
  }, [activeId]);

  useEffect(() => {
    if (menuOpen) {
      wasOpenRef.current = true;
      lockScroll();
      closeBtnRef.current?.focus();

      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          setMenuOpen(false);
          return;
        }
        if (e.key !== 'Tab' || !drawerRef.current) return;
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      };

      window.addEventListener('keydown', onKey);
      return () => {
        window.removeEventListener('keydown', onKey);
        unlockScroll();
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      menuBtnRef.current?.focus();
    }
  }, [menuOpen]);

  const handleBarEnter = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const el = barRef.current;
    if (!el) return;
    barBoundsRef.current = el.getBoundingClientRect();
    el.style.setProperty('--nav-spot-opacity', '1');
  };

  const handleBarMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const el = barRef.current;
    if (!el) return;
    const rect = barBoundsRef.current ?? el.getBoundingClientRect();
    barBoundsRef.current = rect;
    el.style.setProperty('--spot-x', `${(e.clientX - rect.left).toFixed(1)}px`);
    el.style.setProperty('--spot-y', `${(e.clientY - rect.top).toFixed(1)}px`);
  };

  const handleBarLeave = () => {
    barBoundsRef.current = null;
    barRef.current?.style.setProperty('--nav-spot-opacity', '0');
  };

  const hideBar = navHidden && !menuOpen && !focusWithin;

  return (
    <>
      <header
        onFocusCapture={() => setFocusWithin(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setFocusWithin(false);
          }
        }}
        className={`fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none transition-transform duration-300 ease-out ${
          hideBar ? '-translate-y-[125%]' : 'translate-y-0'
        }`}
      >
        <div
          ref={barRef}
          onPointerEnter={handleBarEnter}
          onPointerMove={handleBarMove}
          onPointerLeave={handleBarLeave}
          className={`nas-nav-pill pointer-events-auto mx-auto max-w-7xl rounded-full overflow-hidden transition-[background-color,box-shadow,padding,border-color] duration-300 px-3 sm:px-4 flex items-center justify-between gap-2 ${
            scrolled
              ? 'py-1.5 bg-white/95 backdrop-blur-xl shadow-[0_12px_36px_rgba(7,22,46,0.14)] border border-nas-navy/12'
              : 'py-2 bg-white/90 backdrop-blur-lg shadow-[0_8px_28px_rgba(7,22,46,0.18)] border border-white/60'
          }`}
        >
          {/* Brand Logo Lockup */}
          <a
            href="#home"
            className="relative z-10 flex items-center gap-2.5 pl-1 pr-2 shrink-0 group"
            aria-label="NAS Design & Construction Home"
          >
            <img
              id="nas-nav-logo"
              src="/assets/nas-logo-mark.webp"
              alt="NAS Design & Construction"
              width={40}
              height={40}
              className="h-9 sm:h-10 w-9 sm:w-10 object-contain transition-transform duration-300 group-hover:scale-105"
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

          {/* Centered Floating Pill Navigation with Sliding Active Capsule (Desktop) */}
          <nav
            ref={navTrackRef}
            className="relative z-10 hidden lg:flex items-center gap-0.5 bg-nas-mist/85 border border-nas-navy/8 rounded-full p-1"
            aria-label="Primary Navigation"
          >
            {pillRect.visible && (
              <span
                aria-hidden="true"
                className="absolute top-1 bottom-1 left-0 rounded-full bg-nas-navy shadow-sm pointer-events-none transition-[transform,width] duration-350 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{
                  width: `${pillRect.width}px`,
                  transform: `translate3d(${pillRect.left}px, 0, 0)`,
                }}
              />
            )}

            {DESKTOP_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  ref={(el) => {
                    linkRefs.current[item.id] = el;
                  }}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative z-10 px-3.5 py-1.5 rounded-full font-display text-xs font-bold tracking-tight transition-colors duration-200 whitespace-nowrap ${
                    isActive
                      ? 'text-white'
                      : 'text-nas-navy/75 hover:text-nas-navy'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right Action Pills */}
          <div className="relative z-10 flex items-center gap-2 shrink-0">
            <a
              href={STUDIO.phoneHref}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-nas-navy/15 bg-nas-mist/80 hover:border-nas-amber text-nas-navy font-mono text-xs font-bold transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-nas-amber-text" aria-hidden="true" />
              <span>{STUDIO.phoneDisplay}</span>
            </a>

            <a
              href="#contact"
              className="nas-cta-sheen inline-flex items-center gap-1.5 bg-nas-navy hover:bg-nas-amber text-white hover:text-nas-navy px-4 py-2 rounded-full font-display text-xs sm:text-sm font-bold tracking-tight transition-all shadow-sm whitespace-nowrap"
            >
              <span className="relative z-10">Book Review</span>
              <span className="relative z-10 w-5 h-5 rounded-full bg-nas-amber text-nas-navy flex items-center justify-center">
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </a>

            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open Navigation Menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-studio-drawer"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-nas-mist border border-nas-navy/15 text-nas-navy hover:border-nas-amber transition-colors cursor-pointer"
            >
              <Menu className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Thin Compositor-Only Reading Progress Line */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-5 right-5 h-[2px] bg-nas-navy/8 overflow-hidden pointer-events-none"
          >
            <div
              className="h-full w-full origin-left bg-gradient-to-r from-nas-navy via-nas-amber to-nas-amber will-change-transform"
              style={{ transform: `scaleX(${scrollProgress.toFixed(4)})` }}
            />
          </div>
        </div>
      </header>

      {/* Fullscreen Midnight Oxford Mobile Drawer (inert when closed, focus-trapped when open) */}
      <div
        ref={drawerRef}
        id="mobile-studio-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Studio Navigation Menu"
        inert={!menuOpen}
        className={`fixed inset-0 z-[80] bg-nas-midnight blueprint-grid-dark text-white flex flex-col justify-between p-6 sm:p-10 transition-[transform,visibility] duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-y-auto ${
          menuOpen
            ? 'translate-x-0 visible pointer-events-auto'
            : 'translate-x-full invisible pointer-events-none'
        }`}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/12 pb-5 bg-nas-midnight/90 backdrop-blur-md">
          <img
            src="/assets/nas-logo-dark-badge.webp"
            alt="NAS Design & Construction"
            width={180}
            height={169}
            loading="lazy"
            className="h-12 w-auto rounded-lg"
          />
          <button
            ref={closeBtnRef}
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close Navigation Menu"
            className="w-11 h-11 rounded-full bg-white/12 border border-white/20 flex items-center justify-center hover:bg-nas-amber hover:text-nas-navy transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <nav className="flex flex-col gap-3 my-auto py-8" aria-label="Mobile Navigation">
          {NAV_LINKS.map((item, idx) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                onClick={() => setMenuOpen(false)}
                className={`group flex items-baseline gap-4 py-1 font-display text-3xl sm:text-4xl font-extrabold tracking-tight transition-colors ${
                  isActive ? 'text-nas-amber' : 'text-white hover:text-nas-amber'
                }`}
              >
                <span className="font-mono text-xs text-nas-amber font-bold">
                  {String(idx + 1).padStart(2, '0')} //
                </span>
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="border-t border-white/15 pt-5 pb-[env(safe-area-inset-bottom)] flex flex-col gap-3">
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
