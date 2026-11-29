import type { Metadata } from 'next';
import Link from 'next/link';
import { ChatsCircle, Check, FileText, MagnifyingGlass } from '@phosphor-icons/react/dist/ssr';
import { ServiceHero } from '@/components/service-page/ServiceHero';
import { WaysTrack, type Way } from '@/components/service-page/WaysTrack';
import { StepsRow, type Step } from '@/components/service-page/StepsRow';
import { CarrierGrid, type CarrierLogo } from '@/components/service-page/CarrierGrid';
import { FaqGrid, type Faq } from '@/components/service-page/FaqGrid';
import { GuidesRow } from '@/components/service-page/GuidesRow';
import { GUIDES } from '@/components/home/LearnBooklets';
import { CtaFormSection } from '@/components/home/CtaFormSection';
import { TeamSizeAsk } from '@/components/services/voice/TeamSizeAsk';
import { VoiceTypes } from '@/components/services/voice/VoiceTypes';
import { VoicePairBand } from '@/components/services/voice/VoicePairBand';
import '@/components/service-page/service-page.css';
import '@/components/services/voice/voice.css';

// Built from docs/prototype/voice.html. Header and footer come from the root
// layout; the form is the shared CtaFormSection (#get-started).

const description =
  'Hosted PBX (UCaaS), contact center, SIP trunking and POTS replacement. We compare voice providers for how your team works and line up the quotes side by side.';

export const metadata: Metadata = {
  // The layout template appends "| Insero".
  title: 'Business Voice: Hosted PBX, Contact Center, SIP & POTS Replacement',
  description,
  keywords: [
    'business voice',
    'hosted PBX',
    'UCaaS',
    'cloud phone system for business',
    'contact center',
    'CCaaS',
    'SIP trunking',
    'POTS line replacement',
    'VoIP for business',
  ],
  openGraph: {
    title: 'Business Voice: Hosted PBX, Contact Center, SIP & POTS Replacement | Insero',
    description,
    url: 'https://insero.cloud/services/voice',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Insero - Cloud & Connectivity Consulting' }],
  },
  alternates: {
    canonical: 'https://insero.cloud/services/voice',
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://insero.cloud' },
    { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://insero.cloud/services' },
    { '@type': 'ListItem', position: 3, name: 'Business Voice', item: 'https://insero.cloud/services/voice' },
  ],
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Business Voice',
  provider: { '@type': 'Organization', name: 'Insero', url: 'https://insero.cloud' },
  description,
  serviceType: 'Voice Connectivity',
  areaServed: 'US',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Business voice types',
    itemListElement: ['Hosted PBX / UCaaS', 'Contact Center (CCaaS)', 'SIP Trunking', 'POTS Replacement'].map((name) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name },
    })),
  },
};

const WAYS: Way[] = [
  {
    title: 'At the desk',
    img: '/services/voice/desk.webp',
    w: 640,
    h: 480,
    lead: 'The classic desk set, now running over the internet.',
    body: 'Best for: reception, front desks, shared spaces',
    inc: 'Desk handsets · Conference units',
  },
  {
    title: 'Computer app',
    img: '/services/voice/computer.webp',
    w: 640,
    h: 480,
    lead: 'Calls, video and chat right on your laptop.',
    body: 'Best for: hybrid and office teams',
    inc: 'Desktop app · Headsets',
  },
  {
    title: 'Mobile app',
    img: '/services/voice/mobile.webp',
    w: 640,
    h: 480,
    lead: 'Your business number on your mobile.',
    body: 'Best for: people on the road or on the floor',
    inc: 'iPhone · Android',
  },
  {
    title: 'Contact center',
    img: '/services/voice/contact-center.webp',
    w: 640,
    h: 480,
    lead: 'Queues, routing and reporting for busy lines.',
    body: 'Best for: support and sales teams',
    inc: 'Call routing · Queues · Reporting',
  },
];

const STEPS: Step[] = [
  { Icon: ChatsCircle, t: 'You tell us how calls flow', d: 'Team size, who answers what, where people work, what you use today.' },
  { Icon: MagnifyingGlass, t: 'We compare the providers', d: 'Features, apps, hardware and support, against what you actually need.' },
  { Icon: FileText, t: 'We get the quotes', d: 'Real pricing, including the fees that hide in the fine print.' },
  { Icon: Check, t: 'You pick what fits', d: 'We lay it out, give you our honest pick, and coordinate the switch with your provider.' },
];

