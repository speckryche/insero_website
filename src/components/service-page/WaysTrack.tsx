import type { CSSProperties, ReactNode } from 'react';
import Image from 'next/image';
import { SwipeRow } from '@/components/ui/SwipeRow';

/*
 * Row of image cards hung off a coloured track line (Internet's "Three ways
 * to get connected", Voice's "However your team works"). Each card can take
 * its own colour; otherwise it uses the page accent (--a). Below 760px
 * (WEB 71c) the same cards sit in a SwipeRow, one at a time, without the
 * track line; from 760px up the row renders unchanged.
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
        <SwipeRow
          label={`${ways.length} options`}
          className="sp-ways-swipe"
          desktop={
            <div className="sp-track" data-cols={cols} style={{ '--track': track } as CSSProperties}>
              {ways.map((w) => (
                <WayCard
                  key={w.title}
                  w={w}
                  sizes={`(min-width: 1000px) ${Math.round(100 / cols)}vw, (min-width: 900px) 50vw, 100vw`}
                />
              ))}
            </div>
          }
        >
          {ways.map((w) => (
            <WayCard key={w.title} w={w} sizes="82vw" />
          ))}
        </SwipeRow>
      </div>
    </section>
  );
}

function WayCard({ w, sizes }: { w: Way; sizes: string }) {
  return (
    <article className="sp-way" style={w.c ? ({ '--c': w.c } as CSSProperties) : undefined}>
      <div className="sp-wimg">
        <Image src={w.img} alt="" width={w.w} height={w.h} sizes={sizes} />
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
  );
}

export default WaysTrack;
