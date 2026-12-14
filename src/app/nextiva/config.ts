import {
  ArrowsClockwise,
  Brain,
  ChatCircleText,
  ChatsCircle,
  CheckCircle,
  Printer,
  Globe,
  Headset,
  LockKey,
  PhoneCall,
  PuzzlePiece,
  Robot,
  Scales,
  ShieldCheck,
  Sparkle,
  UsersThree,
  VideoCamera,
  WhatsappLogo,
} from '@phosphor-icons/react/dist/ssr';
import type { CarrierPageConfig, CarrierPlanTier, ExtraRow, IncludedRow } from '@/components/carrier/types';
import { formatVerifiedDate } from '@/lib/dates';
import {
  formatUsd,
  lastVerified,
  nextivaAddOns,
  nextivaPlans,
  planMatrix,
  pricingSourceUrl,
  xbert,
} from '@/data/nextiva-pricing';
import { nextivaStats, nextivaStatsAttribution } from '@/data/nextiva-stats';
import { nextivaPlatformClaims as claims, type NextivaClaim } from '@/data/nextiva-platform-claims';
import {
  aiReceptionist as rcAiReceptionist,
  formatUsd as rcUsd,
  lastVerified as rcLastVerified,
  ringCx,
  ringEx,
  ringExTierFeatures,
} from '@/data/ringcentral-pricing';
import { lastVerified as zoomLastVerified, zoomContactCenter, zoomPhone } from '@/data/zoom-pricing';
import { testimonials } from '@/data/testimonials';
import { nextivaFaq } from './faq';

/*
 * /nextiva on the shared carrier template. Every price below is read from
 * src/data/nextiva-pricing.ts (and the RingCentral and Zoom data files for the
 * comparison), so this file holds copy and structure, never a typed-in rate.
 */

const range = (tiers: readonly { annual: number }[]) => {
  const rates = tiers.map((t) => t.annual);
  return `${formatUsd(Math.min(...rates))}–${formatUsd(Math.max(...rates))}`;
};
const cheapest = <T extends { annual: number }>(tiers: readonly T[]) =>
  tiers.reduce((a, b) => (b.annual < a.annual ? b : a));

const plans = nextivaPlans.tiers;
const go = plans[0];

/** Tier cards: Nextiva's own audience line and tagline, and its card bullets verbatim. */
const tiers: CarrierPlanTier[] = plans.map((t, i) => ({
  name: t.name,
  annual: t.annual,
  monthly: t.monthly,
  description: `${t.audience}. ${t.tagline}`,
  // No "Most popular" badge: Nextiva's pricing page doesn't flag one.
  features: {
    inherits: i > 0 ? plans[i - 1].name : undefined,
    items: t.inclusions.flatMap((g) => g.items),
  },
}));

/** An "included" row whose description is the data file's claim, verbatim. */
const row = (name: string, Icon: IncludedRow['Icon'], c: NextivaClaim): IncludedRow => ({ name, Icon, desc: `${c.text}.` });

const superPack = (name: string) => {
  const a = nextivaAddOns.find((x) => x.name === name);
  if (!a) throw new Error(`Unknown Nextiva add-on: ${name}`);
  return a;
};
const aiPack = superPack('AI Super Pack');
const messagingPack = superPack('Messaging Super Pack');
const cxPack = superPack('CX Super Pack');

/** A "costs extra" row for a Super Pack: its own list of inclusions and its annual rate. */
const superPackRow = (a: (typeof nextivaAddOns)[number], Icon: IncludedRow['Icon']): ExtraRow => ({
  name: a.name,
  Icon,
  desc: `${a.includes.join(', ')}.`,
  price: a.annual === null ? 'Quote-based' : formatUsd(a.annual),
  unit: 'per user / month',
});

/** "25, 100, 200" SMS per user per month across the RingEX tiers, read from the tier lists. */
const rcSms = ringEx.tiers
  .map((t) => ringExTierFeatures[t.name]?.base.find((f) => /SMS user\/month/.test(f))?.match(/^\d[\d,]*/)?.[0])
  .filter(Boolean)
  .join(', ');

const quote = testimonials.find((t) => t.id === 'tom-pepple' && t.approved);

