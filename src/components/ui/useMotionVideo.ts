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
 * - `gate` (WEB 84a): the caller's own "not yet". While it is false the
 *   sources still attach on screen, so the clip is buffered, but it does not
 *   play. The final scene holds its loop this way until the main clip hands
 *   over. Callers that leave it out get the behaviour above.
 *
 * The caller renders `{srcOn && <source … />}` inside its <video>. Playback
 * is started here; a caller may also set autoPlay (WEB 81: the hero loops
 * do, for iOS), since a play nobody wanted is paused again below.
 */

/** play(), with any rejection caught and ignored. */
function tryPlay(v: HTMLVideoElement) {
  v.play().catch(() => {});
}

export function useMotionVideo(ref: RefObject<HTMLVideoElement | null>, threshold = 0, gate = true) {
  const [srcOn, setSrcOn] = useState(false);
  const [paused, setPaused] = useState(false);
  const srcOnRef = useRef(false);
  const pausedRef = useRef(false);
  const onScreen = useRef(false);
  const reduced = useRef(true);
  const gateRef = useRef(gate);

  const sync = useCallback(() => {
    const v = ref.current;
    if (!v) return;
    const canMove = onScreen.current && !reduced.current;
    if (canMove && !srcOnRef.current) {
      srcOnRef.current = true;
      setSrcOn(true); // the effect below loads and starts it once <source> is in the DOM
      return;
    }
    if (canMove && gateRef.current && srcOnRef.current && !pausedRef.current) {
      if (v.paused) tryPlay(v);
    } else if (!v.paused) {
      v.pause();
    }
  }, [ref]);

  // The caller's gate opened or closed: play or hold accordingly. Sources are
  // the IntersectionObserver's job, so this only plays or pauses.
  useEffect(() => {
    gateRef.current = gate;
    const v = ref.current;
    if (!v || !srcOnRef.current) return;
    if (gate && onScreen.current && !reduced.current && !pausedRef.current) {
      if (v.paused) tryPlay(v);
    } else if (!v.paused) {
      v.pause();
    }
  }, [gate, ref]);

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

  // WEB 81 (iOS loop): keep it looping. The native loop attribute does the
  // work everywhere; this is the safety net for when iOS Safari pauses or
  // stalls at the loop point (a seek back to frame 0 that fires waiting) and
  // nothing else would call play() again until the visitor scrolled.
  // - ended (loop not honoured): rewind and play.
  // - pause we did not ask for (not the visitor's button, not off screen,
  //   not reduced motion, not the caller's gate): resume.
  // - play we did not want (autoPlay after the visitor paused, off screen,
  //   or gate closed): pause again, so F-26 and N-13 still win.
  // - watchdog: playing but currentTime frozen for 2 s: nudge play().
  useEffect(() => {
    const v = ref.current;
    if (!v || !srcOn) return;
    const wanted = () => onScreen.current && !reduced.current && !pausedRef.current && gateRef.current;
    let lastResume = 0;
    const resume = () => {
      const now = Date.now();
      if (now - lastResume < 400) return; // never spin if play() keeps failing
      lastResume = now;
      tryPlay(v);
    };
    const onEnded = () => {
      if (!wanted()) return;
      v.currentTime = 0;
      resume();
    };
    const onPause = () => {
      if (wanted() && !v.ended) resume();
    };
    const onPlay = () => {
      if (!wanted()) v.pause();
    };
    let lastT = -1;
    const watchdog = window.setInterval(() => {
      if (!wanted() || v.readyState < 2) {
        lastT = -1;
        return;
      }
      if (v.paused || v.currentTime === lastT) resume();
      lastT = v.currentTime;
    }, 2000);
    v.addEventListener('ended', onEnded);
    v.addEventListener('pause', onPause);
    v.addEventListener('play', onPlay);
    return () => {
      window.clearInterval(watchdog);
      v.removeEventListener('ended', onEnded);
      v.removeEventListener('pause', onPause);
      v.removeEventListener('play', onPlay);
    };
  }, [srcOn, ref]);

  // Sources just rendered: pick one, then play if nothing has changed since.
  useEffect(() => {
    const v = ref.current;
    if (!srcOn || !v) return;
    v.load();
    if (onScreen.current && !reduced.current && !pausedRef.current && gateRef.current) tryPlay(v);
  }, [srcOn, ref]);

  const toggle = useCallback(() => {
    const next = !pausedRef.current;
    pausedRef.current = next;
    setPaused(next);
    sync();
  }, [sync]);

  return { srcOn, paused, toggle };
}
