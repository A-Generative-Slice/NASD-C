# NAS Design & Construction (`nasdesignconstruction.com`)

Official architectural flagship website for **NAS Design & Construction** in Nungambakkam, Chennai, led by **N. Abdul Hakeem (B.Tech Civil)** and **A. Roshan Sanofar (B.Arch)**.

## Architecture & Tech Stack
- **Source (`web/`):** React 19, TypeScript, Vite 6, Tailwind CSS v4 (pre-compiled static CSS, zero runtime CDN), GSAP + ScrollTrigger, Framer Motion, Lenis smooth scroll, Lucide icons.
- **Production Output (Repository Root `/`):** Static compiled build (`index.html`, `dist-assets/`, `img/*.webp`, `robots.txt`, `sitemap.xml`, `CNAME`, `site.webmanifest`) served directly by **GitHub Pages** at `https://nasdesignconstruction.com`.
- **Brand Identity:** Oxford Navy (`#002C62`), Midnight Oxford (`#07162E`), Construction Amber Gold (`#FDA502`), Warm Alabaster (`#FFFDF8`), Blueprint Mist (`#F3F6FA`), paired with `Plus Jakarta Sans`, `Instrument Serif`, `Inter`, and `JetBrains Mono`.
- **Lead Capture:** Web3Forms async `FormData` submission with honeypot spam check, project scope pill selectors, native top-layer `<dialog>` confirmation modal, and direct WhatsApp (`+91 99522 40055`) fallback.

## Key Sections
1. **Architectural Elevation Preloader:** SVG cantilevered villa elevation line drawing + NAS orbital seal.
2. **Scroll-Scrubbed X-Ray Hero (`From Concepts To Concrete`):** Interactive 3-stage GSAP ScrollTrigger transition from finished dusk villa -> exposed fair-faced RCC concrete frame with CAD grid -> double-height daylight interior, plus a WCAG-compliant pausable studio credibility ticker.
3. **Word-Reveal Studio Manifesto & Proof Metrics:** Scroll-scrubbed editorial typography reveal and count-up engineering stats.
4. **Curved Services Arc:** 6 interactive NAS disciplines arranged along a curved desktop arc (horizontal swipe on mobile) with a live Scope & Deliverables specification panel and studio tagline ribbon.
5. **Interactive Building Physics CAD Lab:** Toggleable `Solar Heat Buffer`, `Cross-Ventilation`, and `RCC Column Grid` architectural layers comparing uncoordinated plans against NAS layouts.
6. **Selected Studio Work & Native Dossier Dialog:** Filterable architectural commissions opening native `<dialog>` engineering dossiers.
7. **Five-Stage Delivery Roadmap, Executive Leadership & Consultation Desk:** Interactive 5-stage process timeline, real director portraits (`WebP`), and dark Midnight Oxford consultation form + Google Maps directions.

## Local Development
```bash
cd web
pnpm install
pnpm dev
```
