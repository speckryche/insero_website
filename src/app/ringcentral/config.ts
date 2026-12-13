import {
  ArrowsClockwise,
  Brain,
  Globe,
  ChatsCircle,
  CheckCircle,
  ChatCircleText,
  Headset,
  Lightning,
  LockKey,
  PhoneCall,
  PuzzlePiece,
  Robot,
  Scales,
  ShieldCheck,
  Sparkle,
  VideoCamera,
  Presentation,
} from '@phosphor-icons/react/dist/ssr';
import type { CarrierPageConfig, CarrierPlanTier } from '@/components/carrier/types';
import { formatVerifiedDate } from '@/lib/dates';
import {
  addOnGroups,
  addOnPrice,
  aiReceptionist,
  formatUsd,
  lastVerified,
  maxAnnualSavingPercent,
  otherLineItems,
  pricingPages,
  pricingSourceUrl,
  ringCx,
  ringEx,
  ringExTierFeatures,
  tierComparisons,
} from '@/data/ringcentral-pricing';
import { ringCentralStats, ringCentralStatsAttribution } from '@/data/ringcentral-stats';
import { ringCentralAiAvailability } from '@/data/ringcentral-ai-availability';
import { ringCentralPlatformClaims as rcClaims } from '@/data/ringcentral-platform-claims';
import { zoomContactCenter, zoomPhone, lastVerified as zoomLastVerified } from '@/data/zoom-pricing';
import { testimonials } from '@/data/testimonials';
import { ringCentralFaq } from './faq';

/*
 * /ringcentral on the shared carrier template. Every price below is read from
 * src/data/ringcentral-pricing.ts (and zoom-pricing.ts for the comparison),
 * so this file holds copy and structure, never a typed-in rate.
 */

const NUMBER_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const pageCount = NUMBER_WORDS[pricingPages.length] ?? String(pricingPages.length);

const range = (tiers: readonly { annual: number }[]) => {
  const rates = tiers.map((t) => t.annual);
  return `${formatUsd(Math.min(...rates))}–${formatUsd(Math.max(...rates))}`;
};

const lineItem = (name: string) => {
  const item = otherLineItems.find((i) => i.name === name);
  if (!item) throw new Error(`Unknown RingCentral line item: ${name}`);
  return item;
};

/** "25 SMS user/month" on each RingEX tier, read from the tier lists. */
const smsAllowances = ringEx.tiers
  .map((t) => ringExTierFeatures[t.name]?.base.find((f) => /SMS user\/month/.test(f))?.match(/^\d[\d,]*/)?.[0])
  .filter(Boolean)
  .join(', ');

const crmFrom = ringEx.tiers.find((t) => ringExTierFeatures[t.name]?.base.includes('CRM integrations'))?.name;
const webinarIn = ringEx.tiers.find((t) => ringExTierFeatures[t.name]?.base.includes('RingCentral Webinar'))?.name;

const ringExDescriptions: Record<string, string> = {
  Core: 'Cloud Voice, video and messaging for teams coming off legacy lines.',
  Advanced: 'More depth for teams that spend the day on calls.',
  Ultra: 'The top of the platform, for the most demanding setups.',
  'AI Customer Engagement Bundle': 'Packaged pricing RingCentral quotes case by case.',
};

const ringCxDescriptions: Record<string, string> = {
  Standard: 'Omnichannel contact center, with the AI licensed as add-ons.',
  Professional: 'Standard, with two of the AI capabilities folded in.',
  Elite: 'Professional, with the remaining AI capabilities included.',
  'Enterprise Contact Center': 'Quote-based, scoped to the setup.',
};

const ringCxBase: Record<string, string[]> = {
  Standard: [
    'Omnichannel voice and digital contact center',
    'Live dashboards and reporting for supervisors',
    'AI capabilities available as add-ons',
  ],
  Professional: ['Everything in Standard'],
  Elite: ['Everything in Professional'],
};

