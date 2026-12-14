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
  MapPin,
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
  zoomPhoneTierFeatures,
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

// N-08: say what each plan adds, from Zoom's own pricing page (see
// zoomPhoneTierFeatures in zoom-pricing.ts).
const phoneDescriptions: Record<string, string> = {
  'US & CA Unlimited': 'Calling, texting and fax for the US and Canada.',
  'Pro Plus': 'Adds Zoom Workplace Pro, for teams that also meet on video.',
  'Business Plus': 'Adds Zoom Workplace Business, for bigger meetings and admin controls.',
};

const toTiers = (
  tiers: readonly { name: string; annual: number; monthly: number }[],
  desc?: Record<string, string>,
  feats?: Record<string, { inherits?: string; items: string[] }>,
): CarrierPlanTier[] =>
  // No "Most popular" badge: Zoom's pricing page doesn't flag one.
  tiers.map((t) => ({
    name: t.name,
    annual: t.annual,
    monthly: t.monthly,
    description: desc?.[t.name],
    features: feats?.[t.name],
  }));

const trial = zoomPhone.receptionistTrial;
const trialRate = trial.published;
const zoomMate = addOnGroups.flatMap((g) => g.items).find((i) => i.name.startsWith('ZoomMate'));
const claims = zoomPlatformClaims;


