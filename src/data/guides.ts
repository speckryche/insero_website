// Downloadable guides (lead magnets) on /guides. Single source for the
// /guides page and the Learn hub (/resources). The slug must match an entry
// in src/app/api/lead-magnets/[slug]/route.ts.

export type GuideDownload = {
  slug: string;
  title: string;
  description: string;
  category: string;
};

export const GUIDE_DOWNLOADS: GuideDownload[] = [
  {
    slug: 'pots-replacement-field-guide',
    title: 'The POTS Replacement Field Guide',
    description:
      'A three-page guide for businesses still on copper phone lines: what still runs on POTS, the main replacement options, and typical pricing for each.',
    category: 'POTS Replacement',
  },
];
