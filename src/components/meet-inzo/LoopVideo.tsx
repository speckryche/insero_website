'use client';

import { useEffect, useRef } from 'react';

/**
 * A short, silent, seamless loop for /meet-inzo (idle and wave).
 *
 * - Lazy: preload="none" until it is about one viewport away, then loaded.
 * - Plays only while on screen, pauses when scrolled away.
 * - Never plays under prefers-reduced-motion: the poster stays up.
 * - Decorative (the copy beside it carries the meaning), so it is hidden from
 *   screen readers.
 */
export function LoopVideo({
  name,
  width,
  height,
  className,
}: {
  /** File stem in /public/meet-inzo: {name}.webm, {name}.mp4, {name}-poster.webp. */
  name: string;
  width: number;
  height: number;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let loaded = false;
    let onScreen = false;

    // Safari will not fetch after preload="none" without an explicit load().
    const ensureLoaded = () => {
      if (loaded) return;
      loaded = true;
      v.preload = 'auto';
      v.load();
    };
    const sync = () => {
      if (onScreen && !reduce.matches) {
        ensureLoaded();
        if (v.paused) v.play().catch(() => {});
      } else if (!v.paused) {
        v.pause();
      }
    };

    const near = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !reduce.matches) {
          ensureLoaded();
          near.disconnect();
        }
      },
      { rootMargin: '100% 0px' },
    );
    const io = new IntersectionObserver(
      ([e]) => {
        onScreen = e.isIntersecting;
        sync();
      },
      { threshold: 0.2 },
    );
    near.observe(v);
    io.observe(v);
    reduce.addEventListener('change', sync);
    return () => {
      near.disconnect();
      io.disconnect();
      reduce.removeEventListener('change', sync);
    };
  }, []);

  return (
    <video
      ref={ref}
      className={className}
      width={width}
      height={height}
      muted
      loop
      playsInline
      preload="none"
      poster={`/meet-inzo/${name}-poster.webp`}
      aria-hidden="true"
      tabIndex={-1}
    >
      <source src={`/meet-inzo/${name}.webm`} type="video/webm" />
      <source src={`/meet-inzo/${name}.mp4`} type="video/mp4" />
    </video>
  );
}

export default LoopVideo;
