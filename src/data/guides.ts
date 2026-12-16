// Downloadable guides (lead magnets) on the Learn hub (/resources#downloads;
// /guides redirects there). The slug must match an entry in
// src/app/api/lead-magnets/[slug]/route.ts.

export type GuideDownload = {
  slug: string;
  title: string;
  description: string;
  category: string;
  /** Page-1 thumbnail shown on the /resources#downloads card (public/images/guides/). */
  cover: { src: string; alt: string };
  /** Submit button label in the download form. */
  submitLabel: string;
};

export const GUIDE_DOWNLOADS: GuideDownload[] = [
  {
    slug: 'pots-replacement-field-guide',
    title: 'The POTS Replacement Field Guide',
    description:
      'A three-page guide for businesses still on copper phone lines: what still runs on POTS (plain old telephone service) lines, the main replacement options, and typical pricing for each.',
    category: 'POTS Replacement',
    cover: {
      src: '/images/guides/pots-replacement-field-guide.webp',
      alt: 'Cover of the POTS Replacement Field Guide: INZO the robot shining a flashlight on old copper phone wires',
    },
    submitLabel: 'Get the Field Guide',
  },
  {
    slug: 'pots-line-inventory-checklist',
    title: 'POTS Line Inventory Checklist',
    description:
      'A one-page checklist to find every copper line in your building, with a fill-in table for each line.',
    category: 'POTS Replacement',
    cover: {
      src: '/images/guides/pots-line-inventory-checklist.webp',
      alt: 'The POTS Line Inventory Checklist: equipment tick boxes and a fill-in table, one row per copper line',
    },
    submitLabel: 'Get the Checklist',
  },
];
