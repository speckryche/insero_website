import Link from 'next/link';
import { GuideBooklet, type Guide } from '@/components/home/LearnBooklets';

/*
 * "Go deeper" (prototype section.lr): one booklet cover (the homepage's
 * GuideBooklet) beside a list of related guide links. Without a cover the
 * links sit alone in a narrower column.
 */

type Props = { cover?: Guide; links: { href: string; title: string }[] };

export function GuidesRow({ cover, links }: Props) {
  return (
    <section className={`sp-lr${cover ? '' : ' no-cover'}`} aria-labelledby="sp-lr-h">
      <div className="sp-w">
        {cover && (
          <div className="sp-lr-cover">
            <GuideBooklet g={cover} blurb={false} />
          </div>
        )}
        <div>
          <span className="sp-eb">GO DEEPER</span>
          <h2 id="sp-lr-h" className="sp-h2 sp-mt">
            Plain-English <em>guides.</em>
          </h2>
          <ul className="sp-links">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>
                  {l.title} <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link className="sp-all" href="/resources">
            Browse all guides <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default GuidesRow;
