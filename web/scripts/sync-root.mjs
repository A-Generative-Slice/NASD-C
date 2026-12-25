import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const webDir = path.resolve(__dirname, '..');
const repoRoot = path.resolve(webDir, '..');
const distDir = path.join(webDir, 'dist');
const distSsrEntry = path.join(webDir, 'dist-ssr', 'entry-server.js');
const distIndex = path.join(distDir, 'index.html');
const distAssets = path.join(distDir, 'dist-assets');
const rootIndex = path.join(repoRoot, 'index.html');
const rootAssets = path.join(repoRoot, 'dist-assets');
const rootSitemap = path.join(repoRoot, 'sitemap.xml');

const SITE_URL = 'https://nasdesignconstruction.com';
const PLACEHOLDER = '<!--app-html-->';

const SITEMAP_IMAGES = [
  {
    loc: `${SITE_URL}/img/hero-villa.webp`,
    title: 'Cantilevered Dusk Residence — Contemporary Chennai Villa by NAS Design & Construction',
  },
  {
    loc: `${SITE_URL}/img/rcc-structure.webp`,
    title: 'Cantilevered RCC Structural Frame — Turnkey Civil Engineering, Chennai',
  },
  {
    loc: `${SITE_URL}/img/interior-daylight.webp`,
    title: 'Double-Height Daylight Living Hall — Adyar, Chennai',
  },
  {
    loc: `${SITE_URL}/img/prj-terrace-coolroof.webp`,
    title: 'Coastal Cool-Roof Terrace Pavilion — Thiruvanmiyur & ECR, Chennai',
  },
  {
    loc: `${SITE_URL}/img/prj-atrium-staircase.webp`,
    title: 'Sculptural Concrete & Teak Atrium — Anna Nagar, Chennai',
  },
  {
    loc: `${SITE_URL}/img/svc-courtyard-villa.webp`,
    title: 'Climate-Responsive Residential Architecture — Chennai',
  },
  {
    loc: `${SITE_URL}/img/modular-kitchen.webp`,
    title: 'Coastal BWP Marine Ply Modular Kitchen — Chennai',
  },
  {
    loc: `${SITE_URL}/img/director-hakeem.webp`,
    title: 'N. Abdul Hakeem (B.Tech Civil), Director & Civil Engineer',
  },
  {
    loc: `${SITE_URL}/img/director-sanofar.webp`,
    title: 'A. Roshan Sanofar (B.Arch), Principal Architect',
  },
];

