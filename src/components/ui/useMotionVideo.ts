'use client';

import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';

/**
 * A silent looping video that costs nothing until it can actually play (N-13).
 *
 * - Its <source> elements render only once motion is allowed AND the video is
 *   on screen (`srcOn`). Until then it is just its poster: no media request,
 *   so reduced-motion visitors and anyone who never scrolls to it download
 *   no video at all. A video hidden with display:none never intersects, so
 *   it never loads either.
 * - Plays while on screen, pauses when scrolled away, never plays under
 *   prefers-reduced-motion (including when that setting changes mid-visit).
 * - The visitor's pause (`toggle`, wired to MotionToggle) wins over all of
 *   the above (F-26).
 *
 * The caller renders `{srcOn && <source … />}` inside its <video> and does
 * not set autoPlay: playback is started here.
 */
export function useMotionVideo(ref: RefObject<HTMLVideoElement | null>, threshold = 0) {
  const [srcOn, setSrcOn] = useState(false);
  const [paused, setPaused] = useState(false);
  const srcOnRef = useRef(false);
  const pausedRef = useRef(false);
  const onScreen = useRef(false);
  const reduced = useRef(true);

  const sync = useCallback(() => {
    const v = ref.current;
    if (!v) return;
    const canMove = onScreen.current && !reduced.current;
    if (canMove && !srcOnRef.current) {
      srcOnRef.current = true;
      setSrcOn(true); // the effect below loads and starts it once <source> is in the DOM
      return;
    }
    if (canMove && srcOnRef.current && !pausedRef.current) {
      if (v.paused) v.play().catch(() => {});
    } else if (!v.paused) {
      v.pause();
    }
  }, [ref]);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reduced.current = mq.matches;
    const io = new IntersectionObserver(
      ([e]) => {
        onScreen.current = e.isIntersecting;
        sync();
      },
      { threshold },
    );
    io.observe(v);
    const onChange = () => {
      reduced.current = mq.matches;
      sync();
    };
    mq.addEventListener('change', onChange);
    return () => {
      io.disconnect();
      mq.removeEventListener('change', onChange);
    };
  }, [ref, sync, threshold]);

  // Sources just rendered: pick one, then play if nothing has changed since.
  useEffect(() => {
    const v = ref.current;
    if (!srcOn || !v) return;
    v.load();
    if (onScreen.current && !reduced.current && !pausedRef.current) v.play().catch(() => {});
  }, [srcOn, ref]);

  const toggle = useCallback(() => {
    const next = !pausedRef.current;
    pausedRef.current = next;
    setPaused(next);
    sync();
  }, [sync]);

  return { srcOn, paused, toggle };
}
