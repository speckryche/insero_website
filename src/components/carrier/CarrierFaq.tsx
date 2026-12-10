import type { ReactNode } from 'react';
import Link from 'next/link';
import { prefetchFor } from '@/components/services/services-data';
import type { Faq } from '@/components/service-page/FaqGrid';

/*
 * Carrier-page FAQ: a two-column accordion built on native <details>, so it
 * works without JavaScript and every answer stays in the HTML. The FAQPage
 * JSON-LD comes from the same data (every question, full answer), as in
 * FaqGrid, which the service pages keep using.
 *
 * The list is split into two independent columns (1st, 3rd, 5th… left;
 * 2nd, 4th… right) so opening one item never stretches its neighbour.
 */

export function CarrierFaq({ title, faqs }: { title: ReactNode; faqs: Faq[] }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
  const columns = [faqs.filter((_, i) => i % 2 === 0), faqs.filter((_, i) => i % 2 === 1)];

  return (
    <section className="sp-fg cp-faq" aria-labelledby="sp-fg-h">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="sp-w">
        <h2 id="sp-fg-h" className="sp-h2">
          {title}
        </h2>
        <div className="cp-faq-cols">
          {columns.map((col, c) => (
            <div key={c} className="cp-faq-col">
              {col.map((f) => (
                <details key={f.q} className="cp-faq-item" open={f === faqs[0]}>
                  <summary>
                    <h3>{f.q}</h3>
                    <span className="cp-faq-pm" aria-hidden="true" />
                  </summary>
                  <div className="cp-faq-a">
                    <p>{f.a}</p>
                    {f.link && (
                      <Link href={f.link.href} prefetch={prefetchFor(f.link.href)} className="sp-fq-link">
                        {f.link.label} <span aria-hidden="true">→</span>
                      </Link>
                    )}
                  </div>
                </details>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CarrierFaq;
