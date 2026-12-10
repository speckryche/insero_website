import type { Metadata } from 'next';
import { CarrierPage } from '@/components/carrier/CarrierPage';
import { zoomConfig } from './config';

// Title, description and canonical are unchanged from the v2 page. JSON-LD
// (WebPage, BreadcrumbList, Service, FAQPage) is emitted by CarrierPage from
// the same config the visible page renders.
export const metadata: Metadata = {
  title: 'Zoom Phone for Business: AI Phone, Contact Center & Pricing',
  description:
    'Zoom Phone and Zoom Contact Center pricing in one place, with Workplace AI included on paid plans. Sourced through Insero, an independent advisor, at zero cost.',
  keywords: [
    'Zoom',
    'Zoom for business',
    'Zoom Phone',
    'Zoom Phone pricing',
    // Retired brand, but still the term people search and the one most Zoom
    // documentation uses. Kept for search only — body copy uses current naming.
    'Zoom AI Companion',
    'ZoomMate',
    'Zoom AI',
    'Zoom Contact Center',
    'Zoom Workplace',
    'Zoom AI Receptionist',
    'Zoom vs RingCentral',
    'business phone AI',
  ],
  openGraph: {
    title: 'Zoom Phone for Business: AI Phone, Contact Center & Pricing | Insero',
    description:
      'Zoom Phone and Zoom Contact Center pricing in one place, with Workplace AI included at no extra cost. Sourced through Insero at zero cost.',
    url: 'https://insero.cloud/zoom',
    images: [{ url: '/og-default.png', width: 1200, height: 630, alt: 'Zoom Phone for Business — sourced through Insero' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zoom Phone for Business: AI Phone, Contact Center & Pricing | Insero',
    description:
      'Zoom Phone with Workplace AI included — explained honestly, with published pricing. Source it through Insero at zero cost.',
    images: ['/og-default.png'],
  },
  alternates: {
    canonical: 'https://insero.cloud/zoom',
  },
};

export default function ZoomPage() {
  return <CarrierPage config={zoomConfig} />;
}
