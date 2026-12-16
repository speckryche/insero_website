import type { Guide } from '@/components/home/LearnBooklets';
import { coverFor } from '@/data/learn';
import { getArticleBySlug } from '@/lib/articles';

/**
 * A "Go deeper" book for one article: cover colour, art and alt text from
 * src/data/learn.ts (the same ones /resources uses), title and kicker from the
 * article's MDX. The kicker is the article's category in capitals, the same
 * rule /resources uses (toLearnCard), e.g. "POTS REPLACEMENT". Server-only
 * (reads the article file). Throws on an unknown slug so a typo fails the build.
 */
export function guideCover(slug: string, r = '-2deg'): Guide {
  const a = getArticleBySlug(slug);
  if (!a) throw new Error(`Missing article: ${slug}`);
  const { title, category, excerpt } = a.frontmatter;
  const c = coverFor(slug, category);
  return { href: `/resources/${slug}`, bg: c.bg, r, kicker: category.toUpperCase(), title, img: c.img, alt: c.alt, blurb: excerpt };
}
