import type { Guide } from '@/components/home/LearnBooklets';
import type { Article } from '@/lib/articles';

/*
 * Presentation for the Learn hub (/resources). The articles themselves come
 * from content/articles/*.mdx via src/lib/articles.ts (title, slug, category,
 * real reading time); this file only adds what the MDX doesn't carry: cover
 * colour and art, and the topic each category files under.
 *
 * An article with no entry in COVERS still shows up, on a cover in its
 * category's colour with no art.
 */

type Cover = { bg: string; img?: string; alt?: string };

const COVERS: Record<string, Cover> = {
  'fiber-vs-cable-business-internet': {
    bg: '#1f4398',
    img: '/home/learn/fiber-vs-cable.jpg',
    alt: 'INZO the robot at a workbench comparing a glowing fiber optic strand with a coaxial cable',
  },
  'pots-line-replacement-options': {
    bg: '#bd581e',
    img: '/home/learn/pots.jpg',
    alt: 'INZO the robot holding an old rotary telephone in one hand and a small modern router in the other',
  },
  'how-a-telecom-broker-works': {
    bg: '#028145',
    img: '/home/learn/broker.jpg',
    alt: 'INZO the robot at a chalkboard, pointing to a diagram of three carrier towers feeding one office building',
  },
  'business-internet-buyers-guide': {
    bg: '#0b6b65',
    img: '/learn/covers/business-internet-buyers-guide.webp',
    alt: 'INZO the robot holding a checklist beside a small router',
  },
  'do-you-need-sdwan': {
    bg: '#5b2bb0',
    img: '/learn/covers/do-you-need-sdwan.webp',
    alt: 'INZO the robot plugging two glowing cables into a small network box',
  },
  'multi-location-quotes-without-the-legwork': {
    bg: '#8f6214', // F-16: was #a8741a; white text now 5.4:1
    img: '/learn/covers/multi-location-quotes-without-the-legwork.webp',
    alt: 'INZO the robot pointing at a model of several connected buildings',
  },
  'ucaas-explained': {
    bg: '#34495e',
    img: '/learn/covers/ucaas-explained.webp',
    alt: 'INZO the robot wearing a headset, holding a desk handset and a laptop on a video call',
  },
};

/** Topic filters, in display order. Categories not listed fall under their own slug. */
export const TOPICS: { slug: string; label: string; categories: string[]; bg: string }[] = [
  { slug: 'internet', label: 'Internet', categories: ['Internet'], bg: '#1f4398' },
  { slug: 'voice', label: 'Voice', categories: ['Voice'], bg: '#34495e' },
  { slug: 'pots', label: 'POTS', categories: ['POTS Replacement'], bg: '#bd581e' },
  { slug: 'sd-wan', label: 'SD-WAN', categories: ['SD-WAN'], bg: '#5b2bb0' },
  { slug: 'security', label: 'Security', categories: ['Security'], bg: '#7a3fe0' },
  { slug: 'how-we-work', label: 'How we work', categories: ['How We Work'], bg: '#028145' },
  { slug: 'comparisons', label: 'Comparisons', categories: ['Comparisons'], bg: '#0b6b65' },
];

export function topicFor(category: string) {
  return (
    TOPICS.find((t) => t.categories.includes(category)) ?? {
      slug: category.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      label: category,
      categories: [category],
      bg: '#34495e',
    }
  );
}

/** Cover for one article slug (colour and art), falling back to its topic colour. */
export function coverFor(slug: string, category: string) {
  const c = COVERS[slug];
  return { bg: c?.bg ?? topicFor(category).bg, img: c?.img, alt: c?.alt ?? '' };
}

export type LearnCard = Guide & { slug: string; category: string; topic: string; readingTime: string; summary: string };

const TILTS = ['1.5deg', '-1deg', '2deg', '-1.5deg', '1deg', '-2deg'];

export function toLearnCard(a: Article, i: number): LearnCard {
  const { slug, title, category } = a.frontmatter;
  const topic = topicFor(category);
  const cover = COVERS[slug];
  return {
    slug,
    category,
    href: `/resources/${slug}`,
    title,
    kicker: category.toUpperCase(),
    bg: cover?.bg ?? topic.bg,
    r: TILTS[i % TILTS.length],
    img: cover?.img,
    alt: cover?.alt ?? '',
    blurb: a.frontmatter.excerpt,
    summary: a.frontmatter.summary ?? a.frontmatter.excerpt,
    topic: topic.slug,
    readingTime: a.readingTime,
  };
}
