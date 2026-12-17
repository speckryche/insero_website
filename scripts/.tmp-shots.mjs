import { chromium } from 'playwright-core';
const out = process.env.HOME + '/Downloads/insero-impeccable-review/WEB-110';
const tag = process.argv[2];
const pages = (process.argv[3] || '/ringcentral,/services/voice,/about,/how-it-works').split(',');
const b = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
for (const path of pages) for (const w of [1440, 390]) {
  const p = await b.newPage({ viewport: { width: w, height: 900 } });
  await p.goto('http://localhost:3110' + path, { waitUntil: 'networkidle' });
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } window.scrollTo(0, 0); });
  await p.waitForTimeout(1500);
  const name = (path.replace(/\//g, '-').replace(/^-/, '') || 'home');
  await p.screenshot({ path: `${out}/${tag}-${name}-${w}.png`, fullPage: true });
  console.log(tag, path, w, await p.evaluate(() => document.documentElement.scrollWidth));
  await p.close();
}
await b.close();
