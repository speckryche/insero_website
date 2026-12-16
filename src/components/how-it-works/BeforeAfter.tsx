'use client';

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from 'react';
import Image from 'next/image';
import { CaretLeft, CaretRight } from '@phosphor-icons/react';

/*
 * "From tangled to tidy" before/after slider (prototype .cmpw).
 *
 * - Mouse and touch: pointer events on the picture. Pressing anywhere moves
 *   the divider there; dragging follows the finger. `touch-action: pan-y`
 *   (in CSS) lets a vertical swipe still scroll the page, while a sideways
 *   drag moves the slider instead of the page.
 * - Keyboard and screen readers: a real <input type="range"> (role slider,
 *   labelled, arrow keys / Home / End / Page keys) sits over the handle,
 *   visually hidden, with the handle showing its focus ring.
 * - On first view it sweeps once to show it moves, unless the user has
 *   prefers-reduced-motion or has already touched it.
 *
 * `scrubber` (/meet-inzo, WEB 62) makes it a time scrubber: the handle's
 * position is the year, so far left shows only the before picture (SMZN,
 * 2003) and far right only the after (INZO, 2026). The before picture sits to
 * the RIGHT of the handle, and the two labels move to a small scale under
 * the picture. Left arrow = toward the before year.
 *
 * Every prop is optional and defaults to the /how-it-works values, so that
 * page renders exactly as before; /meet-inzo passes its SMZN/INZO pair.
 * Names are plain strings (not a valuetext function) so a server page can
 * pass them.
 */

type BeforeAfterProps = {
  beforeSrc?: string;
  afterSrc?: string;
  beforeAlt?: string;
  afterAlt?: string;
  /** Visible corner labels. */
  beforeLabel?: string;
  afterLabel?: string;
  /** Slider label for screen readers. */
  ariaLabel?: string;
  /** Used in the spoken value: "40% showing {beforeName}, 60% showing {afterName}". */
  beforeName?: string;
  afterName?: string;
  /** Extra class on the wrapper (e.g. a different aspect ratio). */
  className?: string;
  sizes?: string;
  /** Load the images eagerly. True for the above-the-fold /how-it-works hero. */
  priority?: boolean;
  /** Time-scrubber mode (see above). */
  scrubber?: boolean;
};

const clamp = (v: number) => Math.max(0, Math.min(100, v));

export function BeforeAfter({
  beforeSrc = '/how-it-works/before.webp',
  afterSrc = '/how-it-works/after.webp',
  beforeAlt = 'Before: a storefront buried in tangled cables, with bills blowing down the street',
  afterAlt = 'After: the same storefront on a sunny day, with tidy connections',
  beforeLabel = 'Before',
  afterLabel = 'With Insero',
  ariaLabel = 'Before and after comparison',
  beforeName = 'before',
  afterName = 'with Insero',
  className,
  sizes = '(min-width: 1360px) 1300px, 94vw',
  priority = true,
  scrubber = false,
}: BeforeAfterProps = {}) {
  const wrap = useRef<HTMLDivElement>(null);
  const [x, setX] = useState(50);
  const [used, setUsed] = useState(false);
  const usedRef = useRef(false);
  const dragging = useRef(false);

  const markUsed = () => {
    usedRef.current = true;
    setUsed(true);
  };

  const fromClient = useCallback((clientX: number) => {
    const el = wrap.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setX(clamp(((clientX - r.left) / r.width) * 100));
  }, []);

  const onDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    markUsed();
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    fromClient(e.clientX);
  };
  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (dragging.current) fromClient(e.clientX);
  };
  const onUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    dragging.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
  };

  // One demo sweep (50 → 22 → 78 → 50) the first time it's half on screen.
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    let raf = 0;
    let timer = 0;
    const sweep = () => {
      const pts = [50, 22, 78, 50];
      const t0 = performance.now();
      const D = 2600;
      const f = (t: number) => {
        if (usedRef.current) return;
        const p = Math.min(1, (t - t0) / D);
        const seg = p * 3;
        const i = Math.min(2, Math.floor(seg));
        const k = seg - i;
        const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        setX(pts[i] + (pts[i + 1] - pts[i]) * e);
        if (p < 1) raf = requestAnimationFrame(f);
      };
      raf = requestAnimationFrame(f);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          timer = window.setTimeout(sweep, 500);
          io.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, []);

  const pct = Math.round(x);
  // .hw-bf is drawn left of the handle and .hw-af right of it. A scrubber
  // swaps the pictures so the before one shrinks as the handle moves right.
  const left = scrubber
    ? { src: afterSrc, alt: afterAlt }
    : { src: beforeSrc, alt: beforeAlt };
  const right = scrubber
    ? { src: beforeSrc, alt: beforeAlt }
    : { src: afterSrc, alt: afterAlt };
  const valueText = scrubber
    ? `${100 - pct}% showing ${beforeName}, ${pct}% showing ${afterName}`
    : `${pct}% showing ${beforeName}, ${100 - pct}% showing ${afterName}`;

  const slider = (
    <div
      ref={wrap}
      className={`hw-cmp${used ? ' is-used' : ''}${className ? ` ${className}` : ''}`}
      style={{ '--x': `${x}%` } as CSSProperties}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
    >
      <Image
        className="hw-bf"
        src={left.src}
        alt={left.alt}
        fill
        priority={priority}
        sizes={sizes}
        draggable={false}
      />
      <Image
        className="hw-af"
        src={right.src}
        alt={right.alt}
        fill
        priority={priority}
        sizes={sizes}
        draggable={false}
      />
      {!scrubber && (
        <>
          <span className="hw-tag hw-tag-l" aria-hidden="true">
            {beforeLabel}
          </span>
          <span className="hw-tag hw-tag-r" aria-hidden="true">
            {afterLabel}
          </span>
        </>
      )}
      <div className="hw-hand" aria-hidden="true">
        <i>
          <CaretLeft size={18} weight="bold" />
          <CaretRight size={18} weight="bold" />
        </i>
        <em className="hw-drag">Drag me</em>
      </div>
      <input
        type="range"
        className="hw-range"
        min={0}
        max={100}
        step={1}
        value={pct}
        aria-label={ariaLabel}
        aria-valuetext={valueText}
        onChange={(e) => {
          markUsed();
          setX(Number(e.target.value));
        }}
        onPointerDown={(e) => e.stopPropagation()}
      />
    </div>
  );

  if (!scrubber) return slider;
  return (
    <div className="hw-scrub">
      {slider}
      <div className="hw-scale" aria-hidden="true">
        <span>{beforeLabel}</span>
        <span>{afterLabel}</span>
      </div>
    </div>
  );
}

export default BeforeAfter;
