#!/usr/bin/env node
/*
 * Writes src/data/sitemap-dates.json: the date each static page last changed,
 * for the sitemap's <lastmod> (WEB 117).
 *
 * A page's date is the newest commit touching its own source: its route
 * folder plus the components and data only it uses. Uncommitted changes to
 * those files count as today, so running this just before a commit records
 * that commit's changes.
 *
 * Why a committed file and not git at build time: Vercel builds from a
 * shallow clone, where git log reports the clone boundary for any file not
 * touched recently, which would make every page look new.
 *
 * Run: npm run sitemap:dates   (then commit the JSON with the page change)
 */
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const SERVICE = (slug, comp = slug) => [`src/app/services/${slug}`, `src/components/services/${comp}`];
const CARRIER = (slug) => [`src/app/${slug}`, 'src/components/carrier', `src/data/${slug}-`];

/** Route → source paths (a trailing "-" means a filename prefix in that folder). */
export const SOURCES = {
  '/': ['src/app/page.tsx', 'src/components/home'],
  '/services': [
    'src/app/services/page.tsx',
    'src/components/services/ProblemChecklist.tsx',
    'src/components/services/ServicesDay.tsx',
    'src/components/services/FreeToYouBand.tsx',
    'src/components/services/services-data.ts',
  ],
  '/how-it-works': ['src/app/how-it-works', 'src/components/how-it-works'],
  '/services/voice': SERVICE('voice'),
  '/services/internet': SERVICE('internet'),
  '/services/pots-replacement': SERVICE('pots-replacement'),
  '/services/colocation-data-center': SERVICE('colocation-data-center', 'colocation'),
  '/services/sd-wan': SERVICE('sd-wan'),
  '/services/security': SERVICE('security'),
  '/ringcentral': CARRIER('ringcentral'),
  '/zoom': CARRIER('zoom'),
  '/nextiva': CARRIER('nextiva'),
  '/compare/ringcentral-vs-zoom-vs-nextiva': ['src/app/compare', 'src/data/voice-compare.ts'],
  '/about': ['src/app/about', 'src/components/about'],
  '/meet-inzo': ['src/app/meet-inzo', 'src/components/meet-inzo'],
  '/resources': ['src/app/resources/page.tsx', 'src/components/learn', 'src/data/learn.ts', 'src/data/guides.ts'],
  '/tools/bandwidth-calculator': ['src/app/tools/bandwidth-calculator', 'src/components/tools/BandwidthCalculator.tsx'],
  '/tools/pots-cost-estimator': [
    'src/app/tools/pots-cost-estimator',
    'src/components/tools/PotsCostEstimator.tsx',
    'src/components/tools/EstimateBar.tsx',
  ],
  '/contact': ['src/app/contact', 'src/components/contact'],
  '/privacy': ['src/app/privacy'],
  '/terms': ['src/app/terms'],
};

const git = (args) => execFileSync('git', args, { encoding: 'utf8' }).trim();

/** Expand "folder/prefix-" entries into the files that match. */
function expand(paths) {
  return paths.flatMap((p) => {
    if (!p.endsWith('-')) return [p];
    return git(['ls-files', '--', `${p}*`]).split('\n').filter(Boolean);
  });
}

if (git(['rev-parse', '--is-shallow-repository']) === 'true') {
  console.error('sitemap-dates: shallow clone, dates would be wrong. Run in a full checkout.');
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);
const out = {};
for (const [route, raw] of Object.entries(SOURCES)) {
  const paths = expand(raw);
  const dirty = git(['status', '--porcelain', '--', ...paths]);
  const last = git(['log', '-1', '--format=%cs', '--', ...paths]);
  if (!last && !dirty) throw new Error(`sitemap-dates: no history for ${route} (${raw.join(', ')})`);
  out[route] = dirty ? today : last;
}

writeFileSync('src/data/sitemap-dates.json', `${JSON.stringify(out, null, 2)}\n`);
console.log(`sitemap-dates: wrote ${Object.keys(out).length} routes`);
