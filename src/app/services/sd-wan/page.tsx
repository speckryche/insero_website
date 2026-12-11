import type { Metadata } from 'next';
import {
  ArrowsLeftRight,
  Buildings,
  Check,
  FileText,
  GitFork,
  MagnifyingGlass,
  Plug,
  ShieldCheck,
  ShieldPlus,
} from '@phosphor-icons/react/dist/ssr';
import { ServiceHero } from '@/components/service-page/ServiceHero';
import { ChoiceAsk } from '@/components/service-page/ChoiceAsk';
import { TypeTabs, type TabType } from '@/components/service-page/TypeTabs';
import { StepsRow, type Step } from '@/components/service-page/StepsRow';
import { PairBand } from '@/components/service-page/PairBand';
import { CarrierGrid, type CarrierLogo } from '@/components/service-page/CarrierGrid';
import { FaqGrid, type Faq } from '@/components/service-page/FaqGrid';
import { GuidesRow } from '@/components/service-page/GuidesRow';
import type { Guide } from '@/components/home/LearnBooklets';
import { coverFor, topicFor } from '@/data/learn';
import { getArticleBySlug } from '@/lib/articles';
import { CtaFormSection } from '@/components/home/CtaFormSection';
import { DemoSection } from '@/components/service-page/DemoSection';
import { TrafficDemo } from '@/components/services/sd-wan/TrafficDemo';
import '@/components/service-page/service-page.css';
import '@/components/services/sd-wan/sd-wan.css';

// Built from docs/prototype/sd-wan.html. Header and footer come from the root
// layout; the form is the shared CtaFormSection (#get-started). The old
// /services/sdwan URL redirects here (next.config.ts).

const description =
  'SD-WAN and backup internet for business: a second connection and smart failover, so one outage doesn’t stop you. We compare providers and line up the quotes.';

export const metadata: Metadata = {
  // The layout template appends "| Insero".
  title: 'SD-WAN & Internet Redundancy for Business',
  description,
  keywords: [
    'SD-WAN',
    'SD-WAN for small business',
    'internet redundancy',
    'backup internet for business',
    'internet failover',
    'multi-site SD-WAN',
    'SASE',
    'VeloCloud',
    'Bigleaf',
  ],
  openGraph: {
    title: 'SD-WAN & Internet Redundancy for Business | Insero',
    description,
    url: 'https://insero.cloud/services/sd-wan',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Insero - Cloud & Connectivity Consulting' }],
  },
  alternates: {
    canonical: 'https://insero.cloud/services/sd-wan',
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://insero.cloud' },
    { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://insero.cloud/services' },
    { '@type': 'ListItem', position: 3, name: 'SD-WAN & Redundancy', item: 'https://insero.cloud/services/sd-wan' },
  ],
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'SD-WAN & Redundancy',
  provider: { '@type': 'Organization', name: 'Insero', url: 'https://insero.cloud' },
  description,
  serviceType: 'SD-WAN',
  areaServed: 'US',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Backup and SD-WAN options',
    itemListElement: ['Backup internet line', 'SD-WAN with two lines', 'Multi-site SD-WAN', 'SD-WAN + security (SASE)'].map(
      (name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } }),
    ),
  },
};

const PILLARS = [
  { k: 'ALWAYS', t: 'Both lines working', d: 'Not a spare sitting idle. SD-WAN uses both connections at the same time.' },
  { k: 'SMART', t: 'Important traffic first', d: "Voice and video get the best path. Music and big downloads take what's left." },
  { k: 'AUTOMATIC', t: 'Reroutes on its own', d: 'Slow line? It reroutes. Dead line? Everything moves over. Nobody has to flip a switch.' },
];

