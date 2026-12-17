import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowsClockwise,
  Check,
  CheckCircle,
  Clock,
  CurrencyDollar,
  ListChecks,
  PlusCircle,
  X,
} from '@phosphor-icons/react/dist/ssr';
import { CarrierFaq } from './CarrierFaq';
import { GuidesRow } from '@/components/service-page/GuidesRow';
import { GUIDES } from '@/components/home/LearnBooklets';
import { CtaFormSection } from '@/components/home/CtaFormSection';
import { CarrierPricing } from './CarrierPricing';
import { CarrierSubnav } from './CarrierSubnav';
import { PhoneToggle } from '@/components/ui/PhoneToggle';
import type { CarrierPageConfig } from './types';
import { VOICE_COMPARE } from '@/data/compare-links';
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
const VS_TOP = 4;
/* WEB 115: one decorative icon per "How we price it" point, in order. */
const BAND_ICONS = [ListChecks, CurrencyDollar, ArrowsClockwise] as const;

/** Keeps "SD-WAN" from breaking at its hyphen. */
function NoBreakSdwan({ text }: { text: string }) {
  const parts = text.split('SD-WAN');
  return (
    <>
      {parts.map((part, i) => (
        <span key={i}>
          {i > 0 && <span className="whitespace-nowrap">SD-WAN</span>}
          {part}
        </span>
      ))}
    </>
  );
}

function TwoTone({ title }: { title: [string, string] }) {
  return (
    <>
      {title[0]}
      <br />
      <em>{title[1]}</em>
    </>
  );
}

