// Nextiva headline figures for a future /nextiva stats band.
//
// These are Nextiva's OWN published claims, not Insero measurements. The band
// must carry a visible attribution line saying so.
//
// Rules, matching the RingCentral and Zoom stats files:
//  - First-party sources only (nextiva.com). Review-site ratings that Nextiva
//    repeats on its pages (Trustpilot, G2, Gartner Peer Insights) are
//    deliberately excluded: they're third-party figures, not Nextiva's.
//  - Match Nextiva's wording, including qualifiers.
//  - `lastVerified` is when this repo last recorded the figures against the
//    source. Update it in the same edit as any value change.

import type { Stat } from '@/components/carrier/types';

/** Each source below was fetched and read on this date. */
export const lastVerified = '2026-12-10';

/**
 * The About page publishes "The Numbers" as one block: Founded 2008, Users 1M+,
 * Conversations / Year 1B+, Customer Rating 4.7/5, Uptime 99.999%, Valuation
 * $2.7B. The rating is a review-site figure and the valuation isn't a buyer
 * fact, so neither is used.
 *
 * Customer counts conflict across Nextiva's own pages: "100,000+ businesses"
 * (About, Pricing, Network), "1M+ users" (About, Network) and "Trusted by
 * 1.7M+ customers" (Network page, in a testimonial block). Businesses and
 * users measure different things; the 1.7M+ figure appears once and isn't
 * explained, so it's left out. Don't merge or swap these.
 */
const ABOUT_PAGE = 'https://www.nextiva.com/company/about-us';

export const nextivaStats: Stat[] = [
  {
    value: '100,000+',
    label: 'Businesses on Nextiva',
    sourceUrl: ABOUT_PAGE,
  },
  {
    value: '1M+',
    label: 'Users',
    sourceUrl: ABOUT_PAGE,
  },
  {
    // Nextiva words this as "Uptime 99.999%" (About) and "99.999% Uptime
    // reliability. For real. No planned downtime, ever." labelled "Nextiva
    // SLA" (contact center page). The SLA terms themselves aren't published
    // on these pages, so the label says "published", not "guaranteed".
    value: '99.999%',
    label: 'Uptime Nextiva publishes for its network',
    sourceUrl: ABOUT_PAGE,
  },
  {
    value: '2008',
    label: 'Year Nextiva was founded',
    sourceUrl: ABOUT_PAGE,
  },
];

/** Rendered under the band. Attributes the figures to their publisher. */
export const nextivaStatsAttribution = 'Figures published by Nextiva.';
