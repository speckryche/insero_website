import Image from 'next/image';
import { testimonials } from '@/data/testimonials';

/*
 * One approved client quote on a service page (WEB 58c, N-16). Read from
 * src/data/testimonials.ts and shown only while `approved` is true there, so
 * the words stay verbatim. Same look as the carrier pages' quote moment.
 */
export function ServiceQuote({ id }: { id: string }) {
  const t = testimonials.find((x) => x.id === id && x.approved);
  if (!t) return null;
  return (
    <section className="sp-qm" aria-label="What a client says">
      <div className="sp-w">
        <figure className="sp-quote">
          <span className="sp-quote-mark" aria-hidden="true">
            &ldquo;
          </span>
          <div>
            <blockquote>
              <p>{t.quote}</p>
            </blockquote>
            <figcaption>
              {t.headshot && <Image src={t.headshot} alt="" width={56} height={56} className="sp-quote-img" />}
              <span>
                <b>{t.name}</b>
                {t.title}, {t.company}
              </span>
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}
