// Platform claims for a future /nextiva page: what's included, what's an
// add-on, and what Nextiva says about security and compliance.
//
// Rules, matching zoom-platform-claims.ts:
//  - First-party Nextiva sources only (nextiva.com and trust.nextiva.com).
//  - `text` is the claim as it should read on the page. If Nextiva qualifies
//    something, the qualifier belongs in `text`, not only in `caveat`.
//  - `availability` is how the plan matrix marks it: included on every plan,
//    from a given plan up, or an add-on.
//  - Update `lastVerified` in the same edit as any wording change.

export type Availability =
  | 'every-plan'
  | 'business-and-cx'
  | 'cx-only'
  | 'add-on'
  | 'not-plan-based';

export interface NextivaClaim {
  /** Rendered verbatim on the page. */
  text: string;
  availability: Availability;
  sourceUrl: string;
  /** What the source actually says, where the page could easily overreach. */
  caveat: string;
}

/** Each source below was fetched and read on this date. */
export const lastVerified = '2026-12-10';

const PRICING = 'https://www.nextiva.com/nextiva-pricing';
const NETWORK = 'https://www.nextiva.com/why-nextiva/network';
const TRUST_CENTER = 'https://trust.nextiva.com/';

export const nextivaPlatformClaims = {
  voice: {
    text: 'Unlimited voice and video calling in the US and Canada, with local numbers and number porting included on every plan',
    availability: 'every-plan',
    sourceUrl: PRICING,
    caveat:
      'The matrix marks "Unlimited voice and video conversations" as "US and Canada only." International calling is "Per-minute rates" on every plan. The FAQ says "Business numbers and number porting are included on every plan."',
  },
  video: {
    text: 'Video meetings with screen sharing on every plan, for up to 5, 50 or 350 participants on Go, Business and CX',
    availability: 'every-plan',
    sourceUrl: PRICING,
    caveat: 'Participant caps from the matrix row "Video meeting participants": 5 / 50 / 350.',
  },
  texting: {
    text: 'Business SMS and MMS (text and picture messages): 50, 500 or unlimited per user per month on Go, Business and CX, US only',
    availability: 'every-plan',
    sourceUrl: PRICING,
    caveat:
      'Nextiva qualifies every SMS figure: "US only. Not for campaigns, blasting or bulk sending. International is subject to rating." Unlimited texting on Go or Business comes from the Messaging Super Pack add-on.',
  },
  teamChat: {
    text: 'Team chat with channels, threads and huddles on every plan',
    availability: 'every-plan',
    sourceUrl: PRICING,
    caveat: 'Guest access and shared channels, and AI channel summaries, are not on Go (matrix shows "—").',
  },
  liveChatAndWhatsApp: {
    text: 'Website live chat and WhatsApp Business messaging from the Business plan up; an add-on on Go',
    availability: 'business-and-cx',
    sourceUrl: PRICING,
    caveat: 'Matrix: website live chat is "Add-on" on Go; WhatsApp Business is "—" on Go. Both come with the Messaging Super Pack.',
  },
  contactCenter: {
    text: 'Contact center features (skills-based routing, ACD (automatic call distribution) queues, callbacks, supervisor listen, whisper and join, and real-time dashboards) on the CX plan',
    availability: 'cx-only',
    sourceUrl: PRICING,
    caveat:
      'These sit on the CX plan in the matrix. Nextiva also sells a separate contact center product (nextiva.com/products/contact-center-solutions) with no published price, only "Get a Demo". Don\'t imply the CX plan price covers that product.',
  },
  workforceManagement: {
    text: 'Workforce management (scheduling and forecasting) through the CX Super Pack, available with CX plans only',
    availability: 'add-on',
    sourceUrl: PRICING,
    caveat: 'The CX Super Pack has no published rate ("Contact us").',
  },
  aiIncluded: {
    text: 'Every plan includes the XBert AI receptionist with 10 conversations at no charge, plus NextIQ AI transcription and summaries (10, 200 or unlimited per user per month on Go, Business and CX)',
    availability: 'every-plan',
    sourceUrl: PRICING,
    caveat:
      'Nextiva\'s FAQ: "Every plan includes a 24/7 XBert AI receptionist with 10 free XBert interactions, and persistent customer memory from NextIQ." Beyond 10, XBert is $1.50 per interaction or a monthly package (see nextiva-pricing.ts). Don\'t describe the AI as unlimited on Go or Business.',
  },
  aiAddOns: {
    text: 'Unlimited AI transcription, summaries and assistant requests through the AI Super Pack add-on; more XBert conversations and skills through XBert Premium or Premium+',
    availability: 'add-on',
    sourceUrl: PRICING,
    caveat: 'AI quality scoring and revenue and churn signals are CX-only in the matrix.',
  },
  integrations: {
    text: 'Gmail and Outlook on every plan; 50+ standard integrations, including Salesforce, HubSpot, Zendesk and Microsoft Teams, from the Business plan up',
    availability: 'business-and-cx',
    sourceUrl: PRICING,
    caveat: 'Matrix shows "—" on Go for Salesforce/HubSpot/Zendesk and Microsoft Teams. API access and SSO (single sign-on) are also not on Go.',
  },
  fax: {
    text: 'Virtual fax as an add-on on every plan',
    availability: 'add-on',
    sourceUrl: PRICING,
    caveat: 'Matrix: "Add-on" across Go, Business and CX. No rate published on the pricing page.',
  },
  reliability: {
    text: 'Nextiva publishes 99.999% uptime, eight points of presence and geo-redundant data centers',
    availability: 'not-plan-based',
    sourceUrl: NETWORK,
    caveat:
      'Network page: "Eight points of presence and carrier-grade data centers with 99.999% uptime". The contact center page labels the figure "Nextiva SLA", but the SLA terms aren\'t published on these pages; keep it as a published figure, not a guarantee.',
  },
  compliance: {
    text: 'Nextiva publishes a SOC 2 (Service Organization Control 2) report, an ISO/IEC 27001 certificate and a HIPAA (US health privacy law) attestation, and signs a BAA (business associate agreement) for HIPAA-eligible service. PCI (payment card industry) compliance and HITRUST e1 (Health Information Trust Alliance) certification apply to specific Nextiva products',
    availability: 'not-plan-based',
    sourceUrl: TRUST_CENTER,
    caveat:
      'Trust Center detail, which the short form hides: SOC 2 Type 2 covers Nextiva CX only; NextivaONE, NEXT, the contact center (NCC) and vFAX have SOC 2 Type 1 plus a bridge letter. HITRUST e1 and the PCI SAQ-D attestation cover NCC and NEXT only. All reports are NDA-gated. The network page says "HIPAA-compliant plans with signed BAAs" and "GDPR-adherent data handling"; it doesn\'t say every plan is HIPAA-compliant. Don\'t write "SOC 2 Type 2 certified" for the business plans.',
  },
} satisfies Record<string, NextivaClaim>;
