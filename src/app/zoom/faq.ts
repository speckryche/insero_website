// Shared FAQ data for the Zoom landing page. Rendered by the carrier
// template's FAQ grid (FaqGrid), which also emits the FAQPage JSON-LD from the
// same array, so the two never drift apart.
//
// Rates are interpolated from @/data/zoom-pricing, the same source the pricing
// cards render from, so a price change there can't leave a stale figure in the
// FAQPage structured data.

import { formatUsd, zoomContactCenter, zoomPhone } from '@/data/zoom-pricing';

export interface ZoomFAQ {
  q: string;
  a: string;
}

const phone = (name: string) => {
  const t = zoomPhone.tiers.find((x) => x.name === name);
  if (!t) throw new Error(`Unknown Zoom Phone tier: ${name}`);
  return formatUsd(t.annual);
};
const ccRates = zoomContactCenter.tiers.map((t) => formatUsd(t.annual));

export const zoomFaq: ZoomFAQ[] = [
  {
    q: 'Does Zoom Phone include AI?',
    a: "Yes. The AI features are native to Zoom Workplace and included at no extra cost with eligible paid plans, so call and meeting summaries, voicemail prioritization and task extraction come standard rather than as a line-item add-on. The most advanced pieces (the AI Concierge for voice, ZoomMate and the deeper sales-intelligence tiers) are paid add-ons.",
  },
  {
    q: 'How much does Zoom Phone cost?',
    a:
      `Zoom Phone plans start at ${phone('US & CA Unlimited')} per user, per month on annual billing for US & CA Unlimited, ` +
      `${phone('Pro Plus')} for Pro Plus and ${phone('Business Plus')} for Business Plus; a metered option is ` +
      `${formatUsd(zoomPhone.metered.annual)}, selected at checkout rather than sold as a separate tier. ` +
      `Zoom Contact Center is licensed separately, starting at ${ccRates.slice(0, -1).join(', ')}, or ${ccRates[ccRates.length - 1]} per user, per month. ` +
      `The full published rate card (every tier, the add-on groups, and the ${zoomPhone.includedFeature.name} that comes with the seat) ` +
      'is laid out in the pricing cards on this page, under the Business Voice, Contact Center and Add-ons tabs, so you can add up ' +
      `your own configuration. The headline is that the ${zoomPhone.includedFeature.name} is included with Zoom Phone plans rather ` +
      "than billed separately. Where the number moves is the advanced add-ons. Those are list prices; ask us for a quote and we'll price your real configuration.",
  },
  {
    q: 'Is the AI in Zoom Workplace really included?',
    a: "Yes, on eligible paid plans. The AI features are included at no additional charge with eligible paid Zoom Workplace plans rather than sold as a separate license, so summaries, task extraction and on-demand answers come with the seat. The caveats are that it applies to eligible paid plans, and that the most advanced agentic products, AI Concierge and ZoomMate, are paid add-ons. We'll confirm your specific plan covers what you're expecting.",
  },
  {
    q: 'Does using Insero cost extra?',
    a: 'No. Insero is an independent advisor, and the providers compensate us, so you pay the same as going direct, and often less once current promotions are applied. You get a second set of expert eyes, honest guidance, and an advocate for contracts and support, at zero added cost.',
  },
  {
    q: 'Can Insero get me better Zoom Phone pricing than going direct?',
    a: "Often, yes. We source through technology services distributors, which gives us channel access to current promotions and pricing programs that aren't always surfaced to direct buyers. The bigger lever is usually structural: sizing the configuration to what you'll actually use, getting the license bundling right, and setting the contract term, so add-on costs don't surprise you later. Even when the per-seat rate matches, that structure can save real money. And if Zoom Phone isn't the best fit for you, we'll say so. We're not their sales team.",
  },
  {
    q: 'Zoom Phone vs RingCentral for business?',
    a: "Both are strong, mature platforms; the honest split is value and simplicity versus depth. Zoom Phone's edge is that capable AI is included and it's simple to adopt, especially if your team already uses Zoom Meetings. RingCentral's edge is its contact-center and conversation-intelligence tools, though its most advanced AI is sold as add-ons. If you want AI included and a simple rollout, Zoom Phone is usually the better fit; if you need deep contact-center tools, RingCentral often is. We'll compare both against your real needs.",
  },
];
