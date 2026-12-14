// Nextiva published US list pricing.
//
// Every figure below was read off nextiva.com/nextiva-pricing, rendered in a
// browser with both billing toggles, on `lastVerified`. Nothing here comes
// from review or comparison sites, which disagree with each other and with
// Nextiva's own page: they still carry the retired Digital / Core / Engage /
// Power Suite plans ($20–$60) or reported "NEXT Core / NEXT Engage / NEXT
// Scale" names. Neither set appears on nextiva.com today. The à la carte
// plans Nextiva publishes now are Go, Business and CX.
//
// SCOPE: the à la carte plans, their published add-ons, XBert AI pricing and
// the packaged "AI solutions". Nextiva's separate contact center product
// (nextiva.com/products/contact-center-solutions) publishes no price at all,
// only "Get a Demo", so there is no contact center "from" rate in this file.
// Do not fill that gap from memory or a third-party site.
//
// Rules for maintaining this file, matching the RingCentral and Zoom files:
//  - Nextiva's OWN published list rates only. No negotiated, partner or
//    promotional pricing. (The site runs a banner offering "up to 12 months
//    free*"; that's a promotion and is deliberately left out.)
//  - All USD. Plan rates are per user, per month.
//  - `inclusions` strings are transcribed exactly as the plan cards word them.
//  - When you re-check the source page, update `lastVerified` in the same edit.

export const lastVerified = '2026-12-10';

export const pricingSourceUrl = 'https://www.nextiva.com/nextiva-pricing';

// --- Shared shapes --------------------------------------------------------

/** A plan with published annual and monthly per-user rates. */
export interface PlanTier {
  name: string;
  /** Per user, per month, billed annually (the page's default view). */
  annual: number;
  /** Per user, per month, billed monthly. */
  monthly: number;
  /** The plan card's audience line, verbatim. */
  audience: string;
  /** The plan card's tagline, verbatim. */
  tagline: string;
  /** "Included with Go:" or "Everything in X, plus:", verbatim. */
  inclusionsLead: string;
  /** The plan card's inclusion bullets, verbatim, grouped as the card groups them. */
  inclusions: { group: string; items: string[] }[];
}

/** A monthly per-user add-on. */
export interface AddOn {
  name: string;
  tagline: string;
  /** Per user, per month, billed annually. Null when Nextiva publishes no rate. */
  annual: number | null;
  /** Per user, per month, billed monthly. Null when Nextiva publishes no rate. */
  monthly: number | null;
  /** Condition printed on the card, verbatim. */
  requirement?: string;
  /** The card's bullets, verbatim (the bold lead of each bullet). */
  includes: string[];
  /** Qualifier printed on the card, verbatim, where it limits a bullet. */
  note?: string;
}

// --- À la carte plans -----------------------------------------------------

