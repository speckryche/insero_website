import type { Icon } from '@phosphor-icons/react';
import type { Faq } from '@/components/service-page/FaqGrid';
import type { LeadSource } from '@/lib/lead-source';
import type { FormLogoKey } from '@/components/home/form-logos';

/*
 * One config object per carrier drives the whole landing page
 * (CarrierPage). Everything the client-side pieces receive (pricing tabs,
 * estimator, in-page menu) is plain data, so a config can hold Phosphor icon
 * components for the server-rendered sections without crossing the
 * server/client boundary.
 *
 * Prices are never typed into a config by hand: each carrier's config maps
 * its sourced data file (src/data/<carrier>-pricing.ts) into these shapes.
 */

export type CarrierStat = { value: string; label: string };

/** A published headline figure with its first-party source (src/data/*-stats.ts). */
export type Stat = { value: string; label: string; sourceUrl: string };

export type CarrierAiFeature = { name: string; addOn?: boolean };

export type CarrierPlanTier = {
  name: string;
  /** Per user, per month, billed annually. */
  annual: number;
  /** Per user, per month, billed month to month. */
  monthly: number;
  description?: string;
  /** A short fit line under the plan name, shown on phones too (WEB 114). Insero's words, not the carrier's. */
  note?: string;
  popular?: boolean;
  /** Short per-tier list; `inherits` renders as "Everything in X, plus:". */
  features?: { inherits?: string; items: string[]; ai?: CarrierAiFeature[]; more?: string };
};

export type CarrierQuotedPlan = { name: string; description?: string; note: string; features: string[] };

export type PlansTab = {
  kind: 'plans';
  id: string;
  label: string;
  tiers: CarrierPlanTier[];
  quoted: CarrierQuotedPlan[];
  /** Computed from the tiers in the data file, never read off marketing copy. */
  savingsPercent: number;
  footnote?: string;
  /** Plain-English definitions for acronyms inside the carrier's own tier lists. */
  glossary?: string;
  /** Card-weight notice under the cards (e.g. the published seat cap). */
  notice?: { title: string; body: string; link: string };
  /** Prefix every rate with "from" (the carrier publishes floors, not fixed prices). */
  startingAt?: boolean;
  /** Something the carrier bundles into every plan, shown as a banner under the cards. */
  included?: { eyebrow: string; title: string; value: string; note: string };
};

export type UsageTab = {
  kind: 'usage';
  id: string;
  label: string;
  title: string;
  intro: string;
  cards: { amount: string; unit: string; title: string; desc: string }[];
  bullets: string[];
  note?: { lead: string; body: string };
};

export type LinesTab = {
  kind: 'lines';
  id: string;
  label: string;
  groups: { title: string; subtitle: string; items: { name: string; price: string; unit?: string; note?: string }[] }[];
};

export type PricingTab = PlansTab | UsageTab | LinesTab;

export type TierMath = {
  /** Id of the pricing tab this belongs to; it shows only under that tab.
   *  Without it, the card shows under every tab. */
  tab?: string;
  title: string;
  intro: string;
  rows: {
    from: string;
    to: string;
    lines: { label: string; value: string }[];
    total: string;
    target: string;
    targetPrice: string;
    savings: string;
  }[];
  close: string;
};

/** Packaging callout, used in place of tier math (e.g. Zoom's included AI). */
export type PricingCallout = {
  /** Id of the pricing tab this belongs to (see TierMath.tab). */
  tab?: string;
  title: string;
  intro: string;
  cards: { eyebrow: string; value: string; desc: string }[];
  caveat?: string;
  sub?: { title: string; intro: string; rows: { label: string; value: string; tag?: string }[] };
  close?: string;
};

export type CarrierEstimator = {
  /** Plans the visitor can pick, with their published per-user list rates.
   *  The estimator uses whichever one the Annual/Monthly toggle shows (N-11). */
  plans: { name: string; annual: number; monthly: number; /** Fit line under the plan's price (WEB 114). */ note?: string }[];
  defaultPlan: string;
  maxUsers: number;
  defaultUsers: number;
  /** Past this seat count the carrier publishes no rate. */
  capSeats?: number;
  capNote?: string;
  /** Message pre-filled into the lead form: {plan}, {users}, {total} and {billing} are replaced. */
  quoteMessage: string;
};

export type BandLink = { label: string; href: string };

export type HowWePrice = {
  intro: string;
  /** Exactly three, in order: plan fit, price, after you sign. */
  points: [BandPoint, BandPoint, BandPoint];
  paid: { text: string; link: BandLink };
  internet: { text: string; link: BandLink };
};
export type BandPoint = { lead: string; line: string };

