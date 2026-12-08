import { Compass, Home, Layers, MessageSquare } from 'lucide-react';
import { useLenis } from './hooks/useLenis';
import { Preloader } from './components/ui/Preloader';
import { Navigation } from './components/layout/Navigation';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { ServicesArcSection } from './components/sections/ServicesArcSection';
import { SpatialAuditSection } from './components/sections/SpatialAuditSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { ProcessSection } from './components/sections/ProcessSection';
import { LeadershipSection } from './components/sections/LeadershipSection';
import { ContactSection } from './components/sections/ContactSection';

export function App() {
  useLenis();

  return (
    <>
      <Preloader />
      <Navigation />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesArcSection />
        <SpatialAuditSection />
        <ProjectsSection />
        <ProcessSection />
        <LeadershipSection />
      </main>
      <ContactSection />

      {/* Compact Mobile Bottom Quick Navigation */}
      <nav
        aria-label="Mobile Quick Navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-nas-navy/15 py-2.5 px-4 shadow-[0_-4px_18px_rgba(7,22,46,0.08)]"
      >
        <div className="flex justify-around items-center text-[10px] font-mono font-bold uppercase tracking-wider text-nas-slate">
          <a href="#home" className="flex flex-col items-center gap-1 hover:text-nas-navy">
            <Home className="w-4 h-4 text-nas-navy" aria-hidden="true" />
            <span>Home</span>
          </a>
          <a href="#disciplines" className="flex flex-col items-center gap-1 hover:text-nas-navy">
            <Layers className="w-4 h-4 text-nas-navy" aria-hidden="true" />
            <span>Services</span>
          </a>
          <a href="#work" className="flex flex-col items-center gap-1 hover:text-nas-navy">
            <Compass className="w-4 h-4 text-nas-navy" aria-hidden="true" />
            <span>Work</span>
          </a>
          <a href="#contact" className="flex flex-col items-center gap-1 text-nas-amber-text">
            <MessageSquare className="w-4 h-4 text-nas-amber-text" aria-hidden="true" />
            <span>Book</span>
          </a>
        </div>
      </nav>
    </>
  );
}

export default App;