function escapeXml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function escapeHtmlAttr(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildSitemapXml(lastmod, routes) {
  const imageTags = SITEMAP_IMAGES.map(
    (img) => `    <image:image>
      <image:loc>${escapeXml(img.loc)}</image:loc>
      <image:title>${escapeXml(img.title)}</image:title>
    </image:image>`
  ).join('\n');

  const routeUrls = routes.map((route) => {
    const isHome = route === '/';
    const priority = isHome
      ? '1.0'
      : route === '/pricing/' || route === '/services/'
        ? '0.9'
        : route.startsWith('/services/') || route.startsWith('/guides/')
          ? '0.8'
          : '0.7';
    const changefreq = isHome ? 'weekly' : 'monthly';
    return `  <url>
    <loc>${SITE_URL}${route}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>${isHome ? `\n${imageTags}` : ''}
  </url>`;
  });

  routeUrls.push(`  <url>
    <loc>${SITE_URL}/privacy-policy</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.3</priority>
  </url>`);

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${routeUrls.join('\n')}
</urlset>
`;
}

function applySubPageHead(template, meta) {
  let html = template;
  const safeTitle = escapeHtmlAttr(meta.title);
  const safeDesc = escapeHtmlAttr(meta.description);
  const safeCanonical = escapeHtmlAttr(meta.canonical);
  const safeOgImage = escapeHtmlAttr(meta.ogImage);

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${safeCanonical}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${safeCanonical}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:image" content="${safeOgImage}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:image" content="${safeOgImage}" />`
  );

  // Drop homepage hero-villa preload on sub-pages to avoid downloading unused bytes
  html = html.replace(
    /\s*<!-- Preload LCP Architectural Hero Asset[\s\S]*?<link[\s\S]*?fetchpriority="high"\s*\/>/,
    ''
  );

  // Replace homepage JSON-LD with route-specific @graph
  const ldPayload = JSON.stringify({ '@context': 'https://schema.org', '@graph': meta.jsonLdGraph }, null, 2);
  html = html.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script type="application/ld+json">\n${ldPayload}\n    </script>`
  );

  return html;
}

if (!fs.existsSync(distIndex) || !fs.existsSync(distAssets)) {
  console.error('Build output missing in web/dist. Run vite build first.');
  process.exit(1);
}

if (!fs.existsSync(distSsrEntry)) {
  console.error('SSR bundle missing in web/dist-ssr/entry-server.js. Run vite build --ssr first.');
  process.exit(1);
}

const { render, ALL_STATIC_ROUTES, getSubPageHeadMeta } = await import(
  pathToFileURL(distSsrEntry).href
);

const rawTemplate = fs.readFileSync(distIndex, 'utf8');
if (!rawTemplate.includes(PLACEHOLDER)) {
  console.error(`Expected ${PLACEHOLDER} placeholder inside web/dist/index.html.`);
  process.exit(1);
}

const distAssetFiles = fs.readdirSync(distAssets);
// Inject preload tags for the two above-the-fold hero display fonts (modern-web-guidance: crossorigin + <= 3 fonts)
const heroFontPreloads = distAssetFiles
  .filter(
    (f) =>
      f.endsWith('.woff2') &&
      (f.startsWith('plus-jakarta-sans-latin') || f.startsWith('instrument-serif-latin'))
  )
  .map(
    (f) =>
      `    <link rel="preload" href="/dist-assets/${f}" as="font" type="font/woff2" crossorigin />`
  )
  .join('\n');

const baseTemplate = heroFontPreloads
  ? rawTemplate.replace('</head>', `${heroFontPreloads}\n  </head>`)
  : rawTemplate;

// Clean previous generated Phase 3 folders so removed slugs never stay stale
for (const dirName of ['pricing', 'services', 'locations', 'guides']) {
  fs.rmSync(path.join(repoRoot, dirName), { recursive: true, force: true });
}

// 1. Prerender ALL static routes (homepage + 24 dedicated SEO/AEO/GEO sub-pages)
for (const route of ALL_STATIC_ROUTES) {
  const appHtml = render(route);
  if (!appHtml || !appHtml.includes('<main')) {
    console.error(`SSR prerender failed for route ${route}`);
    process.exit(1);
  }

  const headMeta = getSubPageHeadMeta(route);
  const pageTemplate = headMeta ? applySubPageHead(baseTemplate, headMeta) : baseTemplate;
  const finalHtml = pageTemplate.replace(PLACEHOLDER, appHtml);

  const outPath =
    route === '/'
      ? rootIndex
      : path.join(repoRoot, route.replace(/^\/|\/$/g, ''), 'index.html');

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, finalHtml, 'utf8');
  const kb = (Buffer.byteLength(finalHtml, 'utf8') / 1024).toFixed(1);
  console.log(`Prerendered ${route} -> ${path.relative(repoRoot, outPath)} (${kb} KB)`);
}

// 2. Sync compiled client JS/CSS/font assets
fs.rmSync(rootAssets, { recursive: true, force: true });
fs.mkdirSync(rootAssets, { recursive: true });
for (const file of distAssetFiles) {
  const src = path.join(distAssets, file);
  const dest = path.join(rootAssets, file);
  fs.copyFileSync(src, dest);
  const kb = (fs.statSync(dest).size / 1024).toFixed(1);
  console.log(`Synced dist-assets/${file} (${kb} KB)`);
}

// 3. Auto-generate fresh sitemap.xml covering all 25 prerendered pages + /privacy-policy
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(rootSitemap, buildSitemapXml(today, ALL_STATIC_ROUTES), 'utf8');
console.log(
  `Generated sitemap.xml (lastmod=${today}, ${ALL_STATIC_ROUTES.length + 1} URLs, ${SITEMAP_IMAGES.length} images).`
);
