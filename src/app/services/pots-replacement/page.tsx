import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { testimonials } from '@/data/testimonials';
import {
  ArrowsLeftRight,
  Check,
  CellSignalFull,
  Cloud,
  ListMagnifyingGlass,
  PlugsConnected,
  Package,
  Phone,
  Printer,
  UsersThree,
} from '@phosphor-icons/react/dist/ssr';
import { ServiceHero } from '@/components/service-page/ServiceHero';
import { ChoiceAsk } from '@/components/service-page/ChoiceAsk';
import { TypeTabs, type TabType } from '@/components/service-page/TypeTabs';
import { StepsRow, type Step } from '@/components/service-page/StepsRow';
import { PairBand } from '@/components/service-page/PairBand';
import { FaqGrid, type Faq } from '@/components/service-page/FaqGrid';
import { GuidesRow } from '@/components/service-page/GuidesRow';
import { guideCover } from '@/lib/guide-cover';
import { CtaFormSection } from '@/components/home/CtaFormSection';
import { HotspotFinder } from '@/components/services/pots-replacement/HotspotFinder';
import '@/components/service-page/service-page.css';
import '@/components/services/pots-replacement/pots.css';

// Built from docs/prototype/pots-replacement.html. Header and footer come from
// the root layout; the form is the shared CtaFormSection (#get-started).
//
// Knowledge-base rules that shape this page (services/voice-and-pots.md,
// content/pain-point-library.md #1): no copper-retirement dates or FCC
// details (they're marked [verify] there), no code-compliance advice (we
// coordinate with the AHJ and vendors), and the provider's techs install, not
// us. The case card pairs the result approved in client story S-001 (17 lines,
// phone costs cut in half: approved by James Sandberg, Oct 2026; use it as the
// knowledge base words it) with his approved testimonial, verbatim from
// src/data/testimonials.ts.

/** Coming Attractions' approved testimonial: the case study quotes it as is. */
const CASE_QUOTE = testimonials.find((t) => t.id === 'james-sandberg' && t.approved)!;

const description =
  'Move alarm panels, fax, elevator lines and fire panels off copper POTS lines. We compare POTS replacement options and plan the switch with your vendors.';

export const metadata: Metadata = {
  // The layout template appends "| Insero".
  title: 'POTS Line Replacement for Alarms, Elevators & Fax',
  description,
  keywords: [
    'POTS line replacement',
    'POTS replacement',
    'copper line replacement',
    'analog line replacement',
    'alarm panel phone line',
    'elevator phone line',
    'fire alarm phone line',
    'fax line replacement',
    'Ooma AirDial',
  ],
  openGraph: {
    title: 'POTS Line Replacement for Alarms, Elevators & Fax | Insero',
    description,
    url: 'https://insero.cloud/services/pots-replacement',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Insero - Independent Technology Sourcing' }],
  },
  alternates: {
    canonical: 'https://insero.cloud/services/pots-replacement',
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://insero.cloud' },
    { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://insero.cloud/services' },
    { '@type': 'ListItem', position: 3, name: 'POTS Replacement', item: 'https://insero.cloud/services/pots-replacement' },
  ],
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'POTS Replacement',
  provider: { '@type': 'Organization', name: 'Insero', url: 'https://insero.cloud' },
  description,
  serviceType: 'POTS line replacement',
  areaServed: 'US',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'POTS replacement options',
    itemListElement: ['POTS replacement device', 'Cloud fax or fax line', 'Hosted voice', 'Cellular communicator'].map(
      (name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } }),
    ),
  },
};

