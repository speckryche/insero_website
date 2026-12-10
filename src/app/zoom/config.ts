import {
  ArrowsClockwise,
  Brain,
  ChatCircleText,
  ChatsCircle,
  CheckCircle,
  Globe,
  Headset,
  PhoneCall,
  PuzzlePiece,
  Robot,
  Scales,
  ShieldCheck,
  Sparkle,
  VideoCamera,
  LockKey,
} from '@phosphor-icons/react/dist/ssr';
import type { CarrierPageConfig, CarrierPlanTier } from '@/components/carrier/types';
import { formatVerifiedDate } from '@/lib/dates';
import {
  addOnGroups,
  addOnPrice,
  contactCenterAiDeltas,
  contactCenterAiDeltasFavouringRc,
  formatUsd,
  lastVerified,
  pricingSourceUrl,
  receptionistPackaging,
  zoomContactCenter,
  zoomPhone,
} from '@/data/zoom-pricing';
import { zoomStats, zoomStatsAttribution } from '@/data/zoom-stats';
import { zoomPlatformClaims } from '@/data/zoom-platform-claims';
import {
  aiReceptionist as rcAiReceptionist,
  lastVerified as rcLastVerified,
  ringCx,
  ringEx,
  addOnPrice as rcAddOnPrice,
} from '@/data/ringcentral-pricing';
import { zoomFaq } from './faq';

/*
 * /zoom on the shared carrier template. Every price below is read from
 * src/data/zoom-pricing.ts (and ringcentral-pricing.ts for the comparison),
 * so this file holds copy and structure, never a typed-in rate.
 */

const NUMBER_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const word = (n: number) => NUMBER_WORDS[n] ?? String(n);

const range = (tiers: readonly { annual: number }[]) => {
  const rates = tiers.map((t) => t.annual);
  return `${formatUsd(Math.min(...rates))}–${formatUsd(Math.max(...rates))}`;
};

/** Largest annual saving across the tiers, rounded down so the label never promises more than the cards show. */
const maxSaving = (tiers: readonly { annual: number; monthly: number }[]) =>
  Math.floor(Math.max(...tiers.map((t) => ((t.monthly - t.annual) / t.monthly) * 100)));

const phoneDescriptions: Record<string, string> = {
  'US & CA Unlimited': 'Unlimited calling in the United States and Canada.',
  'Pro Plus': 'A step up for teams that need more from their plan.',
  'Business Plus': 'The fullest Zoom Phone plan Zoom publishes a rate for.',
};

const toTiers = (tiers: readonly { name: string; annual: number; monthly: number }[], desc?: Record<string, string>): CarrierPlanTier[] =>
  // No "Most popular" badge: Zoom's pricing page doesn't flag one.
  tiers.map((t) => ({
    name: t.name,
    annual: t.annual,
    monthly: t.monthly,
    description: desc?.[t.name],
  }));

const trial = zoomPhone.receptionistTrial;
const zoomMate = addOnGroups.flatMap((g) => g.items).find((i) => i.name.startsWith('ZoomMate'));
const claims = zoomPlatformClaims;

