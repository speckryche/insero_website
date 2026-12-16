import type { ReactNode } from 'react';
import Link from 'next/link';
import { prefetchFor } from '@/components/services/services-data';
import type { Faq } from '@/components/service-page/FaqGrid';
import { PhoneClosedDetails } from '@/components/ui/PhoneClosedDetails';

/*
 * Carrier-page FAQ: one centered column of native <details>, so it works
 * without JavaScript and every answer stays in the HTML. The first question
 * (each page's pricing question) is open by default on desktop; on phones
 * all start closed (WEB 71a). The FAQPage JSON-LD
 * comes from the same data in the same order (every question, full answer),
 * as in FaqGrid, which the service pages keep using.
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

  return (
    <section className="sp-fg cp-faq" aria-labelledby="sp-fg-h">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="sp-w">
        <h2 id="sp-fg-h" className="sp-h2">
          {title}
        </h2>
        <PhoneClosedDetails />
        <div className="cp-faq-cols">
          {faqs.map((f, i) => (
            <details key={f.q} className="cp-faq-item" open={i === 0}>
              <summary>
                <h3>{f.q}</h3>
                <span className="cp-faq-pm" aria-hidden="true" />
              </summary>
              <div className="cp-faq-a">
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

export default CarrierFaq;
