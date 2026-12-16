import Link from 'next/link';
import { GuideBooklet, type Guide } from '@/components/home/LearnBooklets';
import { SwipeRow } from '@/components/ui/SwipeRow';
import { guideCover } from '@/lib/guide-cover';

/*
 * "Go deeper" (prototype section.lr): one booklet cover (the homepage's
 * GuideBooklet) beside a list of related guide links. Without a cover the
 * links sit alone in a narrower column.
 *
 * Phones (<760px, WEB 71a): the cover and the link list give way to one
 * SwipeRow of compact covers, one per guide, so the section is a single row
 * instead of a tall cover plus a list. Desktop markup is unchanged.
 */

type Props = { cover?: Guide; links: { href: string; title: string }[] };

/** A cover for each link: the article's own cover, or a plain one for a tool. */
function coverForLink(l: { href: string; title: string }): Guide {
  const slug = l.href.startsWith('/resources/') ? l.href.slice('/resources/'.length) : '';
  if (slug) return guideCover(slug);
  return { href: l.href, bg: '#1f4398', r: '0deg', kicker: 'TOOL', title: l.title, alt: '', blurb: '', pill: 'Insero · tool' };
}

export function GuidesRow({ cover, links }: Props) {
  const cards = [...(cover ? [cover] : []), ...links.map(coverForLink)].filter(
    (g, i, all) => all.findIndex((x) => x.href === g.href) === i,
  );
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
                  {l.title}<span aria-hidden="true" className="max-[760px]:whitespace-nowrap"> →</span>
                </Link>
              </li>
            ))}
          </ul>
          <SwipeRow label="Plain-English guides" className="sp-lr-swipe">
            {cards.map((g) => (
              <GuideBooklet key={g.href} g={g} blurb={false} compact />
            ))}
          </SwipeRow>
          <Link className="sp-all" href="/resources">
            Browse all guides<span aria-hidden="true" className="max-[760px]:whitespace-nowrap"> →</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default GuidesRow;
