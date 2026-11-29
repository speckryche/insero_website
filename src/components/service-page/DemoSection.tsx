import type { ReactNode } from 'react';

/*
 * "Try it." section: heading + sub on one row, an interactive demo (passed
 * as children), then optionally three short cards. Used by SD-WAN, Security
 * and Colocation.
 */

type Pillar = { k: string; t: string; d: string };

type Props = { id: string; title: ReactNode; sub: string; pillars?: Pillar[]; children: ReactNode };

export function DemoSection({ id, title, sub, pillars, children }: Props) {
  return (
    <section className="dm-try" aria-labelledby={id}>
      <div className="sp-w">
        <div className="dm-hd">
          <h2 id={id} className="sp-h2">
            {title}
          </h2>
          <p className="sp-sub">{sub}</p>
        </div>
        {children}
        {pillars && (
          <div className="dm-steps3">
            {pillars.map((p) => (
              <div key={p.k} className="dm-st3">
                <b>{p.k}</b>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default DemoSection;
