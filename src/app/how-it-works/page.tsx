import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Buildings, Check, Handshake } from '@phosphor-icons/react/dist/ssr';
import { BeforeAfter } from '@/components/how-it-works/BeforeAfter';
import { FaqAccordion } from '@/components/home/FaqAccordion';
import { HOW_LONG_QA } from '@/data/faq-shared';
import { GuidesRow } from '@/components/service-page/GuidesRow';
import { GUIDES } from '@/components/home/LearnBooklets';
import { CtaFormSection } from '@/components/home/CtaFormSection';
import { SERVICES } from '@/components/services/services-data';
import '@/components/service-page/service-page.css';
import '@/components/how-it-works/how-it-works.css';

// Built from docs/prototype/how-it-works.html. A company page, so it uses the
// brand green (service-page.css defaults), not a service accent. Header and
// footer come from the root layout; the form is the shared CtaFormSection.
//
// Copy follows business-model/provider-paid.md and sales/process.md in the
// knowledge base: providers pay us; the customer contracts with and is
// supported by the provider; the provider's techs install; we coordinate the
// rollout, escalate when needed and re-shop before renewal.

const description =
  'How Insero works: tell us what you need, we research the providers, line up real quotes and help you pick. Providers pay us, so it costs you nothing.';

export const metadata: Metadata = {
  // The layout template appends "| Insero".
  title: 'How It Works: Tech Sourcing at No Cost to You',
  description,
  openGraph: {
    title: 'How It Works: Tech Sourcing at No Cost to You | Insero',
    description,
    url: 'https://insero.cloud/how-it-works',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Insero - Independent Technology Sourcing' }],
  },
  alternates: {
    canonical: 'https://insero.cloud/how-it-works',
  },
};

const STORY = [
  {
    img: '/how-it-works/step1.webp',
    pos: '35%', // phones: vertical focus of the 4:5 crop (WEB 84c)
    alt: 'A shop owner with his head in his hands, buried in brochures, bills and tangled cables',
    t: "You're stuck",
    d: 'Too many carriers, confusing bills, a contract ending soon.',
  },
  {
    img: '/how-it-works/step2.webp',
    pos: '50%', // phones: vertical focus of the 4:5 crop (WEB 84c)
    alt: 'INZO the robot sorting glowing option cards on a desk',
    t: 'We shop the market',
    d: 'We research the providers that serve you and line up real quotes, side by side.',
  },
  {
    img: '/how-it-works/step3.webp',
    pos: '30%', // phones: vertical focus of the 4:5 crop (WEB 84c)
    alt: 'The shop owner smiling and pointing at an option on a tablet INZO is holding',
    t: 'You pick, with our help',
    d: 'Clear options, honest advice, no pressure.',
  },
  {
    img: '/how-it-works/step4.webp',
    pos: '85%', // phones: vertical focus of the 4:5 crop (WEB 84c)
    alt: 'The shop owner waving from the door of his storefront, a green line running in',
    t: "You're up and running",
    d: "The provider's team installs. We coordinate the rollout, then step in to escalate if you need us.",
  },
];

const YOU = ['Tell us what you have and what you need', 'Pick the option that fits', 'Sign with the provider you choose'];

const WE = [
  'Research the providers that serve your address',
  'Get real quotes and line them up side by side',
  'Look for better pricing and promotions',
  'Give you our honest pick, and why',
  'Review the contract with you',
  "Coordinate the rollout with the provider's install team",
  'Step in to escalate if you need help, and re-shop before renewal',
];

