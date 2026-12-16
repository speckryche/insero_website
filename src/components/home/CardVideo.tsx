'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Pillar card island loop. Only the card on top of the sticky stack plays:
 * while on screen, the video pauses once the next card covers more than half
 * of this one, and resumes when it is uncovered. Never plays under
 * prefers-reduced-motion (the poster stays up instead).
 *
 * Lazy (F-30): no poster and preload="none" until the card is within a
 * quarter of a viewport of the screen, so neither the posters (~400 KB) nor
 * the first clip load with the page. The label sits on a wrapper, because
 * role="img" is not allowed on <video>.
 */
export function CardVideo({
  name,
  label,
  pos = 'right center',
}: {
  name: string;
  label: string;
  /** object-position; the scenes put their subject on the right. */
  pos?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  // WEB 65: the poster is the 4K still exported at 2480x1395 (2x the 1240px
  // card) on screens 1100px and wider; smaller screens keep the 1920 one.
  const [poster, setPoster] = useState<string>();

  useEffect(() => {
    const v = ref.current;
    const card = v?.closest('article');
    if (!v || !card) return;
    // The next card, skipping the in-flow jump anchors between cards.
    let next = card.nextElementSibling;
    while (next && next.tagName !== 'ARTICLE') next = next.nextElementSibling;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let onScreen = false;
    let raf = 0;
    let loaded = false;

    // Safari will not fetch after preload="none" without an explicit load().
    const ensureLoaded = () => {
      if (loaded) return;
      loaded = true;
      v.preload = 'auto';
      v.load();
    };
    const nearIo = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          const big = window.matchMedia('(min-width: 1100px)').matches;
          setPoster(`/home/cards-v2/${name}-poster${big ? '-2x' : ''}.webp`);
          if (!reduce.matches) ensureLoaded();
          nearIo.disconnect();
        }
      },
      { rootMargin: '25% 0px' },
    );
    nearIo.observe(v);

    const check = () => {
      raf = 0;
      let covered = 0;
      if (next) {
        const a = card.getBoundingClientRect();
        const b = next.getBoundingClientRect();
        covered = Math.max(0, a.bottom - Math.max(a.top, b.top)) / a.height;
      }
      if (onScreen && covered < 0.5 && !reduce.matches) {
        ensureLoaded();
        if (v.paused) v.play().catch(() => {});
      } else if (!v.paused) {
        v.pause();
      }
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };

    const io = new IntersectionObserver(
      ([e]) => {
        onScreen = e.isIntersecting;
        schedule();
      },
      { threshold: 0.15 },
    );
    io.observe(v);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      io.disconnect();
      nearIo.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(raf);
    };
  }, [name]);

  return (
    <div role="img" aria-label={label} className="absolute inset-0">
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        poster={poster}
        aria-hidden="true"
        style={{ objectPosition: pos }}
        className="absolute inset-0 h-full w-full object-cover"
      >
        {/* WEB 84a: H.264 first (iPhones have no VP9 hardware decode); 960px on phones. */}
        <source src={`/home/cards-v2/${name}-960.mp4`} type="video/mp4" media="(max-width: 600px)" />
        <source src={`/home/cards-v2/${name}.mp4`} type="video/mp4" />
        <source src={`/home/cards-v2/${name}.webm`} type="video/webm" />
      </video>
    </div>
  );
}

export default CardVideo;
