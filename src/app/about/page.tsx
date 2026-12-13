import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { X } from '@phosphor-icons/react/dist/ssr';
import { CtaFormSection } from '@/components/home/CtaFormSection';
import { carrierCountLabel, directCarrierAgreements, technologyServicesDistributors } from '@/data/carrier-access';
import { testimonials } from '@/data/testimonials';
import '@/components/service-page/service-page.css';
import '@/components/about/about.css';

// Built from docs/prototype/about.html, with the facts from this branch's
// previous About page (which already carries main's "direct, not exclusive"
// Hunter fix) and the knowledge base (company/history.md,
// business-model/partners-and-distributors.md). A company page, so it uses
// the brand green.
//
// Speck is named on the photo (caption, alt text) and in the Person entry
// below; body copy says "our founder" (his call, Prompt 13).

const description =
  'Insero is built by people who’ve run a phone company. Independent, no quota with any single carrier, and paid by the providers, not by you.';

export const metadata: Metadata = {
  // The layout template appends "| Insero".
  title: 'About Insero: Built by a Telecom Industry Veteran',
  description,
  openGraph: {
    title: 'About Insero: Built by a Telecom Industry Veteran | Insero',
    description,
    url: 'https://insero.cloud/about',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Insero - Cloud & Connectivity Consulting' }],
  },
  alternates: {
    canonical: 'https://insero.cloud/about',
  },
};

const org = {
  '@type': 'Organization',
  '@id': 'https://insero.cloud/#organization',
  name: 'Insero, LLC',
  url: 'https://insero.cloud',
  foundingDate: '1996',
  address: { '@type': 'PostalAddress', addressLocality: 'Medford', addressRegion: 'OR', addressCountry: 'US' },
  areaServed: 'US',
};

const aboutSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'AboutPage', url: 'https://insero.cloud/about', mainEntity: { '@id': org['@id'] } },
    org,
    {
      '@type': 'Person',
      name: 'Speck Hansen',
      jobTitle: 'Founder',
      worksFor: { '@id': org['@id'] },
      image: 'https://insero.cloud/about/founder.webp',
    },
  ],
};

const STATS = [
  { b: '25+', s: 'years in telecom' },
  { b: carrierCountLabel, s: 'carriers and providers' },
  { b: '$0', s: 'cost to you' },
  { b: 'Oregon', s: 'based, serving the US' },
];

const TIMELINE = [
  { yr: '1996', t: 'Insero is founded', d: 'The start of Insero.' },
  {
    yr: '2003',
    t: 'Our founder builds infoStructure',
    d: 'A competitive local exchange carrier (CLEC): a phone and internet company in the Pacific Northwest.',
  },
  { yr: '2023', t: 'Sold to Hunter Communications', d: 'After 20 years of running a carrier, inside and out.' },
  { yr: 'Today', t: 'Insero, all in', d: 'Everything we learned on the carrier side, now working for the customer.', now: true },
];

const DONT = [
  { t: 'Pressure-sell', d: "No urgency tactics. If now isn't the right time, we'll say so." },
  {
    t: 'Push whoever pays most',
    d: "We recommend what fits. Compensation differences across carriers aren't big enough to bias the recommendation.",
  },
  {
    t: 'Disappear after you sign',
    d: "Your provider supports your service, and we stay in your corner: we step in to escalate when you need help, and re-shop before renewal.",
  },
];

const quote = testimonials.find((t) => t.id === 'james-sandberg');

