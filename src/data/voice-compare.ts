// /compare/ringcentral-vs-zoom-vs-nextiva (WEB 107).
//
// Nothing on the comparison page is typed in by hand: every price, plan name,
// uptime / security line and "Good fit" item is read from the same files the
// three carrier pages render (src/data/<carrier>-pricing.ts and each page's
// config). Update a carrier there and this page follows.
//
// Price cards are each provider's entry TEAM plan with unlimited US calling,
// so the three are like for like: RingEX Core, Zoom Phone US & CA Unlimited
// and Nextiva Business (Nextiva's Go plan is built for solo professionals).

import type { CarrierPageConfig, TrustItem } from '@/components/carrier/types';
import type { Faq } from '@/components/service-page/FaqGrid';
import { ringCentralConfig } from '@/app/ringcentral/config';
import { zoomConfig } from '@/app/zoom/config';
import { nextivaConfig } from '@/app/nextiva/config';
import {
  lastVerified as rcVerified,
  pricingSourceUrl as rcPricingUrl,
  ringCx,
  ringEx,
} from '@/data/ringcentral-pricing';
import {
  contactCenterPricingSourceUrl as zoomCcUrl,
  lastVerified as zoomVerified,
  pricingSourceUrl as zoomPricingUrl,
  zoomContactCenter,
  zoomPhone,
} from '@/data/zoom-pricing';
import { lastVerified as nxVerified, nextivaPlans, pricingSourceUrl as nxPricingUrl } from '@/data/nextiva-pricing';

type Tier = { name: string; annual: number; monthly: number };

function tier<T extends Tier>(tiers: readonly T[], name: string): T {
  const t = tiers.find((x) => x.name === name);
  if (!t) throw new Error(`voice-compare: no "${name}" tier in the pricing data`);
  return t;
}

/** "$16", "$20.50". */
export function usd(n: number): string {
  return Number.isInteger(n) ? `$${n}` : `$${n.toFixed(2)}`;
}

/** The data abbreviates "US & CA"; spell it out the way the mockup does. */
const spell = (name: string) => name.replace(/\bUS & CA\b/, 'US & Canada');

/** Trust-strip items from a carrier config, picked by how their text starts (fails the build if one is gone). */
function trust(c: CarrierPageConfig, starts: string[]): TrustItem[] {
  const items = c.included.trust?.items ?? [];
  return starts.map((s) => {
    const hit = items.find((i) => i.text.startsWith(s));
    if (!hit) throw new Error(`voice-compare: ${c.name} trust strip has no item starting "${s}"`);
    return hit;
  });
}

const minAnnual = (tiers: readonly Tier[]) => Math.min(...tiers.map((t) => t.annual));

const rcCore = tier(ringEx.tiers, 'Core');
const zoomTeam = tier(zoomPhone.tiers, 'US & CA Unlimited');
const nxGo = tier(nextivaPlans.tiers, 'Go');
const nxBusiness = tier(nextivaPlans.tiers, 'Business');
const nxCx = tier(nextivaPlans.tiers, 'CX');

export type CompareCarrier = {
  key: 'rc' | 'zm' | 'nx';
  name: string;
  /** Brand accent for the card / column top rule. */
  color: string;
  logo: CarrierPageConfig['logo'];
  scene: CarrierPageConfig['scene'];
  page: string;
  card: { plan: string; annual: number; monthly: number; linkLabel: string };
  plans: string;
  contactCenter: string;
  uptime: TrustItem;
  security: TrustItem[];
  goodFit: string[];
  sources: { label: string; url: string }[];
};

