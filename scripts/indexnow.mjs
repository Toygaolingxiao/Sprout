#!/usr/bin/env node
/**
 * IndexNow submission (Bing/Yandex etc.; Google does not use IndexNow).
 * Reads the live sitemap, extracts every <loc>, and POSTs the URL list to
 * the IndexNow API with the public key file hosted at /<key>.txt.
 * The key is a public verification string, not a secret.
 *
 * Usage:
 *   node scripts/indexnow.mjs [--dry-run] [--site https://sprout.sommeatlas.com]
 * Exit code is non-zero on any failure; no retries (report, don't hammer).
 */
import { readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const siteIdx = args.indexOf('--site');
const SITE = (siteIdx >= 0 ? args[siteIdx + 1] : 'https://sprout.sommeatlas.com').replace(/\/$/, '');
const host = new URL(SITE).host;

// Key file: public/<32-hex>.txt whose contents equal its basename.
const publicDir = resolve(process.cwd(), 'public');
const keyFile = readdirSync(publicDir).find((f) => /^[0-9a-f]{32}\.txt$/.test(f));
if (!keyFile) {
  console.error('✗ no IndexNow key file (public/<32-hex>.txt) found');
  process.exit(1);
}
const key = keyFile.replace(/\.txt$/, '');
const keyContents = readFileSync(resolve(publicDir, keyFile), 'utf8').trim();
if (keyContents !== key) {
  console.error('✗ key file contents do not match its filename');
  process.exit(1);
}

const sitemapRes = await fetch(`${SITE}/sitemap.xml`);
if (!sitemapRes.ok) {
  console.error(`✗ sitemap fetch failed: HTTP ${sitemapRes.status}`);
  process.exit(1);
}
const sitemap = await sitemapRes.text();
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
if (urlList.length === 0) {
  console.error('✗ no <loc> URLs in sitemap');
  process.exit(1);
}
const foreign = urlList.filter((u) => new URL(u).host !== host);
if (foreign.length > 0) {
  console.error(`✗ sitemap contains ${foreign.length} URLs outside ${host}, refusing to submit`);
  process.exit(1);
}

const payload = {
  host,
  key,
  keyLocation: `${SITE}/${keyFile}`,
  urlList,
};
console.log(`IndexNow: ${urlList.length} URLs for ${host}, keyLocation ${payload.keyLocation}`);
if (dryRun) {
  console.log('dry-run: not submitting. First/last URLs:', urlList[0], urlList[urlList.length - 1]);
  process.exit(0);
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});
const body = await res.text();
console.log(`IndexNow API response: HTTP ${res.status}${body ? ` — ${body.slice(0, 500)}` : ''}`);
// 200 = accepted, 202 = accepted, key validation pending.
if (res.status !== 200 && res.status !== 202) {
  process.exit(1);
}
console.log('✓ submitted');
