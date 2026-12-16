import type { ReactNode } from 'react';
import Link from 'next/link';
import { prefetchFor } from '@/components/services/services-data';

/*
 * Service FAQ as a grid of open cards (prototype section.fg). On phones
 * (<760px, WEB 71a) the same questions show as a closed accordion of native
 * <details> instead (the grid is hidden there, the accordion on desktop). Also emits
 * FAQPage JSON-LD from the same data, so the markup and the schema can't
 * drift apart.
 */

export type Faq = { q: string; a: string; link?: { href: string; label: string } };

export function FaqGrid({ title, faqs }: { title: ReactNode; faqs: Faq[] }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
  return (
    <section className="sp-fg" aria-labelledby="sp-fg-h">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="sp-w">
        <h2 id="sp-fg-h" className="sp-h2">
          {title}
        </h2>
        <div className="sp-fgrid">
          {faqs.map((f) => (
            <div key={f.q} className="sp-fqc">
              <h3>{f.q}</h3>
              <p>{f.a}</p>
              {f.link && (
                <Link href={f.link.href} prefetch={prefetchFor(f.link.href)} className="sp-fq-link">
                  {f.link.label}<span aria-hidden="true" className="max-[760px]:whitespace-nowrap"> →</span>
                </Link>
              )}
            </div>
          ))}
        </div>
        <div className="sp-fqacc">
          {faqs.map((f) => (
            <details key={f.q} className="sp-fqd">
              <summary>
                <h3>{f.q}</h3>
                <span className="sp-fqd-pm" aria-hidden="true" />
              </summary>
              <div className="sp-fqd-a">
                <p>{f.a}</p>
                {f.link && (
                  <Link href={f.link.href} prefetch={prefetchFor(f.link.href)} className="sp-fq-link">
                    {f.link.label}<span aria-hidden="true" className="max-[760px]:whitespace-nowrap"> →</span>
                  </Link>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FaqGrid;
