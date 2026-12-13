import type { Metadata } from 'next';
import {
  ArrowsClockwise,
  Buildings,
  Check,
  Cloud,
  FileText,
  HardDrives,
  Lightning,
  LockKey,
  MagnifyingGlass,
  Plugs,
  Snowflake,
  TrendUp,
  Wrench,
} from '@phosphor-icons/react/dist/ssr';
import { ServiceHero } from '@/components/service-page/ServiceHero';
import { ChoiceAsk } from '@/components/service-page/ChoiceAsk';
import { DemoSection } from '@/components/service-page/DemoSection';
import { TypeTabs, type TabType } from '@/components/service-page/TypeTabs';
import { StepsRow, type Step } from '@/components/service-page/StepsRow';
import { PairBand } from '@/components/service-page/PairBand';
import { FaqGrid, type Faq } from '@/components/service-page/FaqGrid';
import { GuidesRow } from '@/components/service-page/GuidesRow';
import { CtaFormSection } from '@/components/home/CtaFormSection';
import { RackBuilder } from '@/components/services/colocation/RackBuilder';
import '@/components/service-page/service-page.css';
import '@/components/services/colocation/colo.css';

// Built from docs/prototype/colocation-data-center.html. Header and footer come
// from the root layout; the form is the shared CtaFormSection (#get-started).
//
// Knowledge-base rules that shape this page (services/colocation.md): use
// "Data Center" in the copy; we compare facilities and terms and coordinate
// with them, we don't run or rack anything; no power, uptime, tier or price
// figures (the knowledge base has none). The providers row is left out
// because the knowledge base doesn't list colocation providers yet.

const description =
  'Data center colocation: space, power and connectivity for your servers in a secure facility. We compare data centers near you and line up the quotes.';

export const metadata: Metadata = {
  // The layout template appends "| Insero".
  title: 'Colocation & Data Center Space for Business',
  description,
  keywords: [
    'colocation',
    'data center colocation',
    'data center space',
    'server colocation',
    'rack space',
    'private cage',
    'carrier-neutral data center',
    'disaster recovery site',
    'hybrid cloud connect',
  ],
  openGraph: {
    title: 'Colocation & Data Center Space for Business | Insero',
    description,
    url: 'https://insero.cloud/services/colocation-data-center',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Insero - Cloud & Connectivity Consulting' }],
  },
  alternates: {
    canonical: 'https://insero.cloud/services/colocation-data-center',
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://insero.cloud' },
    { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://insero.cloud/services' },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'Colocation & Data Center',
      item: 'https://insero.cloud/services/colocation-data-center',
    },
  ],
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Colocation & Data Center',
  provider: { '@type': 'Organization', name: 'Insero', url: 'https://insero.cloud' },
  description,
  serviceType: 'Data center colocation',
  areaServed: 'US',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Data center space',
    itemListElement: ['Colocation', 'Private cage or suite', 'Cloud & hybrid connect', 'Disaster recovery site'].map(
      (name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } }),
    ),
  },
};

// What to look for. Items follow the knowledge base's checklist: redundant
// power, carrier-neutral options, remote hands, growth headroom.
const MUST = [
  { Icon: Lightning, t: 'Power + backup', d: 'Redundant power feeds and generators, so one failure doesn’t cut power to your gear.' },
  { Icon: Snowflake, t: 'Cooling', d: 'Climate control built for the heat a full rack gives off.' },
  { Icon: LockKey, t: 'Physical security', d: 'Badges, cameras and locked cabinets or cages, with access limited to people you approve.' },
  { Icon: Plugs, t: 'A choice of carriers', d: 'Carrier-neutral facilities let you pick your internet providers, and switch later.' },
  { Icon: Wrench, t: 'Remote hands', d: 'On-site staff who can reboot, swap or check gear when you can’t be there.' },
  { Icon: TrendUp, t: 'Room to grow', d: 'Space and power to add racks without moving everything.' },
];

// Tab ids are the prototype's deep-link anchors (/services/colocation-data-center#dr).
const TYPES: TabType[] = [
  {
    id: 'colo',
    tab: 'Colocation',
    icon: <HardDrives />,
    body: 'Your servers, in their building. You rent space, power and cooling; the data center runs the building and keeps it secure.',
    bestFor: 'Businesses that own their hardware',
    ask: 'Colocation',
  },
  {
    id: 'cage',
    tab: 'Private cage or suite',
    icon: <LockKey />,
    body: 'A locked area just for your equipment, for more space or stricter security rules.',
    bestFor: 'Larger footprints and compliance needs',
    ask: 'Private cage or suite',
    more: { href: '/services/security', label: 'See Security' },
  },
  {
    id: 'hybrid',
    tab: 'Cloud & hybrid connect',
    icon: <Cloud />,
    body: 'A direct private link from your racks to cloud providers, so your servers and cloud apps connect without crossing the public internet.',
    bestFor: 'Teams running both on-site servers and cloud',
    ask: 'Cloud & hybrid connect',
  },
  {
    id: 'dr',
    tab: 'Disaster recovery site',
    icon: <ArrowsClockwise />,
    body: 'A second location that keeps a copy of your systems ready if your main site has a bad day.',
    bestFor: 'Anyone who can’t afford long downtime',
    ask: 'Disaster recovery site',
  },
];

const STEPS: Step[] = [
  { Icon: HardDrives, t: 'You tell us your gear', d: 'Servers, storage, power needs, and where your team is.' },
  { Icon: MagnifyingGlass, t: 'We find the facilities', d: 'Data centers near you that fit your space, power and security needs.' },
  {
    Icon: FileText,
    t: 'We get the quotes',
    d: 'Space, power and connectivity priced together, including extras that are easy to miss, like cross-connects (the cables that link you to carriers in the building) and remote hands.',
  },
  {
    Icon: Check,
    t: 'You pick what fits',
    d: 'We lay it out, give you our honest pick, and coordinate with the facility and your IT team on the move.',
  },
];

