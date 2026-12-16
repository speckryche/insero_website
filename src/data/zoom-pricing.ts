// Zoom published US list pricing — voice only.
//
// Zoom publishes phone and contact center pricing on separate pages, with the
// add-ons tucked into horizontally-scrolling carousels. Both pages default to
// annual billing; the monthly rates sit behind the "Annually" switch. This file consolidates
// them so the /zoom page can render one all-in voice reference, and so every
// number on that page has exactly one source.
//
// SCOPE: Zoom Phone and Zoom Contact Center only. Meetings, Webinars, Events,
// and Workplace-only products are deliberately out of scope — do not add them
// here just because they appear on the same pricing pages.
//
// Rules for maintaining this file:
//  - These are Zoom's OWN published list rates. Do not enter negotiated,
//    promotional, or partner pricing here.
//  - All USD. Plan rates are per user, per month; add-on rates are monthly.
//  - When you re-check the source pages, update `lastVerified` in the same edit.
//
// Trademark note for any string here that renders on the page: always
// capitalize Zoom, always use it as an adjective modifying a noun ("Zoom Phone
// plans", never "Zoom plans"), never pluralize it, and never make a product
// possessive ("Zoom Phone features", not "Zoom's phone features"). The
// possessive is fine when referring to Zoom the company.

import {
  aiReceptionist as rcAiReceptionist,
  addOnPrice as rcAddOnPrice,
} from './ringcentral-pricing';

export const lastVerified = '2026-12-10';

// Moved by 2026-12-10: the old www.zoom.com/en/products/voip-phone/pricing/
// URL now returns 404.
export const pricingSourceUrl = 'https://zoom.us/pricing/zoom-phone';
export const contactCenterPricingSourceUrl = 'https://zoom.us/pricing/zoom-contact-center';

/**
 * ZoomMate is a separate paid product and is explicitly NOT a replacement for
 * the AI features that remain included on paid Workplace plans (Zoom's own
 * blog, zoom-stats.ts REBRAND_POST). Price from Zoom's product page:
 * "ZoomMate plans starting at $20 /month/user", with a recurring monthly AI
 * credit allocation. Previously sourced to a trade-press article; replaced
 * with Zoom's own page on 2026-12-10.
 */
export const zoomMateSourceUrl = 'https://www.zoom.com/en/products/ai-assistant/';

// --- Shared shapes --------------------------------------------------------

/** A plan tier with published annual and monthly per-user rates. */
export interface PlanTier {
  name: string;
  /** Per user, per month, billed annually. */
  annual: number;
  /** Per user, per month, billed month-to-month. */
  monthly: number;
  /** Short note on who the tier suits or what it folds in. */
  note?: string;
}

/** A plan Zoom prices by quote only — no published rate. */
export interface QuotedPlan {
  name: string;
  note: string;
}

/** A monthly add-on license. */
export interface AddOn {
  name: string;
  /** Monthly. Null when Zoom publishes no rate for it. */
  price: number | null;
  note?: string;
  /** WEB 77 (Q8): a rate the site used to show but that Zoom's own pages no
   *  longer confirm (checked 2026-12-15). Shown as "Ask us"; price is null. */
  askUs?: true;
}

export interface AddOnGroup {
  group: string;
  /** How the prices in this group are metered, rendered as a column label. */
  unit: string;
  /** Savings note for this group, when annual billing changes the rate. */
  annualSavingsNote?: string;
  /** Condition that applies to the whole group. */
  requirement?: string;
  items: AddOn[];
}

/**
 * A capability Zoom Phone plans come with as a free trial.
 *
 * Until 2026-12-10 this was modelled as permanently included. Zoom's plan
 * cards now read "Free trial with 100 minutes - included with Phone plans",
 * so the page treats it as a trial only. Do not describe it as included at
 * no charge.
 *
 * WEB 60c follow-up: Zoom now publishes a rate on the product page (see
 * `published` below), so the page shows that rate after the trial instead of
 * saying there is none.
 */
export interface TrialFeature {
  name: string;
  /** The trial allowance. */
  allowance: string;
  /** Zoom's own wording, verbatim from the plan cards. */
  publishedWording: string;
  note: string;
  /** Zoom's published rate after the trial, with where and when it was read. */
  published?: {
    /** USD per minute, "Starting at", billed annually, on top of Zoom Phone. */
    withPhonePerMinute: number;
    /** USD per month, "starts at", billed annually, standalone product. */
    standaloneMonthly: number;
    standaloneMinutes: number;
    sourceUrl: string;
    verified: string;
  };
}

// --- Zoom Phone -----------------------------------------------------------

/** Zoom Virtual Agent Receptionist rate after the trial (see receptionistTrial). */
const RECEPTIONIST_PUBLISHED = {
  withPhonePerMinute: 0.25,
  standaloneMonthly: 25,
  standaloneMinutes: 100,
  sourceUrl: 'https://www.zoom.com/en/products/voip-phone/features/ai-receptionist/',
  verified: '2026-12-14',
};