export type CarrierPricing = {
  sub: string;
  ariaLabel: string;
  tabs: PricingTab[];
  tierMath?: TierMath;
  callout?: PricingCallout;
  estimator: CarrierEstimator;
  /** "How Insero prices this" navy band (WEB 115): a short intro, three
   *  points (bold lead + one line), a payment line and an internet line. */
  howWePrice: HowWePrice;
  source: { label: string; url: string; checked: string };
};

/** A row in the "Included in your plan" panel. Plan qualifiers go in `desc`. */
export type IncludedRow = { name: string; Icon: Icon; desc: string };

/** A row in the "Costs extra" panel, with its price as the data file has it. */
export type ExtraRow = IncludedRow & {
  /** Display price, e.g. "$39", "$25–$60" or "Free trial". */
  price: string;
  /** Prefix the price with "from" (the data publishes a floor). */
  from?: boolean;
  /** Small line under the price, e.g. "per user / month". */
  unit: string;
};

/** One short item in the trust strip under the panels. `abbr` expands the
 *  acronyms in `text` (rendered as <abbr title>). `source` links the item to
 *  its own page when that isn't the strip's main source (WEB 76d: the uptime
 *  figures live on a different page from the compliance claims). */
export type TrustItem = {
  Icon: Icon;
  text: string;
  abbr?: Record<string, string>;
  source?: { url: string; label: string };
};

/** Early-access or trial note at the foot of the panel it belongs to. */
export type PanelNote = { title: string; body: string };

export type CarrierPageConfig = {
  name: string;
  /** Short brand name for the hero CTA ("Get my Zoom options"); defaults to `name`. */
  ctaName?: string;
  slug: string;
  /** Service page the carrier sits under, for the breadcrumb. */
  service: { name: string; href: string };
  logo: { src: string; w: number; h: number; alt: string };
  chip: string;
  scene: {
    src: string;
    alt: string;
    /** "short": the hero's white fade clears by ~45% of the width instead of 58% (for darker scenes). */
    wash?: 'short';
    /** Phones only: CSS object-position for the 4:3 crop under the copy, e.g. "90% 50%". */
    mobileFocus?: string;
    /** Optional crop of the hero scene for the "How we price it" band, e.g.
     *  /carriers/<slug>-vignette.webp (1200x900). */
    vignette?: string;
  };
  hero: { line1: string; line2: string; sub: string; note: string };
  /** `sources` gives each figure its own link (WEB 60c); `sourceUrl` is one
   *  link for the whole band. */
  stats: { items: CarrierStat[]; note: string; sourceUrl?: string; sources?: { label: string; url: string }[] };
  pricing: CarrierPricing;
  included: {
    title: [string, string];
    sub: string;
    /** "Included in your plan": `sub` names the seat price range from the data. */
    plan: { sub: string; items: IncludedRow[]; note?: PanelNote };
    /** "Costs extra": paid add-ons, separate licenses, anything with its own price. */
    extra: { items: ExtraRow[]; note?: PanelNote };
    /** Slim strip under both panels, built from the platform-claims data. */
    trust?: { items: TrustItem[]; sourceUrl: string; sourceLabel: string };
  };
  fit: { title: [string, string]; sub: string; good: string[]; maybeNot: string[] };
  vs: {
    /** In-page menu label, e.g. "vs Zoom". */
    menu: string;
    title: [string, string];
    sub: string;
    /** Two columns on most pages; a third is optional (used on /nextiva). */
    columns: [string, string] | [string, string, string];
    rows: { label: string; a: string; b: string; c?: string }[];
    footnote: string;
    link: { href: string; label: string };
    /** Optional second link, for a three-way comparison. */
    extraLink?: { href: string; label: string };
  };
  /** Insero's own proof line under the carrier's published figures (F-22).
   *  Approved positioning copy only ("Built by people who've run a phone
   *  company"). WEB 58c: "You get a team that answers the phone" was dropped,
   *  since after the sale the carrier supports the customer and we escalate
   *  (knowledge base R13). */
  proof?: string;
  /** Optional customer quote, shown after "Is it right for you?". Taken verbatim from src/data/testimonials.ts. */
  testimonial?: { quote: string; name: string; title: string; company: string; headshot?: string };
  faqs: Faq[];
  guides: { cover?: string; links: { href: string; title: string }[] };
  formName: string;
  /** Lead source key (src/lib/lead-source.ts), e.g. "ringcentral-page". */
  leadSource: LeadSource;
  trademark: string;
  /** Logos in the strip under the lead form: this carrier's own family only (WEB 72). */
  formLogos: readonly FormLogoKey[];
  seo: {
    url: string;
    webPageName: string;
    webPageDescription: string;
    brandSameAs: string;
    serviceDescription: string;
    providerDisclaimer: string;
  };
};