const LOOK = [
  'Distance from your team',
  'Space and power you need now and later',
  'Carriers available in the building',
  'Security and compliance needs',
  'Remote hands and support',
  'Total monthly cost, including power and yearly increases',
];

const FAQS: Faq[] = [
  {
    q: 'What is colocation?',
    a: 'You own the servers; the data center provides the building, power, cooling, security and connectivity. You rent the space and power your gear uses.',
  },
  {
    q: 'Why not just use the cloud?',
    a: 'Sometimes you should. Colocation can make sense for steady workloads, special hardware or data you want under your control. Many businesses do both.',
  },
  {
    q: 'How much power do I need?',
    a: 'It depends on your equipment, and it’s the most important spec to get right. Data centers price around power, not just floor space, so we work it out from your real equipment list.',
  },
  {
    q: 'Can I visit my equipment?',
    a: 'Usually, yes. Most data centers give you secure access, and many offer “remote hands”: on-site staff who can help when you can’t be there.',
  },
  {
    q: 'Can I connect my office to it?',
    a: 'Yes. We can line up a private fiber link or SD-WAN between your office and your racks.',
    link: { href: '/services/internet', label: 'See Internet' },
  },
  {
    q: 'Does using Insero cost more?',
    a: 'No. The provider pays us. Your price is never higher than going to them yourself, and we often find better pricing and promotions.',
  },
];

const RackIcon = (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="7" rx="2" />
    <rect x="3" y="14" width="18" height="7" rx="2" />
    <path d="M7 6.5h.01M7 17.5h.01" />
  </svg>
);

export default function ColocationPage() {
  return (
    <div className="sp-page sp-colo">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

      <ServiceHero
        name="Colocation & Data Center"
        color="var(--color-colocation)"
        icon={RackIcon}
        img="/services/colo.webp"
        alt="A small data center building with cooling fans on the roof and fiber lines running in"
        title={
          <>
            A better home
            <br />
            for your <em>servers.</em>
          </>
        }
        desc="Power, cooling, security and a choice of carriers, without building it yourself. We compare data centers near you and line up the space you need."
      >
        <ChoiceAsk
          legend="How much space do you need?"
          options={['A few servers', 'Half rack', 'Full rack', 'Multiple racks / cage', 'Not sure']}
          initial="Half rack"
          message="Colocation / data center: {v}"
          note="We'll compare data center options near you and send you what fits. Free to you, because the carriers pay us."
        />
      </ServiceHero>

      <DemoSection
        id="co-try-h"
        title={
          <>
            Try it.
            <br />
            <em>Build your rack.</em>
          </>
        }
        sub="Add your gear and see roughly how much rack space you'd need. We'll confirm space and power with your real specs."
      >
        <RackBuilder />
      </DemoSection>

      <section className="co-must" aria-labelledby="co-must-h">
        <div className="sp-w">
          <span className="sp-eb">WHAT TO LOOK FOR IN A DATA CENTER</span>
          <h2 id="co-must-h" className="sp-h2 sp-mt">
            Everything a server closet <em>can&apos;t.</em>
          </h2>
          <ul className="co-mg">
            {MUST.map(({ Icon, t, d }) => (
              <li key={t} className="co-mc">
                <span className="co-mc-ic" aria-hidden="true">
                  <Icon />
                </span>
                <b>{t}</b>
                <p>{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <TypeTabs
        id="co-tt-h"
        eyebrow="TYPES OF DATA CENTER SPACE"
        title={
          <>
            Which setup <em>fits?</em>
          </>
        }
        sub="From a few servers to a private suite. Pick each one to see who it's for."
        label="Types of data center space"
        types={TYPES}
        askPrefix="Data center"
        tip={
          <>
            <b>Good to know:</b> carrier-neutral data centers let you choose your internet providers, and switch later
            if you need to.
          </>
        }
      />
      <StepsRow
        id="co-steps-h"
        eyebrow="HOW WE SHOP IT"
        title={
          <>
            You tell us what you&apos;re running.
            <br />
            <em>We do the digging.</em>
          </>
        }
        steps={STEPS}
        look={LOOK}
      />
      <PairBand
        id="co-pb-h"
        eyebrow="CONNECT IT ALL"
        title={
          <>
            Your office, your racks,
            <br />
            <em>your cloud. Linked.</em>
          </>
        }
        body="A private fiber link or SD-WAN ties your office to your data center, and a direct connection reaches your cloud apps. We'll compare options for all three."
        links={[
          { href: '/services/internet', label: 'See Internet' },
          { href: '/services/sd-wan', label: 'See SD-WAN' },
        ]}
        a={{ icon: <Buildings />, t: 'Your office', d: 'Fiber or SD-WAN to the racks' }}
        b={{ icon: <HardDrives />, t: 'Your data center', d: 'Space, power, cooling, security' }}
        result={{ icon: <Cloud />, t: 'Your cloud', d: 'Direct private connection' }}
        ops={['+', '+']}
      />
      <FaqGrid
        title={
          <>
            Data center <em>questions.</em>
          </>
        }
        faqs={FAQS}
      />
      <GuidesRow
        links={[
          { href: '/resources/business-internet-buyers-guide', title: "The Business Internet Buyer's Guide: What Actually Matters" },
          { href: '/resources/do-you-need-sdwan', title: 'Do You Actually Need SD-WAN? A Decision Framework' },
        ]}
      />
      <CtaFormSection formName="colo-cta" source="colocation-data-center-page" />
    </div>
  );
}
