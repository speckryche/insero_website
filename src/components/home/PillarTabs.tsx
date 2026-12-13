'use client';

import { useEffect, useState } from 'react';
import type { MouseEvent } from 'react';

/*
 * The one shared tab strip for the pillar stack (WEB 42). It is sticky at the
 * header line (88px) inside a track that ends one card-height above the
 * stack's bottom, so it scrolls away together with the last card.
 *
 * Active tab = the last card whose top has reached its stick point (the card
 * fully covering the one before it). Checked on scroll, throttled to one
 * rect read per frame; state only changes when the active card does.
 * Only rendered at >=900px (hidden below by the parent).
 */

export type PillarTab = { id: string; tab: string; bg: string; ac: string; tx: string };

export function PillarTabs({ tabs, cardTop }: { tabs: PillarTab[]; cardTop: number }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    // Each card is the element right after its in-flow jump anchor.
    const cards = tabs
      .map((t) => document.getElementById(t.id)?.nextElementSibling)
      .filter((el): el is Element => !!el);
    let raf = 0;
    const check = () => {
      raf = 0;
      let i = 0;
      cards.forEach((c, k) => {
        if (c.getBoundingClientRect().top <= cardTop + 1) i = k;
      });
      setActive((prev) => (prev === i ? prev : i));
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(raf);
    };
  }, [tabs, cardTop]);

  // Let the hash jump happen natively, then move focus to the card itself so
  // the next Tab lands in its copy and a screen reader announces its heading.
  const onJump = (id: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const card = document.getElementById(id)?.nextElementSibling as HTMLElement | null;
    requestAnimationFrame(() => card?.focus({ preventScroll: true }));
  };

  const a = tabs[active];
  return (
    <nav
      aria-label="Jump to a service"
      style={{ backgroundColor: `color-mix(in srgb, ${a.bg} 55%, #fff)` }}
      className="pointer-events-auto sticky top-[88px] flex h-[44px] overflow-hidden rounded-t-[28px] shadow-[0_-6px_30px_rgba(20,32,44,.08)] transition-[background-color] duration-300 ease-out motion-reduce:transition-none"
    >
      {tabs.map((t, i) => {
        const on = i === active;
        return (
          <a
            key={t.id}
            href={`#${t.id}`}
            onClick={onJump(t.id)}
            aria-current={on ? 'true' : undefined}
            style={on ? { borderColor: t.ac, color: t.tx } : undefined}
            className={`flex flex-1 shrink-0 items-center justify-center border-b-[3px] px-[14px] text-[13px] font-bold whitespace-nowrap no-underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#14202c] ${
              on ? 'bg-white' : 'border-transparent text-[#4a5866] hover:text-[#14202c]'
            }`}
          >
            {t.tab}
          </a>
        );
      })}
    </nav>
  );
}

export default PillarTabs;