export const nextivaPlans = {
  /** The toggle label on the page: "Save up to 33%". Go is the only plan that reaches 33%. */
  annualSavingsNote: 'Save up to 33%',
  /** Footnote under the feature matrix, verbatim (first two sentences). */
  billingNote:
    'Annual pricing reflects per-user, per-month rates with annual billing. Monthly billing rates are higher.',
  /** Footnote under the feature matrix, verbatim. */
  hardwareNote: 'VoIP desk phone support is included with Business and CX plans; hardware is sold separately.',
  /**
   * Nextiva publishes no seat minimum or maximum for Go, Business or CX.
   * "For solo pros on the move" is Go's audience line, not a seat cap; don't
   * present it as one. The only published seat limits are on the packaged
   * AI solutions below ("Up to 5", "Up to 30 employees").
   */
  seatLimits: null,
  tiers: [
    {
      name: 'Go',
      annual: 10,
      monthly: 15,
      audience: 'For solo pros on the move',
      tagline: 'Business conversations. Built-in AI.',
      inclusionsLead: 'Included with Go:',
      inclusions: [
        { group: 'Conversations', items: ['Voice, texts, video, email', 'Team chat & internal collaboration', 'Private & team inboxes'] },
        { group: 'AI & Intelligence', items: ['AI frontline employee', 'Transcription & summaries', 'AI business assistant'] },
        { group: 'Business Connections', items: ['Gmail & Outlook', 'Contacts integrations'] },
        { group: 'Access & Support', items: ['Desktop, mobile & browser apps', '24/7 chat & portal support', 'Conversational AI admin & setup'] },
      ],
    },
    {
      name: 'Business',
      annual: 25,
      monthly: 35,
      audience: 'For every employee',
      tagline: 'Connected systems. Smarter workflows.',
      inclusionsLead: 'Everything in Go, plus:',
      inclusions: [
        { group: 'Conversations', items: ['Website live chat', 'WhatsApp Business messaging', 'Contacts & CRM'] },
        { group: 'AI & Intelligence', items: ['AI business insights', 'AI conversational guide', 'AI-drafted replies for SMS, chat & email'] },
        { group: 'Customer Experience', items: ['Conversation history & journal', 'Routing & flow automation'] },
        { group: 'Business Connections', items: ['50+ CRM & business integrations'] },
        { group: 'Access & Support', items: ['24/7 phone, chat & portal support', 'Single sign-on (SSO) & directory sync'] },
      ],
    },
    {
      name: 'CX',
      annual: 75,
      monthly: 100,
      audience: 'For sales and service teams',
      tagline: 'Deliver more intelligent experiences.',
      inclusionsLead: 'Everything in Business, plus:',
      inclusions: [
        { group: 'Conversations', items: ['Campaign call & email management', 'Skills-based routing to the right agent', 'Advanced queues & callbacks'] },
        {
          group: 'AI & Intelligence',
          items: [
            'Unlimited NextIQ transcripts & summaries',
            'AI scoring for every conversation',
            'Revenue and churn signals: deals at risk, customers at risk',
          ],
        },
        { group: 'Customer Experience', items: ['Real-time supervisor dashboards', 'Supervisor listen, whisper & join', 'Screen recording'] },
        { group: 'Access & Support', items: ['Professional services: available and recommended', 'AI business consulting (ask us for details)'] },
      ],
    },
  ] satisfies PlanTier[],
} as const;

/**
 * Per-plan figures from the "Explore all capabilities" matrix on the same
 * page, in Go / Business / CX order. Only rows with a published number or
 * value are recorded; tick-only rows are covered by nextiva-platform-claims.
 */
export const planMatrix = {
  sharedCallAppearance: [6, 6, 35],
  /** Toll-free numbers + minutes included. Go: add-on. */
  tollFree: ['Add-on', '1 + 2,000 min', '3 + 10,000 min'],
  callRecording: ['On demand', 'Every call', 'Every call'],
  recordingsKept: ['30 days', '1 year', '3 years'],
  videoParticipants: [5, 50, 350],
  /** "US only. Not for campaigns, blasting or bulk sending. International is subject to rating." */
  smsPerUserPerMonth: ['50', '500', 'Unlimited'],
  aiTranscriptionPerUserPerMonth: ['10', '200', 'Unlimited'],
  aiSummarizationPerUserPerMonth: ['10', '200', 'Unlimited'],
  assistantRequestsPerUserPerMonth: ['25', '250', 'Unlimited'],
  basicQueue: ['—', 'Up to 20 callers', 'Up to 50 callers'],
  support: ['Chat and portal', 'Phone, chat and portal', 'Phone, chat and portal'],
  internationalCalling: 'Per-minute rates',
  sourceUrl: pricingSourceUrl,
} as const;

// --- Add-ons --------------------------------------------------------------

export const nextivaAddOns: AddOn[] = [
  {
    name: 'AI Super Pack',
    tagline: 'Turn conversations into action.',
    annual: 10,
    monthly: 15,
    includes: [
      'Unlimited NextIQ transcripts',
      'Unlimited AI transcription',
      'Unlimited AI assistant requests',
      'Unlimited AI business insight',
    ],
  },
  {
    name: 'Messaging Super Pack',
    tagline: 'Keep every conversation going.',
    annual: 20,
    monthly: 25,
    includes: [
      'Unlimited SMS & MMS',
      'Unlimited WhatsApp Business messaging',
      'Team message assignment & routing',
      'Automated messaging follow-ups',
      'Website live chat',
    ],
    note: 'US only. Not for campaigns, blasting or bulk sending. International is subject to rating.',
  },
  {
    // Card reads "Contact us"; no rate published.
    name: 'CX Super Pack',
    tagline: 'Designed around your business.',
    annual: null,
    monthly: null,
    requirement: 'Available with CX plans only',
    includes: [
      'Workforce management: Scheduling and forecasting',
      'Tailored channels & workflows',
      'Business-specific AI & automation',
      'Popular business integrations',
    ],
  },
];

