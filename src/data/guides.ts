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
      'A step-by-step guide for businesses still on copper phone lines. Covers inventory, prioritization, compliance requirements, pricing, and execution — everything you need to plan your POTS migration.',
    category: 'POTS Replacement',
  },
];