const QA = [
  {
    q: 'Do I sign a contract with Insero?',
    a: 'No. Your contract is directly with the provider you pick. We help you understand it before you sign.',
  },
  HOW_LONG_QA,
  {
    q: "What if I'm still under contract?",
    a: 'Tell us your end date. We can line up the switch for then, or show you what switching early would cost.',
  },
  {
    q: 'Will you push me toward one provider?',
    a: "No. We work with many providers and have no quota with any single carrier, so we recommend what actually fits, and tell you why.",
  },
  {
    q: 'What happens after install?',
    a: "The provider supports your service directly. If you're not getting the help you need, we step in to escalate, and we compare the market again before renewal.",
  },
  {
    q: 'Does this really cost me nothing?',
    a: 'Really. The provider pays us. Your price is never higher than going to them yourself, and we often find better pricing and promotions.',
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: QA.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

// The broker guide, with its full title ("...And Why It Costs You Nothing").
const brokerGuide = GUIDES.find((x) => x.href === '/resources/how-a-telecom-broker-works')!;

export default function HowItWorksPage() {
  return (
    <div className="sp-page hw-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="hw-hero" aria-labelledby="hw-h1">
        {/* F-39: a plain eyebrow, not a button-shaped badge that does nothing. */}
        <span className="sp-eb">HOW IT WORKS</span>
        <h1 id="hw-h1">
          From tangled
          <br />
          <em>to tidy.</em>
        </h1>
        <p className="hw-lead">That&apos;s the whole job. Drag the handle to see the difference.</p>
        <BeforeAfter />
      </section>

      <section className="hw-story" aria-labelledby="hw-story-h">
        <span className="sp-eb">STEP BY STEP</span>
        <h2 id="hw-story-h" className="sp-h2 sp-mt">
          Here&apos;s how <em>it goes.</em>
        </h2>
        <p className="hw-lead">Most people come to us stuck. Here&apos;s what happens next.</p>
        <ol className="hw-caps">
          {STORY.map((s, i) => (
            <li key={s.t}>
              <div className="hw-panel">
                <Image
                  src={s.img}
                  alt={s.alt}
                  width={720}
                  height={1244}
                  sizes="(min-width: 900px) 24vw, (min-width: 600px) 45vw, 90vw"
                  style={{ '--pos': s.pos } as CSSProperties}
                />
              </div>
              <span className="hw-sn" aria-hidden="true">
                {i + 1}
              </span>
              <b>{s.t}</b>
              <p>{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="hw-split" aria-labelledby="hw-split-h">
        <div className="hw-hdx">
          <span className="sp-eb">WHO DOES WHAT</span>
          <h2 id="hw-split-h" className="sp-h2 sp-mt">
            You do a little.
            <br />
            <em>We do the legwork.</em>
          </h2>
        </div>
        <div className="hw-sg">
          <div className="hw-sc hw-you">
            <small>YOU</small>
            <h3>Three things</h3>
            <ul>
              {YOU.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div className="hw-sc hw-we">
            <small>INSERO</small>
            <h3>The legwork</h3>
            <ul>
              {WE.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
        <p className="hw-svcs">
          What we shop:{' '}
          {SERVICES.map((s, i) => (
            <span key={s.key}>
              {i > 0 && ' · '}
              <Link href={s.href}>{s.name.replace(/^Business /, '')}</Link>
            </span>
          ))}
          {' · '}
          <Link href="/services" className="hw-all">
            All services<span aria-hidden="true" className="max-[760px]:whitespace-nowrap"> →</span>
          </Link>
        </p>
      </section>

      {/* WEB 102: #how-we-get-paid is the anchor the home receipt links to; the
          heading keeps #hw-paid-h for older links (FreeToYouBand). */}
      <section id="how-we-get-paid" className="hw-paid" aria-labelledby="hw-paid-h">
        <div className="sp-w">
          <div>
            <span className="sp-eb">FREE TO YOU, BECAUSE THE CARRIERS PAY US</span>
            <h2 id="hw-paid-h" className="sp-h2 sp-mt">
              {/* No-break space: "us." never lands alone on a line (F-38). */}
              The carriers pay&nbsp;us.
              <br />
              <em>You never do.</em>
            </h2>
            <p className="hw-lead">
              You pay your provider for service, the same as going direct. You don&apos;t pay us on top of it.
            </p>
            <p className="hw-note">
              Your price is never higher than going to the provider yourself, and we often find better pricing and
              promotions.
            </p>
          </div>
          <ol className="hw-flow" aria-label="How the money flows">
            <li className="hw-fn">
              <span className="hw-ic" aria-hidden="true">
                <Buildings />
              </span>
              <b>Provider</b>
              <span>Pays us</span>
            </li>
            <li className="hw-fa" aria-hidden="true">
              <i>→</i>
            </li>
            <li className="hw-fn">
              <span className="hw-ic" aria-hidden="true">
                <Handshake />
              </span>
              <b>Insero</b>
              <span>Researches, quotes, advises</span>
            </li>
            <li className="hw-fa" aria-hidden="true">
              <i>→</i>helps
            </li>
            <li className="hw-fn hw-you-n">
              <span className="hw-ic" aria-hidden="true">
                <Check weight="bold" />
              </span>
              <b>You</b>
              <span>Our help: $0 to you</span>
            </li>
          </ol>
        </div>
      </section>

      <FaqAccordion
        qa={QA}
        title={
          <>
            How it works, <span className="text-green-bright">answered.</span>
          </>
        }
        sub="The stuff people usually ask before their first call."
      />
      <GuidesRow cover={brokerGuide} links={[{ href: '/resources/how-a-telecom-broker-works', title: 'How a Telecom Broker Actually Works (And Why It Costs You Nothing)' }]} />
      <CtaFormSection formName="how-it-works-cta" />
    </div>
  );
}