export const zoomPhone = {
  name: 'Zoom Phone',
  annualSavingsNote: 'Annual billing saves up to 15%.',
  tiers: [
    { name: 'US & CA Unlimited', annual: 16, monthly: 18 },
    { name: 'Pro Plus', annual: 20.5, monthly: 24 },
    { name: 'Business Plus', annual: 24.5, monthly: 29 },
  ] satisfies PlanTier[],
  quoted: [] satisfies QuotedPlan[],
  // Metered calling removed 2026-12-13: Zoom's pricing page no longer shows
  // it. `lastVerified` deliberately left unchanged.
  /**
   * Domestic texting. Zoom publishes no per-user text allowance: every plan
   * lists "Domestic SMS & MMS", "Available in United States & Canada", and
   * the US per-message rates sit on Zoom's separate rate card (SMS/MMS tab,
   * United States row). Nextiva and RingCentral publish allowances instead.
   */
  texting: {
    planFeature: 'Domestic SMS & MMS',
    availability: 'Available in United States & Canada',
    allowance: null,
    /** USD. SMS is per message segment, MMS per message (Zoom's wording). */
    usRates: { smsPerSegment: 0.0085, mmsPerMessage: 0.013 },
    sourceUrl: 'https://zoom.us/pricing/zoom-phone',
    ratesSourceUrl: 'https://zoom.us/billing/pbx/rates',
  },
  /** See TrialFeature. */
  receptionistTrial: {
    name: 'Virtual Agent Receptionist',
    allowance: '100 minutes',
    publishedWording: 'Free trial with 100 minutes - included with Phone plans.',
    // WEB 87a (M-01): this was a placeholder ("see `published`") that
    // rendered on /zoom. Built from RECEPTIONIST_PUBLISHED so they never drift.
    note: `After the trial, Zoom publishes a rate: from $${RECEPTIONIST_PUBLISHED.withPhonePerMinute.toFixed(2)} a minute (billed annually) on top of Zoom Phone.`,
    // Read 2026-12-14 on the AI Receptionist product page (its footer says
    // "Pricing accurate as of October 2026"):
    //  - bundle tile "Zoom Phone + Zoom Virtual Agent Receptionist":
    //    "Starting at $0.25 /minute billed annually + the cost of Zoom Phone"
    //  - FAQ: "Zoom Virtual Agent Receptionist starts at $25 per month
    //    (billed annually) for 100 minutes of call handling."
    // No monthly-billed rate was readable on the page; don't add one.
    published: RECEPTIONIST_PUBLISHED,
  } satisfies TrialFeature,
} as const;

// --- Zoom Contact Center --------------------------------------------------

export const zoomContactCenter = {
  name: 'Zoom Contact Center',
  annualSavingsNote: 'Annual billing saves up to 18%.',
  /** Every published contact center rate is a floor, not a fixed price. */
  startingAtNote: 'Starting-at pricing — the rate depends on the configuration.',
  licensingNote: 'Concurrent licensing is available as an alternative to named seats.',
  tiers: [
    { name: 'Essentials', annual: 69, monthly: 85 },
    { name: 'Premium', annual: 99, monthly: 119 },
    { name: 'Elite', annual: 149, monthly: 179 },
  ] satisfies PlanTier[],
  quoted: [] satisfies QuotedPlan[],
} as const;

/**
 * What each Zoom Phone plan adds over the one below it (N-08). Every line is
 * from the plan cards and the Comparison table on Zoom's own pricing page,
 * `pricingSourceUrl`, read 2026-12-13 (WEB 58c). Core phone features
 * (texting, call recording, integrations) are the same on all three plans, so
 * they're listed once, on the first. International calling is metered on all
 * three. Re-check with `lastVerified`.
 */
export const zoomPhoneTierFeatures: Record<string, { inherits?: string; items: string[] }> = {
  'US & CA Unlimited': {
    items: [
      'Unlimited calling in the US and Canada',
      'Business texting (SMS and MMS)',
      'Online fax, 50 pages a month',
      'Call recording and AI call summaries',
    ],
  },
  'Pro Plus': {
    inherits: 'US & CA Unlimited',
    items: [
      'Zoom Workplace Pro included',
      'Meetings up to 30 hours',
      '10 GB of cloud recording per user',
      'Unlimited AI meeting summaries',
    ],
  },
  'Business Plus': {
    inherits: 'Pro Plus',
    items: [
      'Zoom Workplace Business included',
      'Meetings for up to 300 people',
      'Unlimited online fax',
      'Single sign-on and managed domains',
    ],
  },
};

// --- Add-ons --------------------------------------------------------------

