import { formatVerifiedDate } from '@/lib/dates';
import type { CSSProperties } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Clock } from '@phosphor-icons/react/dist/ssr';
import type { Article } from '@/lib/articles';
import { getAllArticles } from '@/lib/articles';
import { renderMDX, type Heading } from '@/lib/mdx';
import { GuideBooklet } from '@/components/home/LearnBooklets';
import { CtaFormSection } from '@/components/home/CtaFormSection';
import { SERVICE_BY_KEY, type ServiceKey } from '@/components/services/services-data';
import { coverFor, toLearnCard, topicFor } from '@/data/learn';
import { ArticleToc } from './ArticleToc';
import { CopyLinkButton } from './CopyLinkButton';
import { Callout } from './mdx/Callout';
import { Comparison } from './mdx/Comparison';
import { FAQ } from './mdx/FAQ';
import { GuideDownload } from './mdx/GuideDownload';
import '@/components/service-page/service-page.css';
import './article.css';

/*
 * The new Learn article template. Everything comes from the article's MDX and
 * frontmatter (src/lib/articles.ts) plus the hub's cover and topic data
 * (src/data/learn.ts): no invented bylines or summaries. The page shows the
 * last-updated date (or the publish date) so dated prices read in context
 * (N-31). Used for every article
 * by src/app/resources/[slug]/page.tsx.
 */

// Which service page an article's category points to.
const CATEGORY_SERVICE: Record<string, ServiceKey> = {
  Internet: 'inet',
  Voice: 'voice',
  'POTS Replacement': 'pots',
  'SD-WAN': 'sdwan',
  Security: 'sec',
};

const SITE = 'https://insero.cloud';

// Categories that read on from each other (N-31): POTS and Voice share
// phones, Internet and SD-WAN share connections.
const NEAR: Record<string, string[]> = {
  'POTS Replacement': ['Voice'],
  Voice: ['POTS Replacement'],
  Internet: ['SD-WAN'],
  'SD-WAN': ['Internet'],
};

/** Related reading: same category, then a related topic, then the most recent others. */
function keepReading(current: Article, limit = 3) {
  const all = getAllArticles();
  const cat = current.frontmatter.category;
  const score = (a: Article) => (a.frontmatter.category === cat ? 2 : NEAR[cat]?.includes(a.frontmatter.category) ? 1 : 0);
  const others = all.filter((a) => a.frontmatter.slug !== current.frontmatter.slug);
  // all is newest first and sort is stable, so ties stay newest first.
  return [...others]
    .sort((a, b) => score(b) - score(a))
    .slice(0, limit)
    .map((a) => toLearnCard(a, all.indexOf(a)));
}

export async function ArticleLayout({ article }: { article: Article }) {
  const { frontmatter, content, readingTime } = article;
  const { slug, title, excerpt, category, date, updated } = frontmatter;

  const headings: Heading[] = [];
  const body = await renderMDX(content, { components: { Callout, Comparison, FAQ, GuideDownload }, headings });

  const topic = topicFor(category);
  const cover = coverFor(slug, category);
  const serviceKey = CATEGORY_SERVICE[category];
  const service = serviceKey ? SERVICE_BY_KEY[serviceKey] : null;
  const related = keepReading(article);
  const url = `${SITE}/resources/${slug}`;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description: excerpt,
    image: cover.img ? `${SITE}${cover.img}` : `${SITE}/og-default.png`,
    ...(date ? { datePublished: date, dateModified: updated || date } : {}),
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    articleSection: category,
    publisher: {
      '@type': 'Organization',
      name: 'Insero',
      url: SITE,
      logo: { '@type': 'ImageObject', url: `${SITE}/insero-logo-dark-with-tagline-retina.png` },
    },
  };

  return (
    <div className="sp-page ar-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <article aria-labelledby="ar-h1">
        <header className="ar-hero">
          <div className="ar-hero-w">
            <div className="ar-hero-txt">
              <nav className="ar-crumb" aria-label="Breadcrumb">
                <Link href="/resources">
                  <ArrowLeft size={14} weight="bold" aria-hidden="true" /> Learn
                </Link>
              </nav>
              <Link className="ar-chip" href={`/resources?topic=${topic.slug}`} style={{ '--c': cover.bg } as CSSProperties}>
                {topic.label}
              </Link>
              <h1 id="ar-h1">
                {/* N-31: "SD-WAN" stays on one line. */}
                {title.split(/(SD-WAN)/).map((part, i) =>
                  part === 'SD-WAN' ? (
                    <span key={i} className="whitespace-nowrap">
                      {part}
                    </span>
                  ) : (
                    part
                  ),
                )}
              </h1>
              {excerpt && <p className="ar-dek">{excerpt}</p>}
              <div className="ar-meta">
                <span>
                  <Clock size={16} weight="bold" aria-hidden="true" /> {readingTime}
                </span>
                <span>By Insero</span>
                {(updated || date) && (
                  <span>
                    {updated ? 'Updated' : 'Published'}{' '}
                    <time dateTime={updated || date}>{formatVerifiedDate(updated || date)}</time>
                  </span>
                )}
                <CopyLinkButton />
              </div>
            </div>
            <div className="ar-hero-cover" aria-hidden="true">
              <GuideBooklet
                g={{ href: `/resources/${slug}`, bg: cover.bg, r: '-3deg', kicker: category.toUpperCase(), title, img: cover.img, alt: '', blurb: '' }}
                blurb={false}
                asLink={false}
              />
            </div>
          </div>
        </header>

        <div className="ar-body-w">
          <aside className="ar-side">
            <ArticleToc headings={headings} />
          </aside>
          <div className="ar-body">
            <div className="ar-prose">{body}</div>

            {service ? (
              <Link
                className="ar-svc"
                href={service.href}
                // Green on the card's mint tint: small text takes primary-dark (F-17).
                style={{ '--c': service.color, '--ct': serviceKey === 'inet' ? 'var(--color-primary-dark)' : undefined } as CSSProperties}
              >
                <span className="ar-svc-k">{service.name.replace(/^Business /, '').toUpperCase()}</span>
                <b>{service.tagline}</b>
                <span className="ar-svc-d">{service.desc}</span>
                <span className="ar-svc-go">
                  See our {service.name.replace(/^Business /, '')} page <ArrowRight size={16} weight="bold" aria-hidden="true" />
                </span>
              </Link>
            ) : (
              <Link className="ar-svc" href="/services" style={{ '--c': '#1fa64a', '--ct': 'var(--color-primary-dark)' } as CSSProperties}>
                <span className="ar-svc-k">OUR SERVICES</span>
                <b>Internet, Voice and the rest of your tech.</b>
                <span className="ar-svc-go">
                  See what we shop <ArrowRight size={16} weight="bold" aria-hidden="true" />
                </span>
              </Link>
            )}
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="ar-more" aria-labelledby="ar-more-h">
          <div className="sp-w">
            <div className="ar-more-top">
              <h2 id="ar-more-h" className="sp-h2">
                Keep <em>reading.</em>
              </h2>
              <Link href="/resources" className="ar-more-all">
                All guides <ArrowRight size={16} weight="bold" aria-hidden="true" />
              </Link>
            </div>
            <ul className="ar-more-g">
              {related.map((c) => (
                <li key={c.slug}>
                  <GuideBooklet g={c} blurb={false} meta={c.readingTime} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaFormSection formName="learn-article" />
    </div>
  );
}

export default ArticleLayout;