// Tab ids are the prototype's deep-link anchors (/services/sd-wan#sase).
const TYPES: TabType[] = [
  {
    id: 'backup',
    tab: 'Backup internet line',
    icon: <ArrowsLeftRight />,
    body: 'A second connection on a different path (wireless or a different carrier) that you can switch to when the main line fails.',
    bestFor: 'Single locations that need a simple safety net',
    ask: 'Backup internet line',
    more: { href: '/services/internet', label: 'See Internet options' },
  },
  {
    id: 'sdwan-two-lines',
    tab: 'SD-WAN with two lines',
    icon: <GitFork />,
    body: 'A small box watches both connections and moves your traffic to the healthy one automatically, so calls and video have somewhere to go.',
    bestFor: "Offices that can't afford downtime",
    ask: 'SD-WAN with two lines',
  },
  {
    id: 'multisite',
    tab: 'Multi-site SD-WAN',
    icon: <Buildings />,
    body: 'Connects all your locations into one network you can see and manage from one screen.',
    bestFor: 'Businesses with 2+ locations',
    ask: 'Multi-site SD-WAN',
  },
  {
    id: 'sase',
    tab: 'SD-WAN + security (SASE)',
    icon: <ShieldPlus />,
    body: 'SASE (secure access service edge) puts networking and security in one cloud service, so every location and remote worker is covered the same way.',
    bestFor: 'Multi-site and remote teams',
    ask: 'SD-WAN + security (SASE)',
    more: { href: '/services/security', label: 'See Security' },
  },
];

const STEPS: Step[] = [
  { Icon: ArrowsLeftRight, t: 'You tell us your setup', d: 'Locations, current internet, the apps that matter most.' },
  { Icon: MagnifyingGlass, t: 'We plan the backup', d: 'We look for a second line that reaches you a different way than your main one, so one problem is less likely to take out both.' },
  { Icon: FileText, t: 'We get the quotes', d: 'SD-WAN providers and backup lines, priced together.' },
  { Icon: Check, t: 'You pick what fits', d: 'We lay it out, give you our honest pick, and coordinate the rollout with your provider.' },
];

const LOOK = [
  'How many locations and how they connect',
  'A backup line on a truly different path',
  'The apps that must stay up (calls, payments, cloud)',
  'Who manages it: you, the provider, or both',
  'Security built in, or added on',
  'Total monthly cost, including both lines',
];

// SD-WAN providers in the knowledge base with logo files in the repo.
// Arista acquired VeloCloud from Broadcom in July 2025, so VeloCloud shows
// as the Arista mark with a caption.
const LOGOS: CarrierLogo[] = [
  { name: 'VeloCloud by Arista', src: '/home/carriers/arista.png', w: 800, h: 125, maxH: 18, caption: 'VeloCloud by Arista' },
  { name: 'Bigleaf Networks', src: '/home/carriers/bigleaf.png', w: 293, h: 98, maxH: 30 },
  { name: 'AireSpring', src: '/home/carriers/airespring.png', w: 278, h: 62, maxH: 28 },
];

const FAQS: Faq[] = [
  {
    q: 'What is SD-WAN, in plain English?',
    a: 'SD-WAN stands for software-defined wide area network. In practice it’s a small box that watches all your internet connections, sends traffic over the healthiest one, and moves it automatically if one fails.',
  },
  {
    q: 'Do I need two internet lines?',
    a: 'For automatic failover, yes. The second line should take a different path, like wireless or another carrier, so one problem can’t take out both.',
    link: { href: '/services/internet', label: 'See Internet options' },
  },
  {
    q: 'Will calls drop when it switches?',
    a: 'It depends on the provider and your lines. Many setups are built to keep calls and video connected through a switch, and we’ll design around the apps that matter most to you.',
    link: { href: '/services/voice', label: 'See Voice' },
  },
  {
    q: 'Does it work for one location?',
    a: 'Yes. A single office with two lines is one of the most common setups. Multi-site networks are where it really shines.',
  },
  {
    q: 'Is SD-WAN the same as security?',
    a: 'No, but they pair well. Many providers bundle both, often called SASE (secure access service edge). We’ll show you both ways.',
  },
  {
    q: 'Does using Insero cost more?',
    a: 'No. The provider pays us. Your price is never higher than going to them yourself, and we often find better pricing and promotions.',
  },
];

/** "Go deeper" book: the SD-WAN guide, with the cover colour, art and alt
 *  text /resources uses (src/data/learn.ts) and the title from its MDX. */
const SDWAN_SLUG = 'do-you-need-sdwan';
const sdwanArticle = getArticleBySlug(SDWAN_SLUG);
if (!sdwanArticle) throw new Error(`Missing article: ${SDWAN_SLUG}`);
const sdwanCover = coverFor(SDWAN_SLUG, sdwanArticle.frontmatter.category);
const sdwanGuide: Guide = {
  href: `/resources/${SDWAN_SLUG}`,
  bg: sdwanCover.bg,
  r: '-2deg',
  kicker: topicFor(sdwanArticle.frontmatter.category).label,
  title: sdwanArticle.frontmatter.title,
  img: sdwanCover.img,
  alt: sdwanCover.alt,
  blurb: sdwanArticle.frontmatter.excerpt,
};