export const compareCarriers: CompareCarrier[] = [
  {
    key: 'rc',
    name: ringCentralConfig.name,
    color: '#0684bc',
    logo: ringCentralConfig.logo,
    scene: ringCentralConfig.scene,
    page: `/${ringCentralConfig.slug}`,
    card: { plan: `${ringEx.name} ${rcCore.name}`, annual: rcCore.annual, monthly: rcCore.monthly, linkLabel: 'RingCentral pricing' },
    plans: ringEx.tiers.map((t) => `${t.name} ${usd(t.annual)}`).join(' · '),
    contactCenter: `${ringCx.name} from ${usd(minAnnual(ringCx.tiers))}`,
    uptime: trust(ringCentralConfig, ['99.999%'])[0],
    security: trust(ringCentralConfig, ['SOC 2+', 'ISO/IEC 27001']),
    goodFit: ringCentralConfig.fit.good,
    sources: [
      { label: 'RingCentral pricing', url: rcPricingUrl },
      { label: 'RingCentral Trust Center', url: ringCentralConfig.included.trust!.sourceUrl },
    ],
  },
  {
    key: 'zm',
    name: zoomConfig.name,
    color: '#0b5cff',
    logo: zoomConfig.logo,
    scene: zoomConfig.scene,
    page: `/${zoomConfig.slug}`,
    card: { plan: spell(zoomTeam.name), annual: zoomTeam.annual, monthly: zoomTeam.monthly, linkLabel: 'Zoom Phone pricing' },
    plans: [
      `${spell(zoomTeam.name)} ${usd(zoomTeam.annual)}`,
      `Workplace bundles ${zoomPhone.tiers
        .filter((t) => t !== zoomTeam)
        .map((t) => usd(t.annual))
        .join(' · ')}`,
    ].join(' · '),
    contactCenter: `${zoomContactCenter.name} from ${usd(minAnnual(zoomContactCenter.tiers))}`,
    uptime: trust(zoomConfig, ['Up to 99.999%'])[0],
    security: trust(zoomConfig, ['GDPR', 'HIPAA']),
    goodFit: zoomConfig.fit.good,
    sources: [
      { label: 'Zoom Phone pricing', url: zoomPricingUrl },
      { label: 'Zoom Contact Center pricing', url: zoomCcUrl },
      { label: "Zoom's trust and compliance page", url: zoomConfig.included.trust!.sourceUrl },
    ],
  },
  {
    key: 'nx',
    name: nextivaConfig.name,
    color: '#005fdb',
    logo: nextivaConfig.logo,
    scene: nextivaConfig.scene,
    page: `/${nextivaConfig.slug}`,
    card: { plan: `${nxBusiness.name} plan`, annual: nxBusiness.annual, monthly: nxBusiness.monthly, linkLabel: 'Nextiva pricing' },
    plans: nextivaPlans.tiers.map((t) => `${t.name} ${usd(t.annual)}${t === nxGo ? ' (solo)' : ''}`).join(' · '),
    contactCenter: `${nxCx.name} plan from ${usd(nxCx.annual)}`,
    uptime: trust(nextivaConfig, ['99.999%'])[0],
    security: trust(nextivaConfig, ['SOC 2', 'ISO/IEC 27001', 'HIPAA']),
    goodFit: nextivaConfig.fit.good,
    sources: [
      { label: 'Nextiva pricing', url: nxPricingUrl },
      { label: "Nextiva's Trust Center", url: nextivaConfig.included.trust!.sourceUrl },
    ],
  },
];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** The OLDEST of the three pricing checks, as "Dec 2026" (split, never new Date: no timezone). */
export const pricesChecked = (() => {
  const oldest = [rcVerified, zoomVerified, nxVerified].sort()[0];
  const [y, m] = oldest.split('-').map(Number);
  return `${MONTHS[m - 1]} ${y}`;
})();

/** The like-for-like note under the price cards. */
export const likeForLike = `We compare each provider's entry plan for a business team, with unlimited US calling. Nextiva also has a ${usd(nxGo.annual)} ${nxGo.name} plan built for solo professionals.`;

const byPrice = [...compareCarriers].sort((a, b) => a.card.annual - b.card.annual);
const cardPhrase: Record<CompareCarrier['key'], string> = {
  rc: compareCarriers[0].card.plan,
  zm: `Zoom Phone ${compareCarriers[1].card.plan}`,
  nx: `Nextiva ${nxBusiness.name}`,
};
const list = (xs: string[]) => `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`;

export const compareFaqs: Faq[] = [
  {
    q: 'Which one costs the least?',
    a: `For a team with unlimited US calling, the published annual prices are ${list(
      byPrice.map((c) => `${cardPhrase[c.key]} at ${usd(c.card.annual)}`),
    )} per user per month. Nextiva's ${usd(nxGo.annual)} ${nxGo.name} plan is built for solo professionals, so it isn't a like-for-like comparison. Check what each plan includes before choosing on price alone.`,
  },
  {
    q: 'Do all three offer a contact center?',
    a: `Yes: ${ringCx.name}, ${zoomContactCenter.name} and Nextiva's ${nxCx.name} plan.`,
  },
  {
    q: 'Can Insero get me a better price than the website?',
    a: 'You never pay more than going direct, and we often find better pricing and promotions.',
  },
  { q: 'Does Insero cost anything?', a: 'No. Our help costs you nothing, because the carriers pay us.' },
  {
    q: 'Do you only work with these three?',
    a: 'No. We work with 100+ carriers and providers, so we can look beyond these three if something else fits better.',
  },
];

/** One combined trademark / not-affiliated note for all three. */
export const compareTrademark =
  "Insero isn't RingCentral, Zoom or Nextiva, and isn't affiliated with, endorsed by or sponsored by them. We're an independent advisor. RingCentral, RingEX and RingCX are trademarks of RingCentral, Inc.; Zoom and Zoom Phone are trademarks of Zoom Communications, Inc.; Nextiva is a trademark of Nextiva, Inc. Other names and logos belong to their owners.";
