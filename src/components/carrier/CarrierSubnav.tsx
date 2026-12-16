'use client';

import { useEffect, useRef, useState } from 'react';

/*
 * In-page menu that sits right under the hero and sticks under the site
 * header once the hero scrolls away. Highlights the section in view. On
 * narrow screens the links become one horizontal scroll row, and the active
 * link is kept scrolled into view.
 *
 * WEB 84c (P-16): on small phones (≤760px wide and ≤700px tall) the pinned
 * bar slides away under the header while you scroll down and comes back as
 * soon as you scroll up, so it doesn't eat a short screen. Keyboard focus
 * inside it always shows it (CSS :focus-within). The header doesn't change.
 */

type Item = { id: string; label: string };

// WEB 87a (M-06): any touch screen up to 700px tall, so landscape phones
// (wider than 760px) hide it too. The width rule stays as the fallback.
const SMALL = '(max-width: 760px) and (max-height: 700px), (pointer: coarse) and (max-height: 700px)';

export function CarrierSubnav({ items }: { items: Item[] }) {
  const [active, setActive] = useState<string | null>(null);
  const [stuck, setStuck] = useState(false);
  const [away, setAway] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  // Shadow once the bar is pinned: the sentinel just above it leaves the
  // viewport top (under the header) at the same moment.
  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 68;
    const io = new IntersectionObserver(([e]) => setStuck(!e.isIntersecting && e.boundingClientRect.top < header + 1), {
      rootMargin: `-${header + 1}px 0px 0px 0px`,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // P-16: hide on scroll down, show on scroll up (small phones only). A few
  // pixels of slack so a jittery finger doesn't flicker it.
  useEffect(() => {
    const mq = window.matchMedia(SMALL);
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (!mq.matches) {
        setAway(false);
      } else if (y > lastY + 8) {
        setAway(true);
      } else if (y < lastY - 8) {
        setAway(false);
      } else {
        return;
      }
      lastY = y;
    };
    const onChange = () => {
      if (!mq.matches) setAway(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    mq.addEventListener('change', onChange);
    return () => {
      window.removeEventListener('scroll', onScroll);
      mq.removeEventListener('change', onChange);
    };
  }, []);

  // Current section: the last one whose top has passed a line a little below
  // the pinned bar. Scroll-driven rather than an IntersectionObserver so tall
  // sections (pricing) stay highlighted the whole way through.
  useEffect(() => {
    const ids = items.map((i) => i.id);
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = (navRef.current?.getBoundingClientRect().bottom ?? 120) + 40;
      let current: string | null = null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      // Past the last section's end (guides, form): nothing is current.
      const last = document.getElementById(ids[ids.length - 1]);
      if (last && last.getBoundingClientRect().bottom < line) current = null;
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [items]);

  // Keep the active link visible in the mobile scroll row.
  useEffect(() => {
    const link = active ? linkRefs.current[active] : null;
    const row = link?.parentElement?.parentElement;
    if (!link || !row || row.scrollWidth <= row.clientWidth) return;
    row.scrollTo({ left: link.offsetLeft - 16, behavior: 'smooth' });
  }, [active]);

  return (
    <>
      <div ref={sentinelRef} aria-hidden="true" className="cp-sub-sentinel" />
      <nav ref={navRef} aria-label="On this page" className={`cp-sub${stuck ? ' is-stuck' : ''}${stuck && away ? ' is-away' : ''}`}>
        <div className="cp-sub-in">
          <ul className="cp-sub-links">
            {items.map((i) => (
              <li key={i.id}>
                <a
                  ref={(n) => {
                    linkRefs.current[i.id] = n;
                  }}
                  href={`#${i.id}`}
                  aria-current={active === i.id ? 'location' : undefined}
                  className={active === i.id ? 'is-on' : undefined}
                >
                  {i.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#get-started" className="cp-sub-cta">
            Let&apos;s Connect
          </a>
        </div>
      </nav>
    </>
  );
}

export default CarrierSubnav;
