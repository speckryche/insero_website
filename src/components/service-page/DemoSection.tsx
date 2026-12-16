import type { ReactNode } from 'react';
import { SwipeRow } from '@/components/ui/SwipeRow';

/*
 * "Try it." section: heading + sub on one row, an interactive demo (passed
 * as children), then optionally three short cards. Used by SD-WAN, Security
 * and Colocation. Below 760px (WEB 71f) the cards sit in a SwipeRow with a
 * "1 / n" counter; from 760px up they render unchanged.
 */

type Pillar = { k: string; t: string; d: string };

/** `note`: optional callout between the heading and the sub (Colocation's
 *  "Power is the real spec."); the header then stacks in one column. */
type Props = { id: string; title: ReactNode; note?: ReactNode; sub: string; pillars?: Pillar[]; children: ReactNode };

export function DemoSection({ id, title, note, sub, pillars, children }: Props) {
  return (
    <section className="dm-try" aria-labelledby={id}>
      <div className="sp-w">
        <div className={note ? 'dm-hd dm-hd-note' : 'dm-hd'}>
          <h2 id={id} className="sp-h2">
            {title}
          </h2>
          {note && <p className="dm-pwr">{note}</p>}
          <p className="sp-sub">{sub}</p>
        </div>
        {children}
        {pillars && (
          <SwipeRow
            label="How it works"
            className="dm-swipe"
            desktop={
              <div className="dm-steps3">
                {pillars.map((p) => (
                  <PillarCard key={p.k} p={p} />
                ))}
              </div>
            }
          >
            {pillars.map((p) => (
              <PillarCard key={p.k} p={p} />
            ))}
          </SwipeRow>
        )}
      </div>
    </section>
  );
}

function PillarCard({ p }: { p: Pillar }) {
  return (
    <div className="dm-st3">
      <b>{p.k}</b>
      <h3>{p.t}</h3>
      <p>{p.d}</p>
    </div>
  );
}

export default DemoSection;
