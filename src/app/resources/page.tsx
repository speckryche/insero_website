import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllArticles } from '@/lib/articles';
import { GuideBooklet, type Guide } from '@/components/home/LearnBooklets';
import { LibraryFilter } from '@/components/learn/LibraryFilter';
import { TOOLS } from '@/data/tools';
import { GUIDE_DOWNLOADS } from '@/data/guides';
import { TOPICS, toLearnCard, topicFor } from '@/data/learn';
import '@/components/service-page/service-page.css';
import '@/components/learn/learn.css';

// Learn hub, built from docs/prototype/learn.html. Cards come from the live
// sources: articles from content/articles/*.mdx (src/lib/articles.ts), tools
// from src/data/tools.ts, downloads from src/data/guides.ts. Article pages
// (/resources/[slug]) are unchanged.

const description =
  'Short, plain-English guides and tools for business internet, Voice, POTS replacement, SD-WAN and more, so you can decide with confidence.';

export const metadata: Metadata = {
  // The layout template appends "| Insero".
  title: 'Learn: Plain-English Guides to Business Internet, Voice & More',
  description,
  alternates: { canonical: 'https://insero.cloud/resources' },
  openGraph: {
    title: 'Learn: Plain-English Guides to Business Internet, Voice & More | Insero',
    description,
    url: 'https://insero.cloud/resources',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Insero - Cloud & Connectivity Consulting' }],
  },
};

const FEATURED_SLUG = 'how-a-telecom-broker-works';
const FAN_SLUGS = ['fiber-vs-cable-business-internet', 'pots-line-replacement-options', 'how-a-telecom-broker-works'];

