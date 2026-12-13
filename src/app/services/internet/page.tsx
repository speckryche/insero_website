import type { Metadata } from 'next';
import { ServiceHero } from '@/components/service-page/ServiceHero';
import { CarrierGrid, type CarrierLogo } from '@/components/service-page/CarrierGrid';
import { FaqGrid, type Faq } from '@/components/service-page/FaqGrid';
import { GuidesRow } from '@/components/service-page/GuidesRow';
import { guideCover } from '@/lib/guide-cover';
import { CtaFormSection } from '@/components/home/CtaFormSection';
import { AddressCheck } from '@/components/services/internet/AddressCheck';
import { WaysTrack } from '@/components/service-page/WaysTrack';
import { StepsRow } from '@/components/service-page/StepsRow';
import {
  BackupBand,
  CompareTable,
  INTERNET_LOOK,
  INTERNET_STEPS,
  INTERNET_WAYS,
} from '@/components/services/internet/InternetSections';
import '@/components/service-page/service-page.css';
import '@/components/services/internet/internet.css';

// Built from docs/prototype/internet.html. Header and footer come from the
// root layout; the form is the shared CtaFormSection (#get-started).

const description =
  'Fiber, cable, 4G/5G fixed wireless and satellite. Tell us your business address and we’ll compare the carriers available at your address, side by side.';

export const metadata: Metadata = {
  // The layout template appends "| Insero".
  title: 'Business Internet: Fiber, Cable, 5G & Satellite at Your Address',
  description,
  keywords: [
    'business internet',
    'business fiber internet',
    'dedicated internet access',
    'business cable internet',
    '5G business internet',
    'fixed wireless internet',
    'Starlink for business',
    'backup internet',
    'business internet provider comparison',
  ],
  openGraph: {
    title: 'Business Internet: Fiber, Cable, 5G & Satellite | Insero',
    description,
    url: 'https://insero.cloud/services/internet',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Insero - Cloud & Connectivity Consulting' }],
  },
  alternates: {
    canonical: 'https://insero.cloud/services/internet',
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://insero.cloud' },
    { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://insero.cloud/services' },
    { '@type': 'ListItem', position: 3, name: 'Business Internet', item: 'https://insero.cloud/services/internet' },
  ],
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Business Internet',
  provider: { '@type': 'Organization', name: 'Insero', url: 'https://insero.cloud' },
  description,
  serviceType: 'Internet Connectivity',
  areaServed: 'US',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Business internet types',
    itemListElement: ['Fiber Internet', 'Dedicated Internet Access', 'Cable Internet', '4G/5G Fixed Wireless', 'Satellite Internet'].map(
      (name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } }),
    ),
  },
};

// Carriers named for internet in the knowledge base (services/internet.md).
const LOGOS: CarrierLogo[] = [
  { name: 'AT&T', src: '/home/carriers/att.svg', w: 1000, h: 411, maxH: 28 },
  { name: 'Comcast Business', src: '/home/carriers/comcast.svg', w: 1001, h: 347, maxH: 28 },
  { name: 'Lumen', src: '/home/carriers/lumen.png', w: 257, h: 36, maxH: 18 },
  { name: 'Spectrum Business', src: '/home/carriers/spectrum.png', w: 384, h: 109, maxH: 28 },
  { name: 'Ziply Fiber', src: '/home/carriers/ziply.svg', w: 1170, h: 722, maxH: 28 },
  { name: 'Zayo', src: '/home/carriers/zayo.png', w: 288, h: 92, maxH: 26 },
  { name: 'Hunter Communications', src: '/home/carriers/hunter.png', w: 300, h: 59, maxH: 22 },
  { name: 'Fatbeam Fiber', src: '/home/carriers/fatbeam.png', w: 236, h: 229, maxH: 44 },
  { name: 'Verizon', src: '/home/carriers/verizon.png', w: 800, h: 180, maxH: 22 },
  { name: 'Starlink', src: '/home/carriers/starlink-wordmark.png', w: 587, h: 72, maxH: 16 },
];

const FAQS: Faq[] = [
  {
    q: 'How fast do I really need?',
    a: 'Depends on your team and what they do online. Video calls and cloud apps add up fast. We recommend what fits, not the biggest number on the menu.',
  },
  {
    q: 'Fiber or cable?',
    a: "Fiber is usually the better pick when it reaches you. Cable can still win on price or availability. If both serve your address, we'll show you both.",
  },
  {
    q: 'How long does install take?',
    a: "It varies a lot. Cable and wireless are usually quick; new fiber can need construction. You'll see each carrier's timeline up front.",
  },
  {
    q: 'Still under contract?',
    a: 'Tell us when it ends. We can line up the switch for then, or show what switching early would cost.',
  },
  {
    q: 'Does using Insero cost more?',
    a: 'No. The carrier pays us. Your price is never higher than going to the carrier yourself, and we often find better pricing and promotions.',
  },
  {
    q: 'Can I keep my current provider?',
    a: "Absolutely. Sometimes the best option is staying put, on a better plan. We'll tell you if that's the case.",
  },
];

const buyersGuide = guideCover('business-internet-buyers-guide');

const WifiIcon = (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 9a15 15 0 0 1 20 0" />
    <path d="M5.5 12.5a10 10 0 0 1 13 0" />
    <path d="M9 16a5 5 0 0 1 6 0" />
    <circle cx="12" cy="19.5" r="1" />
  </svg>
);

export default function InternetPage() {
  return (
    <div className="sp-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

      <ServiceHero
        name="Business Internet"
        color="var(--color-internet)"
        icon={WifiIcon}
        img="/services/inet.webp"
        alt="A small business storefront with fiber under the sidewalk, cable on a pole, a 5G antenna and a satellite dish"
        title={
          <>
            What&apos;s available
            <br />
            at <em>your address?</em>
          </>
        }
        desc="Wired, wireless or satellite. Every address is different. Tell us yours and we'll compare the carriers available at your address."
      >
        <AddressCheck />
      </ServiceHero>

      <WaysTrack
        id="in-ways-h"
        title={
          <>
            Three ways to
            <br />
            <em>get connected.</em>
          </>
        }
        sub="Every internet connection reaches your building one of three ways. Which ones reach your door depends on your address."
        ways={INTERNET_WAYS}
        track="linear-gradient(90deg, #1fa64a, #2f5fe0, #7a3fe0)"
      />
      <CompareTable />
      <StepsRow
        id="in-check-h"
        eyebrow="HOW WE CHECK YOUR ADDRESS"
        title={
          <>
            You send an address.
            <br />
            <em>We do the digging.</em>
          </>
        }
        steps={INTERNET_STEPS}
        look={INTERNET_LOOK}
      />
      <BackupBand />
      <CarrierGrid
        title={
          <>
            Carriers <em>we shop.</em>
          </>
        }
        sub="National carriers and local fiber providers, plus 4G/5G and satellite options."
        logos={LOGOS}
        more="And many more, depending on your address."
      />
      <FaqGrid
        title={
          <>
            Internet <em>questions.</em>
          </>
        }
        faqs={FAQS}
      />
      <GuidesRow
        cover={buyersGuide}
        links={[
          { href: '/resources/fiber-vs-cable-business-internet', title: 'Fiber vs Cable for Business: An Honest Comparison' },
          { href: '/resources/do-you-need-sdwan', title: 'Do You Actually Need SD-WAN? A Decision Framework' },
        ]}
      />
      <CtaFormSection formName="internet-cta" source="internet-page" />
    </div>
  );
}
