# NAS Design & Construction (`nasdesignconstruction.com`)

Official architectural flagship website for **NAS Design & Construction** in Nungambakkam, Chennai, led by **N. Abdul Hakeem (B.Tech Civil)** and **A. Roshan Sanofar (B.Arch)**.

## Architecture & Tech Stack
- **Source (`web/`):** React 19, TypeScript, Vite 6, Tailwind CSS v4 (pre-compiled static CSS, zero runtime CDN), GSAP + ScrollTrigger, Lenis smooth scroll, Lucide icons.
- **Production Output (Repository Root `/`):** Static compiled build (`index.html`, `dist-assets/`, `img/*.webp`, `robots.txt`, `sitemap.xml`, `CNAME`, `site.webmanifest`) served directly by **GitHub Pages** at `https://nasdesignconstruction.com`.
- **Brand Identity:** Oxford Navy (`#002C62`), Midnight Oxford (`#07162E`), Construction Amber Gold (`#FDA502`), Warm Alabaster (`#FFFDF8`), Blueprint Mist (`#F3F6FA`), paired with `Plus Jakarta Sans`, `Instrument Serif`, `Inter`, and `JetBrains Mono`.
- **Lead Capture:** Web3Forms async `FormData` submission with honeypot spam check, project scope pill selectors, native top-layer `<dialog>` confirmation modal, and direct WhatsApp (`+91 99522 40055`) fallback.

## Key Sections & Motion Architecture
1. **Architectural Elevation Preloader & FLIP Logo Dock:** SVG cantilevered villa elevation line drawing + NAS emblem that FLIP-docks directly into the floating navbar slot (skipped on reduced-motion, `?ref=` deep links, and session repeats).
2. **Zero-Reflow Floating Glass Navbar & Mobile Quick Nav:** Cached-offset scrollspy (zero per-frame `getBoundingClientRect`), sliding active pill indicator, thin compositor scroll-progress line, desktop cursor spotlight, compact hide-on-scroll-down / reveal-on-scroll-up, and live-synced 44px mobile bottom quick-navigation bar.
3. **Scroll-Scrubbed & Mobile-Scrubbable X-Ray Hero (`From Concepts To Concrete`):** `100lvh` media backdrop + `100svh` editorial stage preventing mobile URL-bar gaps; 3-stage GSAP ScrollTrigger scrub on desktop and tactile thumb X-Ray slider on mobile; 461 KB 540p mobile reel (`video/hero-architectural-reel-mobile.mp4`) + 1.4 MB desktop reel (`video/hero-architectural-reel.mp4`); choreographed stage cross-fades; and off-screen auto-paused WCAG 2.2.2 credibility ticker.
4. **Word-Reveal Studio Manifesto & Proof Metrics:** Scroll-scrubbed editorial typography reveal, blueprint hairline draw, and count-up engineering stats.
5. **Curved Services Arc & Reactive SVG Wave Ribbon:** 6 interactive NAS disciplines arranged along a curved desktop arc and swipe-synced horizontal scroller on mobile (with progressive scrollability edge fades and live pagination dots), paired with a pointer-reactive SVG `<textPath>` wave ribbon that pauses off-screen.
6. **Interactive Building Physics CAD Lab:** Toggleable `Solar Heat Buffer`, `East Sea Breeze` (animated flow path), and `RCC Column Grid` architectural layers with Split Audit and interactive Before/After Blueprint Wipe Slider modes.
7. **Selected Studio Work & Native Dossier Dialog:** Filterable architectural commissions with GSAP `Flip` layout morphing, subtle desktop pointer tilt, mobile swipe pagination, and native top-layer `<dialog>` dossiers (`@starting-style` + `transition-behavior: allow-discrete`).
8. **Five-Stage Delivery Roadmap, Executive Leadership & Consultation Desk:** Swipe-synced 5-stage process rail, uncropped `4:5` director portraits (`WebP`) with subtle desktop scroll parallax, live `:user-valid` dark Midnight Oxford consultation form, `?ref=KEYWORD` Reel deep links, and WhatsApp brief handoff.
9. **Scroll & Accessibility Engine:** Wheel-only Lenis smooth scroll synced to `gsap.ticker` on desktop while preserving native OS momentum scrolling on touch devices, `ScrollTrigger.config({ ignoreMobileResize: true })`, scrollbar-gutter lock compensation, and complete `prefers-reduced-motion` support.

## Local Development & Production Build
```bash
cd web
pnpm install
pnpm dev      # Serves live root assets (img/, assets/, video/) automatically
pnpm build    # Runs TypeScript check, Vite production build, and syncs index.html + dist-assets/ to repo root
```
