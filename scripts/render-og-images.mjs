// Renders the carrier pages' share images: public/og/<slug>.jpg (1200x630).
//
// Each image is the page's hero scene with a white wash, the Insero logo, the
// page H1 ("RingCentral pricing, in plain English.") in Plus Jakarta Sans 800
// (navy + green) and the page URL. It's rendered in headless Chrome because
// Next's opengraph-image renderer can't read the site's variable WOFF2 font.
//
// RE-RUN THIS AFTER CHANGING A CARRIER HERO IMAGE (or a carrier's H1), then
// commit the updated JPGs. Update PAGES below when a hero file is renamed.
//
// Run manually (not wired into prebuild):
//   npm i --no-save playwright-core
//   node scripts/render-og-images.mjs
// It drives your installed Google Chrome; set CHROME_PATH if it lives
// somewhere other than the macOS default.
//
// Output goes to public/og/, NOT public/carriers/: the prebuild logo script
// (scripts/resize-logos.js) shrinks every PNG/JPG in public/carriers to
// 400px, in place.

import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = path.join(ROOT, 'public', 'og');
const CHROME =
  process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

/** One entry per carrier page. `img` is the hero image under public/. */
const PAGES = [
  { slug: 'ringcentral', name: 'RingCentral', img: 'carriers/ringcentral-hero-v3.webp' },
  { slug: 'zoom', name: 'Zoom Phone', img: 'carriers/zoom-hero-v2.webp' },
  { slug: 'nextiva', name: 'Nextiva', img: 'carriers/nextiva-hero.webp' },
];

const url = (rel) => pathToFileURL(path.join(ROOT, rel)).href;

const html = (pg) => `<!doctype html><html><head><style>
  @font-face { font-family: Jakarta; src: url('${url('src/app/fonts/plus-jakarta-sans-latin.woff2')}') format('woff2'); font-weight: 500 800; }
  * { margin: 0; box-sizing: border-box; }
  body { width: 1200px; height: 630px; position: relative; overflow: hidden; font-family: Jakarta, sans-serif; }
  .bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 75% 50%; }
  .wash { position: absolute; inset: 0; background: linear-gradient(90deg, rgba(255,255,255,.96) 0%, rgba(255,255,255,.9) 38%, rgba(255,255,255,0) 66%); }
  .in { position: absolute; left: 64px; top: 0; bottom: 0; display: flex; flex-direction: column; justify-content: center; }
  .logo { height: 54px; width: auto; position: absolute; left: 64px; top: 48px; }
  h1 { font-weight: 800; font-size: 76px; line-height: 1.04; letter-spacing: -0.035em; color: #14202c; max-width: 640px; }
  h1 em { font-style: normal; color: #008838; display: block; }
  .url { position: absolute; left: 64px; bottom: 46px; font-weight: 700; font-size: 24px; color: #14202c; }
  .url b { color: #008838; }
</style></head><body>
  <img class="bg" src="${url(`public/${pg.img}`)}">
  <div class="wash"></div>
  <img class="logo" src="${url('public/insero-logo-light-with-tagline-retina.webp')}">
  <div class="in"><h1>${pg.name} pricing,<em>in plain English.</em></h1></div>
  <p class="url">insero.cloud<b>/${pg.slug}</b></p>
</body></html>`;

// WEB 107: the three-way comparison page. The three hero scenes side by
// side across the top, the H1 and URL on white below.
const COMPARE = {
  slug: 'voice-compare',
  path: 'compare/ringcentral-vs-zoom-vs-nextiva',
  imgs: PAGES.map((p) => p.img),
};

const compareHtml = (pg) => `<!doctype html><html><head><style>
  @font-face { font-family: Jakarta; src: url('${url('src/app/fonts/plus-jakarta-sans-latin.woff2')}') format('woff2'); font-weight: 500 800; }
  * { margin: 0; box-sizing: border-box; }
  body { width: 1200px; height: 630px; position: relative; overflow: hidden; font-family: Jakarta, sans-serif; background: #fff; }
  .trip { position: absolute; left: 0; right: 0; top: 0; height: 300px; display: grid; grid-template-columns: repeat(3, 1fr); }
  .trip img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .trip img + img { border-left: 4px solid #fff; }
  .logo { height: 46px; width: auto; position: absolute; right: 64px; top: 352px; }
  h1 { position: absolute; left: 64px; top: 340px; font-weight: 800; font-size: 60px; line-height: 1.06; letter-spacing: -0.03em; color: #14202c; max-width: 820px; }
  h1 em { font-style: normal; color: #008838; display: block; }
  .url { position: absolute; left: 64px; bottom: 40px; font-weight: 700; font-size: 22px; color: #14202c; }
  .url b { color: #008838; }
</style></head><body>
  <div class="trip">${pg.imgs.map((i) => `<img src="${url(`public/${i}`)}">`).join('')}</div>
  <img class="logo" src="${url('public/insero-logo-light-with-tagline-retina.webp')}">
  <h1>RingCentral vs Zoom Phone vs Nextiva<em>Which fits your business?</em></h1>
  <p class="url">insero.cloud<b>/${pg.path}</b></p>
</body></html>`;

mkdirSync(OUT_DIR, { recursive: true });
const tmp = path.join(tmpdir(), `insero-og-${process.pid}`);
mkdirSync(tmp, { recursive: true });

const browser = await chromium.launch({ executablePath: CHROME });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  for (const pg of PAGES) {
    const file = path.join(tmp, `${pg.slug}.html`);
    writeFileSync(file, html(pg));
    await page.goto(pathToFileURL(file).href, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    const fontOk = await page.evaluate(() => document.fonts.check('800 76px Jakarta'));
    if (!fontOk) throw new Error(`Plus Jakarta Sans failed to load for ${pg.slug}`);
    const out = path.join(OUT_DIR, `${pg.slug}.jpg`);
    await page.screenshot({ path: out, type: 'jpeg', quality: 88 });
    console.log(`wrote ${path.relative(ROOT, out)}`);
  }
  {
    const file = path.join(tmp, `${COMPARE.slug}.html`);
    writeFileSync(file, compareHtml(COMPARE));
    await page.goto(pathToFileURL(file).href, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    const out = path.join(OUT_DIR, `${COMPARE.slug}.jpg`);
    await page.screenshot({ path: out, type: 'jpeg', quality: 88 });
    console.log(`wrote ${path.relative(ROOT, out)}`);
  }
} finally {
  await browser.close();
  rmSync(tmp, { recursive: true, force: true });
}
