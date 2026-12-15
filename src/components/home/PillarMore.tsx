'use client';

import { useState } from 'react';

/**
 * Phones only (<760px, WEB 71b): the "More" toggle on a pillar card. The card
 * shows its scene, headline and "Let's talk" button; the body text, carrier
 * logos and "Explore" link (the `.pc-more` pieces, ids in `controls`) open
 * here. It marks the card with data-more, and home.css hides `.pc-more`
 * below 760px while that attribute is absent. Hidden from 760px up, where
 * every piece always shows.
 */
export function PillarMore({ controls, topic }: { controls: string; topic: string }) {
  const [open, setOpen] = useState(false);
  return (
    <button
      type="button"
      aria-expanded={open}
      aria-controls={controls}
      onClick={(e) => {
        e.currentTarget.closest('article')?.toggleAttribute('data-more', !open);
        setOpen(!open);
      }}
      className="inline-flex min-h-[44px] items-center gap-[6px] rounded-[4px] text-[15px] font-bold text-(--c1) min-[760px]:hidden"
    >
      {open ? 'Less' : 'More'}
      <span className="sr-only"> about {topic}</span>
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={`h-[16px] w-[16px] fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2.5] motion-safe:transition-transform ${open ? 'rotate-180' : ''}`}
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </button>
  );
}

export default PillarMore;