// --- XBert (AI agent) -----------------------------------------------------

/**
 * XBert is Nextiva's AI agent ("AI employee"). Every à la carte plan includes
 * 10 conversations at no charge; beyond that it's priced per interaction or
 * by monthly package. The page states no annual/monthly split for XBert.
 */
export const xbert = {
  includedConversations: 10,
  /** Plan-card wording, verbatim. */
  includedNote: 'Go, Business, and CX plans include XBert AI with 10 free conversations; additional AI usage and optional add-ons are billed separately.',
  options: [
    {
      name: 'Pay as you go',
      price: 1.5,
      unit: 'per interaction',
      details: ['10 free conversations to start', 'Receptionist, FAQ and After-Hours agents', 'Self-serve setup templates'],
    },
    {
      name: 'Premium',
      price: 100,
      unit: 'per month',
      includedConversations: 100,
      overage: 0.99,
      details: ['100 conversations included, then $0.99', 'Adds the Lead and Reservation Agent', '3 onboarding hours included'],
    },
    {
      name: 'Premium+',
      price: 2500,
      unit: 'per month',
      includedConversations: 1000,
      details: ['1,000 conversations included', 'All five skills, including Advanced Skills', 'Forward-deployed AI engineers'],
    },
  ],
  /** Which XBert skills come with which option, verbatim. */
  skills: [
    { name: 'AI Receptionist', availability: 'Every plan' },
    { name: 'AI FAQ Agent', availability: 'Every plan' },
    { name: 'AI After-Hours Agent', availability: 'Every plan' },
    { name: 'AI Lead and Reservation Agent', availability: 'Premium and up' },
    { name: 'AI Advanced Skills Agent', availability: 'Premium+ only' },
  ],
  sourceUrl: pricingSourceUrl,
} as const;

// --- Packaged AI solutions ------------------------------------------------

/**
 * The "Solutions" tab: flat monthly packages that bundle a team, XBert and
 * a Nextiva "business concierge team" setup. Published as "/month" with no
 * billing-term toggle, so only one rate is recorded.
 */
export const aiSolutions = {
  tiers: [
    {
      name: 'AI Front Office',
      monthly: 500,
      fit: 'Up to 1,000 conversations a month',
      teamAccess: 'Up to 5',
      aiAgents: '3 Inbound Agent Skills',
      aiConversationsIncluded: 100,
    },
    {
      name: 'AI Growth',
      monthly: 3500,
      fit: 'Over 1,000 conversations a month',
      teamAccess: 'Up to 30 employees',
      aiAgents: 'Unlimited inbound and outbound AI agents',
      aiConversationsIncluded: 1000,
    },
  ],
  /** Verbatim. */
  additionalEmployees: 'Additional employees are $100 per user per month.',
  additionalEmployeeMonthly: 100,
  /** "Every solution includes", verbatim. */
  everySolutionIncludes: [
    'Unlimited calling, US and Canada',
    'Video meetings',
    'SMS and email',
    'Team chat',
    'NextIQ AI',
    'XBert, 10 free conversations',
    'Persistent customer memory',
    '24/7 support',
  ],
  sourceUrl: pricingSourceUrl,
} as const;

// --- Helpers --------------------------------------------------------------

/** A plan's annual rate by name. Throws on an unknown name so a rename fails the build. */
export function annualRate(name: string): number {
  const t = nextivaPlans.tiers.find((x) => x.name === name);
  if (!t) throw new Error(`Unknown Nextiva plan: ${name}`);
  return t.annual;
}

/** A plan's monthly rate by name. Throws on an unknown name. */
export function monthlyRate(name: string): number {
  const t = nextivaPlans.tiers.find((x) => x.name === name);
  if (!t) throw new Error(`Unknown Nextiva plan: ${name}`);
  return t.monthly;
}

export function formatUsd(value: number): string {
  if (Number.isInteger(value)) return `$${value.toLocaleString('en-US')}`;
  return `$${value.toFixed(2)}`;
}
