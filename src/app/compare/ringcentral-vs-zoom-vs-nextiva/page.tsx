import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { CurrencyDollar, Headset, VideoCamera } from '@phosphor-icons/react/dist/ssr';
import { CarrierFaq } from '@/components/carrier/CarrierFaq';
import { CtaFormSection } from '@/components/home/CtaFormSection';
import { company } from '@/config/company';
import { VOICE_COMPARE } from '@/data/compare-links';
import {
  compareCarriers,
  compareFaqs,
  compareTrademark,
  likeForLike,
  pricesChecked,
  usd,
  type CompareCarrier,
} from '@/data/voice-compare';
import '@/components/service-page/service-page.css';
import '@/components/carrier/carrier.css';
import './compare.css';

/*
 * RingCentral vs Zoom Phone vs Nextiva (WEB 107), from the approved mockup
 * v4. Every price, plan, uptime / security line and "Good fit" item comes
 * from src/data/voice-compare.ts, which reads the carrier pages' own data.
 * The FAQ reuses the carrier pages' CarrierFaq (FAQPage JSON-LD from the
 * rendered questions) and the lead form is the same CtaFormSection at
 * #get-started that the carrier pages use.
 */

const SITE = 'https://insero.cloud';
const URL = `${SITE}${VOICE_COMPARE.href}`;
const TITLE = 'RingCentral vs Zoom Phone vs Nextiva (2026) | Insero';
const DESCRIPTION =
  "RingCentral, Zoom Phone and Nextiva compared: published team-plan prices, contact center, uptime and security in one place. Then real quotes, at no cost to you.";
const OG = '/og/voice-compare.jpg';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    images: [{ url: OG, width: 1200, height: 630, alt: 'RingCentral vs Zoom Phone vs Nextiva, compared.' }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [OG] },
  alternates: { canonical: URL },
};

const CTA = '#get-started';

function Logo({ c, className }: { c: CompareCarrier; className?: string }) {
  return (
    <Image
      src={c.logo.src}
      alt={`${c.logo.alt} logo`}
      width={c.logo.w}
      height={c.logo.h}
      className={`vc-logo${className ? ` ${className}` : ''}`}
    />
  );
}

const accent = (c: CompareCarrier) => ({ '--c': c.color }) as CSSProperties;

type Row = { label: string; cell: (c: CompareCarrier) => React.ReactNode; fit?: boolean };

