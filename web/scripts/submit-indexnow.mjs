import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Submits all canonical URLs from sitemap.xml (plus llms.txt & llms-full.txt) to IndexNow
 * (Bing, Yandex, Naver, Seznam — feeds ChatGPT Search via Bing).
 * Requires a verified <INDEXNOW_KEY>.txt file deployed at the site root containing ONLY the key.
 *
 * Usage:
 *   INDEXNOW_KEY=your32hexkey node web/scripts/submit-indexnow.mjs
 */
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..', '..');
const HOST = 'nasdesignconstruction.com';
const SITE_URL = `https://${HOST}`;
const KEY = (process.env.INDEXNOW_KEY || '').trim();

if (!KEY || !/^[a-zA-Z0-9-]{8,128}$/.test(KEY)) {
  console.error('Set a valid INDEXNOW_KEY (8-128 alphanumeric/hyphen chars) in the environment.');
  console.error('Example: INDEXNOW_KEY=$(openssl rand -hex 16) node web/scripts/submit-indexnow.mjs');
  process.exit(1);
}

const sitemapPath = path.join(repoRoot, 'sitemap.xml');
const sitemapUrls = fs.existsSync(sitemapPath)
  ? [...fs.readFileSync(sitemapPath, 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])
  : [`${SITE_URL}/`];

const urlList = Array.from(
  new Set([...sitemapUrls, `${SITE_URL}/llms.txt`, `${SITE_URL}/llms-full.txt`])
);

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: `${SITE_URL}/${KEY}.txt`,
  urlList,
};

const res = await fetch('https://api.indexnow.org/IndexNow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});

console.log(`IndexNow responded with HTTP ${res.status} ${res.statusText}`);
if (!res.ok) {
  console.error(await res.text());
  process.exit(1);
}
console.log(`Submitted ${urlList.length} URLs for ${HOST}.`);