export default function AboutPage() {
  return (
    <div className="sp-page ab-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }} />

      <section className="ab-hero" aria-labelledby="ab-h1">
        <div className="sp-w">
          <div className="ab-txt">
            <div className="ab-badge">
              <span className="sp-si" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 21a8 8 0 0 1 16 0" />
                </svg>
              </span>
              <b>About Insero</b>
            </div>
            <h1 id="ab-h1">
              Built by people who&apos;ve <em>actually run a phone company.</em>
            </h1>
            <p className="ab-lead">
              Our founder spent 25+ years in telecom and ran a carrier for 20 of them. Now we use everything we learned
              there to work for you: what carriers will and won&apos;t do, where the contract gotchas hide, and how
              installs really go.
            </p>
          </div>
          <figure className="ab-ph">
            <Image src="/about/founder.webp" alt="Speck Hansen, founder of Insero" width={820} height={1131} priority sizes="(min-width: 900px) 480px, 80vw" />
            <figcaption className="ab-tag">
              <strong>Speck Hansen</strong>
              <span>Founder · 25+ years in telecom</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="ab-stats" aria-label="Insero at a glance">
        <ul className="sp-w">
          {STATS.map((s) => (
            <li key={s.s}>
              <b>{s.b}</b>
              <span>{s.s}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="ab-story" aria-labelledby="ab-story-h">
        <div className="sp-w">
          <div className="ab-hdx">
            <span className="sp-eb">OUR STORY</span>
            <h2 id="ab-story-h" className="sp-h2 sp-mt">
              From running a carrier
              <br />
              <em>to working for you.</em>
            </h2>
          </div>
          <ol className="ab-tl">
            {TIMELINE.map((p) => (
              <li key={p.yr} className={p.now ? 'is-now' : undefined}>
                <span className="ab-yr">{p.yr}</span>
                <i aria-hidden="true" />
                <b>{p.t}</b>
                <p>{p.d}</p>
              </li>
            ))}
          </ol>
          <p className="ab-inzo">
            <Link href="/meet-inzo">
              Wondering about the robot? Meet INZO <span aria-hidden="true">→</span>
            </Link>
          </p>
        </div>
      </section>

      <section className="ab-why" aria-labelledby="ab-why-h">
        <div className="sp-w">
          <h2 id="ab-why-h" className="sp-eb">
            WHY INSERO EXISTS
          </h2>
          <p className="ab-big">
            <span>Most businesses buy technology blind: one carrier, one sales rep, no leverage.</span> Insero is the
            other side of the table. Independent, no quota with any single carrier, and paid by the providers. You pay
            your provider for service; you don&apos;t pay us on top of it.
          </p>
          <p className="ab-links">
            <Link href="/how-it-works">
              How it works <span aria-hidden="true">→</span>
            </Link>
            <Link href="/services">
              What we shop <span aria-hidden="true">→</span>
            </Link>
            <Link href="/contact">
              Contact us <span aria-hidden="true">→</span>
            </Link>
          </p>
        </div>
      </section>

      <section className="ab-net" aria-labelledby="ab-net-h">
        <div className="sp-w">
          <div>
            <span className="sp-eb">WHO WORKS YOUR DEAL</span>
            <h2 id="ab-net-h" className="sp-h2 sp-mt">
              Small team.
              <br />
              <em>Big reach.</em>
            </h2>
            <p className="ab-lead">
              You get a team that answers the phone, backed by direct relationships with regional providers and national
              partners that reach {carrierCountLabel} carriers. When a deal needs a specialist, we bring one in.
            </p>
          </div>
          <div className="ab-ng">
            <div className="ab-nb">
              <small>DIRECT RELATIONSHIPS</small>
              <b>Regional providers</b>
              <p>We hold direct agent agreements with these providers.</p>
              <ul className="ab-chs">
                {directCarrierAgreements.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </div>
            <div className="ab-nb">
              <small>NATIONAL REACH</small>
              <b>National partners</b>
              <p>Through them, we can quote {carrierCountLabel} carriers and providers across the US.</p>
              <ul className="ab-chs">
                {technologyServicesDistributors.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </div>
            <div className="ab-nb">
              <small>WHEN IT GETS TECHNICAL</small>
              <b>Carrier specialists</b>
              <p>Enterprise network, contact center, security: we pull in the carrier&apos;s own experts.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="ab-dont" aria-labelledby="ab-dont-h">
        <div className="sp-w">
          <div className="ab-hdx ab-center">
            <span className="sp-eb">WHAT WE DON&apos;T DO</span>
            <h2 id="ab-dont-h" className="sp-h2 sp-mt">
              What we <em>won&apos;t do.</em>
            </h2>
          </div>
          <ul className="ab-dg">
            {DONT.map((d) => (
              <li key={d.t} className="ab-dc">
                <span className="ab-x" aria-hidden="true">
                  <X weight="bold" />
                </span>
                <b>
                  <s>{d.t}</s>
                  <span className="sr-only"> (we don&apos;t)</span>
                </b>
                <p>{d.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {quote && (
        <section className="ab-quote" aria-labelledby="ab-quote-h">
          <div className="sp-w">
            <h2 id="ab-quote-h" className="sp-eb">
              IN A CUSTOMER&apos;S WORDS
            </h2>
            <figure>
              <blockquote>&ldquo;{quote.quote}&rdquo;</blockquote>
              <figcaption>
                {quote.name}
                <span>
                  {quote.title}, {quote.company}
                </span>
              </figcaption>
            </figure>
          </div>
        </section>
      )}

      <CtaFormSection formName="about-cta" />
    </div>
  );
}
