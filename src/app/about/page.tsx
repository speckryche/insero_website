import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { X } from '@phosphor-icons/react/dist/ssr';
import { CtaFormSection } from '@/components/home/CtaFormSection';
import { carrierCountLabel, carrierLogoGroups } from '@/data/carrier-access';
import { testimonials } from '@/data/testimonials';
import { TributePhoto } from '@/components/about/TributePhoto';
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
  'Insero is built by people who\'ve run a phone company. Independent, no quota with any single carrier, and paid by the providers, not by you.';

export const metadata: Metadata = {
  // The layout template appends "| Insero".
  // A team, not one person (F-28; PRODUCT.md positioning).
  title: "About: Built by people who've run a phone company",
  description,
  openGraph: {
    title: "About: Built by people who've run a phone company | Insero",
    description,
    url: 'https://insero.cloud/about',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Insero - Independent Technology Sourcing' }],
  },
  alternates: {
    canonical: 'https://insero.cloud/about',
  },
  twitter: {
    card: 'summary_large_image',
    title: "About: Built by people who've run a phone company | Insero",
    description,
    images: ['/og-image.png'],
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
  { b: carrierCountLabel, s: 'carriers' },
  { b: '$0', s: 'cost to you' },
  { b: 'Oregon', s: 'We serve the entire US.' },
];

const TIMELINE = [
  // Same facts as the /meet-inzo timeline; keep the two in step.
  { yr: '1996', t: 'It starts with GCW', d: "Speck starts GCW, the company that's now Insero." },
  {
    yr: '2003',
    t: 'infoStructure is acquired',
    d: 'Speck and his business partner acquire infoStructure, a local internet service provider (ISP), and turn it into a competitive local exchange carrier (CLEC), a phone company.',
  },
  { yr: '2013', t: 'infoStructure grows', d: 'infoStructure acquires Rio Communications.' },
  {
    yr: '2023',
    t: 'Sold to Hunter Communications',
    d: 'After 20 years as a carrier, infoStructure is sold to Hunter. GCW becomes Insero.',
  },
  { yr: 'Today', t: 'Insero, all in', d: 'Everything we learned on the carrier side, now working for the customer.', now: true },
];

const DONT = [
  { t: 'No pressure-selling', d: "No urgency tactics. If now isn't the right time, we'll say so." },
  {
    t: 'No pushing whoever pays most',
    d: "We recommend what fits. Compensation differences across carriers aren't big enough to bias the recommendation.",
  },
  {
    t: 'No disappearing after you sign',
    d: 'Your provider supports your service, and we step in to escalate when you need help, and re-shop before renewal.',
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
            {/* F-39: a plain eyebrow, not a button-shaped badge that does nothing. */}
            <span className="sp-eb">ABOUT INSERO</span>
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
              <span>Founder · leads the Insero team</span>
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
          {/* WEB 98: a small card to /meet-inzo (was a plain link). */}
          <div className="ab-inzo">
            <Link className="ab-inzo-card" href="/meet-inzo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="ab-inzo-face"
                src="/meet-inzo/inzo-face-56.webp"
                srcSet="/meet-inzo/inzo-face-56.webp 1x, /meet-inzo/inzo-face-112.webp 2x, /meet-inzo/inzo-face-168.webp 3x"
                width={56}
                height={56}
                alt=""
                loading="lazy"
                decoding="async"
              />
              <span className="ab-inzo-txt">
                <span className="ab-inzo-q">Wondering about the robot?</span>
                <span className="ab-inzo-go">
                  Meet INZO, our mascot<span aria-hidden="true" className="whitespace-nowrap"> →</span>
                </span>
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* WEB 75: in memory of Speck's business partner. Quiet on purpose: no
          animation, no CTA. The only place on the site that names him.
          WEB 85: its own warm band, eyebrow "In memory" + H2 "Jeff Rhoden". */}
      <section className="ab-mem" aria-labelledby="ab-mem-h">
        <div className="sp-w ab-mem-in">
          <TributePhoto />
          <div className="ab-mem-txt">
            <span className="sp-eb ab-mem-eb">IN MEMORY</span>
            <h2 id="ab-mem-h" className="sp-h2 sp-mt">
              Jeff Rhoden
            </h2>
            <p>
              Jeff and I met in kindergarten and stayed friends for life. We started working together in the
              mid-1990s, bought infoStructure together in 2003, and were partners until he passed away in April 2021.
              It wasn&apos;t a perfect partnership, and we had plenty of differences, but that&apos;s what made it work:
              his strengths were my weaknesses, and mine were his. A lot of what Insero is today was built with him.
            </p>
            <p className="ab-mem-sig">— Speck</p>
          </div>
        </div>
      </section>

      <section className="ab-why" aria-labelledby="ab-why-h">
        {/* WEB 85 (layout A): headline left, explanation and links right;
            stacked on phones, heading first. */}
        <div className="sp-w ab-why-in">
          <div>
            <span className="sp-eb ab-why-eb">WHY INSERO EXISTS</span>
            <h2 id="ab-why-h" className="sp-h2 sp-mt">
              Most businesses shop for technology <em>blind.</em>
            </h2>
          </div>
          <div>
            <p className="ab-why-p">
              One carrier, one sales rep, nobody on their side. Insero is the other side of the table: independent, with
              no quota at any single carrier, and paid by the providers. You pay your provider for service; you
              don&apos;t pay us on top of it.
            </p>
            <p className="ab-links">
              <Link href="/how-it-works">
                How it works<span aria-hidden="true" className="max-[760px]:whitespace-nowrap"> →</span>
              </Link>
              <Link href="/services">
                What we shop<span aria-hidden="true" className="max-[760px]:whitespace-nowrap"> →</span>
              </Link>
              <Link href="/contact">
                Contact us<span aria-hidden="true" className="max-[760px]:whitespace-nowrap"> →</span>
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="ab-net" aria-labelledby="ab-net-h">
        <div className="sp-w">
          <div>
            <span className="sp-eb">WHO WE COMPARE FOR YOU</span>
            <h2 id="ab-net-h" className="sp-h2 sp-mt">
              Small team.
              <br />
              <em>Big reach.</em>
            </h2>
            <p className="ab-lead">
              You work with real people, backed by direct relationships with regional providers and national
              partners that reach {carrierCountLabel} carriers. When a deal needs a specialist, we bring one in.
            </p>
          </div>
          <div className="ab-lg">
            {carrierLogoGroups.map((g, gi) => {
              const labelId = `ab-lg-${gi}`;
              const isLast = gi === carrierLogoGroups.length - 1;
              return (
                <div key={g.label} className="ab-lg-group">
                  <p id={labelId} className="ab-lg-label">
                    {g.label}
                  </p>
                  <ul className="ab-lg-grid" aria-labelledby={labelId}>
                    {g.logos.map((l) => (
                      <li key={l.name} className={`ab-lg-tile${l.caption ? ' has-cap' : ''}`}>
                        <Image
                          src={l.src}
                          alt={l.name}
                          width={l.width}
                          height={l.height}
                          sizes="160px"
                          style={{ maxHeight: l.maxH }}
                        />
                        {l.caption && (
                          <span className="ab-lg-cap" aria-hidden="true">
                            {l.caption}
                          </span>
                        )}
                      </li>
                    ))}
                    {isLast && <li className="ab-lg-tile ab-lg-more">And many more</li>}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="ab-dont" aria-labelledby="ab-dont-h">
        <div className="sp-w">
          <div className="ab-hdx ab-center">
            <span className="sp-eb">HOW WE WORK</span>
            <h2 id="ab-dont-h" className="sp-h2 sp-mt">
              What we <em>won&apos;t</em> do.
            </h2>
          </div>
          <ul className="ab-dg">
            {DONT.map((d) => (
              <li key={d.t} className="ab-dc">
                <span className="ab-x" aria-hidden="true">
                  <X weight="bold" />
                </span>
                <h3>{d.t}</h3>
                <p>{d.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {quote && (
        <section className="ab-quote" aria-labelledby="ab-quote-h">
          <div className="sp-w">
            {/* WEB 85: a white card with a green left edge and James's photo. */}
            <figure className="ab-qcard">
              <h2 id="ab-quote-h" className="sp-eb ab-quote-eb">
                IN A CUSTOMER&apos;S WORDS
              </h2>
              <blockquote>&ldquo;{quote.quote}&rdquo;</blockquote>
              <figcaption>
                {quote.headshot && (
                  <Image src={quote.headshot} alt="" width={52} height={52} sizes="52px" className="ab-qph" />
                )}
                <span className="ab-qwho">
                  {quote.name}
                  <span>
                    {quote.title}, {quote.company}
                  </span>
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
