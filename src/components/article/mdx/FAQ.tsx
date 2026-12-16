'use client';

import { useId, useState } from 'react';
import { Plus } from '@phosphor-icons/react';

/*
 * New-template <FAQ>. Same props and behaviour as components/mdx/ArticleFAQ:
 * one open at a time, every answer always in the HTML (collapsed with
 * `hidden`, so it's indexable but out of the tab order when closed).
 */

export function FAQ({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const id = useId();
  return (
    <div className="ar-faq">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.q} className={`ar-faq-item${isOpen ? ' is-open' : ''}`}>
            <h3>
              <button
                type="button"
                id={`${id}-q${i}`}
                aria-expanded={isOpen}
                aria-controls={`${id}-a${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span>{it.q}</span>
                <Plus size={20} weight="bold" aria-hidden="true" />
              </button>
            </h3>
            <div id={`${id}-a${i}`} role="region" aria-labelledby={`${id}-q${i}`} hidden={!isOpen}>
              <p>{it.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
