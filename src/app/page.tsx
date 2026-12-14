import type { Metadata } from 'next';
import { carrierAccessPhrase } from '@/data/carrier-access';
import { HomeHero } from '@/components/home/HomeHero';
import { CarrierBand } from '@/components/home/CarrierBand';
import { HomeIntro } from '@/components/home/HomeIntro';
import { PillarStack } from '@/components/home/PillarStack';
import { ProposalPick } from '@/components/home/ProposalPick';
import { WhyInsero } from '@/components/home/WhyInsero';
import { ReceiptSection } from '@/components/home/ReceiptSection';
import { ServicesSquares } from '@/components/home/ServicesSquares';
import { TestimonialCards } from '@/components/home/TestimonialCards';
import { FaqAccordion } from '@/components/home/FaqAccordion';
import { LearnBooklets } from '@/components/home/LearnBooklets';
import { CtaFormSection } from '@/components/home/CtaFormSection';
import { FinalScene } from '@/components/home/FinalScene';
import '@/components/home/home.css';

// Positioning line, shared by the title, Open Graph and Twitter cards. The
// footer tagline says the same thing.
const title = 'Insero — Independent Technology Sourcing for Businesses';
const description =
  'Insero compares internet, voice, SD-WAN and security options from the carriers at your address, for businesses nationwide. The carriers pay us, never you.';
const ogImage = {
  url: '/og-image.png',
  width: 1200,
  height: 630,
  alt: 'Insero — independent technology sourcing for businesses nationwide',
};

export const metadata: Metadata = {
  // absolute: the root layout's "%s | Insero" template would repeat the name.
  title: { absolute: title },
  description,
  // The root layout sets keywords for every page; null drops the tag here.
  keywords: null,
  openGraph: {
    title,
    description,
    url: 'https://insero.cloud',
    images: [ogImage],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [ogImage.url],
  },
  alternates: {
    canonical: 'https://insero.cloud',
  },
};

// JSON-LD for homepage
const homepageSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Insero',
  description:
    `Independent technology sourcing for businesses nationwide, at no cost to you because the carriers pay us. We compare voice, internet, SD-WAN and security options from ${carrierAccessPhrase}.`,
  url: 'https://insero.cloud',
  areaServed: { '@type': 'Country', name: 'United States' },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Medford',
    addressRegion: 'OR',
    addressCountry: 'US',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Technology Sourcing Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Voice Connectivity',
          description: 'VoIP, Cloud PBX, and unified communications solutions',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Internet Connectivity',
          description: 'Fiber, dedicated internet, and broadband solutions',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'SD-WAN & Redundancy',
          description: 'SD-WAN (software-defined wide area network) and backup internet connections',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Network Security',
          description: 'Firewall, threat protection, and VPN services',
        },
      },
    ],
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homepageSchema),
        }}
      />
      {/* Homepage v3. The green line
          (GreenLine.tsx) is parked and not rendered. The new sections sit
          outside .hm on purpose: home.css styles bare h2/h3 under .hm, and
          unlayered rules there would override their Tailwind utilities.
          overflow-x: clip, not hidden, so the sticky cards and the pinned
          proposal still stick. */}
      <div className="overflow-x-clip">
        <div className="hm">
          <HomeHero />
        </div>
        <CarrierBand />
        <HomeIntro />
        <PillarStack />
        <ProposalPick />
        <WhyInsero />
        <ReceiptSection />
        <ServicesSquares />
        <TestimonialCards />
        <FaqAccordion />
        <LearnBooklets />
        {/* Holds #get-started, the target of every Let's Connect / Let's talk
            / Ask us anything link on the page. */}
        <CtaFormSection />
        <FinalScene />
      </div>
    </>
  );
}
