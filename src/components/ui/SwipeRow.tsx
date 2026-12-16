'use client';

import { Children, useEffect, useRef, useState, type ReactNode } from 'react';
import { CaretLeft, CaretRight } from '@phosphor-icons/react';
import './swipe-row.css';

/**
 * Phone-only swipe row (WEB 71a). Below 760px the children sit in one
 * horizontal scroll-snap row, each card about 82% wide so the next one peeks
 * in. Nothing moves by itself. The row is a focusable, labelled region, so
 * keyboard users can scroll it with the arrow keys, and a small "1 / 3" count
 * follows the scroll. Smooth scrolling only when motion is allowed.
 *
 * From 760px up it renders `desktop` exactly as before (inside a
 * `display: contents` wrapper, so the existing layout is untouched), or
 * nothing at all when no `desktop` is given and the caller keeps its own
 * desktop markup next to it.
 *
 * WEB 88a (Q10): 44px previous/next buttons sit either side of the count, so
 * the row doesn't depend on a swipe alone.
 */
export function SwipeRow({
  label,
  children,
  desktop,
  className = '',
}: {
  /** Accessible name of the scrolling region, e.g. "Plain-English guides". */
  label: string;
  /** One card per child. */
  children: ReactNode;
  /** The existing desktop layout, rendered unchanged from 760px up. */
  desktop?: ReactNode;
  className?: string;
}) {
  const items = Children.toArray(children);
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let raf = 0;
    const read = () => {
      raf = 0;
      const kids = el.children;
      if (kids.length < 2) return;
      const step = (kids[1] as HTMLElement).offsetLeft - (kids[0] as HTMLElement).offsetLeft;
      const atEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - 2;
      setCurrent(atEnd ? kids.length - 1 : Math.max(0, Math.min(kids.length - 1, Math.round(el.scrollLeft / step))));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      el.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const go = (dir: -1 | 1) => {
    const el = track.current;
    const kid = el?.children[Math.max(0, Math.min(items.length - 1, current + dir))] as HTMLElement | undefined;
    if (!el || !kid) return;
    el.scrollTo({ left: kid.offsetLeft - (el.children[0] as HTMLElement).offsetLeft });
  };

  return (
    <>
      {desktop !== undefined && <div className="swr-desk">{desktop}</div>}
      <div className={`swr${className ? ` ${className}` : ''}`}>
        {/* A scrollable region must be focusable and named (axe
            scrollable-region-focusable); arrow keys then scroll it. */}
        <div ref={track} className="swr-track" role="region" aria-label={label} tabIndex={0}>
          {items.map((child, i) => (
            <div key={i} className="swr-item" role="group" aria-label={`${i + 1} of ${items.length}`}>
              {child}
            </div>
          ))}
        </div>
        {items.length > 1 && (
          <div className="swr-nav">
            <button type="button" className="swr-btn" onClick={() => go(-1)} disabled={current === 0} aria-label={`Previous: ${label}`}>
              <CaretLeft weight="bold" aria-hidden="true" />
            </button>
            <p className="swr-count" aria-hidden="true">
              {current + 1} / {items.length}
            </p>
            <button
              type="button"
              className="swr-btn"
              onClick={() => go(1)}
              disabled={current === items.length - 1}
              aria-label={`Next: ${label}`}
            >
              <CaretRight weight="bold" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </>
  );
}

export default SwipeRow;