/** Wraps each acronym listed in `abbr` in an <abbr> with its expansion. */
function WithAbbr({ text, abbr }: { text: string; abbr?: Record<string, string> }) {
  const keys = Object.keys(abbr ?? {});
  if (!abbr || keys.length === 0) return <>{text}</>;
  const re = new RegExp(`(${keys.map((k) => k.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')).join('|')})`);
  return (
    <>
      {text.split(re).map((part, i) =>
        abbr[part] ? (
          <abbr key={i} title={abbr[part]}>
            {part}
          </abbr>
        ) : (
          part
        ),
      )}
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
              Get my {c.ctaName ?? c.name} options<span aria-hidden="true" className="max-[760px]:whitespace-nowrap"> →</span>
            </a>
            <a href="#pricing" className="cp-textlink">
              See the pricing <span aria-hidden="true">↓</span>
            </a>
          </div>
          <p className="cp-note">{c.hero.note}</p>
        </div>
      </section>

      {/* ───── Facts: one card that overlaps the bottom of the hero on desktop.
           Rendered before the in-page menu so the menu doesn't sit between
           the hero and the card. ───── */}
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
            {c.stats.sources ? (
              <>
                {' '}
                Sources:{' '}
                {c.stats.sources.map((s, i) => (
                  <span key={s.url + s.label}>
                    {i > 0 && ' · '}
                    <a href={s.url} target="_blank" rel="noopener noreferrer">
                      {s.label}
                    </a>
                  </span>
                ))}
              </>
            ) : c.stats.sourceUrl && (
              <>
                {' '}
                <a href={c.stats.sourceUrl} target="_blank" rel="noopener noreferrer">
                  Source
                </a>
              </>
            )}
          </p>
          {c.proof && <p className="cp-proof">{c.proof}</p>}
        </div>
      </section>

      <CarrierSubnav items={menu} />

      {/* ───── Pricing ───── */}
      <section id="pricing" className="cp-sec cp-pricing" aria-labelledby="cp-pricing-h">
        <div className="sp-w">
          <div className="sp-c2hd">
            <h2 id="cp-pricing-h" className="sp-h2">
              Every plan.
              <br />
              <em>One page.</em>
            </h2>
            <p className="sp-sub">{c.pricing.sub}</p>
          </div>
          <CarrierPricing pricing={c.pricing} carrier={c.name} />
        </div>
      </section>

      {/* ───── How we price it (navy band, wave edges) ───── */}
      {c.pricing.howWePrice && (
        <section className={`cp-band${c.scene.vignette ? '' : ' no-vignette'}`} aria-labelledby="cp-band-h">
          <svg className="cp-wave cp-wave-top" viewBox="0 0 1440 64" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <path d="M0 64V30C240 2 480 2 720 22s480 42 720 8V64Z" />
          </svg>
          <div className="sp-w cp-band-in">
            <div className="cp-band-tx">
              <h2 id="cp-band-h" className="sp-h2">
                You see the list price.
                <br />
                <em>We find the fit.</em>
              </h2>
              <p className="cp-band-intro">{c.pricing.howWePrice.intro}</p>
              <ul className="cp-band-pts">
                {c.pricing.howWePrice.points.map(({ lead, line }, i) => {
                  const PtIcon = BAND_ICONS[i];
                  return (
                    <li key={lead}>
                      <span className="cp-band-ic" aria-hidden="true">
                        <PtIcon size={22} weight="bold" />
                      </span>
                      <span className="cp-band-pt">
                        <strong>{lead}</strong> <span className="cp-band-pt-ln">{line}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>
              <p className="cp-band-paid">
                {c.pricing.howWePrice.paid.text}{' '}
                <Link href={c.pricing.howWePrice.paid.link.href} className="cp-band-link">
                  {c.pricing.howWePrice.paid.link.label}
                  <span aria-hidden="true">&nbsp;→</span>
                </Link>
              </p>
              <p className="cp-band-also">
                <NoBreakSdwan text={c.pricing.howWePrice.internet.text} />{' '}
                <Link href={c.pricing.howWePrice.internet.link.href} className="cp-band-link">
                  {c.pricing.howWePrice.internet.link.label}
                  <span aria-hidden="true">&nbsp;→</span>
                </Link>
              </p>
              <a href="#get-started" className="cp-btn">
                Let&apos;s Connect<span aria-hidden="true" className="max-[760px]:whitespace-nowrap"> →</span>
              </a>
            </div>
            {c.scene.vignette && (
              <div className="cp-band-pic">
                <Image src={c.scene.vignette} alt="" width={1200} height={900} sizes="(max-width: 900px) 90vw, 560px" />
              </div>
            )}
          </div>
          <svg className="cp-wave cp-wave-bot" viewBox="0 0 1440 64" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <path d="M0 0V34c240 28 480 28 720 8s480-42 720-8V0Z" />
          </svg>
        </section>
      )}

      {/* ───── What's included ───── */}
      <section id="included" className="cp-sec cp-inc" aria-labelledby="cp-inc-h">
        <div className="sp-w">
          <div className="sp-hd2">
            <div>
              <h2 id="cp-inc-h" className="sp-h2">
                <TwoTone title={c.included.title} />
              </h2>
            </div>
            <p className="sp-sub">{c.included.sub}</p>
          </div>
          <div className="cp-split">
            <div className="cp-split-panel is-in" role="group" aria-labelledby="cp-split-in-h">
              {/* Phones (WEB 71d): each panel is a closed drop-down. */}
              <PhoneToggle label="Included in your plan" controls="cp-split-in-body" scope=".cp-split-panel" heading />
              <div className="cp-split-hd" id="cp-split-in-body">
                <h3 id="cp-split-in-h" className="cp-split-h">
                  <CheckCircle weight="fill" aria-hidden="true" />
                  Included in your plan
                </h3>
                <p className="cp-split-sub">{c.included.plan.sub}</p>
              </div>
              <ul className="cp-split-rows">
                {c.included.plan.items.map(({ Icon, name, desc }) => (
                  <li key={name} className="cp-split-row">
                    <span className="cp-split-ic" aria-hidden="true">
                      <Icon weight="duotone" />
                    </span>
                    <div className="cp-split-txt">
                      <p className="cp-split-name">{name}</p>
                      <p className="cp-split-desc">{desc}</p>
                    </div>
                    <Check className="cp-split-tick" weight="bold" aria-hidden="true" />
                  </li>
                ))}
              </ul>
              {c.included.plan.note && (
                <p className="cp-split-note">
                  <Clock weight="fill" aria-hidden="true" />
                  <span>
                    <strong>{c.included.plan.note.title}</strong> {c.included.plan.note.body}
                  </span>
                </p>
              )}
            </div>
            <div className="cp-split-panel is-extra" role="group" aria-labelledby="cp-split-ex-h">
              <PhoneToggle label="Costs extra" controls="cp-split-ex-body" scope=".cp-split-panel" heading />
              <div className="cp-split-hd" id="cp-split-ex-body">
                <h3 id="cp-split-ex-h" className="cp-split-h">
                  <PlusCircle weight="fill" aria-hidden="true" />
                  Costs extra
                </h3>
                <p className="cp-split-sub">Add only what your team will actually use.</p>
              </div>
              <ul className="cp-split-rows">
                {c.included.extra.items.map(({ Icon, name, desc, price, from, unit }) => (
                  <li key={name} className="cp-split-row">
                    <span className="cp-split-ic" aria-hidden="true">
                      <Icon weight="duotone" />
                    </span>
                    <div className="cp-split-txt">
                      <p className="cp-split-name">{name}</p>
                      <p className="cp-split-desc">{desc}</p>
                    </div>
                    <p className={`cp-split-price${/^\$/.test(price) ? '' : ' is-word'}`}>
                      <strong>
                        {from && <small>from </small>}
                        {price}
                      </strong>
                      {/* N-11: dollar figures here are the carrier's list price too. */}
                      <span>{/^\$/.test(price) ? `${unit}, list price` : unit}</span>
                    </p>
                  </li>
                ))}
              </ul>
              {c.included.extra.note && (
                <p className="cp-split-note">
                  <Clock weight="fill" aria-hidden="true" />
                  <span>
                    <strong>{c.included.extra.note.title}</strong> {c.included.extra.note.body}
                  </span>
                </p>
              )}
            </div>
          </div>
          {c.included.trust && (
            <div className="cp-trust">
              <ul className="cp-trust-list">
                {c.included.trust.items.map(({ Icon, text, abbr, source }) => (
                  <li key={text}>
                    <Icon weight="duotone" aria-hidden="true" />
                    <span>
                      <WithAbbr text={text} abbr={abbr} />
                      {source && (
                        <a
                          className="cp-trust-isrc"
                          href={source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Source: ${source.label} (opens in a new tab)`}
                        >
                          source
                        </a>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
              <a
                className="cp-trust-src"
                href={c.included.trust.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Source: ${c.included.trust.sourceLabel} (opens in a new tab)`}
              >
                Source
              </a>
            </div>
          )}
        </div>
      </section>

      {/* ───── Is it right for you? ───── */}
      <section id="fit" className="cp-sec cp-fit" aria-labelledby="cp-fit-h">
        <div className="sp-w">
          <div className="sp-c2hd">
            <h2 id="cp-fit-h" className="sp-h2">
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

      {/* ───── Quote moment (only when the carrier has an approved testimonial) ───── */}
      {c.testimonial && (
        <section className="cp-sec cp-qm" aria-label="What a client says">
          <div className="sp-w">
            <figure className="cp-quote">
              <span className="cp-quote-mark" aria-hidden="true">
                &ldquo;
              </span>
              <div>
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
              </div>
            </figure>
          </div>
        </section>
      )}

      {/* ───── vs ───── */}
      <section id="vs" className="cp-sec cp-vs" aria-labelledby="cp-vs-h">
        <div className="sp-w">
          <h2 id="cp-vs-h" className="sp-h2">
            <TwoTone title={c.vs.title} />
          </h2>
          <p className="cp-vs-sub">{c.vs.sub}</p>
          {/* Phones (under 700px): one stacked card per row, the carrier's own
              column first. The table takes over from 700px. Only one of the
              two is displayed, so assistive tech meets the content once. */}
          {/* Phones (<760px, WEB 71d): the first VS_TOP rows show; the rest
              (.cp-ph-x) open with "See the full comparison". */}
          <ul className="cp-vs-cards" id="cp-vs-rows">
            {c.vs.rows.map((r, i) => (
              <li key={r.label} className={i >= VS_TOP ? 'cp-ph-x' : undefined}>
                <h3>{r.label}</h3>
                <dl>
                  {[r.a, r.b, r.c].slice(0, c.vs.columns.length).map((v, i) => (
                    <div key={c.vs.columns[i]}>
                      <dt>{c.vs.columns[i]}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
          {/* Keyboard-reachable scroller: tabIndex lets keyboard users scroll it. */}
          <div className="cp-vs-scroll" tabIndex={0} role="region" aria-label={`${c.name} comparison`}>
            <table id="cp-vs-table" className={`cp-vs-table${c.vs.columns.length === 3 ? ' is-3' : ''}`}>
              <thead>
                <tr>
                  <td />
                  <th scope="col">{c.vs.columns[0]}</th>
                  <th scope="col">{c.vs.columns[1]}</th>
                  {c.vs.columns[2] && <th scope="col">{c.vs.columns[2]}</th>}
                </tr>
              </thead>
              <tbody>
                {c.vs.rows.map((r, i) => (
                  <tr key={r.label} className={i >= VS_TOP ? 'cp-ph-x' : undefined}>
                    <th scope="row">{r.label}</th>
                    <td>{r.a}</td>
                    <td>{r.b}</td>
                    {c.vs.columns[2] && <td>{r.c}</td>}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {c.vs.rows.length > VS_TOP && (
            <PhoneToggle label="See the full comparison" controls="cp-vs-rows cp-vs-table" className="cp-vs-tg" />
          )}
          <p className="cp-vs-foot">{c.vs.footnote}</p>
          <Link href={c.vs.link.href} className="cp-vs-link">
            {c.vs.link.label}<span aria-hidden="true" className="max-[760px]:whitespace-nowrap"> →</span>
          </Link>
          {c.vs.extraLink && (
            <Link href={c.vs.extraLink.href} className="cp-vs-link cp-vs-link2">
              {c.vs.extraLink.label}<span aria-hidden="true" className="max-[760px]:whitespace-nowrap"> →</span>
            </Link>
          )}
          {/* WEB 107: the three-way comparison page, on every carrier page. */}
          <Link href={VOICE_COMPARE.href} className="cp-vs-link cp-vs-link2">
            {VOICE_COMPARE.label}<span aria-hidden="true" className="max-[760px]:whitespace-nowrap"> →</span>
          </Link>
        </div>
      </section>

      {/* ───── FAQ (emits FAQPage JSON-LD from the same data) ───── */}
      <div id="faq" className="cp-anchor">
        <CarrierFaq
          title={
            <>
              {c.name} <em>questions.</em>
            </>
          }
          faqs={c.faqs}
        />
      </div>

      <GuidesRow cover={cover} links={c.guides.links} />

      <CtaFormSection formName={c.formName} source={c.leadSource} logos={c.formLogos} />

      <p className="cp-tm">{c.trademark}</p>
    </div>
  );
}

export default CarrierPage;
