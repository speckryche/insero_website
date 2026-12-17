import type { ReactNode } from 'react';
import Link from 'next/link';

/*
 * Dark band with copy on the left and an "A + B = result" stack on the right
 * (Voice: voice + internet; SD-WAN: two ways in + security). Accent comes
 * from --a-light on the page.
 */

type Card = { icon: ReactNode; t: string; d: string };

type Props = {
  id: string;
  /** Optional since WEB 110 (no page passes one). */
  eyebrow?: string;
  title: ReactNode;
  body: string;
  links: { href: string; label: string }[];
  a: Card;
  b: Card;
  result: Card;
  /** The two symbols between the cards; defaults to + and =. */
  ops?: [string, string];
};

export function PairBand({ id, eyebrow, title, body, links, a, b, result, ops = ['+', '='] }: Props) {
  const card = (c: Card, res = false) => (
    <li className={`sp-pc${res ? ' is-res' : ''}`}>
      <span className="sp-pc-ic" aria-hidden="true">
        {c.icon}
      </span>
      <div>
        <b>{c.t}</b>
        <span>{c.d}</span>
      </div>
    </li>
  );
  return (
    <section className="sp-pb" aria-labelledby={id}>
      <div className="sp-w">
        <div>
          {eyebrow && <span className="sp-eb sp-pb-eb">{eyebrow}</span>}
          <h2 id={id} className={`sp-h2${eyebrow ? ' sp-mt' : ''}`}>
            {title}
          </h2>
          <p>{body}</p>
          <div className="sp-pb-links">
            {links.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}<span aria-hidden="true" className="max-[760px]:whitespace-nowrap"> →</span>
              </Link>
            ))}
          </div>
        </div>
        <ul className="sp-pair" aria-label={`${a.t}, ${b.t}: ${result.t}`}>
          {card(a)}
          <li className="sp-plus" aria-hidden="true">
            {ops[0]}
          </li>
          {card(b)}
          <li className="sp-plus" aria-hidden="true">
            {ops[1]}
          </li>
          {card(result, true)}
        </ul>
      </div>
    </section>
  );
}

export default PairBand;
