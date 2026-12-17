import { STUDIO } from '../../data/nas';

export function SiteFooter() {
  return (
    <footer className="relative bg-nas-midnight text-white overflow-hidden pt-10 pb-24 md:pb-14 border-t border-white/12">
      <div className="absolute inset-0 blueprint-grid-dark opacity-50 pointer-events-none" />
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -bottom-10 right-4 font-serif italic text-[14rem] sm:text-[22rem] leading-none text-white/[0.035] tracking-tight"
      >
        NAS
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          <div className="flex items-center gap-4">
            <img
              src="assets/nas-logo-dark-badge.png"
              alt="NAS Design & Construction"
              width={520}
              height={488}
              loading="lazy"
              className="h-14 w-auto rounded-xl shadow-md"
            />
            <div>
              <div className="font-display font-extrabold text-sm tracking-tight text-white">
                NAS DESIGN &amp; CONSTRUCTION
              </div>
              <div className="font-mono text-[11px] text-slate-400 mt-0.5">
                Architecture · Civil Engineering · Interiors · Chennai
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
            <a
              href={STUDIO.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-full bg-white/8 border border-white/12 hover:bg-nas-amber hover:text-nas-navy hover:border-nas-amber transition-all"
            >
              Instagram
            </a>
            <a
              href={STUDIO.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-full bg-white/8 border border-white/12 hover:bg-nas-amber hover:text-nas-navy hover:border-nas-amber transition-all"
            >
              Facebook
            </a>
            <a
              href={STUDIO.socials.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-full bg-white/8 border border-white/12 hover:bg-nas-amber hover:text-nas-navy hover:border-nas-amber transition-all"
            >
              YouTube
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-400">
          <p>&copy; 2026 NAS Design &amp; Construction. All Rights Reserved.</p>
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