const ROWS: Row[] = [
  { label: 'Plans', cell: (c) => c.plans },
  { label: 'Contact center', cell: (c) => c.contactCenter },
  { label: 'Published uptime', cell: (c) => c.uptime.text },
  { label: 'Security & compliance', cell: (c) => c.security.map((s) => s.text).join(' · ') },
  {
    label: 'Good fit for',
    fit: true,
    cell: (c) => (
      <ul className="vc-fit">
        {c.goodFit.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    ),
  },
];

const PICKS = [
  {
    Icon: VideoCamera,
    q: 'Already live in Zoom meetings?',
    a: (
      <>
        Zoom Phone keeps calls and meetings in one app. <b>Worth a look first.</b>
      </>
    ),
  },
  {
    Icon: Headset,
    q: 'Need a contact center now or soon?',
    a: (
      <>
        All three offer one. Compare <b>the contact center plans</b>, not just the phone plans.
      </>
    ),
  },
  {
    Icon: CurrencyDollar,
    q: 'Watching cost per user?',
    a: (
      <>
        Start with <b>what each plan includes</b>. The cheapest plan can miss features you&apos;ll pay to add.
      </>
    ),
  },
];

export default function VoiceComparePage() {
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { name: 'Home', item: SITE },
      { name: 'Services', item: `${SITE}/services` },
      { name: 'Business Voice', item: `${SITE}/services/voice` },
      { name: 'RingCentral vs Zoom Phone vs Nextiva', item: URL },
    ].map((b, i) => ({ '@type': 'ListItem', position: i + 1, ...b })),
  };
  const sources = compareCarriers.flatMap((c) => c.sources);

  return (
    <div className="sp-page cp-page vc-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      {/* ───── Hero: the three carrier scenes side by side ───── */}
      <div className="vc-hero">
        {compareCarriers.map((c) => (
          <div key={c.key} className="vc-scene">
            <Image src={c.scene.src} alt="" fill priority sizes="(max-width: 860px) 100vw, 34vw" className="vc-scene-img" />
            <span className="vc-tag">
              <Logo c={c} />
            </span>
          </div>
        ))}
      </div>

      <section className="vc-intro" aria-labelledby="vc-h1">
        <div className="vc-w">
          <span className="sp-eb vc-eb">BUSINESS VOICE COMPARED</span>
          <h1 id="vc-h1">
            <span className="vc-l1">RingCentral vs Zoom Phone vs Nextiva</span>
            <em>Which fits your business?</em>
          </h1>
          <p>
            Published prices, plans and what&apos;s included, in one place. Then we&apos;ll get real quotes for your
            business. It costs you nothing, because the carriers pay us.
          </p>
          <a href={CTA} className="cp-btn">
            Let&apos;s Connect
          </a>
          <p className="vc-updated">Prices from each provider&apos;s own site · last checked {pricesChecked}</p>
        </div>
      </section>

      {/* ───── Price cards: each provider's entry team plan ───── */}
      <section className="vc-prices" aria-label="Team plan prices">
        <div className="vc-w">
          <div className="vc-pc">
            {compareCarriers.map((c) => (
              <div key={c.key} className="vc-pcard" style={accent(c)}>
                <Logo c={c} />
                <p className="vc-from">Team plan from</p>
                <p className="vc-amt">
                  {usd(c.card.annual)}
                  <small>/user/mo</small>
                </p>
                <p className="vc-plan">
                  {c.card.plan}, billed annually · {usd(c.card.monthly)} month to month
                </p>
                <Link href={`${c.page}#pricing`} className="vc-link">
                  {c.card.linkLabel} <span aria-hidden="true">→</span>
                </Link>
              </div>
            ))}
          </div>
          <p className="vc-src vc-like">{likeForLike}</p>
        </div>
      </section>

      {/* ───── At a glance ───── */}
      <section className="vc-sec vc-glance" aria-labelledby="vc-glance-h">
        <div className="vc-w">
          <div className="vc-head">
            <span className="sp-eb vc-eb">AT A GLANCE</span>
            <h2 id="vc-glance-h" className="sp-h2 sp-mt">
              The three, compared.
            </h2>
            <p>Per user, per month, billed annually. Month-to-month costs more.</p>
          </div>

          <table className="vc-tbl">
            <thead>
              <tr>
                <th scope="col">Compare</th>
                {compareCarriers.map((c) => (
                  <th key={c.key} scope="col" className="vc-col" style={accent(c)}>
                    <Logo c={c} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r.label}>
                  <th scope="row">{r.label}</th>
                  {compareCarriers.map((c) => (
                    <td key={c.key} className={r.fit ? 'is-fit' : undefined}>
                      {r.cell(c)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>

          {/* Phones (<860px): one stacked card per provider instead of the table. */}
          <div className="vc-cards">
            {compareCarriers.map((c) => (
              <div key={c.key} className="vc-mcard" style={accent(c)}>
                <div className="vc-mtop">
                  <Logo c={c} />
                </div>
                <dl>
                  {ROWS.map((r) => (
                    <div key={r.label}>
                      <dt>{r.label}</dt>
                      <dd className={r.fit ? 'is-fit' : undefined}>{r.cell(c)}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>

          <p className="vc-src">
            Sources: each provider&apos;s own pricing and trust pages (
            {sources.map((s, i) => (
              <span key={s.url}>
                {i > 0 && ' · '}
                <a href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              </span>
            ))}
            ). Prices change; your quote is what counts.
          </p>
        </div>
      </section>

      {/* ───── How to choose ───── */}
      <section className="vc-sec vc-shelf" aria-labelledby="vc-pick-h">
        <div className="vc-w">
          <div className="vc-head">
            <span className="sp-eb vc-eb">HOW TO CHOOSE</span>
            <h2 id="vc-pick-h" className="sp-h2 sp-mt">
              Three questions that usually decide it.
            </h2>
          </div>
          <div className="vc-pick">
            {PICKS.map(({ Icon, q, a }) => (
              <div key={q} className="vc-pk">
                <span className="vc-ic" aria-hidden="true">
                  <Icon weight="bold" />
                </span>
                <h3 className="vc-q">{q}</h3>
                <p className="vc-a">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── Not just these three ───── */}
      <svg className="vc-wave vc-wave-in" viewBox="0 0 1440 44" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 44V20C240 0 480 0 720 20s480 20 720 0v24z" />
      </svg>
      <section className="vc-sec vc-navy" aria-labelledby="vc-navy-h">
        <div className="vc-w vc-navy-in">
          <div>
            <span className="sp-eb vc-eb">NOT JUST THESE THREE</span>
            <h2 id="vc-navy-h" className="sp-h2 sp-mt">
              Still not sure? We&apos;ll compare them for you.
            </h2>
            <p>
              We work with 100+ carriers and providers, including these three. Tell us how many users you have and
              what you need, and we&apos;ll get real quotes and help you decide.
            </p>
            <p>
              It costs you nothing, because the carriers pay us. You never pay more than going direct, and we often
              find better pricing and promotions.
            </p>
            <a href={CTA} className="cp-btn vc-navy-btn">
              Let&apos;s Connect
            </a>
          </div>
          <ul>
            <li>Real quotes for your seat count</li>
            <li>Promotions we find along the way</li>
            <li>Help reviewing the contract</li>
            <li>We coordinate the switch with the provider&apos;s team</li>
          </ul>
        </div>
      </section>
      <svg className="vc-wave" viewBox="0 0 1440 44" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0v24c240 20 480 20 720 0s480-20 720 0V0z" />
      </svg>

      {/* ───── FAQ (FAQPage JSON-LD from the same questions) ───── */}
      <div id="faq" className="cp-anchor vc-faq">
        <CarrierFaq
          title={
            <>
              RingCentral vs Zoom vs Nextiva: <em>common questions.</em>
            </>
          }
          faqs={compareFaqs}
        />
        <p className="vc-tm">{compareTrademark}</p>
      </div>

      <CtaFormSection
        formName="voice-compare-cta"
        source="voice-compare-page"
        logos={['ringcentral', 'zoom', 'nextiva']}
        title={
          <>
            Want real quotes
            <br />
            <em className="text-green-text not-italic">instead of list prices?</em>
          </>
        }
        sub={
          <>
            One request. We do the shopping. Or call{' '}
            <a href={company.phoneLink} className="vc-call">
              {company.phoneFormatted}
            </a>
            .
          </>
        }
      />
    </div>
  );
}
