import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const webDir = path.resolve(__dirname, '..');
const repoRoot = path.resolve(webDir, '..');
const distDir = path.join(webDir, 'dist');
const distIndex = path.join(distDir, 'index.html');
const distAssets = path.join(distDir, 'dist-assets');
const rootIndex = path.join(repoRoot, 'index.html');
const rootAssets = path.join(repoRoot, 'dist-assets');

if (!fs.existsSync(distIndex) || !fs.existsSync(distAssets)) {
  console.error('Build output missing in web/dist. Run vite build first.');
  process.exit(1);
}

fs.copyFileSync(distIndex, rootIndex);
fs.rmSync(rootAssets, { recursive: true, force: true });
fs.mkdirSync(rootAssets, { recursive: true });

const files = fs.readdirSync(distAssets);
for (const file of files) {
  const src = path.join(distAssets, file);
  const dest = path.join(rootAssets, file);
  fs.copyFileSync(src, dest);
  const kb = (fs.statSync(dest).size / 1024).toFixed(1);
  console.log(`Synced dist-assets/${file} (${kb} KB)`);
}
console.log('Synced index.html to repository root.');
