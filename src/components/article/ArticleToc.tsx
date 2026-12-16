'use client';

import { useEffect, useRef, useState } from 'react';
import { CaretDown, ListBullets } from '@phosphor-icons/react';
import type { Heading } from '@/lib/mdx';

/*
 * "On this page": the article's h2s. Desktop shows it as a sticky list with
 * the section you're reading marked (aria-current="location"); below 1000px
 * it's a <details> toggle that closes after you pick a section. Plain links,
 * so keyboard and screen readers get normal link behaviour, and the browser
 * handles the jump (smooth unless reduced motion, per globals.css).
 */

export function ArticleToc({ headings }: { headings: Heading[] }) {
  const [active, setActive] = useState<string | null>(headings[0]?.id ?? null);
  const details = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const els = headings.map((h) => document.getElementById(h.id)).filter((e): e is HTMLElement => !!e);
    if (!els.length) return;
    // The active section is the last heading that has scrolled above a line
    // a third of the way down the viewport.
    const pick = () => {
      const line = window.innerHeight / 3;
      let current = els[0].id;
      for (const el of els) {
        if (el.getBoundingClientRect().top <= line) current = el.id;
      }
      setActive(current);
    };
    let raf = 0;
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(() => {
        raf = 0;
        pick();
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [headings]);

  if (!headings.length) return null;

  const list = (
    <ol>
      {headings.map((h) => (
        <li key={h.id}>
          <a
            href={`#${h.id}`}
            aria-current={active === h.id ? 'location' : undefined}
            className={active === h.id ? 'is-on' : undefined}
            onClick={() => {
              if (details.current) details.current.open = false;
            }}
          >
            {h.text}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <nav className="ar-toc" aria-label="On this page">
      <div className="ar-toc-desk">
        <p className="ar-toc-h">
          <ListBullets size={16} weight="bold" aria-hidden="true" /> On this page
        </p>
        {list}
      </div>
      <details className="ar-toc-mob" ref={details}>
        <summary>
          <ListBullets size={18} weight="bold" aria-hidden="true" /> On this page
          <CaretDown size={16} weight="bold" aria-hidden="true" className="ar-toc-caret" />
        </summary>
        {list}
      </details>
    </nav>
  );
}

export default ArticleToc;
