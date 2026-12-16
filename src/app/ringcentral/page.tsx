import type { Metadata } from 'next';
import { CarrierPage } from '@/components/carrier/CarrierPage';
import { ringCentralConfig } from './config';

// Title, description and canonical are unchanged from the v2 page. JSON-LD
// (WebPage, BreadcrumbList, Service, FAQPage) is emitted by CarrierPage from
// the same config the visible page renders.
export const metadata: Metadata = {
  title: 'RingCentral Pricing: Every Plan, in Plain English',
  description:
    'RingEX and RingCX list pricing in one place, with the AI add-ons and where a higher tier costs less. Sourced through Insero at zero cost.',
  keywords: [
    'RingCentral',
    'RingCentral for business',
    'RingCentral pricing',
    'RingCentral AI',
    'RingCentral AI Receptionist',
    'RingSense',
    'RingCX',
    'RingEX',
    'RingCentral contact center',
    'RingCentral vs Zoom',
    'business phone AI',
  ],
  openGraph: {
    title: 'RingCentral Pricing: Every Plan, in Plain English | Insero',
    description:
      'RingEX and RingCX list pricing in one place, with the AI add-ons and where a higher tier costs less. Sourced through Insero at zero cost.',
    url: 'https://insero.cloud/ringcentral',
    images: [{ url: '/og/ringcentral.jpg', width: 1200, height: 630, alt: 'RingCentral pricing, in plain English.' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RingCentral Pricing: Every Plan, in Plain English | Insero',
    description:
      'RingEX and RingCX list pricing in one place, with the AI add-ons and where a higher tier costs less. Sourced through Insero at zero cost.',
    images: ['/og/ringcentral.jpg'],
  },
  alternates: {
    canonical: 'https://insero.cloud/ringcentral',
  },
};

export default function RingCentralPage() {
  return <CarrierPage config={ringCentralConfig} />;
}