/** Base copy plus the add-ons a tier bundles, read from tierComparisons. */
const ringCxFeatures = (tier: string) => [
  ...(ringCxBase[tier] ?? []),
  ...(tierComparisons.find((c) => c.targetTier === tier)?.addOns.map((a) => `${a.name} included`) ?? []),
];

const ringExTiers: CarrierPlanTier[] = ringEx.tiers.map((t) => {
  const f = ringExTierFeatures[t.name];
  return {
    name: t.name,
    annual: t.annual,
    monthly: t.monthly,
    description: ringExDescriptions[t.name],
    // No "Most popular" badge: RingCentral's pricing page doesn't flag one.
    features: f && { inherits: f.inheritsFrom, items: f.base, ai: f.ai },
  };
});

const ringCxTiers: CarrierPlanTier[] = ringCx.tiers.map((t) => ({
  name: t.name,
  annual: t.annual,
  monthly: t.monthly,
  description: ringCxDescriptions[t.name],
  features: { items: ringCxFeatures(t.name) },
}));

const ceb = ringExTierFeatures['AI Customer Engagement Bundle'];
const ACE = 'AI Conversation Expert (ACE)';
const ringCxAi = addOnGroups.find((g) => g.group === 'RingCX AI add-ons')!.items;
const ringCxAiRange = range(ringCxAi.map((a) => ({ annual: a.price })));
const professionalBundles = tierComparisons.find((c) => c.targetTier === 'Professional')?.addOns.length ?? 0;
const air = ringCentralAiAvailability;
const webinar = lineItem('RingCentral Webinar');

const quote = testimonials.find((t) => t.id === 'tom-pepple' && t.approved);

