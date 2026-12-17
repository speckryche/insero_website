/*
 * Page source tags for website leads.
 *
 * The browser sends a `source` key; only the keys below are accepted, and the
 * value written is built here, never taken from the request. The format is
 * the one the old RingCentral/Zoom QuoteForm wrote into website_leads.service
 * ("RingCentral (source: ringcentral-page)"), so the portal shows these leads
 * the same way it always has.
 *
 * No label may start with "[AUDIT]": that prefix routes a lead down the
 * portal trigger's audit branch.
 */

export const LEAD_SOURCES = {
  'ringcentral-page': 'RingCentral',
  'zoom-page': 'Zoom',
  'nextiva-page': 'Nextiva',
  'voice-compare-page': 'Voice comparison',
  'internet-page': 'Business Internet',
  'voice-page': 'Business Voice',
  'pots-replacement-page': 'POTS Replacement',
  'sd-wan-page': 'SD-WAN & Redundancy',
  'colocation-data-center-page': 'Colocation & Data Center',
  'security-page': 'Business Security',
} as const;

export type LeadSource = keyof typeof LEAD_SOURCES;

/** The service-column tag for an allowlisted source, or undefined for anything else. */
export function leadSourceTag(source: unknown): string | undefined {
  if (typeof source !== 'string' || !Object.hasOwn(LEAD_SOURCES, source)) return undefined;
  return `${LEAD_SOURCES[source as LeadSource]} (source: ${source})`;
}

/**
 * The services list a lead is saved with: the source tag first (when the
 * source is allowlisted), then whatever services the form itself sent.
 * Without a valid source this returns the form's services unchanged, which
 * is the existing "contact" behavior.
 */
export function servicesWithSource(source: unknown, services?: string[]): string[] | undefined {
  const tag = leadSourceTag(source);
  if (!tag) return services;
  return [tag, ...(services ?? []).filter((s) => s !== tag)];
}
