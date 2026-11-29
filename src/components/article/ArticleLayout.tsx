import type { CSSProperties } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, BookOpenText, Clock } from '@phosphor-icons/react/dist/ssr';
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
import '@/components/service-page/service-page.css';
import './article.css';

/*
 * The new Learn article template. Everything comes from the article's MDX and
 * frontmatter (src/lib/articles.ts) plus the hub's cover and topic data
 * (src/data/learn.ts): no invented dates, bylines or summaries. Rolled out
 * per slug from src/app/resources/[slug]/page.tsx (ARTICLE_TEMPLATE_SLUGS).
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

/** Related reading: same category first, then the most recent others. */
function keepReading(current: Article, limit = 3) {
  const all = getAllArticles();
  const others = all.filter((a) => a.frontmatter.slug !== current.frontmatter.slug);
  const same = others.filter((a) => a.frontmatter.category === current.frontmatter.category);
  const rest = others.filter((a) => a.frontmatter.category !== current.frontmatter.category);
  return [...same, ...rest].slice(0, limit).map((a) => toLearnCard(a, all.indexOf(a)));
}

function formatDate(iso: string) {
  const d = new Date(`${iso}T12:00:00Z`);
  return Number.isNaN(d.getTime())
    ? null
    : d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}

export async function ArticleLayout({ article }: { article: Article }) {
  const { frontmatter, content, readingTime } = article;
  const { slug, title, excerpt, category, date, updated } = frontmatter;

  const headings: Heading[] = [];
  const body = await renderMDX(content, { components: { Callout, Comparison, FAQ }, headings });

  const topic = topicFor(category);
  const cover = coverFor(slug, category);
  const serviceKey = CATEGORY_SERVICE[category];
  const service = serviceKey ? SERVICE_BY_KEY[serviceKey] : null;
  const related = keepReading(article);
  const published = date ? formatDate(date) : null;
  const revised = updated && updated !== date ? formatDate(updated) : null;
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
              <h1 id="ar-h1">{title}</h1>
              {excerpt && <p className="ar-dek">{excerpt}</p>}
              <div className="ar-meta">
                <span>
                  <Clock size={16} weight="bold" aria-hidden="true" /> {readingTime}
                </span>
                {published && (
                  <span>
                    <BookOpenText size={16} weight="bold" aria-hidden="true" />
                    <time dateTime={date}>{published}</time>
                    {revised && (
                      <>
                        {' · updated '}
                        <time dateTime={updated}>{revised}</time>
                      </>
                    )}
                  </span>
                )}
                <span>By Insero</span>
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
              <Link className="ar-svc" href={service.href} style={{ '--c': service.color } as CSSProperties}>
                <span className="ar-svc-k">{service.name.replace(/^Business /, '').toUpperCase()}</span>
                <b>{service.tagline}</b>
                <span className="ar-svc-d">{service.desc}</span>
                <span className="ar-svc-go">
                  See our {service.name.replace(/^Business /, '')} page <ArrowRight size={16} weight="bold" aria-hidden="true" />
                </span>
              </Link>
            ) : (
              <Link className="ar-svc" href="/services" style={{ '--c': '#1fa64a' } as CSSProperties}>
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
