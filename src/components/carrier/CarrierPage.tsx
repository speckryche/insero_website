import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Check, Clock, X } from '@phosphor-icons/react/dist/ssr';
import { FaqGrid } from '@/components/service-page/FaqGrid';
import { GuidesRow } from '@/components/service-page/GuidesRow';
import { GUIDES } from '@/components/home/LearnBooklets';
import { CtaFormSection } from '@/components/home/CtaFormSection';
import { CarrierPricing } from './CarrierPricing';
import { CarrierSubnav } from './CarrierSubnav';
import type { CarrierPageConfig } from './types';
import '@/components/service-page/service-page.css';
import './carrier.css';

/*
 * Shared carrier landing page (/ringcentral, /zoom and /nextiva),
 * built from the v3 service-page system: same tokens, hero, FAQ grid, guides
 * row and lead form as /services/*. Everything carrier-specific comes from
 * one CarrierPageConfig.
 *
 * Section ids double as the in-page menu's targets.
 */

const SITE = 'https://insero.cloud';

function TwoTone({ title }: { title: [string, string] }) {
  return (
    <>
      {title[0]}
      <br />
      <em>{title[1]}</em>
    </>
  );
}

export function CarrierPage({ config: c }: { config: CarrierPageConfig }) {
  const breadcrumb = [
    { name: 'Home', item: SITE },
    { name: 'Services', item: `${SITE}/services` },
    { name: c.service.name, item: `${SITE}${c.service.href}` },
    { name: c.name, item: c.seo.url },
  ];
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': c.seo.url,
      url: c.seo.url,
      name: c.seo.webPageName,
      description: c.seo.webPageDescription,
      // `about`, not `brand`: the page is about the carrier; it is not a
      // carrier-branded service.
      about: { '@type': 'Brand', name: c.name, sameAs: c.seo.brandSameAs },
      isPartOf: { '@type': 'WebSite', url: SITE, name: 'Insero' },
      publisher: { '@type': 'Organization', name: 'Insero', url: SITE },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumb.map((b, i) => ({ '@type': 'ListItem', position: i + 1, name: b.name, item: b.item })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Independent Business Communications Advisory & Sourcing',
      serviceType: 'Telecom Advisory & Sourcing',
      provider: { '@type': 'Organization', name: 'Insero', url: SITE, description: c.seo.providerDisclaimer },
      description: c.seo.serviceDescription,
      areaServed: 'US',
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Advisory & Sourcing Services',
        itemListElement: [
          'Business Voice sourcing and advisory',
          'Voice AI evaluation and advisory',
          'Contact center sourcing and advisory',
          'Quoting, contract, and rollout coordination',
        ].map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })),
      },
    },
  ];

  const menu = [
    { id: 'pricing', label: 'Pricing' },
    { id: 'included', label: "What's included" },
    { id: 'fit', label: 'Is it right for you?' },
    { id: 'vs', label: c.vs.menu },
    { id: 'faq', label: 'FAQ' },
  ];
  const cover = c.guides.cover ? GUIDES.find((g) => g.href === c.guides.cover) : undefined;

  return (
    <div className="sp-page cp-page">
      {schemas.map((s) => (
        <script key={s['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      {/* ───── Hero ───── */}
      <section
        className={`sp-hero cp-hero${c.scene.wash === 'short' ? ' cp-wash-short' : ''}`}
        aria-labelledby="sp-h1"
        style={c.scene.mobileFocus ? ({ '--mobile-focus': c.scene.mobileFocus } as CSSProperties) : undefined}
      >
        <Image src={c.scene.src} alt={c.scene.alt} fill priority sizes="100vw" className="sp-hero-img" />
        <div className="sp-hero-in">
          <nav aria-label="Breadcrumb" className="sp-crumb">
            <Link href="/services">Services</Link> <span aria-hidden="true">/</span>{' '}
            <Link href={c.service.href}>{c.service.name}</Link> <span aria-hidden="true">/</span> {c.name}
          </nav>
          <div className="cp-chip">
            {/* The carrier's logo, unmodified, inside a chip rather than above the H1. */}
            <Image src={c.logo.src} alt={c.logo.alt} width={c.logo.w} height={c.logo.h} className="cp-chip-logo" />
            <span className="cp-chip-sep" aria-hidden="true" />
            <span>{c.chip}</span>
          </div>
          <h1 id="sp-h1">
            {c.hero.line1}
            <br />
            <em>{c.hero.line2}</em>
          </h1>
          <p className="sp-d">{c.hero.sub}</p>
          <div className="cp-ctas">
            <a href="#get-started" className="cp-btn">
              Let&apos;s Connect <span aria-hidden="true">→</span>
            </a>
            <a href="#pricing" className="cp-textlink">
              See the pricing <span aria-hidden="true">↓</span>
            </a>
          </div>
          <p className="cp-note">{c.hero.note}</p>
        </div>
      </section>

      <CarrierSubnav items={menu} />

      {/* ───── Facts ───── */}
      <section className="cp-facts" aria-label={`${c.name} at a glance`}>
        <div className="sp-w">
          <dl className="cp-facts-row" style={{ '--n': c.stats.items.length } as CSSProperties}>
            {c.stats.items.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
          <p className="cp-facts-note">
            {c.stats.note}
            {c.stats.sourceUrl && (
              <>
                {' '}
                <a href={c.stats.sourceUrl} target="_blank" rel="noopener noreferrer">
                  Source
                </a>
              </>
            )}
          </p>
        </div>
      </section>

      {/* ───── Pricing ───── */}
      <section id="pricing" className="cp-sec cp-pricing" aria-labelledby="cp-pricing-h">
        <div className="sp-w">
          <div className="sp-c2hd">
            <span className="sp-eb">PRICING</span>
            <h2 id="cp-pricing-h" className="sp-h2 sp-mt">
              Every plan.
              <br />
              <em>One page.</em>
            </h2>
            <p className="sp-sub">{c.pricing.sub}</p>
          </div>
          <CarrierPricing pricing={c.pricing} carrier={c.name} />
        </div>
      </section>

      {/* ───── What's included ───── */}
      <section id="included" className="cp-sec cp-inc" aria-labelledby="cp-inc-h">
        <div className="sp-w">
          <div className="sp-hd2">
            <div>
              <span className="sp-eb">WHAT&apos;S INCLUDED</span>
              <h2 id="cp-inc-h" className="sp-h2 sp-mt">
                <TwoTone title={c.included.title} />
              </h2>
            </div>
            <p className="sp-sub">{c.included.sub}</p>
          </div>
          {c.included.groups.map((g) => (
            <div key={g.title} className="cp-inc-group">
              <h3 className="cp-h3">{g.title}</h3>
              <ul className="cp-inc-grid">
                {g.items.map(({ Icon, ...it }) => (
                  <li key={it.name} className="cp-inc-card">
                    <div className="cp-inc-top">
                      <span className="cp-ic" aria-hidden="true">
                        <Icon weight="duotone" />
                      </span>
                      <span className={`cp-tag is-${it.tone ?? 'included'}`}>{it.tag}</span>
                    </div>
                    <p className="cp-inc-name">{it.name}</p>
                    <p className="cp-inc-desc">{it.desc}</p>
                    {it.note && (
                      <p className="cp-inc-note">
                        <Clock weight="fill" aria-hidden="true" /> {it.note}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ───── Is it right for you? ───── */}
      <section id="fit" className="cp-sec cp-fit" aria-labelledby="cp-fit-h">
        <div className="sp-w">
          <div className="sp-c2hd">
            <span className="sp-eb">HONEST FIT</span>
            <h2 id="cp-fit-h" className="sp-h2 sp-mt">
              <TwoTone title={c.fit.title} />
            </h2>
            <p className="sp-sub">{c.fit.sub}</p>
          </div>
          <div className="cp-fit-row">
            <div className="cp-fit-card is-good">
              <p className="cp-fit-h">Good fit if…</p>
              <ul>
                {c.fit.good.map((t) => (
                  <li key={t}>
                    <Check weight="bold" aria-hidden="true" /> {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="cp-fit-card">
              <p className="cp-fit-h">Maybe not if…</p>
              <ul>
                {c.fit.maybeNot.map((t) => (
                  <li key={t}>
                    <X weight="bold" aria-hidden="true" /> {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ───── Why not go direct? ───── */}
      <section className="cp-sec cp-why" aria-labelledby="cp-why-h">
        <div className="sp-w">
          <div className="sp-hd2">
            <div>
              <span className="sp-eb">THE DIFFERENCE</span>
              <h2 id="cp-why-h" className="sp-h2 sp-mt">
                <TwoTone title={c.why.title} />
              </h2>
            </div>
            <p className="sp-sub">{c.why.sub}</p>
          </div>
          <ul className="cp-why-grid">
            {c.why.cards.map(({ Icon, title, desc }) => (
              <li key={title} className="cp-why-card">
                <span className="cp-ic" aria-hidden="true">
                  <Icon weight="duotone" />
                </span>
                <p className="cp-why-t">{title}</p>
                <p className="cp-why-d">{desc}</p>
              </li>
            ))}
          </ul>
          {c.testimonial && (
            <figure className="cp-quote">
              <blockquote>
                <p>{c.testimonial.quote}</p>
              </blockquote>
              <figcaption>
                {c.testimonial.headshot && (
                  <Image src={c.testimonial.headshot} alt="" width={56} height={56} className="cp-quote-img" />
                )}
                <span>
                  <b>{c.testimonial.name}</b>
                  {c.testimonial.title}, {c.testimonial.company}
                </span>
              </figcaption>
            </figure>
          )}
        </div>
      </section>

      {/* ───── vs ───── */}
      <section id="vs" className="cp-sec cp-vs" aria-labelledby="cp-vs-h">
        <div className="sp-w">
          <span className="sp-eb cp-vs-eb">SIDE BY SIDE</span>
          <h2 id="cp-vs-h" className="sp-h2 sp-mt">
            <TwoTone title={c.vs.title} />
          </h2>
          <p className="cp-vs-sub">{c.vs.sub}</p>
          <div className="cp-vs-scroll">
            <table className={`cp-vs-table${c.vs.columns.length === 3 ? ' is-3' : ''}`}>
              <thead>
                <tr>
                  <td />
                  <th scope="col">{c.vs.columns[0]}</th>
                  <th scope="col">{c.vs.columns[1]}</th>
                  {c.vs.columns[2] && <th scope="col">{c.vs.columns[2]}</th>}
                </tr>
              </thead>
              <tbody>
                {c.vs.rows.map((r) => (
                  <tr key={r.label}>
                    <th scope="row">{r.label}</th>
                    <td>{r.a}</td>
                    <td>{r.b}</td>
                    {c.vs.columns[2] && <td>{r.c}</td>}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="cp-vs-foot">{c.vs.footnote}</p>
          <Link href={c.vs.link.href} className="cp-vs-link">
            {c.vs.link.label} <span aria-hidden="true">→</span>
          </Link>
          {c.vs.extraLink && (
            <Link href={c.vs.extraLink.href} className="cp-vs-link cp-vs-link2">
              {c.vs.extraLink.label} <span aria-hidden="true">→</span>
            </Link>
          )}
        </div>
      </section>

      {/* ───── FAQ (emits FAQPage JSON-LD from the same data) ───── */}
      <div id="faq" className="cp-anchor">
        <FaqGrid
          title={
            <>
              {c.name} <em>questions.</em>
            </>
          }
          faqs={c.faqs}
        />
      </div>

      <GuidesRow cover={cover} links={c.guides.links} />

      <CtaFormSection formName={c.formName} source={c.leadSource} />

      <p className="cp-tm">{c.trademark}</p>
    </div>
  );
}

export default CarrierPage;