export const nextivaConfig: CarrierPageConfig = {
  name: 'Nextiva',
  slug: 'nextiva',
  service: { name: 'Voice', href: '/services/voice' },
  logo: { src: '/home/carriers/nextiva.svg', w: 1450, h: 410, alt: 'Nextiva' },
  chip: 'Cloud business Voice',
  scene: {
    src: '/carriers/nextiva-hero.webp',
    vignette: '/carriers/nextiva-vignette-v2.webp',
    // Phones: 4:3 crop aimed at the subject.
    mobileFocus: '85% 50%',
    // The towers start at ~43% of the width; the default fade (clear at 58%) hazes them.
    wash: 'short',
    alt: 'Animated city skyline at sunrise where teams in office towers help customers by call and text, with icons rising to the cloud',
  },
  hero: {
    line1: 'Nextiva pricing,',
    line2: 'in plain English.',
    sub: "What every Nextiva plan costs, what's included and whether it fits your business. If something else fits you better, we'll say so.",
    note: "Insero isn't Nextiva. We're an independent advisor. The provider pays us, never you, and you never pay more than going direct.",
  },
  stats: {
    items: nextivaStats.map(({ value, label }) =>
      // A figure Nextiva publishes, not an SLA (service level agreement) we can point to.
      value === '99.999%' ? { value, label: 'Published network uptime' } : { value, label },
    ),
    note: nextivaStatsAttribution,
    sourceUrl: nextivaStats[0]?.sourceUrl,
  },

  pricing: {
    sub: 'Nextiva publishes three plans, with AI and messaging add-ons and its XBert AI agent priced on top. Here are the published rates on one page, monthly and annual, so you can price the whole setup.',
    ariaLabel: 'Nextiva pricing categories',
    tabs: [
      {
        kind: 'plans',
        id: 'plans',
        label: 'Plans',
        tiers,
        quoted: [],
        // Both rates show on every card, so no "saves up to" headline.
        savingsPercent: 0,
        footnote: `${nextivaPlans.billingNote} ${nextivaPlans.hardwareNote}`,
        glossary:
          "In the plan lists: SMS means text messages, CRM means customer relationship management software, SSO means single sign-on, and NextIQ is Nextiva's AI for transcripts, summaries and business insights.",
        included: {
          eyebrow: 'On every plan',
          title: 'XBert AI receptionist',
          value: `${xbert.includedConversations} conversations at no charge`,
          note: `After that, ${formatUsd(xbert.options[0].price)} per conversation, or a monthly XBert package (see Add-ons).`,
        },
      },
      {
        kind: 'lines',
        id: 'addons',
        label: 'Add-ons',
        groups: [
          {
            title: 'Super Packs',
            subtitle: 'Per user, per month · annual billing (monthly billing in the note)',
            items: nextivaAddOns.map((a) => ({
              name: a.name,
              price: a.annual === null ? 'Quote-based' : formatUsd(a.annual),
              note: [
                a.monthly !== null ? `${formatUsd(a.monthly)} on monthly billing.` : '',
                a.requirement ? `${a.requirement}.` : '',
                `${a.includes.join(', ')}.`,
                a.note ?? '',
              ]
                .filter(Boolean)
                .join(' '),
            })),
          },
          {
            title: 'XBert™ AI agent',
            subtitle: `${xbert.includedConversations} conversations come with every plan · beyond that`,
            items: xbert.options.map((o) => ({
              name: o.name,
              price: formatUsd(o.price),
              unit: o.unit === 'per interaction' ? 'per conversation' : o.unit,
              note: o.details.filter((d) => !/free/i.test(d)).join('. ') + '.',
            })),
          },
        ],
      },
    ],
    estimator: {
      plans: plans.map((t) => ({ name: t.name, annual: t.annual, monthly: t.monthly })),
      defaultPlan: 'Business',
      maxUsers: 200,
      defaultUsers: 25,
      quoteMessage: 'Nextiva quote: {plan} plan, {users} users. List estimate {total}/month, {billing}.',
    },
    howWePrice: [
      "We publish Nextiva's list pricing because you should be able to see it before you talk to anyone. Those rates are Nextiva's to set. What we add is the fit: requesting pricing on your behalf, matching each person to the plan their role needs (Nextiva lets you mix plans), and sizing the add-ons and AI to what your team will actually use.",
      "Voice is only as good as the internet connection underneath it. We source that too: internet, a backup connection and SD-WAN (software-defined wide area network), matched to what your Voice service needs. Tell us what you have and we'll price the whole setup.",
    ],
    source: { label: "Nextiva's published pricing", url: pricingSourceUrl, checked: lastVerified },
  },

  included: {
    title: ["What's in Nextiva.", 'And what costs extra.'],
    sub: "Nextiva puts Voice, video, texting, team chat and customer messaging in one app, as hosted UCaaS (unified communications as a service) with no PBX (private branch exchange) in a closet. Some AI comes with every plan; more AI and unlimited messaging are add-ons, and contact center tools sit on the CX plan.",
    plan: {
      sub: `In your Nextiva seat price (${range(plans)} per user, per month, billed annually).`,
      items: [
        row('Business Voice', PhoneCall, claims.voice),
        row('Video meetings', VideoCamera, claims.video),
        row('Team chat', ChatsCircle, claims.teamChat),
        row('Business texting', ChatCircleText, claims.texting),
        row('Live chat and WhatsApp', WhatsappLogo, claims.liveChatAndWhatsApp),
        row('XBert receptionist and NextIQ', Robot, claims.aiIncluded),
        row('Integrations', PuzzlePiece, claims.integrations),
        row('Contact center tools', Headset, claims.contactCenter),
      ],
    },
    extra: {
      items: [
        {
          name: 'XBert Premium and Premium+',
          Icon: Brain,
          desc: 'More XBert conversations and skills: Premium adds the Lead and Reservation Agent; Premium+ adds all five skills, including Advanced Skills.',
          price: formatUsd(xbert.options[1].price),
          from: true,
          unit: 'per month',
        },
        superPackRow(aiPack, Sparkle),
        {
          name: 'Workforce management',
          Icon: UsersThree,
          desc: `${claims.workforceManagement.text}.`,
          price: cxPack.annual === null ? 'Quote-based' : formatUsd(cxPack.annual),
          unit: 'CX plans only',
        },
        superPackRow(messagingPack, ChatsCircle),
        {
          name: 'Virtual fax',
          Icon: Printer,
          desc: `${claims.fax.text}.`,
          price: 'Add-on',
          unit: 'Quote-based',
        },
      ],
    },
    // Short forms of nextiva-platform-claims.ts (reliability and compliance),
    // qualifiers kept: "published" uptime, a SOC 2 report (not "Type 2
    // certified"), PCI and HITRUST only for specific products. The
    // points-of-presence and data-center detail is left out to keep one row.
    trust: {
      items: [
        { Icon: Globe, text: '99.999% published uptime' },
        { Icon: ShieldCheck, text: 'SOC 2 report', abbr: { 'SOC 2': 'Service Organization Control 2' } },
        { Icon: ShieldCheck, text: 'ISO/IEC 27001' },
        {
          Icon: LockKey,
          text: 'HIPAA-eligible with a BAA',
          abbr: { HIPAA: 'US health privacy law', BAA: 'business associate agreement' },
        },
        {
          Icon: LockKey,
          text: 'PCI and HITRUST e1 for specific products',
          abbr: { PCI: 'payment card industry', HITRUST: 'Health Information Trust Alliance' },
        },
      ],
      sourceUrl: claims.compliance.sourceUrl,
      sourceLabel: "Nextiva's Trust Center",
    },
  },

  fit: {
    title: ['Is Nextiva', 'right for you?'],
    sub: "We'd rather you land on the right platform than the one this page is about. Here's the straight version.",
    good: [
      'You want calling, texting and video in one app',
      'You text customers a lot',
      'You need HIPAA-eligible service with a BAA (business associate agreement)',
      'You want to mix plans by role, so not everyone pays for the same one',
    ],
    maybeNot: [
      `A busy team would outgrow Go's included allowances (${planMatrix.smsPerUserPerMonth[0]} texts and ${planMatrix.aiTranscriptionPerUserPerMonth[0]} AI transcriptions per user each month)`,
      'You need published contact center pricing beyond the CX plan',
      'Your team already runs its calls through Zoom',
    ],
  },

  why: {
    title: ['Why not just', 'go direct?'],
    sub: "A fair question. The provider pays us, not you: no markup, no fee. Nextiva's published rates (in the pricing section) are the same ones you'd be quoted going direct. What we add is the work around them: gathering requirements, requesting quotes and negotiating, using current promotions and competing quotes.",
    cards: [
      {
        Icon: Scales,
        title: 'Carrier-agnostic by default',
        desc: "We're not Nextiva's sales team. We compare it against the other providers we source, and if one of them is the better fit for you, we say so.",
      },
      {
        Icon: CheckCircle,
        title: 'From contract to rollout',
        desc: 'Paperwork, ordering and number porting: we coordinate the rollout with Nextiva, so what gets built matches what you signed for.',
      },
      {
        Icon: ShieldCheck,
        title: 'Escalation and advocacy',
        desc: 'When a ticket stalls, we escalate it and push on your behalf, for as long as you have the service. Front-line support still comes from Nextiva. What we add is someone who knows who to call.',
      },
      {
        Icon: ArrowsClockwise,
        title: 'We shop it again at renewal',
        desc: "When your contract comes up, we check the market again so you're not stuck on old pricing.",
      },
    ],
  },

  testimonial: quote && {
    quote: quote.quote,
    name: quote.name,
    title: quote.title,
    company: quote.company,
    headshot: quote.headshot,
  },

  vs: {
    menu: 'Compare',
    title: ['Nextiva vs RingCentral vs Zoom Phone.', 'An honest side-by-side.'],
    sub: 'All three are mature cloud Voice platforms that package things differently. Nextiva puts calling, texting, video and customer messaging into three plans, with contact center tools on its CX plan. RingCentral and Zoom Phone price Voice and the contact center separately, and each packages its AI its own way.',
    columns: ['Nextiva', 'RingCentral', 'Zoom Phone'],
    rows: [
      {
        label: 'Entry plan',
        a: `${go.name}: ${formatUsd(go.annual)} per user / month`,
        b: `${ringEx.name} ${cheapest(ringEx.tiers).name}: ${rcUsd(cheapest(ringEx.tiers).annual)} per user / month`,
        c: `${cheapest(zoomPhone.tiers).name}: ${formatUsd(cheapest(zoomPhone.tiers).annual)} per user / month`,
      },
      {
        label: 'Plan range',
        a: `${plans.map((t) => t.name).join(', ')}: ${range(plans)} per user / month`,
        b: `${ringEx.name}: ${range(ringEx.tiers)} per user / month`,
        c: `${zoomPhone.name}: ${range(zoomPhone.tiers)} per user / month`,
      },
      {
        label: 'Contact center',
        a: `Contact center tools on the CX plan (${formatUsd(plans[plans.length - 1].annual)} per user / month); Nextiva's separate contact center product is quote-only`,
        b: `${ringCx.name}: ${range(ringCx.tiers)} per user / month`,
        c: `${zoomContactCenter.name}: ${range(zoomContactCenter.tiers)} per user / month (starting-at rates)`,
      },
      {
        label: 'Included AI',
        a: `XBert AI receptionist with ${xbert.includedConversations} conversations, plus AI transcription and summaries (${planMatrix.aiTranscriptionPerUserPerMonth.join(' / ')} per user each month by plan)`,
        b: `AI notes, summaries and transcription on every ${ringEx.name} plan; ${rcAiReceptionist.name} is ${rcUsd(rcAiReceptionist.withRingEx)} ${rcAiReceptionist.billingUnit}`,
        c: `AI features on eligible paid Workplace plans; ${zoomPhone.receptionistTrial.name} trial at no charge, ${zoomPhone.receptionistTrial.allowance}`,
      },
      {
        label: 'Texting',
        a: `${planMatrix.smsPerUserPerMonth.join(' / ')} texts per user each month by plan, US only`,
        b: `${rcSms} texts per user each month by ${ringEx.name} plan`,
        // Zoom publishes per-message rates, not an allowance (zoomPhone.texting).
        c: `Texting and picture messages (MMS) on all plans, US and Canada. No per-user allowance published; Zoom's US rate card lists $${zoomPhone.texting.usRates.smsPerSegment} per text segment and $${zoomPhone.texting.usRates.mmsPerMessage} per picture message`,
      },
    ],
    footnote: `Annual list prices from each provider's published pricing, per user per month unless noted. Nextiva checked ${formatVerifiedDate(lastVerified)}; RingCentral checked ${formatVerifiedDate(rcLastVerified)}; Zoom checked ${formatVerifiedDate(zoomLastVerified)}.`,
    link: { href: '/ringcentral', label: 'See the RingCentral page' },
    extraLink: { href: '/zoom', label: 'See the Zoom Phone page' },
  },

  faqs: nextivaFaq,
  guides: {
    cover: '/resources/how-a-telecom-broker-works',
    links: [
      { href: '/resources/ucaas-explained', title: 'Hosted UCaaS Explained: Real Costs, Pricing & PBX Integration' },
      // Not the broker article again: it is already the cover (F-20).
      { href: '/resources/multi-location-quotes-without-the-legwork', title: 'Multi-Location Quotes Without the Legwork' },
    ],
  },
  formName: 'nextiva-cta',
  leadSource: 'nextiva-page',
  trademark:
    'Nextiva, XBert and NextIQ are trademarks of Nextiva, Inc. Insero is an independent advisor and is not affiliated with, endorsed by or sponsored by Nextiva, Inc. RingCentral, RingEX and RingCX are trademarks of RingCentral, Inc. Zoom and Zoom Phone are trademarks of Zoom Communications, Inc. Other marks belong to their respective owners.',
  seo: {
    url: 'https://insero.cloud/nextiva',
    webPageName: 'Nextiva Pricing, in Plain English',
    webPageDescription:
      "Nextiva's published plan pricing, what's included and whether it fits your business, from an independent advisor.",
    brandSameAs: 'https://www.nextiva.com',
    serviceDescription:
      'Independent advisory and sourcing for cloud business Voice and contact center services, including Nextiva plans such as Go, Business and CX. Insero is an independent advisor and is not affiliated with or endorsed by Nextiva, Inc.',
    providerDisclaimer:
      'Independent telecom advisor. Insero is not affiliated with, endorsed by, sponsored by, or authorized by Nextiva, Inc.',
  },
};
