// Platform claims made about Zoom Phone in the /zoom overview section.
//
// These were previously loose prose with no source. Each is now recorded with
// the first-party page it came from, and the page interpolates the `text`
// rather than restating the figure, so a number can only be changed here.
//
// Rules, matching the other Zoom data files:
//  - First-party Zoom sources only.
//  - `text` is the claim as it should read on the page. If Zoom qualifies a
//    figure, the qualifier belongs in `text`, not just in `caveat` — the page
//    renders `text`, so dropping a qualifier there overstates the claim.
//  - `caveat` records what a future editor needs to know to keep it honest.
//  - Update `lastVerified` in the same edit as any wording change.

export interface PlatformClaim {
  /** Rendered verbatim into the overview paragraph. */
  text: string;
  sourceUrl: string;
  /** What the source actually says, where the page could easily overreach. */
  caveat: string;
}

/** Each source below was fetched and read on this date. */
export const lastVerified = '2026-12-14';

export const zoomPlatformClaims = {
  // WEB 60c: the Integrations and AI Concierge lines in "What's in Zoom",
  // each read on its source on 2026-12-14.
  integrations: {
    text: "Microsoft Teams (through Direct Routing or Operator Connect, Microsoft's way of plugging an outside phone service into Teams), Salesforce, HubSpot and other business apps, by plan",
    sourceUrl: 'https://www.zoom.com/en/products/voip-phone/features/microsoft-teams/',
    caveat:
      'Teams page: "an embedded Zoom Phone experience, advanced calling with Direct Routing, or simplified PSTN connectivity through Operator Connect"; Direct Routing is an add-on. Salesforce: /en/products/voip-phone/features/integrations/ ("The Zoom Phone for Salesforce integration adds click-to-dial, automatic call logging"). HubSpot: /en/products/voip-phone/ ("Integrate with Salesforce, HubSpot, PCIPal, and other compatible business apps").',
  },
  aiConcierge: {
    text: 'Zoom Virtual Agent, routed to Zoom Phone as a 24/7 AI concierge: it greets callers in a natural-sounding voice, answers questions and routes calls',
    sourceUrl: 'https://www.zoom.com/en/products/virtual-agent/',
    caveat:
      'Virtual Agent page: "With routing to Zoom Phone, Zoom Virtual Agent acts as a 24/7 AI concierge" and "greets callers with a clear, natural-sounding voice". Booking appointments is on the AI Receptionist page, not this one; don\'t merge the two products. No Virtual Agent price was read.',
  },
  uptimeSla: {
    text: 'an available SLA of up to 99.999%',
    sourceUrl: 'https://www.zoom.com/en/blog/zoom-phone-reliability-zoom-node/',
    caveat:
      'Zoom words this as "available SLA of up to 99.999%" (post dated 2024-06-17). It is not a flat guarantee and the page previously stated it as one. Keep "available" and "up to".',
  },
  countryCoverage: {
    text: 'local telephony service across 50+ countries',
    sourceUrl: 'https://www.zoom.com/en/products/voip-phone/features/global-coverage/',
    caveat:
      'Re-checked 2026-12-10: the intro reads "Zoom Phone provides local telephony service across 50+ countries" and the hero "Domestic calling available in 50+ countries and territories". The Local PSTN table on the same page lists 49 entries (US and Puerto Rico as one), so the published figure is "50+" and the itemized list is 49; Zoom does not reconcile them. Use Zoom\'s "50+" wording, not a count of the list. The page also gives "up to 56 countries" for toll-free, ITFS (international toll-free service), virtual, national and shared-cost numbers, and "40+" countries under Unlimited Domestic Select. Those measure different things; do not merge them.',
  },
  byoc: {
    text: 'a bring-your-own-carrier option if you want to keep existing carrier relationships',
    sourceUrl:
      'https://library.zoom.com/zoom-workplace/zoom-phone/zoom-phone-bluepaper/overview/bring-your-own-carrier-cloud-peering-byoc-c',
    caveat:
      'Zoom documents two variants — cloud peering (BYOC-C) and premises peering (BYOC-P), the latter requiring the customer to supply and maintain a supported SBC. The page stays deliberately generic rather than implying either is the default.',
  },
  compliance: {
    text:
      'Zoom supports GDPR and offers HIPAA coverage under a business associate agreement; FedRAMP authorization applies to its separate government platform, not the commercial one',
    // The FedRAMP page covers only the government half; Zoom's compliance hub
    // covers all three (HIPAA and GDPR pages, FedRAMP under "Zoom for
    // Government"). BAA wording: /en/trust/legal-compliance/hipaa-ready/.
    sourceUrl: 'https://www.zoom.com/en/trust/legal-compliance/',
    caveat:
      'The page previously said "compliance built in (HIPAA, GDPR, FedRAMP)", which was wrong on two counts. HIPAA is not built in — Zoom executes a BAA and there is no regulatory certification for HIPAA at all. FedRAMP authorization covers the Zoom for Government platform, a distinct offering from the commercial Zoom Phone a business buys; commercial Zoom Phone does not independently hold it. Do not restore the short form.',
  },
} satisfies Record<string, PlatformClaim>;