export const ringCentralConfig: CarrierPageConfig = {
  name: 'RingCentral',
  slug: 'ringcentral',
  service: { name: 'Voice', href: '/services/voice' },
  logo: { src: '/home/carriers/ringcentral.svg', w: 961, h: 146, alt: 'RingCentral' },
  chip: 'Cloud business Voice',
  scene: {
    src: '/carriers/ringcentral-hero-v3.webp',
    vignette: '/carriers/ringcentral-vignette-v2.webp',
    // Phones: 4:3 crop aimed at the subject.
    mobileFocus: '85% 50%',
    // Dusk scene: a shorter fade keeps the white wash off the dark sky and street.
    wash: 'short',
    alt: 'Animated street of modern office buildings at dusk where people in each window join calls, with call and chat icons rising to the cloud',
  },
  hero: {
    line1: 'RingCentral pricing,',
    line2: 'in plain English.',
    sub: "What every RingCentral plan costs, what's included and whether it fits your business. If something else fits you better, we'll say so.",
    note: "Insero isn't RingCentral. We're an independent advisor. The provider pays us, never you, and you never pay more than going direct.",
  },
  stats: {
    items: ringCentralStats.map(({ value, label }) => ({ value, label })),
    note: ringCentralStatsAttribution,
    sourceUrl: ringCentralStats[0]?.sourceUrl,
  },

  pricing: {
    sub: `RingCentral publishes its pricing across ${pageCount} pages, one for each product family. We've put the published rates on one page so you can price the whole setup: seats, contact center, the AI you want, and the numbers and rooms that go with it.`,
    ariaLabel: 'RingCentral pricing categories',
    tabs: [
      {
        kind: 'plans',
        id: 'ringex',
        // First-use trademark symbols: these tab labels are the first RingEX,
        // RingCX and AI Receptionist mentions on the page.
        label: `Business Voice (${ringEx.name}™)`,
        tiers: ringExTiers,
        quoted: ringEx.quoted.map((q) => ({
          name: q.name,
          description: ringExDescriptions[q.name],
          note: q.note,
          features: ceb ? [`Everything in ${ceb.inheritsFrom}`, ...ceb.base] : [],
        })),
        savingsPercent: maxAnnualSavingPercent(ringEx.tiers),
        footnote: ringEx.seatBandNote,
        glossary:
          'In the plan lists: SMS means text messages, HD means high definition, and CRM means customer relationship management software (your sales and customer database).',
      },
      {
        kind: 'plans',
        id: 'ringcx',
        label: `Contact Center (${ringCx.name}™)`,
        tiers: ringCxTiers,
        quoted: ringCx.quoted.map((q) => ({
          name: q.name,
          description: ringCxDescriptions[q.name],
          note: q.note,
          features: ['Quote-based pricing', 'We scope and quote it with you'],
        })),
        savingsPercent: maxAnnualSavingPercent(ringCx.tiers),
        footnote: `${ringCx.name} is licensed separately from ${ringEx.name}.`,
      },
      {
        kind: 'usage',
        id: 'air',
        label: `${aiReceptionist.name}™`,
        title: `${aiReceptionist.name} (${aiReceptionist.abbreviation}) is not a per-user add-on`,
        intro: `Every other plan on this page is billed per user, per month. ${aiReceptionist.abbreviation} is licensed ${aiReceptionist.billingUnit}.`,
        cards: [
          {
            title: `With ${ringEx.name}`,
            amount: formatUsd(aiReceptionist.withRingEx),
            unit: aiReceptionist.billingUnit,
            desc: `Added to an existing ${ringEx.name} plan.`,
          },
          {
            title: 'Standalone',
            amount: formatUsd(aiReceptionist.standalone),
            unit: aiReceptionist.billingUnit,
            desc: `On its own, without ${ringEx.name}.`,
          },
        ],
        bullets: [
          `${aiReceptionist.includedMinutes} minutes included at both price points.`,
          `${formatUsd(aiReceptionist.overagePerMinute)} per minute after that. ${aiReceptionist.overageNote}`,
          aiReceptionist.bundleNote,
        ],
        note: {
          lead: 'Worth saying plainly:',
          body: `people often budget ${aiReceptionist.abbreviation} as a per-seat cost, and it isn't one. A 10-person business and a 200-person business pay the same license fee. What separates their bills is how many minutes of calls the receptionist handles, so the number to forecast is call volume, not headcount.`,
        },
      },
      {
        kind: 'lines',
        id: 'other',
        label: 'Everything else',
        groups: [
          ...addOnGroups.map((g) => ({
            title: g.group,
            subtitle: `Licensed on top of a base plan · ${g.unit}`,
            items: g.items.map((i) => ({
              name: i.name === ACE ? `${i.name}™` : i.name,
              price: formatUsd(i.price),
              note: i.note,
            })),
          })),
          {
            title: 'Other line items',
            subtitle: 'Metered as noted on each item',
            items: otherLineItems.map((i) => ({ name: i.name, price: i.price, note: i.note })),
          },
        ],
      },
    ],
    tierMath: {
      // About RingCX, so it shows under the Contact Center tab only.
      tab: 'ringcx',
      title: 'Sometimes the higher tier costs less',
      intro: `RingCentral bundles several AI features into the higher ${ringCx.name} tiers, so the tier you need can cost less than building up from a lower one.`,
      rows: tierComparisons.map((c) => ({
        from: c.baseTier,
        to: c.targetTier,
        lines: [
          { label: `${ringCx.name} ${c.baseTier}`, value: formatUsd(c.baseTierPrice) },
          ...c.addOns.map((a) => ({ label: `+ ${a.name}`, value: formatUsd(a.price) })),
        ],
        total: `${formatUsd(c.buildUpTotal)}/agent/mo`,
        target: `${ringCx.name} ${c.targetTier}`,
        targetPrice: `${formatUsd(c.targetTierPrice)}/agent/mo`,
        savings: `${formatUsd(c.savings)}/agent/mo`,
      })),
      close:
        "Both examples use the published rates above. Matching the tier to what you'll actually use is part of every quote we put together.",
    },
    estimator: {
      plans: ringEx.tiers.map((t) => ({ name: t.name, annual: t.annual })),
      defaultPlan: ringEx.tiers[Math.floor((ringEx.tiers.length - 1) / 2)].name,
      maxUsers: 200,
      defaultUsers: 25,
      capSeats: ringEx.publishedSeatCap,
      capNote: `${ringEx.aboveBandNote} This estimate uses the published 1–${ringEx.publishedSeatCap} user rate as a reference only.`,
      quoteMessage: 'RingCentral quote: {plan} plan, {users} users. List estimate {total}/month, billed annually.',
    },
    howWePrice: [
      `We publish RingCentral's list pricing because you should be able to see it before you talk to anyone. Those rates are RingCentral's to set. What we add is the fit: requesting pricing on your behalf, setting the contract term and plan mix around how your team works, and matching each tier to what you'll use so you're not licensing the same capability twice.`,
      "Voice is only as good as the internet connection underneath it. We source that too: internet, a backup connection and SD-WAN (software-defined wide area network), matched to what your Voice service needs. Tell us what you have and we'll price the whole setup.",
    ],
    source: { label: "RingCentral's published pricing", url: pricingSourceUrl, checked: lastVerified },
  },

  included: {
    title: ["What's in RingCentral.", 'And what costs extra.'],
    sub: "RingCentral puts Voice, video meetings, team messaging and business texting in one app. It's hosted UCaaS (unified communications as a service), so there's no PBX (private branch exchange) in a closet. Some AI comes with every RingEX plan; deeper AI tools are add-ons or part of RingCX.",
    plan: {
      sub: `In your ${ringEx.name} seat price (${range(ringEx.tiers)} per user, per month, billed annually).`,
      items: [
        {
          name: `Business Voice (${ringEx.name})`,
          Icon: PhoneCall,
          desc: 'Auto-attendant, call routing and voicemail on desk phones, a desktop app and a smartphone app. Unlimited domestic calling on every plan.',
        },
        {
          name: 'Video meetings',
          Icon: VideoCamera,
          desc: 'High-definition video meetings with transcripts and AI summaries.',
        },
        {
          name: 'Team messaging',
          Icon: ChatsCircle,
          desc: 'Team chat, file sharing and tasks in the same app as your calls.',
        },
        {
          name: 'Business texting',
          Icon: ChatCircleText,
          desc: `${smsAllowances.split(', ').join(' / ')} texts per user per month by plan; high-volume texting is metered.`,
        },
        {
          name: 'AI Virtual Assistant (AVA)',
          Icon: Sparkle,
          desc: 'Call and meeting notes, summaries, transcription, message translation and help writing texts.',
        },
        {
          name: 'Integrations',
          Icon: PuzzlePiece,
          desc: `Microsoft Teams, Salesforce and a catalog of CRM (customer relationship management) and productivity tools.${crmFrom ? ` CRM integrations from ${crmFrom}.` : ''}`,
        },
      ],
      note: { title: 'AVA early access:', body: air.aiVirtualAssistant.note },
    },
    extra: {
      items: [
        {
          name: `${aiReceptionist.name} (${aiReceptionist.abbreviation})`,
          Icon: Robot,
          desc: ['Answers calls 24/7, routes callers, books appointments and captures lead details.', air.aiReceptionist.note].filter(Boolean).join(' '),
          price: formatUsd(aiReceptionist.withRingEx),
          from: true,
          unit: 'per receptionist / month',
        },
        {
          name: ACE,
          Icon: Brain,
          desc: ["Listed on RingCentral's pricing page as Conversational Intelligence; formerly RingSense. Call and meeting summaries, coaching scores, topics and sentiment, CRM updates.", air.aiConversationExpert.note].filter(Boolean).join(' '),
          price: formatUsd(addOnPrice(ACE)),
          unit: 'per user / month',
        },
        {
          name: `Contact center (${ringCx.name})`,
          Icon: Headset,
          desc: 'An omnichannel contact center for voice and digital channels, on its own license.',
          price: formatUsd(Math.min(...ringCx.tiers.map((t) => t.annual))),
          from: true,
          unit: 'per user / month',
        },
        {
          name: `${ringCx.name} AI`,
          Icon: Lightning,
          desc: `AI quality management, agent assist, supervisor assist, interaction analytics and workforce management. Professional includes ${NUMBER_WORDS[professionalBundles] ?? professionalBundles}, Elite all ${NUMBER_WORDS[ringCxAi.length] ?? ringCxAi.length}.`,
          price: ringCxAiRange,
          unit: 'per user / month, each',
        },
        {
          name: 'RingCentral Webinar',
          Icon: Presentation,
          desc: `Included on ${webinarIn ?? 'the top plan'}. Rooms and Events are separate licenses.`,
          price: webinar.price.replace(/^From /, ''),
          from: /^From /.test(webinar.price),
          unit: 'per organizer / month',
        },
      ],
    },
    // Short forms of ringcentral-platform-claims.ts, qualifiers kept: the SLA
    // as RingCentral words it, PCI for RingCX only. No HIPAA BAA item: no
    // ringcentral.com page says one is signed.
    trust: {
      items: [
        { Icon: Globe, text: '99.999% SLA uptime for Phone', abbr: { SLA: 'service level agreement' } },
        {
          Icon: ShieldCheck,
          text: 'SOC 2+ (with HIPAA) and SOC 3 reports',
          abbr: { 'SOC 2+': 'Service Organization Control 2, extended', 'SOC 3': 'Service Organization Control 3', HIPAA: 'US health privacy law' },
        },
        { Icon: ShieldCheck, text: 'ISO/IEC 27001, 27017 and 27018' },
        { Icon: LockKey, text: 'PCI DSS for RingCX', abbr: { 'PCI DSS': 'Payment Card Industry Data Security Standard' } },
      ],
      sourceUrl: rcClaims.iso.sourceUrl,
      sourceLabel: "RingCentral's Trust Center compliance page",
    },
  },
  fit: {
    title: ['Is RingCentral', 'right for you?'],
    sub: "We'd rather you land on the right platform than the one this page is about. Here's the straight version.",
    good: [
      'You want deep AI and contact-center capability, not just call summaries',
      'Agentic voice AI (an AI receptionist, live agent assist, conversation intelligence) would genuinely move the needle',
      'You want Voice, video, messaging and a contact center from one provider',
      'Sales or support teams spend the day on calls and coaching matters',
    ],
    maybeNot: [
      'You want all the AI included in the base price rather than as add-ons',
      "You're very price-sensitive at the entry tier",
      'A simpler, lighter Voice service would cover everything you need',
      `You need more than ${ringEx.publishedSeatCap} seats and want a published rate (past that, RingCentral quotes only)`,
    ],
  },

  why: {
    title: ['Why not just', 'go direct?'],
    sub: "A fair question. The provider pays us, not you: no markup, no fee. RingCentral's published rates (in the pricing section) are the same ones you'd be quoted going direct. What we add is the work around them: gathering requirements, requesting quotes and negotiating, using current promotions and competing quotes.",
    cards: [
      {
        Icon: Scales,
        title: 'Carrier-agnostic by default',
        desc: "We're not RingCentral's sales team. We compare it against the other providers we source, and if one of them is the better fit for you, we say so.",
      },
      {
        Icon: CheckCircle,
        title: 'From contract to rollout',
        desc: 'Paperwork, ordering and number porting: we coordinate the rollout with RingCentral, so what gets built matches what you signed for.',
      },
      {
        Icon: ShieldCheck,
        title: 'Escalation and advocacy',
        desc: 'When a ticket stalls, we escalate it and push on your behalf, for as long as you have the service. Front-line support still comes from RingCentral. What we add is someone with leverage.',
      },
      {
        Icon: ArrowsClockwise,
        title: 'We shop it again at renewal',
        desc: "When your contract comes up, we check the market again so you're not stuck on old pricing.",
      },
    ],
  },

  proof: "Built by people who've run a phone company. You get a team that answers the phone.",

  // Same approved quote and gate as /nextiva (F-22): only shown while
  // approved is true in src/data/testimonials.ts.
  testimonial: quote && {
    quote: quote.quote,
    name: quote.name,
    title: quote.title,
    company: quote.company,
    headshot: quote.headshot,
  },

  vs: {
    menu: 'vs Zoom',
    title: ['RingCentral vs Zoom Phone.', 'An honest side-by-side.'],
    sub: 'Both are strong, mature platforms. The difference usually comes down to how the AI is packaged and what you pay for it. RingCentral tends to pull ahead when you need deep contact-center tools and conversation intelligence. Zoom includes its AI features at no extra cost on eligible paid Workplace plans, which can cost less when you want capable AI without assembling add-ons.',
    columns: ['RingCentral', 'Zoom Phone'],
    rows: [
      {
        label: 'Voice plans',
        a: `${ringEx.name}: ${range(ringEx.tiers)} per user / month`,
        b: `${zoomPhone.name}: ${range(zoomPhone.tiers)} per user / month`,
      },
      {
        label: 'Contact center',
        a: `${ringCx.name}: ${range(ringCx.tiers)} per user / month`,
        b: `${zoomContactCenter.name}: ${range(zoomContactCenter.tiers)} per user / month`,
      },
      {
        label: 'AI receptionist',
        a: `${aiReceptionist.name}: ${formatUsd(aiReceptionist.withRingEx)} ${aiReceptionist.billingUnit} with ${ringEx.name}, ${aiReceptionist.includedMinutes} minutes included`,
        b: `${zoomPhone.receptionistTrial.name}: free trial with ${zoomPhone.receptionistTrial.allowance} on ${zoomPhone.name} plans`,
      },
      {
        label: 'Everyday AI',
        a: `AI notes, summaries and transcription on every ${ringEx.name} plan; deeper AI tools are add-ons`,
        b: 'Included at no extra cost on eligible paid Workplace plans',
      },
      {
        label: 'Often the better pick when',
        a: 'You need deep contact-center tools and conversation intelligence',
        b: 'You want capable AI in the base price, or your team already uses Zoom',
      },
    ],
    footnote: `Annual list prices from each provider's published pricing. RingCentral checked ${formatVerifiedDate(lastVerified)}; Zoom checked ${formatVerifiedDate(zoomLastVerified)}.`,
    link: { href: '/zoom', label: 'See the Zoom Phone page' },
  },

  faqs: ringCentralFaq,
  guides: {
    cover: '/resources/how-a-telecom-broker-works',
    links: [
      { href: '/resources/ucaas-explained', title: 'Hosted UCaaS Explained: Real Costs, Pricing & PBX Integration' },
      // Not the broker article again: it is already the cover (F-20). The other
      // "How We Work" guide takes its place.
      { href: '/resources/multi-location-quotes-without-the-legwork', title: 'Multi-Location Quotes Without the Legwork' },
    ],
  },
  formName: 'ringcentral-cta',
  leadSource: 'ringcentral-page',
  trademark:
    'RingCentral, RingEX and RingCX are trademarks of RingCentral, Inc. Insero is an independent advisor and is not affiliated with, endorsed by or sponsored by RingCentral, Inc. Zoom and Zoom Phone are trademarks of Zoom Communications, Inc. Other marks belong to their respective owners.',
  seo: {
    url: 'https://insero.cloud/ringcentral',
    webPageName: 'RingCentral Pricing, in Plain English',
    webPageDescription:
      "RingCentral's published plan pricing, what's included and whether it fits your business, from an independent advisor.",
    brandSameAs: 'https://www.ringcentral.com',
    serviceDescription:
      'Independent advisory and sourcing for cloud business Voice and contact center services, including RingCentral products such as RingEX and RingCX. Insero is an independent advisor and is not affiliated with or endorsed by RingCentral, Inc.',
    providerDisclaimer:
      'Independent telecom advisor. Insero is not affiliated with, endorsed by, sponsored by, or authorized by RingCentral, Inc.',
  },
};
