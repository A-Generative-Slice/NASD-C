import { useCallback, useState } from 'react';
import { Compass, Home, Layers, MessageSquare } from 'lucide-react';
import { scrollToTarget, useLenis } from './hooks/useLenis';
import { type SectionId, useActiveSection } from './hooks/useActiveSection';
import type { InquiryDraft } from './data/nas';
import { Preloader } from './components/ui/Preloader';
import { Navigation } from './components/layout/Navigation';
import { SiteFooter } from './components/layout/SiteFooter';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { ServicesArcSection } from './components/sections/ServicesArcSection';
import { SpatialAuditSection } from './components/sections/SpatialAuditSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { ProcessSection } from './components/sections/ProcessSection';
import { LeadershipSection } from './components/sections/LeadershipSection';
import { FaqSection } from './components/sections/FaqSection';
import { ContactSection } from './components/sections/ContactSection';

type MobileTabId = 'home' | 'disciplines' | 'work' | 'contact';

function mapSectionToMobileTab(sectionId: SectionId): MobileTabId {
  if (sectionId === 'home' || sectionId === 'manifesto') return 'home';
  if (sectionId === 'disciplines' || sectionId === 'spatial-audit') return 'disciplines';
  if (sectionId === 'work' || sectionId === 'process' || sectionId === 'leadership') return 'work';
  return 'contact';
}

const MOBILE_NAV_ITEMS = [
  { id: 'home', href: '#home', label: 'Home', Icon: Home },
  { id: 'disciplines', href: '#disciplines', label: 'Disciplines', Icon: Layers },
  { id: 'work', href: '#work', label: 'Work', Icon: Compass },
  { id: 'contact', href: '#contact', label: 'Book', Icon: MessageSquare },
] as const;

export function App() {
  useLenis();
  const { activeId, scrolled, navHidden, scrollProgress } = useActiveSection();
  const [inquiryDraft, setInquiryDraft] = useState<InquiryDraft | null>(null);

  const handleSelectInquiry = useCallback((draft: Omit<InquiryDraft, 'token'>) => {
    setInquiryDraft({ ...draft, token: Date.now() });
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      scrollToTarget(contactEl, { offset: -84, duration: 0.95 });
    }
  }, []);

  const activeMobileTab = mapSectionToMobileTab(activeId);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:bg-nas-amber focus:text-nas-navy focus:px-5 focus:py-3 focus:rounded-full focus:font-display focus:text-sm focus:font-extrabold focus:shadow-xl"
      >
        Skip to main content
      </a>

      <Preloader />
      <Navigation
        activeId={activeId}
        scrolled={scrolled}
        navHidden={navHidden}
        scrollProgress={scrollProgress}
      />
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <HeroSection />
        <AboutSection />
        <ServicesArcSection onDiscussDiscipline={handleSelectInquiry} />
        <SpatialAuditSection />
        <ProjectsSection onRequestSimilar={handleSelectInquiry} />
        <ProcessSection onStartProcess={handleSelectInquiry} />
        <LeadershipSection />
        <FaqSection />
        <ContactSection externalDraft={inquiryDraft} />
      </main>
      <SiteFooter />

      {/* Compact Mobile Bottom Quick Navigation (live-synced active pill) */}
      <nav
        aria-label="Mobile Quick Navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-xl border-t border-nas-navy/15 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] px-3 shadow-[0_-6px_22px_rgba(7,22,46,0.1)]"
      >
        <div className="grid grid-cols-4 gap-1.5 items-center text-[10px] font-mono font-bold uppercase tracking-wider">
          {MOBILE_NAV_ITEMS.map(({ id, href, label, Icon }) => {
            const isActive = activeMobileTab === id;
            const isBook = id === 'contact';
            return (
              <a
                key={id}
                href={href}
                aria-current={isActive ? 'location' : undefined}
                className={`flex flex-col items-center justify-center gap-0.5 min-h-[44px] rounded-xl transition-all ${
                  isActive
                    ? isBook
                      ? 'bg-nas-amber text-nas-navy shadow-sm'
                      : 'bg-nas-navy text-white shadow-sm'
                    : isBook
                      ? 'text-nas-amber-text hover:bg-nas-amber/10'
                      : 'text-nas-slate hover:text-nas-navy hover:bg-nas-mist'
                }`}
              >
                <Icon
                  className={`w-4 h-4 ${
                    isActive
                      ? isBook
                        ? 'text-nas-navy'
                        : 'text-nas-amber'
                      : isBook
                        ? 'text-nas-amber-text'
                        : 'text-nas-navy'
                  }`}
                  aria-hidden="true"
                />
                <span>{label}</span>
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}

export default App;