export default function LearnPage() {
  const cards = getAllArticles().map(toLearnCard);
  const bySlug = (s: string) => cards.find((c) => c.slug === s);
  const featured = bySlug(FEATURED_SLUG);
  const fan = FAN_SLUGS.map(bySlug).filter((c): c is NonNullable<typeof c> => !!c);

  // Only offer topics that have at least one article.
  const present = new Set(cards.map((c) => c.topic));
  const topics = [
    ...TOPICS.filter((t) => present.has(t.slug)),
    ...[...present]
      .filter((s) => !TOPICS.some((t) => t.slug === s))
      .map((s) => {
        const c = cards.find((x) => x.topic === s)!;
        return { slug: s, label: topicFor(c.category).label };
      }),
  ].map(({ slug, label }) => ({ slug, label }));

  const fieldGuide = GUIDE_DOWNLOADS[0];
  const fieldGuideCover: Guide | null = fieldGuide
    ? {
        href: '/guides',
        bg: '#c05a1f',
        r: '-3deg',
        kicker: 'FIELD GUIDE',
        title: fieldGuide.title,
        img: '/home/learn/pots.jpg',
        alt: 'INZO the robot holding an old rotary telephone in one hand and a small modern router in the other',
        blurb: fieldGuide.description,
      }
    : null;

  const stats = [
    { n: cards.length, s: cards.length === 1 ? 'guide' : 'guides' },
    { n: TOOLS.length, s: TOOLS.length === 1 ? 'tool' : 'tools' },
    { n: GUIDE_DOWNLOADS.length, s: GUIDE_DOWNLOADS.length === 1 ? 'field guide' : 'field guides' },
  ];

  return (
    <div className="sp-page lr-page">
      <section className="lr-hero" aria-labelledby="lr-h1">
        <div className="sp-w">
          <div>
            <div className="lr-badge">
              <span className="sp-si" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z" />
                  <path d="M4 19V5M8 7h7M8 11h7" />
                </svg>
              </span>
              <b>Learn</b>
            </div>
            <h1 id="lr-h1">
              Plain-English answers.
              <br />
              <em>No sales pitch.</em>
            </h1>
            <p className="lr-lead">
              Short guides and tools that help you understand your internet, Voice and the rest of your tech, so you can
              decide with confidence.
            </p>
            <ul className="lr-stats">
              {stats.map((s) => (
                <li key={s.s}>
                  <span>{s.n}</span>
                  <small>{s.s}</small>
                </li>
              ))}
            </ul>
          </div>
          <div className="lr-fanw" aria-hidden="true">
            {fan.map((c, i) => (
              <div key={c.slug} className={`lr-fan f${i}`} inert>
                <GuideBooklet g={{ ...c, r: '0deg' }} blurb={false} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {featured && (
        <section className="lr-feat" aria-labelledby="lr-feat-h">
          <div className="sp-w">
            <div className="lr-fc">
              <div className="lr-fc-cover">
                <GuideBooklet g={{ ...featured, r: '-3deg' }} blurb={false} />
              </div>
              <div>
                <span className="sp-eb">START HERE</span>
                <h2 id="lr-feat-h">How a telecom broker actually works, and why it costs you nothing.</h2>
                <p>
                  The honest answer to &ldquo;how do you not charge me?&rdquo;, plus what a broker does that going direct
                  doesn&apos;t. A good first read if you&apos;re new to us.
                </p>
                <Link className="lr-btn" href={featured.href}>
                  Read the guide <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="lr-lib" id="library" aria-labelledby="lr-lib-h">
        <div className="sp-w">
          <div className="lr-ltop">
            <div>
              <span className="sp-eb">THE LIBRARY</span>
              <h2 id="lr-lib-h" className="sp-h2 sp-mt">
                Pick a topic.
              </h2>
            </div>
          </div>
          <LibraryFilter cards={cards} topics={topics} />
        </div>
      </section>

      <section className="lr-tools" id="tools" aria-labelledby="lr-tools-h">
        <div className="sp-w">
          <span className="sp-eb lr-eb-dark">TOOLS</span>
          <h2 id="lr-tools-h" className="sp-h2 sp-mt">
            Run the numbers <em>yourself.</em>
          </h2>
          <ul className="lr-tg2">
            {TOOLS.map((t) => (
              <li key={t.href}>
                <Link className="lr-tc" href={t.href}>
                  <div>
                    <small>{t.kind}</small>
                    <b>{t.title}</b>
                    <p>{t.description}</p>
                    <span className="lr-go">
                      Open the tool <span aria-hidden="true">→</span>
                    </span>
                  </div>
                  {t.icon === 'bandwidth' ? (
                    <svg className="lr-gauge" viewBox="0 0 170 100" aria-hidden="true">
                      <path d="M15 90a70 70 0 0 1 140 0" fill="none" stroke="rgba(255,255,255,.15)" strokeWidth="14" strokeLinecap="round" />
                      <path d="M15 90a70 70 0 0 1 112-56" fill="none" stroke="#5cf774" strokeWidth="14" strokeLinecap="round" />
                      <line x1="85" y1="90" x2="122" y2="48" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
                      <circle cx="85" cy="90" r="8" fill="#fff" />
                    </svg>
                  ) : (
                    <div className="lr-est" aria-hidden="true">
                      Your lines
                      <div>
                        <span>Alarm panel</span>
                        <span>×2</span>
                      </div>
                      <div>
                        <span>Fax</span>
                        <span>×1</span>
                      </div>
                      <div>
                        <span>Elevator</span>
                        <span>×1</span>
                      </div>
                    </div>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {fieldGuide && fieldGuideCover && (
        <section className="lr-gdl" aria-labelledby="lr-gdl-h">
          <div className="sp-w">
            <div className="lr-gdl-cover">
              <GuideBooklet g={fieldGuideCover} blurb={false} />
            </div>
            <div>
              <span className="sp-eb">DOWNLOAD</span>
              <h2 id="lr-gdl-h" className="sp-h2 sp-mt">
                The POTS Replacement
                <br />
                <em>Field Guide.</em>
              </h2>
              <p className="lr-s">{fieldGuide.description}</p>
              <Link className="lr-btn" href="/guides">
                Get the guide <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="lr-ask" aria-labelledby="lr-ask-h">
        <h2 id="lr-ask-h" className="sp-h2">
          Still have <em>questions?</em>
        </h2>
        <p>Ask a real person. Free to you, because the carriers pay us, and there&apos;s no sales pitch.</p>
        <Link className="lr-btn" href="/contact">
          Let&apos;s Connect <span aria-hidden="true">→</span>
        </Link>
      </section>
    </div>
  );
}
