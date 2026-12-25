import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');

const ROOT_ASSET_PREFIXES = ['/assets/', '/img/', '/video/'];
const ROOT_STATIC_FILES = new Set([
  '/favicon.png',
  '/site.webmanifest',
  '/robots.txt',
  '/sitemap.xml',
  '/llms.txt',
  '/llms-full.txt',
  '/a9f4c2e81b7d40369e5f1a8c3d2b7e04.txt',
]);

const MIME_TYPES: Record<string, string> = {
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4',
  '.webmanifest': 'application/manifest+json',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

function createRootAssetMiddleware() {
  return (req: { url?: string; headers: Record<string, string | string[] | undefined> }, res: any, next: () => void) => {
    const cleanUrl = (req.url || '').split('?')[0];
    const isRootAsset =
      ROOT_STATIC_FILES.has(cleanUrl) ||
      ROOT_ASSET_PREFIXES.some((prefix) => cleanUrl.startsWith(prefix));

    if (!isRootAsset) {
      next();
      return;
    }

    const resolved = path.resolve(repoRoot, `.${cleanUrl}`);
    if (!resolved.startsWith(repoRoot) || !fs.existsSync(resolved) || !fs.statSync(resolved).isFile()) {
      next();
      return;
    }

    const stat = fs.statSync(resolved);
    const ext = path.extname(resolved).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const rangeHeader = typeof req.headers.range === 'string' ? req.headers.range : undefined;

    if (rangeHeader) {
      const match = /bytes=(\d+)-(\d*)/.exec(rangeHeader);
      if (match) {
        const start = Number(match[1]);
        const end = match[2] ? Math.min(Number(match[2]), stat.size - 1) : stat.size - 1;
        if (start <= end && start < stat.size) {
          res.writeHead(206, {
            'Content-Range': `bytes ${start}-${end}/${stat.size}`,
            'Accept-Ranges': 'bytes',
            'Content-Length': end - start + 1,
            'Content-Type': contentType,
          });
          fs.createReadStream(resolved, { start, end }).pipe(res);
          return;
        }
      }
    }

    res.writeHead(200, {
      'Content-Type': contentType,
      'Content-Length': stat.size,
      'Accept-Ranges': 'bytes',
    });
    fs.createReadStream(resolved).pipe(res);
  };
}

function serveRepoRootAssets(): Plugin {
  return {
    name: 'serve-repo-root-assets',
    configureServer(server) {
      server.middlewares.use(createRootAssetMiddleware());
    },
    configurePreviewServer(server) {
      server.middlewares.use(createRootAssetMiddleware());
    },
  };
}

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss(), serveRepoRootAssets()],
  publicDir: false,
  base: '/',
  build: {
    outDir: 'dist',
    assetsDir: 'dist-assets',
    sourcemap: false,
    target: 'es2020',
    rollupOptions: isSsrBuild
      ? undefined
      : {
          output: {
            manualChunks(id) {
              if (!id.includes('node_modules')) return undefined;
              if (id.includes('/react/') || id.includes('/react-dom/') || id.includes('/scheduler/')) {
                return 'react-vendor';
              }
              if (id.includes('/gsap/') || id.includes('/lenis/')) {
                return 'motion-vendor';
              }
              if (id.includes('/lucide-react/')) {
                return 'icons-vendor';
              }
              return undefined;
            },
          },
        },
  },
}));
