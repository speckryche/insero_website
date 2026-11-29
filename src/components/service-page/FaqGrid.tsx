import type { ReactNode } from 'react';

/*
 * Service FAQ as a grid of open cards (prototype section.fg). Also emits
 * FAQPage JSON-LD from the same data, so the markup and the schema can't
 * drift apart.
 */

export type Faq = { q: string; a: string };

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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FaqGrid;
