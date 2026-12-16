// Renders the POTS Replacement Field Guide PDF from its HTML source:
//   docs/collateral/pots-field-guide/index.html  ->
//   src/assets/collateral/pots-replacement-field-guide.pdf
//
// The output path is the one the gated download route serves
// (src/app/api/lead-magnets/[slug]/route.ts), so links already emailed get the
// new version. Same approach as scripts/render-og-images.mjs: headless Chrome,
// real text, fonts embedded.
//
// Run manually (not wired into prebuild); needs a network connection for the
// Google Fonts in the source:
//   npm i --no-save playwright-core
//   node scripts/render-field-guide.mjs
//
// Other collateral built the same way (e.g. the POTS line inventory checklist)
// passes its own source and output, relative to the repo root:
//   node scripts/render-field-guide.mjs <source.html> <output.pdf>
// With no arguments it renders the field guide, as above.
// It drives your installed Google Chrome; set CHROME_PATH if it lives
// somewhere other than the macOS default.

import { statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [srcArg, outArg] = process.argv.slice(2);
if (srcArg && !outArg) throw new Error('Pass both <source.html> and <output.pdf>, or neither.');
const SRC = srcArg
  ? path.resolve(ROOT, srcArg)
  : path.join(ROOT, 'docs', 'collateral', 'pots-field-guide', 'index.html');
const OUT = outArg
  ? path.resolve(ROOT, outArg)
  : path.join(ROOT, 'src', 'assets', 'collateral', 'pots-replacement-field-guide.pdf');
const CHROME =
  process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

/** Every family/weight the source uses; the render fails if one didn't load. */
const FONTS = [
  ...[500, 600, 700, 800].map((w) => `${w} 16px "Plus Jakarta Sans"`),
  ...[400, 500, 600, 700].map((w) => `${w} 16px "Open Sans"`),
];

const browser = await chromium.launch({ executablePath: CHROME });
try {
  const page = await browser.newPage();
  await page.goto(pathToFileURL(SRC).href, { waitUntil: 'networkidle' });
  const missing = await page.evaluate(async (fonts) => {
    await Promise.all(fonts.map((f) => document.fonts.load(f)));
    await document.fonts.ready;
    return fonts.filter((f) => !document.fonts.check(f));
  }, FONTS);
  if (missing.length) throw new Error(`Fonts not loaded (offline?): ${missing.join(', ')}`);

  await page.emulateMedia({ media: 'print' });
  await page.pdf({ path: OUT, preferCSSPageSize: true, printBackground: true });
  console.log(`Wrote ${path.relative(ROOT, OUT)} (${(statSync(OUT).size / 1024).toFixed(0)} KB)`);
} finally {
  await browser.close();
}
