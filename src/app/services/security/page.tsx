import type { Metadata } from 'next';
import {
  Check,
  Desktop,
  EnvelopeSimple,
  FileText,
  GlobeHemisphereWest,
  ListChecks,
  Plug,
  ShieldCheck,
  Wall,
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
import { LayerDemo } from '@/components/services/security/LayerDemo';
import '@/components/service-page/service-page.css';
import '@/components/services/security/security.css';

// Built from docs/prototype/security.html. Header and footer come from the
// root layout; the form is the shared CtaFormSection (#get-started).
//
// Knowledge-base rules that shape this page (services/cybersecurity.md):
// Insero sources and compares security providers; it doesn't monitor,
// manage or respond to incidents, has no security track record to claim,
// and isn't an insurance broker. The prototype's providers row is left out
// because the knowledge base doesn't list security vendors yet.

const description =
  'Firewalls, email security, endpoint protection and SASE, sized for your business. We compare security providers and line up the quotes side by side.';

export const metadata: Metadata = {
  // The layout template appends "| Insero".
  title: 'Business Cybersecurity: Firewall, Email, Endpoint & SASE',
  description,
  keywords: [
    'business cybersecurity',
    'small business security',
    'firewall for business',
    'email security',
    'endpoint protection',
    'EDR',
    'MDR',
    'SASE',
    'zero trust',
    'cyber insurance requirements',
  ],
  openGraph: {
    title: 'Business Cybersecurity: Firewall, Email, Endpoint & SASE | Insero',
    description,
    url: 'https://insero.cloud/services/security',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Insero - Cloud & Connectivity Consulting' }],
  },
  alternates: {
    canonical: 'https://insero.cloud/services/security',
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://insero.cloud' },
    { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://insero.cloud/services' },
    { '@type': 'ListItem', position: 3, name: 'Business Security', item: 'https://insero.cloud/services/security' },
  ],
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Business Security',
  provider: { '@type': 'Organization', name: 'Insero', url: 'https://insero.cloud' },
  description,
  serviceType: 'Cybersecurity sourcing',
  areaServed: 'US',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Security layers',
    itemListElement: ['Firewall & network security', 'Email security', 'Endpoint protection', 'SASE / Zero trust'].map(
      (name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } }),
    ),
  },
};

const PILLARS = [
  { k: 'LAYERED', t: 'More than one lock', d: 'No single tool stops everything. Layers catch what the others miss.' },
  { k: 'QUIET', t: 'Good traffic flows', d: 'Your team works normally. Security runs in the background.' },
  { k: 'WATCHFUL', t: 'Each layer has a job', d: 'Email filters, login checks and endpoint tools each watch a different way in.' },
];

// Tab ids are the prototype's deep-link anchors (/services/security#sase).
const TYPES: TabType[] = [
  {
    id: 'firewall',
    tab: 'Firewall & network security',
    icon: <Wall />,
    body: 'Guards the front door of every location, watching what comes in and out of your network.',
    bestFor: 'Every business with an office',
    ask: 'Firewall & network security',
  },
  {
    id: 'email',
    tab: 'Email security',
    icon: <EnvelopeSimple />,
    body: "Filters phishing, fake invoices and bad attachments before they reach anyone's inbox.",
    bestFor: 'Any team that uses email (so, everyone)',
    ask: 'Email security',
  },
  {
    id: 'endpoint',
    tab: 'Endpoint protection',
    icon: <Desktop />,
    body: (
      <>
        Endpoint detection and response (EDR) watches laptops and servers for ransomware and suspicious behavior, and
        can stop it in its tracks. Add managed detection and response (MDR) and the provider&apos;s security team
        watches the alerts around the clock.
      </>
    ),
    bestFor: 'Teams with company computers',
    ask: 'Endpoint protection',
  },
  {
    id: 'sase',
    tab: 'SASE / Zero trust',
    icon: <GlobeHemisphereWest />,
    body: 'SASE (secure access service edge) is security that follows your people anywhere, checking every login and connection, not just the office network. Zero trust is the idea behind it: nothing gets in just because it’s already inside.',
    bestFor: 'Remote teams and multiple locations',
    ask: 'SASE / Zero trust',
    more: { href: '/services/sd-wan', label: 'See SD-WAN' },
  },
];

const STEPS: Step[] = [
  { Icon: ShieldCheck, t: 'You tell us your setup', d: 'Locations, devices, remote workers, and the tools you use every day.' },
  {
    Icon: ListChecks,
    t: 'We look at what you have',
    d: 'The tools you already use and what your insurer or industry asks for, so we know which layers are worth comparing.',
  },
  { Icon: FileText, t: 'We get the quotes', d: 'Security providers compared on fit, features and real cost.' },
  {
    Icon: Check,
    t: 'You pick what fits',
    d: 'We lay it out, give you our honest pick, and coordinate the rollout with the provider and your IT team or MSP.',
  },
];

