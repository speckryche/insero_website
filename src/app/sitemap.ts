import { MetadataRoute } from 'next';
import { getAllArticles } from '@/lib/articles';
import SITEMAP_DATES from '@/data/sitemap-dates.json';

const baseUrl = 'https://insero.cloud';

type Freq = NonNullable<MetadataRoute.Sitemap[number]['changeFrequency']>;

/** When each static page last changed, from scripts/sitemap-dates.mjs (WEB 117). */
const DATES: Record<string, string | undefined> = SITEMAP_DATES;

export default function sitemap(): MetadataRoute.Sitemap {
  // [path, changeFrequency, priority]. <lastmod> is the page's real last
  // change, not the build time: run `npm run sitemap:dates` after changing a
  // page. A page missing from the JSON simply has no <lastmod>.
  const pages: [string, Freq, number][] = [
    ['/', 'weekly', 1],
    ['/services', 'monthly', 0.9],
    ['/how-it-works', 'monthly', 0.8],
    ['/services/voice', 'monthly', 0.8],
    ['/services/internet', 'monthly', 0.8],
    ['/services/pots-replacement', 'monthly', 0.8],
    ['/services/colocation-data-center', 'monthly', 0.8],
    ['/services/sd-wan', 'monthly', 0.8],
    ['/services/security', 'monthly', 0.8],
    ['/ringcentral', 'monthly', 0.8],
    ['/zoom', 'monthly', 0.8],
    ['/nextiva', 'monthly', 0.8],
    ['/compare/ringcentral-vs-zoom-vs-nextiva', 'monthly', 0.8],
    ['/about', 'monthly', 0.8],
    ['/meet-inzo', 'yearly', 0.5],
    ['/resources', 'weekly', 0.8],
    ['/tools/bandwidth-calculator', 'monthly', 0.8],
    ['/tools/pots-cost-estimator', 'monthly', 0.8],
    ['/contact', 'monthly', 0.9],
    ['/privacy', 'yearly', 0.3],
    ['/terms', 'yearly', 0.3],
  ];

  const staticPages: MetadataRoute.Sitemap = pages.map(([path, changeFrequency, priority]) => ({
    url: path === '/' ? baseUrl : `${baseUrl}${path}`,
    ...(DATES[path] ? { lastModified: DATES[path] } : {}),
    changeFrequency,
    priority,
  }));

  const articles: MetadataRoute.Sitemap = getAllArticles().map((article) => ({
    url: `${baseUrl}/resources/${article.frontmatter.slug}`,
    lastModified: new Date(article.frontmatter.updated || article.frontmatter.date),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticPages, ...articles];
}