// Tab ids are the prototype's deep-link anchors (/services/pots-replacement#fax).
const TYPES: TabType[] = [
  {
    id: 'device',
    tab: 'POTS replacement device',
    icon: <PlugsConnected />,
    body: 'A small box, such as Ooma AirDial, that works like a copper line for the equipment plugged into it. It often uses a cellular connection with battery backup.',
    bestFor: 'Alarms, elevators, fire panels, gate entry',
    ask: 'a POTS replacement device',
  },
  {
    id: 'fax',
    tab: 'Cloud fax or fax line',
    icon: <Printer />,
    body: 'Keep sending and receiving faxes, either on a fax-ready line or as emails.',
    bestFor: 'Pharmacies, clinics, law offices, supplier orders',
    ask: 'cloud fax or a fax line',
  },
  {
    id: 'voice',
    tab: 'Hosted voice',
    icon: <Cloud />,
    body: 'Move your everyday calling lines to a modern cloud voice system.',
    bestFor: 'Front desks and staff lines',
    ask: 'hosted voice',
    more: { href: '/services/voice', label: 'See Voice' },
  },
  {
    id: 'cell',
    tab: 'Cellular communicator',
    icon: <CellSignalFull />,
    body: 'A cellular unit that lets an alarm or fire panel report without any phone line at all.',
    bestFor: 'Alarm and fire panels, when your alarm or fire vendor supports it',
    ask: 'a cellular communicator',
  },
];

const STEPS: Step[] = [
  {
    Icon: ListMagnifyingGlass,
    t: 'We help you list every line',
    d: 'Send us a bill and we\'ll help you list every copper line: where it is, what it powers and who it calls.',
  },
  { Icon: ArrowsLeftRight, t: 'We match each one', d: 'The right replacement for each line, not one-size-fits-all.' },
  {
    Icon: UsersThree,
    t: 'We bring in your vendors',
    d: 'Your alarm, elevator and fire companies, early, so they can confirm what works with their equipment.',
  },
  { Icon: Check, t: 'You switch with a plan', d: 'Line by line, planned with your alarm vendor to keep monitoring running.' },
];

const LOOK = [
  'Every copper line on your bill',
  'What each line actually powers',
  'Battery backup needs',
  'Sign-off from your local code official',
  'Your vendors\' approval',
  'Total monthly cost vs. today',
];

const FAQS: Faq[] = [
  {
    q: 'Is my copper line really going away?',
    a: 'Carriers are retiring the copper lines that POTS service runs on, and timing varies by area. Knowing what\'s on copper in your building now makes it easier to plan the switch on your schedule.',
  },
  {
    q: 'Will my alarm still work?',
    a: 'It should, once it\'s moved to a replacement your alarm company supports. We bring them in early so the switch is planned around them.',
  },
  {
    q: 'Do I need new equipment?',
    a: 'Often not. Most replacement devices plug into the equipment you already have, the same way the copper line did.',
  },
  {
    q: 'What about battery backup?',
    a: 'Many replacement devices include it. We\'ll match the backup to what each line powers, like elevators and fire panels.',
  },
  {
    q: 'Does it need an internet connection?',
    a: 'Some options do. Hosted voice and cloud fax run over your internet, while many replacement devices use cellular. We\'ll tell you what each line needs.',
    link: { href: '/services/internet', label: 'See Internet' },
  },
  {
    q: 'Does using Insero cost more?',
    a: 'No. The provider pays us. Your price is never higher than going to them yourself, and we often find better pricing and promotions.',
  },
];

const potsGuide = guideCover('pots-line-replacement-options', '2deg');

const PotsIcon = (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="5" y="3" width="14" height="18" rx="3" />
    <path d="M9 7h6M9 11h6M9 15h3" />
  </svg>
);

