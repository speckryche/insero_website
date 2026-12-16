'use client';

/*
 * WEB 88a (Q5): on phones the tools' results sit far below the inputs, so a
 * small pill under the header keeps the live estimate in view while the inputs
 * are being changed. It shows once the tool is scrolled into, hides while the
 * full result is on screen (or the tool is behind), and a tap jumps to the
 * result. Phones only (tools.css); desktop never shows it.
 */

import { useEffect, useState, type RefObject } from 'react';

export function EstimateBar({
  text,
  tool,
  result,
}: {
  /** e.g. "Your estimate: $220/mo" */
  text: string;
  tool: RefObject<HTMLElement | null>;
  result: RefObject<HTMLElement | null>;
}) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = tool.current;
    const r = result.current;
    if (!t || !r) return;
    let resultOn = false;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const head = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 68;
      const box = t.getBoundingClientRect();
      setShow(!resultOn && box.top < head && box.bottom > head + 120);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    const io = new IntersectionObserver(([e]) => {
      resultOn = e.isIntersecting;
      onScroll();
    });
    io.observe(r);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    frame = requestAnimationFrame(measure);
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [tool, result]);

  const jump = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    result.current?.scrollIntoView({ behavior: reduce ? 'instant' : 'smooth', block: 'start' });
  };

  return (
    <button type="button" className="tl-est" data-show={show ? '' : undefined} inert={!show} onClick={jump}>
      <span>{text}</span>
      <span className="sr-only">. Show the full result.</span>
      <span aria-hidden="true">↓</span>
    </button>
  );
}
