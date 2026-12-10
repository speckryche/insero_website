import type { Metadata } from 'next';
import { CarrierPage } from '@/components/carrier/CarrierPage';
import { nextivaConfig } from './config';

// JSON-LD (WebPage, BreadcrumbList, Service, FAQPage) is emitted by
// CarrierPage from the same config the visible page renders; Organization and
// WebSite come from the root layout.
const TITLE = 'Nextiva Pricing: Every Plan, in Plain English | Insero';
const DESCRIPTION =
  'Nextiva Go, Business and CX list pricing in one place, with the AI and messaging add-ons. Sourced through Insero, an independent advisor, at no cost to you.';

export const metadata: Metadata = {
  // Absolute: the title already ends in "| Insero", so skip the layout template.
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ['Nextiva', 'Nextiva pricing', 'Nextiva plans', 'Nextiva XBert', 'Nextiva vs RingCentral', 'Nextiva vs Zoom'],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://insero.cloud/nextiva',
    images: [{ url: '/og-default.png', width: 1200, height: 630, alt: 'Nextiva pricing, sourced through Insero' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-default.png'],
  },
  alternates: {
    canonical: 'https://insero.cloud/nextiva',
  },
};

export default function NextivaPage() {
  return <CarrierPage config={nextivaConfig} />;
}
