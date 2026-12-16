import type { Metadata } from 'next';
import { jakarta, openSans } from './fonts';
import Script from 'next/script';
import { PageViewTracker } from '@/components/analytics/PageViewTracker';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { PhoneBar } from '@/components/layout/PhoneBar';
import { company } from '@/config/company';
import { carrierAccessPhrase } from '@/data/carrier-access';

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

// JSON-LD Organization Schema — the single canonical entity for insero.cloud.
//
// This absorbed the separate LocalBusiness node that used to sit alongside it.
// Two schema types is not a matter of taste here: LocalBusiness describes a
// place customers visit, so it expects a street address, a postal code and
// coordinates, and all three were shipping as literal PLACEHOLDER strings on
// every page of the site. Insero sells nationally and has no public office, so
// the type was wrong and the fields it demanded could never be filled in
// honestly. Organization carries no such expectation.
//
// Merged rather than retyped, so there is one Organization for this domain
// instead of two with conflicting @ids describing the same company.
const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${baseUrl}/#organization`,
  name: 'Insero',
  /** Canonical registered name. Always carries the comma. */
  legalName: 'Insero, LLC',
  url: baseUrl,
  telephone: '+1-844-252-3185',
  email: company.email,
  sameAs: [company.social.linkedin],
  // insero-logo-dark.png does not exist and returns 404 in production, which
  // fails Google's Organization logo requirement outright. Pointed at the file
  // the footer actually renders, with its real measured dimensions rather than
  // the 200x60 that was declared for the missing one.
  logo: {
    '@type': 'ImageObject',
    url: `${baseUrl}/insero-logo-dark-with-tagline-retina.png`,
    width: 1646,
    height: 678,
  },
  image: `${baseUrl}/og-image.png`,
  description:
    `Insero is an independent telecom broker. We compare ${carrierAccessPhrase} for internet, voice, SD-WAN and security. The carriers pay us, never you.`,
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+1-844-252-3185',
    contactType: 'sales',
    email: 'sales@insero.cloud',
    availableLanguage: 'English',
    areaServed: 'US',
    contactOption: 'TollFree',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Medford',
    addressRegion: 'OR',
    addressCountry: 'US',
  },
  areaServed: {
    '@type': 'Country',
    name: 'US',
  },
  knowsAbout: [
    'Telecom Brokerage',
    'Voice Connectivity',
    'Business Internet',
    'SD-WAN',
    'Network Security',
    'UCaaS',
    'VoIP',
  ],
  serviceType: [
    'Cloud Consulting',
    'Voice Connectivity',
    'Internet Connectivity',
    'SD-WAN Solutions',
    'Network Security',
  ],
};

// JSON-LD WebSite Schema. No SearchAction: the site has no /search page, and
// advertising one points Google's sitelinks search box at a 404.
const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Insero',
  url: baseUrl,
};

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
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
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