const NetworkIcon = (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="5" cy="12" r="2.5" />
    <circle cx="19" cy="6" r="2.5" />
    <circle cx="19" cy="18" r="2.5" />
    <path d="M7.3 11 16.7 7M7.3 13l9.4 4" />
  </svg>
);

export default function SdWanPage() {
  return (
    <div className="sp-page sp-sdwan">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

      <ServiceHero
        name="SD-WAN & Redundancy"
        crumb="SD-WAN"
        color="#2f5fe0"
        icon={NetworkIcon}
        img="/services/sdwan.webp"
        alt="A small business storefront in the morning, with a fiber line and a wireless link both feeding a network box"
        title={
          <>
            When one line drops,
            <br />
            <em>your backup takes over.</em>
          </>
        }
        desc="SD-WAN (software-defined wide area network) gives you a second connection and smart failover, so one outage doesn't stop you."
      >
        <ChoiceAsk
          legend="How many locations do you have?"
          options={['1', '2–5', '6–20', '20+']}
          initial="1"
          message="SD-WAN / backup for {v} location(s)"
          note="We'll design a backup setup for your locations and compare providers. Free to you, because the carriers pay us."
        />
      </ServiceHero>

      <DemoSection
        id="sw-try-h"
        title={
          <>
            Try it.
            <br />
            <em>Give it a bad day.</em>
          </>
        }
        sub="SD-WAN uses both lines at once and sends each kind of traffic down the best path, moment by moment. Pick a scenario and watch."
        pillars={PILLARS}
      >
        <TrafficDemo />
      </DemoSection>

      <TypeTabs
        id="dm-tt-h"
        eyebrow="TYPES OF BACKUP & SD-WAN"
        title={
          <>
            How much backup
            <br />
            <em>do you need?</em>
          </>
        }
        sub="From a simple second line to a full network across every location. Pick each one to see who it's for."
        label="Types of backup and SD-WAN"
        types={TYPES}
        askPrefix="SD-WAN"
        tip={
          <>
            <b>Good to know:</b> the backup line works best on a different path, like wireless or another carrier, so
            one cut cable can&apos;t take out both.
          </>
        }
      />
      <StepsRow
        id="dm-steps-h"
        eyebrow="HOW WE SHOP IT"
        title={
          <>
            You tell us what can&apos;t go down.
            <br />
            <em>We do the digging.</em>
          </>
        }
        steps={STEPS}
        look={LOOK}
      />
      <PairBand
        id="dm-pb-h"
        eyebrow="PROTECT EVERY WAY IN"
        title={
          <>
            Staying online is good.
            <br />
            <em>Staying protected is better.</em>
          </>
        }
        body="Every line into your building is also a way in for threats. Many SD-WAN providers bundle security too. We'll show you both options."
        links={[
          { href: '/services/security', label: 'See Security' },
          { href: '/services/internet', label: 'See Internet' },
        ]}
        a={{ icon: <Plug />, t: 'Two ways in', d: 'Main line + backup on a different path' }}
        b={{ icon: <ShieldCheck />, t: 'Security at the door', d: 'Firewall and threat protection' }}
        result={{ icon: <Check weight="bold" />, t: 'Backup and security, together.', d: 'One plan for every location' }}
      />
      <CarrierGrid
        title={
          <>
            SD-WAN providers <em>we shop.</em>
          </>
        }
        sub="SD-WAN, backup connectivity and SASE providers."
        logos={LOGOS}
        more="And many more."
      />
      <FaqGrid
        title={
          <>
            SD-WAN <em>questions.</em>
          </>
        }
        faqs={FAQS}
      />
      <GuidesRow
        cover={sdwanGuide}
        links={[
          { href: '/resources/fiber-vs-cable-business-internet', title: 'Fiber vs Cable for Business: An Honest Comparison' },
          { href: '/resources/business-internet-buyers-guide', title: "The Business Internet Buyer's Guide: What Actually Matters" },
        ]}
      />
      <CtaFormSection formName="sdwan-cta" source="sd-wan-page" />
    </div>
  );
}