export const zoomConfig: CarrierPageConfig = {
  name: 'Zoom Phone',
  slug: 'zoom',
  service: { name: 'Voice', href: '/services/voice' },
  logo: { src: '/home/carriers/zoom.png', w: 384, h: 87, alt: 'Zoom' },
  chip: 'Cloud business Voice + video',
  scene: {
    src: '/carriers/zoom-hero-v2.webp',
    vignette: '/carriers/zoom-vignette.webp',
    // Phones: 4:3 crop aimed at the subject.
    mobileFocus: '100% 50%',
    alt: 'Animated coworking space where a team joins a video meeting on a wall screen',
  },
  hero: {
    line1: 'Zoom Phone pricing,',
    line2: 'in plain English.',
    sub: "What every Zoom Phone plan costs, what's included and whether it fits your business. If something else fits you better, we'll say so.",
    note: "Insero isn't Zoom. We're an independent advisor. The provider pays us, never you, and you never pay more than going direct.",
  },
  stats: {
    items: zoomStats.map(({ value, label }) =>
      // The source supports the launch year; "one of the fastest-growing"
      // is a superlative the page doesn't need to repeat.
      value === '2019' ? { value, label: 'Year Zoom Phone launched' } : { value, label },
    ),
    note: zoomStatsAttribution,
    sourceUrl: zoomStats[0]?.sourceUrl,
  },

  pricing: {
    sub: "Zoom publishes Zoom Phone and contact center pricing on separate pages, with the add-ons tucked into carousels. We've put the published rates on one page so you can price the whole setup: seats, contact center and add-ons.",
    ariaLabel: 'Zoom Phone and Zoom Contact Center pricing categories',
    tabs: [
      {
        kind: 'plans',
        id: 'phone',
        // First-use trademark symbol on the product name.
        label: `Business Voice (${zoomPhone.name}™)`,
        tiers: toTiers(zoomPhone.tiers, phoneDescriptions),
        quoted: [],
        savingsPercent: maxSaving(zoomPhone.tiers),
        footnote: `${zoomPhone.metered.name}: ${formatUsd(zoomPhone.metered.annual)} per user, per month billed annually, ${formatUsd(zoomPhone.metered.monthly)} month to month. ${zoomPhone.metered.note}`,
        glossary: 'US & CA means the United States and Canada.',
        included: {
          eyebrow: `Free trial with ${zoomPhone.name} plans`,
          title: trial.name,
          value: `${trial.allowance} free trial`,
          note: trial.note,
        },
      },
      {
        kind: 'plans',
        id: 'cc',
        label: 'Contact Center',
        tiers: toTiers(zoomContactCenter.tiers),
        quoted: [],
        savingsPercent: maxSaving(zoomContactCenter.tiers),
        startingAt: true,
        footnote: `${zoomContactCenter.startingAtNote} ${zoomContactCenter.licensingNote} ${zoomContactCenter.name} is licensed separately from ${zoomPhone.name}.`,
      },
      {
        kind: 'lines',
        id: 'addons',
        label: 'Add-ons',
        groups: addOnGroups.map((g) => ({
          title: g.group,
          subtitle: [g.unit, g.annualSavingsNote, g.requirement].filter(Boolean).join(' · '),
          items: g.items.map((i) => ({
            name: i.name,
            price: i.price === null ? 'Quote-based' : formatUsd(i.price),
            note: i.price === null && i.note === 'Quote-based.' ? undefined : i.note,
          })),
        })),
      },
    ],
    callout: {
      title: 'How each prices an AI receptionist',
      intro: `${zoomPhone.name} plans come with a free trial of the ${receptionistPackaging.zoomFeature}, and Zoom's pricing page shows no rate after it. RingCentral sells its equivalent as a separate license. That's a difference in packaging, not a verdict on either platform. The everyday Zoom AI features are still included on eligible paid Workplace plans.`,
      cards: [
        {
          eyebrow: zoomPhone.name,
          value: 'Free trial',
          desc: `${receptionistPackaging.zoomFeature}, ${receptionistPackaging.zoomTrialAllowance}, as a free trial with a ${zoomPhone.name} plan. No published rate after that.`,
        },
        {
          eyebrow: 'RingCentral',
          value: `${formatUsd(receptionistPackaging.rcMonthly)}/month`,
          desc: `${receptionistPackaging.rcFeature}, ${receptionistPackaging.rcAllowance}, ${receptionistPackaging.rcBillingUnit}.`,
        },
      ],
      caveat: receptionistPackaging.caveat,
      sub: {
        title: 'On the contact center side',
        intro: `Among the contact center AI capabilities both providers publish a rate for, ${word(contactCenterAiDeltasFavouringRc.length)} of ${word(contactCenterAiDeltas.length)} cost more on the ${zoomContactCenter.name} side.`,
        rows: contactCenterAiDeltas.map((d) => ({
          label: d.capability,
          value: `Zoom ${formatUsd(d.zoomMonthly)} · RingCentral ${formatUsd(d.rcMonthly)}`,
          tag: d.delta === 0 ? 'matched' : undefined,
        })),
      },
      close:
        'Which way that nets out depends on how much contact center AI you actually license, which is worth working through before you sign rather than after.',
    },
    estimator: {
      plans: zoomPhone.tiers.map((t) => ({ name: t.name, annual: t.annual })),
      defaultPlan: zoomPhone.tiers[Math.floor((zoomPhone.tiers.length - 1) / 2)].name,
      maxUsers: 200,
      defaultUsers: 25,
      quoteMessage: 'Zoom Phone quote: {plan} plan, {users} users. List estimate {total}/month, billed annually.',
    },
    howWePrice: [
      "We publish the list pricing because you should be able to see it before you talk to anyone. Those rates are Zoom's to set. What we add is the fit: requesting pricing on your behalf, setting the plan mix and contract term around how your team works, and making sure you're not licensing the same capability twice.",
      "Voice is only as good as the internet connection underneath it. We source that too: internet, a backup connection and SD-WAN (software-defined wide area network), matched to what your Voice service needs. Tell us what you have and we'll price the whole setup.",
    ],
    source: { label: "Zoom's published pricing", url: pricingSourceUrl, checked: lastVerified },
  },

  included: {
    title: ["What's in Zoom.", 'And what costs extra.'],
    sub: `Most people know Zoom for video. Zoom Workplace is a cloud business communications platform that brings Voice, meetings, team chat and a contact center into one place. ${zoomPhone.name} adds business calling: the hosted UCaaS (unified communications as a service) model, in one familiar app, with no PBX (private branch exchange) in a closet. Zoom's AI features come with eligible paid Workplace plans at no extra cost; the most advanced agentic pieces are add-ons.`,
    groups: [
      {
        title: 'The platform',
        items: [
          {
            name: zoomPhone.name,
            Icon: PhoneCall,
            tag: `From ${formatUsd(Math.min(...zoomPhone.tiers.map((t) => t.annual)))}/user`,
            desc: 'Cloud calling with routing and voicemail, on desk phones, a desktop app and a smartphone app, in the same Zoom app your team already knows.',
          },
          {
            name: 'Meetings and video',
            Icon: VideoCamera,
            tag: 'Zoom Workplace',
            desc: 'Zoom video meetings and webinars, with AI summaries on eligible paid plans.',
          },
          {
            name: 'Team Chat',
            Icon: ChatsCircle,
            tag: 'Zoom Workplace',
            desc: 'Messaging, channels and file sharing that tie straight into meetings and calls.',
          },
          {
            name: 'Business texting',
            Icon: ChatCircleText,
            tag: zoomPhone.name,
            desc: 'Send and receive SMS and MMS (text and picture messages) from your business numbers.',
          },
          {
            name: zoomContactCenter.name,
            Icon: Headset,
            tag: 'Licensed separately',
            tone: 'extra',
            desc: `An omnichannel contact center in the same Zoom Workplace experience, on its own license from ${formatUsd(Math.min(...zoomContactCenter.tiers.map((t) => t.annual)))} per user, per month.`,
          },
          {
            name: 'Integrations',
            Icon: PuzzlePiece,
            tag: 'By plan',
            desc: 'Microsoft Teams (through Operator Connect), Salesforce and a catalog of CRM (customer relationship management) and productivity tools.',
          },
          {
            name: 'Reliability and coverage',
            Icon: Globe,
            tag: 'Published by Zoom',
            desc: `Zoom publishes ${claims.uptimeSla.text.replace('SLA', 'SLA (service level agreement)')}, ${claims.countryCoverage.text}, and ${claims.byoc.text}.`,
          },
          {
            name: 'Compliance',
            Icon: LockKey,
            tag: 'Published by Zoom',
            desc: 'Zoom supports GDPR (the EU General Data Protection Regulation) and offers HIPAA (US health privacy law) coverage under a business associate agreement. FedRAMP (US federal cloud security) authorization applies to its separate government platform, not the commercial one.',
          },
        ],
      },
      {
        title: 'The AI',
        items: [
          {
            name: 'Zoom AI in Workplace',
            Icon: Sparkle,
            tag: 'Included',
            desc: 'On eligible paid Workplace plans at no extra cost: call and meeting summaries, voicemail prioritization, task extraction that creates Zoom Tasks with owners and deadlines, and on-demand answers during and after calls.',
          },
          {
            name: trial.name,
            Icon: Robot,
            tag: `Free trial, ${trial.allowance}`,
            desc: `Answers, routes and covers after-hours calls. ${zoomPhone.name} plans come with a free trial of ${trial.allowance}; Zoom's pricing page shows no rate after that.`,
          },
          {
            name: 'AI Concierge',
            Icon: Brain,
            tag: 'Add-on',
            tone: 'extra',
            desc: `A 24/7 natural-voice agent that answers, routes and books appointments, on the same ${zoomPhone.name} platform.`,
          },
          {
            name: 'ZoomMate™',
            Icon: Sparkle,
            tag: zoomMate?.price != null ? `Add-on, from ${formatUsd(zoomMate.price)}/user` : 'Add-on',
            tone: 'extra',
            desc: 'A separate paid product: an agentic work surface for searching your data and completing tasks. Zoom positions it as an addition to the included AI, not a replacement.',
            note: zoomMate?.note?.includes('credit') ? 'Includes a monthly AI credit allocation; advanced capabilities meter against those credits, so the effective cost depends on usage.' : undefined,
          },
        ],
      },
    ],
  },

  fit: {
    title: ['Is Zoom Phone', 'right for you?'],
    sub: "We'd rather you land on the right platform than the one this page is about. Here's the straight version.",
    good: [
      'You already use Zoom Meetings and want one familiar app for calls too',
      'You want capable AI included without assembling and paying for add-ons',
      'You want a simple rollout, with an app your team already knows',
      'Your team is video-heavy and collaboration-first',
    ],
    maybeNot: [
      'You need deep contact-center and conversation-intelligence tools (RingCentral tends to pull ahead there)',
      'You want agentic voice AI at the core of the system rather than as an add-on',
      'You rely on heavy, specialized contact-center customization out of the box',
      "You'd rather assemble best-of-breed point tools than run one unified suite",
    ],
  },

  why: {
    title: ['Why not just', 'go direct?'],
    sub: "A fair question. The provider pays us, not you: no markup, no fee, nothing added to your bill. The rates above are Zoom's published rates, the same ones you'd be quoted going direct. What we add is everything around them: we gather the requirements, request the quotes and negotiate, using current promotions and competing quotes from other platforms.",
    cards: [
      {
        Icon: Scales,
        title: 'Carrier-agnostic by default',
        desc: "We're not Zoom's sales team. We compare Zoom Phone against the other providers we source, and if one of them is the better fit for you, we say so.",
      },
      {
        Icon: CheckCircle,
        title: 'From contract to rollout',
        desc: 'Paperwork, ordering and number porting: we coordinate the rollout with Zoom, so what gets built matches what you signed for.',
      },
      {
        Icon: ShieldCheck,
        title: 'Escalation and advocacy',
        desc: "When a ticket stalls, we escalate it and push on your behalf, for as long as you have the service. Front-line support still comes from Zoom's support team. What we add is someone with leverage.",
      },
      {
        Icon: ArrowsClockwise,
        title: 'We shop it again at renewal',
        desc: "When your contract comes up, we check the market again so you're not stuck on old pricing.",
      },
    ],
  },

  vs: {
    menu: 'vs RingCentral',
    title: ['Zoom Phone vs RingCentral.', 'An honest side-by-side.'],
    sub: "Both are strong, mature platforms. Zoom Phone's advantage is value and simplicity: capable AI is included, and it's easy to adopt if your team already uses Zoom Meetings. RingCentral's advantage is the depth of its contact-center and conversation-intelligence tools, though its most advanced AI comes as add-ons.",
    columns: ['Zoom Phone', 'RingCentral'],
    rows: [
      {
        label: 'Voice plans',
        a: `${zoomPhone.name}: ${range(zoomPhone.tiers)} per user / month`,
        b: `${ringEx.name}: ${range(ringEx.tiers)} per user / month`,
      },
      {
        label: 'Contact center',
        a: `${zoomContactCenter.name}: from ${range(zoomContactCenter.tiers)} per user / month`,
        b: `${ringCx.name}: ${range(ringCx.tiers)} per user / month`,
      },
      {
        label: 'AI receptionist',
        a: `${trial.name}: free trial with ${trial.allowance} on ${zoomPhone.name} plans`,
        b: `${rcAiReceptionist.name}: ${formatUsd(rcAiReceptionist.withRingEx)} ${rcAiReceptionist.billingUnit} with ${ringEx.name}, ${rcAiReceptionist.includedMinutes} minutes included`,
      },
      {
        label: 'Everyday AI',
        a: 'Included at no extra cost on eligible paid Workplace plans',
        b: `AI notes, summaries and transcription on every ${ringEx.name} plan; deeper AI tools are add-ons`,
      },
      {
        label: 'Contact center AI add-ons',
        a: contactCenterAiDeltas.map((d) => `${d.capability.toLowerCase()} ${formatUsd(addOnPrice(d.zoomItem))}`).join(', '),
        b: contactCenterAiDeltas.map((d) => `${d.capability.toLowerCase()} ${formatUsd(rcAddOnPrice(d.rcItem))}`).join(', '),
      },
      {
        label: 'Often the better pick when',
        a: 'You want capable AI in the base price, or your team already uses Zoom',
        b: 'You need deep contact-center tools and conversation intelligence',
      },
    ],
    footnote: `Annual list prices from each provider's published pricing, per user per month unless noted. Zoom checked ${formatVerifiedDate(lastVerified)}; RingCentral checked ${formatVerifiedDate(rcLastVerified)}.`,
    link: { href: '/ringcentral', label: 'See the RingCentral page' },
  },

  faqs: zoomFaq,
  guides: {
    cover: '/resources/how-a-telecom-broker-works',
    links: [
      { href: '/resources/ucaas-explained', title: 'Hosted UCaaS Explained: Real Costs, Pricing & PBX Integration' },
      { href: '/resources/how-a-telecom-broker-works', title: 'How a Telecom Broker Actually Works (And Why It Costs You Nothing)' },
    ],
  },
  formName: 'zoom-cta',
  leadSource: 'zoom-page',
  trademark:
    'Zoom, Zoom Phone, Zoom Workplace and ZoomMate are trademarks of Zoom Communications, Inc. Insero is an independent advisor and is not affiliated with, endorsed by or sponsored by Zoom Communications, Inc. RingCentral, RingEX and RingCX are trademarks of RingCentral, Inc. Other marks belong to their respective owners.',
  seo: {
    url: 'https://insero.cloud/zoom',
    webPageName: 'Zoom Phone Pricing, in Plain English',
    webPageDescription:
      "Zoom Phone's published plan pricing, what's included and whether it fits your business, from an independent advisor.",
    brandSameAs: 'https://www.zoom.com',
    serviceDescription:
      'Independent advisory and sourcing for cloud business Voice and contact center services, including Zoom Phone and Zoom Contact Center. Insero is an independent advisor and is not affiliated with or endorsed by Zoom Communications, Inc.',
    providerDisclaimer:
      'Independent telecom advisor. Insero is not affiliated with, endorsed by, sponsored by, or authorized by Zoom Communications, Inc.',
  },
};
