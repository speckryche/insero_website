import type { Metadata } from 'next';
import { jakarta, openSans } from './fonts';
import Script from 'next/script';
import { PageViewTracker } from '@/components/analytics/PageViewTracker';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { PhoneBar } from '@/components/layout/PhoneBar';
import { carrierAccessPhrase } from '@/data/carrier-access';
import { BUSINESS_SCHEMA, WEBSITE_SCHEMA } from '@/lib/schema';

const baseUrl = 'https://insero.cloud';
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'Independent Technology Sourcing & Telecom Broker | Insero',
    template: '%s | Insero',
  },
  description:
    `Insero is an independent telecom broker. We compare ${carrierAccessPhrase} for internet, voice, SD-WAN and security. The carriers pay us, never you.`,
  keywords: [
    'telecom broker',
    'telecom consultant',
    'telecom brokerage services',
    'vendor agnostic telecom consulting',
    'compare telecom providers for business',
    'cloud consulting',
    'VoIP',
    'business internet',
    'SD-WAN',
    'network security',
  ],
  authors: [{ name: 'Insero' }],
  creator: 'Insero',
  publisher: 'Insero',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: baseUrl,
    siteName: 'Insero',
    title: 'Independent Technology Sourcing & Telecom Broker | Insero',
    description:
      `Insero is an independent telecom broker. We compare ${carrierAccessPhrase} for internet, voice, SD-WAN and security. The carriers pay us, never you.`,
    images: [
      {
        url: '/og-default.png',
        width: 1200,
        height: 630,
        alt: 'Insero — Voice, Internet, Redundancy. At zero cost.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Independent Technology Sourcing & Telecom Broker | Insero',
    description:
      `Insero is an independent telecom broker. We compare ${carrierAccessPhrase} for internet, voice, SD-WAN and security. The carriers pay us, never you.`,
    images: ['/og-default.png'],
  },
};

// JSON-LD: the one business entity and the WebSite node live in
// src/lib/schema.ts (WEB 117) so every page can point at them by @id.
// History: a LocalBusiness node with PLACEHOLDER street fields was merged
// into Organization earlier; the entity is now Organization +
// ProfessionalService with a city-level address only (no public office).

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${openSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(BUSINESS_SCHEMA),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(WEBSITE_SCHEMA),
          }}
        />
        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                // Page views are reported by PageViewTracker instead, so that
                // client-side navigations are counted too. Without this the
                // first view of each session would be double-counted.
                gtag('config', '${GA_ID}', { send_page_view: false });
              `}
            </Script>
          </>
        )}
      </head>
      <body className="font-sans antialiased">
        {GA_ID && <PageViewTracker />}
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <PhoneBar />
      </body>
    </html>
  );
}