export const zoomConfig: CarrierPageConfig = {
  name: 'Zoom Phone',
  ctaName: 'Zoom',
  slug: 'zoom',
  service: { name: 'Voice', href: '/services/voice' },
  logo: { src: '/home/carriers/zoom.png', w: 384, h: 87, alt: 'Zoom' },
  chip: 'Cloud business Voice + video',
  scene: {
    src: '/carriers/zoom-hero-v2.webp',
    vignette: '/carriers/zoom-vignette-v2.webp',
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
    // One link per figure (WEB 60c): the seats post covers seats and launch
    // year; the rebrand post covers the AI entitlement.
    sources: [
      { label: 'seats and launch year', url: zoomStats[0].sourceUrl },
      { label: 'Zoom AI', url: zoomStats[2].sourceUrl },
    ],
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
        tiers: toTiers(zoomPhone.tiers, phoneDescriptions, zoomPhoneTierFeatures),
        quoted: [],
        savingsPercent: maxSaving(zoomPhone.tiers),
        // No footnote: Zoom no longer publishes the Metered plan (WEB 58c
        // follow-up, checked 2026-12-13), so it was removed.
        glossary: 'US & CA means the United States and Canada.',
        included: {
          eyebrow: `Trial included with ${zoomPhone.name} plans`,
          title: trial.name,
          value: `${trial.allowance}, no charge`,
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
      // About Zoom Phone's receptionist, so it shows under Business Voice only.
      tab: 'phone',
      title: 'How each prices an AI receptionist',
      intro: `${zoomPhone.name} plans come with a trial of the ${receptionistPackaging.zoomFeature} at no charge. After that, Zoom publishes a rate: from ${formatUsd(trialRate.withPhonePerMinute)} a minute (billed annually) on top of ${zoomPhone.name}, or ${formatUsd(trialRate.standaloneMonthly)} a month (billed annually) for ${trialRate.standaloneMinutes} minutes as a standalone product. RingCentral sells its equivalent as a separate license. That's a difference in packaging, not a verdict on either platform. The everyday Zoom AI features are still included on eligible paid Workplace plans.`,
      cards: [
        {
          eyebrow: zoomPhone.name,
          value: '$0 trial',
          desc: `${receptionistPackaging.zoomFeature}, ${receptionistPackaging.zoomTrialAllowance}, as a trial at no charge with a ${zoomPhone.name} plan. After that, from ${formatUsd(trialRate.withPhonePerMinute)} a minute, billed annually.`,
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
      plans: zoomPhone.tiers.map((t) => ({ name: t.name, annual: t.annual, monthly: t.monthly })),
      defaultPlan: zoomPhone.tiers[Math.floor((zoomPhone.tiers.length - 1) / 2)].name,
      maxUsers: 200,
      defaultUsers: 25,
      quoteMessage: 'Zoom Phone quote: {plan} plan, {users} users. List estimate {total}/month, {billing}.',
    },
    howWePrice: [
      "We publish the list pricing because you should be able to see it before you talk to anyone. Those rates are Zoom's to set. What we add is the fit: requesting pricing on your behalf, setting the plan mix and contract term around how your team works, and making sure you're not licensing the same capability twice.",
      "Voice is only as good as the internet connection underneath it. We source that too: internet, a backup connection and SD-WAN (software-defined wide area network), matched to what your Voice service needs. Tell us what you have and we'll price the whole setup.",
    ],
    source: { label: "Zoom's published pricing", url: pricingSourceUrl, checked: lastVerified },
  },

  included: {
    title: ["What's in Zoom.", 'And what costs extra.'],
    sub: `Most people know Zoom for video. Zoom Workplace brings Voice, meetings, team chat and a contact center into one app, and ${zoomPhone.name} runs as hosted UCaaS (unified communications as a service), with no PBX (private branch exchange) in a closet. Zoom's AI features come with eligible paid Workplace plans at no extra cost.`,
    plan: {
      sub: 'In your Zoom Phone or Zoom Workplace plan.',
      items: [
        {
          name: zoomPhone.name,
          Icon: PhoneCall,
          desc: 'Cloud calling with routing and voicemail, on desk phones, a desktop app and a smartphone app, in the same Zoom app.',
        },
        {
          name: 'Meetings and video',
          Icon: VideoCamera,
          desc: 'Zoom video meetings and webinars on Zoom Workplace, with AI summaries on eligible paid plans.',
        },
        {
          name: 'Team Chat',
          Icon: ChatsCircle,
          desc: 'Messaging, channels and file sharing tied into meetings and calls, on Zoom Workplace.',
        },
        {
          name: 'Business texting',
          Icon: ChatCircleText,
          desc: 'Send and receive SMS and MMS (text and picture messages) from your business numbers.',
        },
        {
          name: 'Zoom AI in Workplace',
          Icon: Sparkle,
          desc: 'Call and meeting summaries, voicemail prioritization, task extraction into Zoom Tasks and on-demand answers, on eligible paid Workplace plans.',
        },
        {
          name: 'Integrations',
          Icon: PuzzlePiece,
          desc: `${claims.integrations.text}.`,
        },
      ],
    },
    extra: {
      items: [
        {
          name: trial.name,
          Icon: Robot,
          desc: `Answers, routes and covers after-hours calls. After the trial, from ${formatUsd(trialRate.withPhonePerMinute)} a minute (billed annually) on top of ${zoomPhone.name}.`,
          price: '$0 trial',
          unit: trial.allowance,
        },
        {
          name: 'AI Concierge',
          Icon: Brain,
          desc: `${claims.aiConcierge.text}.`,
          price: 'Add-on',
          unit: 'Quote-based',
        },
        {
          name: 'ZoomMate™',
          Icon: Sparkle,
          desc: `An agentic work surface for searching your data and completing tasks, which Zoom positions as an addition to the included AI.${zoomMate?.note?.includes('credit') ? ' Advanced capabilities meter against a monthly AI credit allocation, so the effective cost depends on usage.' : ''}`,
          price: zoomMate?.price != null ? formatUsd(zoomMate.price) : 'Add-on',
          from: zoomMate?.price != null,
          unit: zoomMate?.price != null ? 'per user / month' : 'Quote-based',
        },
        {
          name: zoomContactCenter.name,
          Icon: Headset,
          desc: 'An omnichannel contact center in the same Zoom Workplace experience, on its own license.',
          price: formatUsd(Math.min(...zoomContactCenter.tiers.map((t) => t.annual))),
          from: true,
          unit: 'per user / month',
        },
      ],
      note: {
        title: 'Receptionist trial:',
        body: `${zoomPhone.name} plans come with a trial of the ${trial.name} at no charge, ${trial.allowance}. ${trial.note}`,
      },
    },
    // Short forms of zoom-platform-claims.ts, qualifiers kept ("available",
    // "up to"; FedRAMP only on the government platform; "50+" as Zoom words it).
    trust: {
      items: [
        { Icon: Globe, text: 'Up to 99.999% SLA available', abbr: { SLA: 'service level agreement' } },
        { Icon: MapPin, text: 'Local telephony in 50+ countries' },
        { Icon: ArrowsClockwise, text: 'Bring-your-own-carrier option' },
        { Icon: ShieldCheck, text: 'GDPR support', abbr: { GDPR: 'EU General Data Protection Regulation' } },
        {
          Icon: LockKey,
          text: 'HIPAA coverage with a BAA',
          abbr: { HIPAA: 'US health privacy law', BAA: 'business associate agreement' },
        },
        {
          Icon: LockKey,
          text: 'FedRAMP on Zoom for Government only',
          abbr: { FedRAMP: 'US federal cloud security authorization' },
        },
      ],
      sourceUrl: claims.compliance.sourceUrl,
      sourceLabel: "Zoom's trust and compliance page",
    },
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
    sub: "A fair question. The provider pays us, not you: no markup, no fee. Zoom's published rates (in the pricing section) are the same ones you'd be quoted going direct. What we add is the work around them: gathering requirements, requesting quotes and negotiating, using current promotions and competing quotes.",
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
        desc: "When a ticket stalls, we escalate it and push on your behalf, for as long as you have the service. Front-line support still comes from Zoom's support team. What we add is someone who knows who to call.",
      },
      {
        Icon: ArrowsClockwise,
        title: 'We shop it again at renewal',
        desc: "When your contract comes up, we check the market again so you're not stuck on old pricing.",
      },
    ],
  },

  proof: "Built by people who've run a phone company. If a carrier stalls, we step in to escalate.",

  // N-16: no testimonial here. The only approved voice quote is about
  // choosing Nextiva, so it lives on /services/voice and /nextiva.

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
        a: `${zoomContactCenter.name}: ${range(zoomContactCenter.tiers)} per user / month (starting-at rates)`,
        b: `${ringCx.name}: ${range(ringCx.tiers)} per user / month`,
      },
      {
        label: 'AI receptionist',
        a: `${trial.name}: trial at no charge, ${trial.allowance}, on ${zoomPhone.name} plans`,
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
      // Not the broker article again: it is already the cover (F-20).
      { href: '/resources/multi-location-quotes-without-the-legwork', title: 'Multi-Location Quotes Without the Legwork' },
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
