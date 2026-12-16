import type { Metadata } from 'next';
import { getImageProps } from 'next/image';
import { ContactTabs } from '@/components/contact/ContactTabs';
import { ContactLinks } from '@/components/contact/ContactLinks';
import '@/components/service-page/service-page.css';
import '@/components/contact/contact.css';

// Built from docs/prototype/contact.html. A company page, so it uses the brand
// green. The form keeps the old page's behaviour exactly: same server action
// (website_leads → portal trigger), field names, honeypot, browser-measured
// fill time and services guard (see components/contact/ContactForm.tsx).
// This page is the form, so it doesn't add the shared CtaFormSection.

const description =
  'Talk to an independent technology advisor about internet, voice, SD-WAN, security and more, or get a bill review. No cost to you, because the carriers pay us.';

export const metadata: Metadata = {
  // The layout template appends "| Insero".
  title: 'Contact: No-Cost Telecom Help and Bill Reviews',
  description,
  keywords: [
    'no-cost telecom consultation',
    'telecom consultant',
    'telecom broker consultation',
    'telecom bill review',
    'cloud consulting',
    'connectivity consulting',
  ],
  openGraph: {
    title: 'Contact: No-Cost Telecom Help and Bill Reviews | Insero',
    description,
    url: 'https://insero.cloud/contact',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Insero - Independent Technology Sourcing' }],
  },
  alternates: {
    canonical: 'https://insero.cloud/contact',
  },
};

const contactPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: 'Contact Insero',
  description: 'Get in touch with Insero, an independent technology advisor, for technology sourcing help at no cost to you, because the carriers pay us.',
  url: 'https://insero.cloud/contact',
  mainEntity: {
    '@type': 'Organization',
    name: 'Insero, LLC',
    url: 'https://insero.cloud',
    telephone: '+1-844-252-3185',
    email: 'sales@insero.cloud',
    address: { '@type': 'PostalAddress', addressLocality: 'Medford', addressRegion: 'OR', addressCountry: 'US' },
  },
};

const NEXT = [
  { t: 'We read your note', d: 'A real person reads your request and gets back to you.' },
  { t: 'We set up a quick conversation', d: 'Email or phone, your choice. You talk, we listen. No sales pitch.' },
  { t: 'We do the legwork', d: 'Research, quotes, and our honest pick.' },
];

const BAN_ALT = 'A welcoming office building with its lobby doors open and a green fiber line running in';
const { props: banDesk } = getImageProps({
  src: '/contact/welcome-3840.webp',
  alt: BAN_ALT,
  fill: true,
  priority: true,
  sizes: '100vw',
});
const {
  props: { srcSet: banPhoneSet },
} = getImageProps({ src: '/contact/welcome-phone.webp', alt: BAN_ALT, width: 1200, height: 900, sizes: '100vw' });
const banPhone = { srcSet: banPhoneSet, sizes: '100vw' };

export default function ContactPage() {
  return (
    <div className="sp-page ct-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }} />

      <section className="ct-a" id="get-started" aria-labelledby="ct-h1">
        <div className="ct-ban">
          {/* WEB 84c (P-06): phones (≤600px) get a 4:3 crop of the same
              upscaled banner, centred on the open door, shown under the
              heading instead of behind it. */}
          <div className="ct-ban-pic">
            <picture>
              <source media="(max-width: 600px)" srcSet={banPhone.srcSet} sizes={banPhone.sizes} />
              <img {...banDesk} alt={BAN_ALT} className="ct-ban-img" />
            </picture>
          </div>
          <div className="ct-ban-t">
            <h1 id="ct-h1">
              Come on in.
              <br />
              <em>Let&apos;s connect.</em>
            </h1>
            <p>Help from a real person. Free to you, because the carriers pay us.</p>
          </div>
        </div>
        <div className="ct-body">
          <div className="ct-wrap">
            <div className="ct-card">
              <ContactTabs />
            </div>
            <ContactLinks />
          </div>
        </div>
      </section>

      <section className="ct-next" aria-labelledby="ct-next-h">
        <div className="ct-w1">
          <h2 id="ct-next-h">
            What happens
            <br />
            <em>after you hit send.</em>
          </h2>
          <ol className="ct-g3">
            {NEXT.map((n, i) => (
              <li key={n.t}>
                <span aria-hidden="true">{i + 1}</span>
                <div>
                  <b>{n.t}</b>
                  <p>{n.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