const LOOK = [
  'Where your people work',
  'Company devices and email',
  'Industry rules you need to follow',
  'Who watches the alerts: your IT team, an MSP or the provider',
  'How it fits your internet and SD-WAN',
  'Total monthly cost, including fees',
];

const FAQS: Faq[] = [
  {
    q: 'Do you monitor or manage our security?',
    a: "No. We're not a managed security provider. We help you find and compare the providers who do the monitoring and response, and we coordinate with your IT team or MSP (managed service provider).",
  },
  {
    q: 'Do I need every layer?',
    a: 'Not always. We look at how you work and recommend comparing the layers that actually matter for you.',
  },
  {
    q: 'Will security slow down my internet?',
    a: "It shouldn't, if it's sized right for your connection. We factor your internet speed into every recommendation.",
    link: { href: '/services/internet', label: 'See Internet' },
  },
  {
    q: 'What is SASE?',
    a: 'Secure access service edge: networking and security combined into one cloud service, so every location and remote worker is covered the same way.',
    link: { href: '/services/sd-wan', label: 'See SD-WAN' },
  },
  {
    q: 'Can you help with compliance or cyber insurance?',
    a: "We can compare providers for the tools your industry rules or insurance application ask about, like multi-factor authentication (MFA) and EDR. We're not a compliance firm or an insurance broker, so check the requirements themselves with your advisor or insurer.",
  },
  {
    q: 'Does using Insero cost more?',
    a: 'No. The provider pays us. Your price is never higher than going to them yourself, and we often find better pricing and promotions.',
  },
];

const ShieldIcon = (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

export default function SecurityPage() {
  return (
    <div className="sp-page sp-security">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

      <ServiceHero
        name="Business Security"
        color="var(--color-security)"
        icon={ShieldIcon}
        img="/services/sec.webp"
        alt="A small business storefront at dusk inside a glowing protective shield"
        title={
          <>
            Lock the doors
            <br />
            you <em>can&apos;t see.</em>
          </>
        }
        desc="Every line into your business is also a way in for threats. We compare security providers and find the layers that fit how you work."
      >
        <ChoiceAsk
          legend="What's on your mind?"
          options={['Ransomware', 'Phishing emails', 'Remote workers', 'Cyber insurance', 'Compliance rules', 'Not sure']}
          initial="Not sure"
          message="Security, main concern: {v}"
          note="We'll compare security providers for your setup and send you what fits. Free to you, because the carriers pay us."
        />
      </ServiceHero>

      <DemoSection
        id="ld-try-h"
        title={
          <>
            Try it.
            <br />
            <em>Knock on the door.</em>
          </>
        }
        sub="Good traffic walks right in. Send a threat and watch which layer handles it."
        pillars={PILLARS}
      >
        <LayerDemo />
      </DemoSection>

      <TypeTabs
        id="ld-tt-h"
        eyebrow="TYPES OF SECURITY"
        title={
          <>
            Which layers <em>do you need?</em>
          </>
        }
        sub="Most businesses need a few of these. We'll help you work out which. Pick each one to see who it's for."
        label="Types of security"
        types={TYPES}
        askPrefix="Security"
        tip={
          <>
            <b>Good to know:</b> security works best in layers. Each one covers a different way in.
          </>
        }
      />
      <StepsRow
        id="ld-steps-h"
        eyebrow="HOW WE SHOP IT"
        title={
          <>
            You tell us what you&apos;re protecting.
            <br />
            <em>We do the digging.</em>
          </>
        }
        steps={STEPS}
        look={LOOK}
      />
      <PairBand
        id="ld-pb-h"
        eyebrow="SECURE EVERY WAY IN"
        title={
          <>
            Network + security.
            <br />
            <em>One setup.</em>
          </>
        }
        body="Many providers now combine SD-WAN and security into one service, so every location and remote worker is covered the same way."
        links={[
          { href: '/services/sd-wan', label: 'See SD-WAN' },
          { href: '/services/internet', label: 'See Internet' },
        ]}
        a={{ icon: <Plug />, t: 'Two ways in', d: 'Main line + backup on a different path' }}
        b={{ icon: <ShieldCheck />, t: 'Security at the door', d: 'Firewall and threat protection' }}
        result={{ icon: <Check weight="bold" />, t: 'Backup and security, together.', d: 'One plan for every location' }}
      />
      <FaqGrid
        title={
          <>
            Security <em>questions.</em>
          </>
        }
        faqs={FAQS}
      />
      <GuidesRow
        links={[
          { href: '/resources/do-you-need-sdwan', title: 'Do You Actually Need SD-WAN? A Decision Framework' },
          { href: '/resources/business-internet-buyers-guide', title: "The Business Internet Buyer's Guide: What Actually Matters" },
        ]}
      />
      <CtaFormSection formName="security-cta" source="security-page" />
    </div>
  );
}
