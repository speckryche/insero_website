import type { Metadata } from 'next';
import { ServicesDay } from '@/components/services/ServicesDay';
import { ProblemChecklist } from '@/components/services/ProblemChecklist';
import { FreeToYouBand } from '@/components/services/FreeToYouBand';
import { CtaFormSection } from '@/components/home/CtaFormSection';
import '@/components/services/services.css';

// Built from docs/prototype/services-hub.html. Header and footer come from the
// root layout; the form is the homepage's shared CtaFormSection (#get-started).

const description =
  'Internet, Voice, POTS replacement, SD-WAN, colocation and security. We shop the providers for each one. Free to you, because the carriers pay us.';

export const metadata: Metadata = {
  // The layout template appends "| Insero".
  title: 'Business Technology Services: Internet, Voice, SD-WAN, Security & More',
  description,
  keywords: [
    'business internet',
    'business voice',
    'POTS line replacement',
    'SD-WAN',
    'colocation',
    'data center',
    'business cybersecurity',
    'telecom brokerage services',
    'carrier comparison',
  ],
  openGraph: {
    title: 'Business Technology Services | Insero',
    description,
    url: 'https://insero.cloud/services',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Insero - Cloud & Connectivity Consulting' }],
  },
  alternates: {
    canonical: 'https://insero.cloud/services',
  },
};

export default function ServicesPage() {
  return (
    <div className="sv-page">
      <ServicesDay />
      <ProblemChecklist />
      <FreeToYouBand />
      <CtaFormSection formName="services-cta" />
    </div>
  );
}
