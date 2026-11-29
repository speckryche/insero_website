import type { CSSProperties, ReactNode } from 'react';
import Image from 'next/image';

/*
 * Row of image cards hung off a coloured track line (Internet's "Three ways
 * to get connected", Voice's "However your team works"). Each card can take
 * its own colour; otherwise it uses the page accent (--a).
 */

export type Way = {
  title: string;
  lead: string;
  body: string;
  inc: string;
  img: string;
  /** Intrinsic image size, for next/image. */
  w: number;
  h: number;
  c?: string;
};

type Props = {
  id: string;
  title: ReactNode;
  sub: string;
  ways: Way[];
  /** CSS gradient for the track line. */
  track: string;
};

export function WaysTrack({ id, title, sub, ways, track }: Props) {
  const cols = ways.length;
  return (
    <section className="sp-ways" aria-labelledby={id}>
      <div className="sp-w">
        <div className="sp-hd2">
          <h2 id={id} className="sp-h2">
            {title}
          </h2>
          <p className="sp-sub">{sub}</p>
        </div>
        <div className="sp-track" data-cols={cols} style={{ '--track': track } as CSSProperties}>
          {ways.map((w) => (
            <article key={w.title} className="sp-way" style={w.c ? ({ '--c': w.c } as CSSProperties) : undefined}>
              <div className="sp-wimg">
                <Image src={w.img} alt="" width={w.w} height={w.h} sizes={`(min-width: 1000px) ${Math.round(100 / cols)}vw, (min-width: 900px) 50vw, 100vw`} />
              </div>
              <div className="sp-wtx">
                <h3>{w.title}</h3>
                <p className="sp-wl">{w.lead}</p>
                <p>{w.body}</p>
                <p className="sp-inc">
                  <span>INCLUDES</span>
                  {w.inc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WaysTrack;
