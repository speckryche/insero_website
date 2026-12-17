import { company } from '@/config/company';
import { carrierAccessPhrase } from '@/data/carrier-access';

/*
 * One business entity for insero.cloud (WEB 117).
 *
 * The layout renders BUSINESS_SCHEMA on every page. Everything else (service,
 * carrier, article, tool, about and contact markup) points at it with
 * ORG_REF instead of describing the company again, so search engines see one
 * Insero with one name, phone and service area.
 *
 * Typed Organization + ProfessionalService. No street address: Insero has no
 * public office (company/contact-and-locations.md leaves publishing one open),
 * so the address stops at city, state and ZIP from the KB's mailing line.
 */

export const SITE_URL = 'https://insero.cloud';
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/** Reference to the one business entity. */
export const ORG_REF = { '@id': ORG_ID } as const;

/** Oregon (home state) plus the whole US, as the KB states the service area. */
export const AREA_SERVED = [
  { '@type': 'State', name: 'Oregon' },
  { '@type': 'Country', name: 'United States' },
] as const;

const TELEPHONE = '+1-844-252-3185';

export const BUSINESS_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': ['Organization', 'ProfessionalService'],
  '@id': ORG_ID,
  name: 'Insero',
  /** Canonical registered name. Always carries the comma. */
  legalName: 'Insero, LLC',
  url: SITE_URL,
  telephone: TELEPHONE,
  email: company.email,
  sameAs: [company.social.linkedin],
  foundingDate: '1996',
  // The file the footer renders, with its real measured dimensions.
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_URL}/insero-logo-dark-with-tagline-retina.png`,
    width: 1646,
    height: 678,
  },
  image: `${SITE_URL}/og-image.png`,
  description: `Insero is an independent telecom broker. We compare ${carrierAccessPhrase} for internet, voice, SD-WAN and security. The carriers pay us, never you.`,
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: TELEPHONE,
    contactType: 'sales',
    email: company.email,
    availableLanguage: 'English',
    areaServed: AREA_SERVED,
    contactOption: 'TollFree',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: company.location.city,
    addressRegion: company.location.state,
    postalCode: '97501',
    addressCountry: 'US',
  },
  areaServed: AREA_SERVED,
  knowsAbout: ['Telecom Brokerage', 'Business Voice', 'VoIP', 'UCaaS', 'Business Internet', 'SD-WAN', 'POTS Replacement', 'Colocation', 'Network Security'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Technology Sourcing Services',
    itemListElement: [
      { name: 'Business Voice', description: 'Hosted PBX (UCaaS), contact center, SIP trunking and POTS replacement', url: `${SITE_URL}/services/voice` },
      { name: 'Business Internet', description: 'Fiber, dedicated internet and broadband', url: `${SITE_URL}/services/internet` },
      { name: 'SD-WAN & Redundancy', description: 'SD-WAN (software-defined wide area network) and backup internet connections', url: `${SITE_URL}/services/sd-wan` },
      { name: 'Business Security', description: 'Firewall, threat protection and VPN services', url: `${SITE_URL}/services/security` },
    ].map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', ...s } })),
  },
};

export const WEBSITE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: 'Insero',
  alternateName: 'Insero, LLC',
  url: SITE_URL,
  publisher: ORG_REF,
};