export const addOnGroups: AddOnGroup[] = [
  {
    group: 'Zoom Phone add-ons',
    unit: 'Per month',
    // No trailing period: this one is joined mid-list with ' \u00b7 '.
    // No annual savings note: on 2026-12-10 every Phone add-on showed the same
    // price in both billing views, so the old "saves up to 27%" was removed.
    requirement: 'All add-ons require a paid base plan.',
    items: [
      { name: 'Zoom Phone Customer Engagement Pack', price: null, askUs: true },
      { name: 'Additional phone numbers', price: 5 },
      { name: 'International calling', price: null, askUs: true },
      // Zoom Compliance Manager ($6) removed 2026-12-10: Zoom now lists it under
      // "Add-ons to Workplace", which is outside this file's scope.
      { name: 'Desk phones and headsets', price: null, note: 'Quote-based.' },
    ],
  },
  {
    // Workplace-level rather than Phone or Contact Center, so it sits in its
    // own group. Included here because it is the paid successor to a
    // capability this page previously described as included.
    group: 'Zoom Workplace\u2122 AI add-ons',
    unit: 'Per user / month',
    requirement: 'Sold standalone or as a Zoom Workplace add-on.',
    items: [
      {
        name: 'ZoomMate\u2122',
        price: 20,
        note: 'Starting at. Includes a monthly AI credit allocation; advanced capabilities meter against those credits, so the effective cost depends on usage.',
      },
    ],
  },
  {
    group: 'Zoom Contact Center\u2122 add-ons',
    unit: 'Per month',
    items: [
      { name: 'AI Expert Assist 2.0', price: null, askUs: true },
      { name: 'Advanced Quality Management', price: null, askUs: true },
      { name: 'Quality Management', price: null, askUs: true },
      { name: 'Workforce Management', price: null, askUs: true },
      { name: 'Virtual Service Phone Number', price: null, askUs: true },
      { name: 'Zoom Virtual Agent', price: null, note: 'Quote-based.' },
      { name: 'CX Insights', price: null, note: 'Quote-based.' },
      { name: 'Live AI Interpreter', price: null, note: 'Quote-based.' },
      { name: 'Customer Workflow Orchestration', price: null, note: 'Quote-based.' },
      { name: 'Agentless Dialer', price: null, note: 'Quote-based.' },
      { name: 'Cloud Storage', price: null, note: 'Quote-based.' },
    ],
  },
];

/** Look up a published add-on price by name. Throws so a typo fails the build. */
export function addOnPrice(name: string): number {
  for (const group of addOnGroups) {
    const match = group.items.find((item) => item.name === name);
    if (match) {
      if (match.price === null) {
        throw new Error(`Zoom add-on has no published price: ${name}`);
      }
      return match.price;
    }
  }
  throw new Error(`Unknown Zoom add-on: ${name}`);
}

// --- Cross-vendor AI packaging comparison ---------------------------------
//
// The two vendors package voice AI differently, and the page states both
// directions of that difference. Everything here is computed from the two
// published rate cards so neither page can drift from the other — the
// RingCentral figures are imported, never retyped.
//
// This is a packaging difference, not a verdict on either platform.

/** How each vendor packages its AI receptionist. */
export interface ReceptionistPackaging {
  zoomFeature: string;
  /** Zoom's free-trial allowance, not an ongoing inclusion. */
  zoomTrialAllowance: string;
  rcFeature: string;
  /** RingCentral's published rate when attached to its own phone service. */
  rcMonthly: number;
  rcAllowance: string;
  /** RingCentral's billing unit, which is NOT per user — see the caveat. */
  rcBillingUnit: string;
  caveat: string;
}

export const receptionistPackaging: ReceptionistPackaging = {
  zoomFeature: zoomPhone.receptionistTrial.name,
  zoomTrialAllowance: zoomPhone.receptionistTrial.allowance,
  rcFeature: rcAiReceptionist.name,
  rcMonthly: rcAiReceptionist.withRingEx,
  rcAllowance: `${rcAiReceptionist.includedMinutes} minutes`,
  rcBillingUnit: rcAiReceptionist.billingUnit,
  caveat:
    `Both list 100 minutes, but they aren't the same thing: Zoom's are a free trial, then from ${formatUsd(zoomPhone.receptionistTrial.published.withPhonePerMinute)} a minute (billed annually) on top of Zoom Phone, while RingCentral's come with each paid receptionist license, every month.`,
};

/** One comparable contact center AI capability. RingCentral publishes its
 *  rate; Zoom's own pages don't confirm theirs (WEB 77, Q8), so the page
 *  shows RingCentral's figure and "ask us" for Zoom rather than a delta. */
export interface AddOnPair {
  capability: string;
  zoomItem: string;
  rcItem: string;
  rcMonthly: number;
}

function pair(capability: string, zoomItem: string, rcItem: string): AddOnPair {
  return { capability, zoomItem, rcItem, rcMonthly: rcAddOnPrice(rcItem) };
}

/** Like-for-like pairs only (Advanced Quality Management has no RingCentral
 *  counterpart at that level). */
export const contactCenterAiPairs: AddOnPair[] = [
  pair('Agent assist', 'AI Expert Assist 2.0', 'AI Agent Assist'),
  pair('Quality management', 'Quality Management', 'AI Quality Management'),
  pair('Workforce management', 'Workforce Management', 'AI Workforce Management'),
];

// --- Formatting -----------------------------------------------------------

/** $16 / $20.50 — whole dollars stay bare, part-dollars keep both decimals. */
export function formatUsd(value: number): string {
  return Number.isInteger(value) ? `$${value}` : `$${value.toFixed(2)}`;
}
