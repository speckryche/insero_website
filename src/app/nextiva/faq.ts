// DRAFT: FAQ data for a future /nextiva landing page (WEB 20). Not imported
// anywhere yet; awaiting review before the page is built.
//
// Once rendered by the carrier template's FAQ grid (FaqGrid), the same array
// also becomes the FAQPage JSON-LD, so every rate below is interpolated from
// @/data/nextiva-pricing rather than typed in. annualRate() and monthlyRate()
// throw on an unknown plan name, so a rename in the data file fails the build
// instead of shipping a stale price as structured data.

import { aiSolutions, annualRate, formatUsd, monthlyRate, nextivaAddOns, xbert } from '@/data/nextiva-pricing';

export interface NextivaFAQ {
  q: string;
  a: string;
}

const addOn = (name: string) => {
  const a = nextivaAddOns.find((x) => x.name === name);
  if (!a || a.annual === null) throw new Error(`Unknown or unpriced Nextiva add-on: ${name}`);
  return formatUsd(a.annual);
};
const payg = xbert.options.find((o) => o.name === 'Pay as you go');
const premium = xbert.options.find((o) => o.name === 'Premium');
if (!payg || !premium) throw new Error('XBert options changed');

export const nextivaFaq: NextivaFAQ[] = [
  {
    q: 'How much does Nextiva cost?',
    a:
      `Nextiva publishes three plans. Go is ${formatUsd(annualRate('Go'))} per user, per month on annual billing ` +
      `(${formatUsd(monthlyRate('Go'))} month to month), Business is ${formatUsd(annualRate('Business'))} ` +
      `(${formatUsd(monthlyRate('Business'))}), and CX is ${formatUsd(annualRate('CX'))} (${formatUsd(monthlyRate('CX'))}). ` +
      `Add-ons are priced separately: the AI Super Pack is ${addOn('AI Super Pack')} and the Messaging Super Pack is ` +
      `${addOn('Messaging Super Pack')} per user, per month on annual billing. Those are list prices; ask us for a quote ` +
      "and we'll price your real configuration.",
  },
  {
    q: 'Does Nextiva include AI?',
    a:
      `Yes, with limits. Every plan includes XBert, Nextiva's AI receptionist, with ${xbert.includedConversations} conversations ` +
      'at no charge, plus AI transcription and summaries. The allowance grows by plan: Go includes 10 transcribed conversations ' +
      'per user each month, Business 200 and CX unlimited. ' +
      `Beyond the included ${xbert.includedConversations}, XBert is ${formatUsd(payg.price)} per conversation, or ` +
      `${formatUsd(premium.price)} a month for ${premium.includedConversations} conversations on XBert Premium. ` +
      `The AI Super Pack (${addOn('AI Super Pack')} per user, per month on annual billing) makes transcription, summaries and ` +
      "assistant requests unlimited. We'll help you work out how much AI your team will actually use before you pick a plan.",
  },
  {
    q: 'Which Nextiva plan do I need?',
    a:
      'It depends on how your team talks to customers. Go, which Nextiva aims at solo professionals, covers calling, texting, video and ' +
      'email. Business adds website live chat, WhatsApp Business, 50+ integrations including Salesforce, ' +
      'HubSpot and Microsoft Teams, phone support and SSO (single sign-on). CX adds contact center tools: skills-based routing, ' +
      'call queues with callbacks, supervisor listen, whisper and join, and AI quality scoring. One organization can mix plans by role, ' +
      'so not everyone needs the same one.',
  },
  {
    q: 'Is Nextiva HIPAA compliant?',
    a:
      'Nextiva offers HIPAA (US health privacy law) compliant plans and signs a BAA (business associate agreement) for healthcare ' +
      'organizations. It publishes a SOC 2 (Service Organization Control 2) report and an ISO/IEC 27001 certificate through its Trust ' +
      "Center, and PCI (payment card industry) compliance for specific products. The reports themselves are shared under a non-disclosure agreement. If you're " +
      "in a regulated industry, we'll make sure the plan and paperwork match what your compliance team needs.",
  },
  {
    q: 'Does using Insero cost extra?',
    a: 'No. Insero is an independent advisor, and the providers compensate us, so you pay the same as going direct, and often less once current promotions are applied. You get a second set of expert eyes, honest guidance, and an advocate for contracts and support, at zero added cost.',
  },
  {
    q: 'Is Nextiva a good fit for a small business?',
    a:
      `It can be. The Go plan starts at ${formatUsd(annualRate('Go'))} per user, per month on annual billing, and Nextiva's ` +
      `packaged AI solutions start at ${formatUsd(aiSolutions.tiers[0].monthly)} a month for teams of up to 5 that want AI ` +
      'answering their calls, texts and chats around the clock. The tradeoff is that the included allowances on Go are modest (50 texts ' +
      'and 10 transcribed conversations per user each month), so a busy team can outgrow it quickly. We compare Nextiva against the other ' +
      "providers we source, and if another one fits you better, we'll say so.",
  },
];