export default function PotsReplacementPage() {
  return (
    <div className="sp-page sp-pots">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

      <ServiceHero
        name="POTS Replacement"
        color="var(--color-pots)"
        icon={PotsIcon}
        img="/services/pots.webp"
        alt="A small business storefront in golden light, with old copper phone wires fraying off the pole"
        title={
          <>
            Copper lines are
            <br />
            <em>going away.</em>
          </>
        }
        desc="Carriers are retiring the POTS (plain old telephone service) copper lines that alarms, elevators, fax and fire panels still depend on. We help you find a replacement that works with each one, and plan the switch."
      >
        <ChoiceAsk
          legend="What's still on copper?"
          hint="(pick all that apply)"
          options={['Alarm panel', 'Fax', 'Elevator', 'Fire panel', 'Door / gate entry', 'Not sure']}
          multiple
          empty="not sure yet"
          message="POTS replacement for: {v}"
          note="We'll compare replacements for your equipment, and your equipment vendors confirm the fit. Free to you, because the carriers pay us."
        />
      </ServiceHero>

      <section className="pr-find" aria-labelledby="pr-find-h">
        <div className="sp-w">
          <div className="sp-hd2">
            <h2 id="pr-find-h" className="sp-h2">
              Find the copper
              <br />
              <em>in your building.</em>
            </h2>
            <p className="sp-sub">Pick each spot. These are the lines that usually get forgotten until they stop working.</p>
          </div>
          <HotspotFinder />
          <p className="pr-fine">
            Requirements vary by local code and equipment. We coordinate with your alarm, elevator and fire vendors and
            your local code official; we don&apos;t give code-compliance advice.
          </p>
        </div>
      </section>

      <TypeTabs
        id="pr-tt-h"
        eyebrow="TYPES OF POTS REPLACEMENT"
        title={
          <>
            Which replacement <em>fits?</em>
          </>
        }
        sub="Each line gets matched to what it powers. Pick each one to see who it's for."
        label="Types of POTS replacement"
        types={TYPES}
        askPrefix="POTS replacement"
        tip={
          <>
            <b>Good to know:</b> hosted voice and cloud fax run over your internet connection, so it&apos;s worth checking
            that too. <Link href="/services/internet">See Internet →</Link>
          </>
        }
      />
      <StepsRow
        id="pr-steps-h"
        eyebrow="HOW WE SHOP IT"
        title={
          <>
            You tell us what&apos;s on copper.
            <br />
            <em>We do the digging.</em>
          </>
        }
        steps={STEPS}
        look={LOOK}
      />
      <PairBand
        id="pr-pb-h"
        eyebrow="POTS COST TOOL"
        title={
          <>
            What are your copper lines
            <br />
            <em>costing you?</em>
          </>
        }
        body="Use our POTS replacement cost estimator to see what you're paying for copper today and what replacing it could look like."
        links={[
          { href: '/tools/pots-cost-estimator', label: 'Try the cost estimator' },
          { href: '/services/voice', label: 'See Voice' },
        ]}
        a={{ icon: <Phone />, t: 'Old copper lines', d: 'Alarms, fax, elevator, fire, gate' }}
        b={{ icon: <Package />, t: 'Matched replacements', d: 'Device, cloud fax, hosted voice, cellular' }}
        result={{ icon: <Check weight="bold" />, t: 'A plan for every line.', d: 'Each one matched before the switch' }}
        ops={['→', '=']}
      />

      <section className="pr-case" aria-labelledby="pr-case-h">
        <figure className="pr-card">
          <div className="pr-big" aria-hidden="true">
            {CASE_QUOTE.headshot && <Image src={CASE_QUOTE.headshot} alt="" width={160} height={160} />}
          </div>
          <div>
            <span className="sp-eb">A REAL SWITCH</span>
            <h2 id="pr-case-h">{CASE_QUOTE.company}</h2>
            <p>
              The movie theater chain moved 17 analog phone lines to Ooma AirDial and cut their phone costs in half.
            </p>
            {/* The approved testimonial, verbatim from src/data/testimonials.ts. */}
            <blockquote>
              <p>&ldquo;{CASE_QUOTE.quote}&rdquo;</p>
            </blockquote>
            <figcaption>
              <b>{CASE_QUOTE.name}</b>, {CASE_QUOTE.title}, {CASE_QUOTE.company}
            </figcaption>
            <small>Shared with the customer&apos;s permission. Results depend on your lines and providers.</small>
          </div>
        </figure>
      </section>

      <FaqGrid
        title={
          <>
            POTS <em>questions.</em>
          </>
        }
        faqs={FAQS}
      />
      <GuidesRow
        cover={potsGuide}
        links={[
          { href: '/resources/ucaas-explained', title: 'Hosted UCaaS Explained: Real Costs, Pricing & PBX Integration' },
          { href: '/tools/pots-cost-estimator', title: 'POTS replacement cost estimator' },
        ]}
      />
      <CtaFormSection
        formName="pots-cta"
        source="pots-replacement-page"
        sub="We list your copper lines, compare replacements and help you plan the switch. It costs you nothing, because the carriers pay us."
      />
    </div>
  );
}