const LOOK = [
  'Keeping your existing numbers',
  'Which handsets and headsets you can reuse',
  'Apps for laptops and mobiles',
  'Call routing, queues and voicemail',
  'Integrations with tools you already use',
  'Total monthly cost, including fees',
];

// Voice providers named in the knowledge base (services/ucaas-ccaas.md,
// voice-and-pots.md) that have logo files in the repo. Ooma (POTS
// replacement) is on that list but has no logo file yet.
const LOGOS: CarrierLogo[] = [
  { name: 'RingCentral', src: '/home/carriers/ringcentral.svg', w: 961, h: 146, maxH: 28 },
  { name: 'Nextiva', src: '/home/carriers/nextiva.svg', w: 1450, h: 410, maxH: 28 },
  { name: 'Zoom', src: '/home/carriers/zoom.png', w: 384, h: 87, maxH: 28 },
  { name: 'GoTo', src: '/home/carriers/goto.png', w: 300, h: 147, maxH: 34 },
  { name: 'Hunter Communications', src: '/home/carriers/hunter.png', w: 300, h: 59, maxH: 22 },
];

const FAQS: Faq[] = [
  {
    q: 'Can I keep my numbers?',
    a: 'Almost always, yes. Moving your existing numbers to a new provider (porting) is a standard part of the switch. We help you plan it and get the paperwork right.',
  },
  {
    q: 'Do I need new handsets?',
    a: "Not always. Some of your current handsets may work, and the computer and mobile apps need no hardware at all. We'll tell you what's reusable.",
  },
  {
    q: 'What happens if the internet goes down?',
    a: 'Most voice systems can forward calls to mobiles when the connection drops, and a backup internet line helps too. We help you plan for both.',
  },
  {
    q: 'What about our alarm and fax lines?',
    a: 'Those old copper lines are being retired. We help you move them to a POTS replacement that works the same way.',
    link: { href: '/services/pots-replacement', label: 'See POTS replacement' },
  },
  {
    q: 'Does using Insero cost more?',
    a: 'No. The provider pays us. Your price is never higher than going to them yourself, and we often find better pricing and promotions.',
  },
  {
    q: 'How long does a switch take?',
    a: "It depends on how many numbers and locations you have. We'll lay out the timeline before you sign anything.",
  },
];

const potsGuide = GUIDES.find((g) => g.href === '/resources/pots-line-replacement-options')!;

const PhoneIcon = (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
  </svg>
);

export default function VoicePage() {
  return (
    <div className="sp-page sp-voice">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

      <ServiceHero
        name="Business Voice"
        color="#d4601a"
        icon={PhoneIcon}
        img="/services/voice.webp"
        alt="A small business storefront at golden hour, with calls ringing in"
        title={
          <>
            Every call,
            <br />
            answered
            <br />
            <em>your way.</em>
          </>
        }
        desc="On desks, laptops, mobiles or a full contact center. We find the voice setup that fits how your team actually works."
      >
        <TeamSizeAsk />
      </ServiceHero>

      <WaysTrack
        id="vo-ways-h"
        title={
          <>
            However your team works,
            <br />
            <em>your calls follow.</em>
          </>
        }
        sub="Modern voice runs over the internet, so your business number rings wherever your people are."
        ways={WAYS}
        track="linear-gradient(90deg, #f0a64a, #d4601a)"
      />
      <VoiceTypes />
      <StepsRow
        id="vo-steps-h"
        eyebrow="HOW WE SHOP IT"
        title={
          <>
            You tell us how you work.
            <br />
            <em>We do the digging.</em>
          </>
        }
        steps={STEPS}
        look={LOOK}
      />
      <VoicePairBand />
      <CarrierGrid
        title={
          <>
            Voice providers <em>we shop.</em>
          </>
        }
        sub="Cloud voice systems, contact centers and POTS replacement providers."
        logos={LOGOS}
        more={
          <>
            And many more. Deep dives: <Link href="/ringcentral">RingCentral →</Link>
            <Link href="/zoom">Zoom →</Link>
          </>
        }
      />
      <FaqGrid
        title={
          <>
            Voice <em>questions.</em>
          </>
        }
        faqs={FAQS}
      />
      <GuidesRow
        cover={potsGuide}
        links={[
          { href: '/resources/pots-line-replacement-options', title: 'POTS Lines Are Going Away. Here Are Your Replacement Options.' },
          { href: '/resources/ucaas-explained', title: 'Hosted UCaaS Explained: Real Costs, Pricing & PBX Integration' },
        ]}
      />
      <CtaFormSection formName="voice-cta" />
    </div>
  );
}
