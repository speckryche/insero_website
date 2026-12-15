'use client';

import { useEffect, useRef, useState } from 'react';
import { Phone } from '@phosphor-icons/react';
import { company } from '@/config/company';
import { trackContactClick } from '@/lib/analytics';

/** Screens that get the 2560x1440 media (WEB 65). */
const BIG = '(min-width: 1100px)';

/*
 * Final scene (spec section.final). The main clip plays once when the scene
 * is half way up the screen and holds its last frame; when it ends the living
 * loop crossfades in over it and light packets start running down the cable.
 *
 * Replayable without a refresh: once the scene has fully left the viewport,
 * coming back to 50% visible plays the main clip again from the start, and a
 * small Replay button appears whenever the main clip has finished.
 *
 * Under prefers-reduced-motion nothing plays by itself: the poster stays up,
 * and the Replay button (shown from the start) plays it on request.
 *
 * Both clips start with preload="none" so they cost nothing on first load.
 * They start loading about one viewport before the scene arrives, or when
 * play is first asked for, whichever comes first; play waits for canplay.
 */

// The cable from the top edge of the clip down to the building, in the
// clip's own 854x480 coordinates (measured from the footage).
const CABLE =
  'M475.5,0 L475.5,12 L476.0,24 L476.5,36 L476.5,48 L475.5,60 L474.0,72 L471.5,84 L465.5,96 L429.5,108 L413.5,114 L405.0,120 L400.5,132 L399.5,144 L398.5,156 L400.5,168 L401.5,180 L403.5,192 L404.5,204 L406.5,216 L407.5,228 L408.5,240 L409.5,252 L409.5,264 L407.5,276 L405.5,288 L402.5,300 L401.5,306';

const PACKETS = 5;
const SPEED = 260; // page px per second, as in the spec

export function FinalScene() {
  const sceneRef = useRef<HTMLElement>(null);
  const mainRef = useRef<HTMLVideoElement>(null);
  const loopRef = useRef<HTMLVideoElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const dotsRef = useRef<SVGGElement>(null);
  const playRef = useRef<() => void>(() => {});
  // Replay shows once the main clip has finished (or, under reduced motion,
  // from the start, since nothing plays until it is asked to).
  const [canReplay, setCanReplay] = useState(false);
  // F-30: the poster is set only once the scene is within a viewport of the
  // screen (reduced motion included, where the poster is all there is).
  // WEB 65: 2560x1440 on screens 1100px and wider, 1920x1080 below.
  const [poster, setPoster] = useState<string>();
  useEffect(() => {
    // IntersectionObserver is in every browser this site supports.
    const scene = sceneRef.current;
    if (!scene) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setPoster(window.matchMedia(BIG).matches ? '/home/final/poster-1440p.webp' : '/home/final/poster.jpg');
          io.disconnect();
        }
      },
      { rootMargin: '100% 0px' },
    );
    io.observe(scene);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const scene = sceneRef.current;
    const main = mainRef.current;
    const loop = loopRef.current;
    const path = pathRef.current;
    const dots = dotsRef.current;
    if (!scene || !main || !loop || !path || !dots) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Reduced motion: offering Replay from the start is the only way in. Set
    // from a frame callback rather than inline, so the effect itself never
    // sets state.
    const showReplay = reduce ? requestAnimationFrame(() => setCanReplay(true)) : 0;

    let played = false;
    let left = false;
    let raf = 0;
    let loaded = false;
    let waiting: (() => void) | null = null;

    // Lazy load: switch both clips to preload="auto" and call load() once
    // (Safari will not fetch after preload="none" without the explicit load).
    const ensureLoaded = () => {
      if (loaded) return;
      loaded = true;
      for (const v of [main, loop]) {
        v.preload = 'auto';
        v.load();
      }
    };

    const tick = (t0: number) => (now: number) => {
      const scale = main.clientWidth / 854; // clip px -> page px
      const len = path.getTotalLength();
      const total = len * scale;
      [...dots.children].forEach((c, i) => {
        const s = (((((now - t0) / 1000) * SPEED + (i * total) / PACKETS) % total) + total) % total;
        const q = path.getPointAtLength(s / scale);
        c.setAttribute('cx', String(q.x));
        c.setAttribute('cy', String(q.y));
        (c as SVGElement).style.opacity = String(Math.min(1, s / 40, (total - s) / 60));
      });
      raf = requestAnimationFrame(tick(t0));
    };

    const stopPackets = () => {
      cancelAnimationFrame(raf);
      [...dots.children].forEach((c) => ((c as SVGElement).style.opacity = '0'));
    };

    // From the top: hide the loop and the packets, rewind, play.
    const play = () => {
      played = true;
      left = false;
      setCanReplay(false);
      stopPackets();
      loop.style.opacity = '0';
      loop.pause();
      ensureLoaded();
      const start = () => {
        waiting = null;
        main.currentTime = 0;
        main.play().catch(() => {
          played = false;
          setCanReplay(true);
        });
      };
      if (waiting) main.removeEventListener('canplay', waiting);
      // Not loaded far enough yet: wait for canplay rather than fail silently.
      if (main.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) {
        start();
      } else {
        waiting = start;
        main.addEventListener('canplay', start, { once: true });
      }
    };
    playRef.current = play;

    const onEnded = () => {
      loop.currentTime = 0;
      loop.play().catch(() => {});
      loop.style.opacity = '1';
      raf = requestAnimationFrame((now) => tick(now)(now));
      setCanReplay(true);
    };
    main.addEventListener('ended', onEnded);

    const dropWaiting = () => {
      if (waiting) main.removeEventListener('canplay', waiting);
      waiting = null;
    };

    if (reduce) {
      return () => {
        cancelAnimationFrame(showReplay);
        main.removeEventListener('ended', onEnded);
        dropWaiting();
        stopPackets();
      };
    }

    // Start loading about one viewport before the scene arrives. Without
    // IntersectionObserver, load right away.
    let near: IntersectionObserver | null = null;
    if (typeof IntersectionObserver === 'undefined') {
      ensureLoaded();
    } else {
      near = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) {
            ensureLoaded();
            near?.disconnect();
          }
        },
        { rootMargin: '100% 0px' },
      );
      near.observe(scene);
    }

    // First play: when the scene's top passes the middle of the screen.
    const check = () => {
      const r = main.getBoundingClientRect();
      if (!played && r.top < innerHeight * 0.5 && r.bottom > 0) play();
    };
    window.addEventListener('scroll', check, { passive: true });
    check();

    // Replay: after the scene has fully left the viewport, coming back to 50%
    // visible plays it again.
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) {
          if (played) left = true;
        } else if (left && e.intersectionRatio >= 0.5) {
          play();
        }
      },
      { threshold: [0, 0.5] },
    );
    io.observe(scene);

    return () => {
      main.removeEventListener('ended', onEnded);
      window.removeEventListener('scroll', check);
      io.disconnect();
      near?.disconnect();
      dropWaiting();
      stopPackets();
    };
  }, []);

  return (
    <section ref={sceneRef} aria-labelledby="hm-final-h" className="relative font-display">
      <video
        ref={mainRef}
        muted
        playsInline
        preload="none"
        poster={poster}
        aria-hidden="true"
        className="block aspect-[1920/1080] w-full bg-[#7cb6ee] object-fill"
      >
        {/* WEB 65: 2560x1440 from 1100px up, 1920x1080 below. */}
        <source src="/home/final/main-1440p.webm" type="video/webm" media={BIG} />
        <source src="/home/final/main-1440p.mp4" type="video/mp4" media={BIG} />
        <source src="/home/final/main.webm" type="video/webm" />
        <source src="/home/final/main.mp4" type="video/mp4" />
      </video>
      <video
        ref={loopRef}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        className="absolute top-0 left-0 z-[1] block aspect-[1920/1080] w-full object-fill opacity-0 transition-opacity duration-[900ms] ease-in-out"
      >
        <source src="/home/final/loop-1440p.webm" type="video/webm" media={BIG} />
        <source src="/home/final/loop-1440p.mp4" type="video/mp4" media={BIG} />
        <source src="/home/final/loop.webm" type="video/webm" />
        <source src="/home/final/loop.mp4" type="video/mp4" />
      </video>
      <svg
        viewBox="0 0 854 480"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[3] h-full w-full overflow-visible"
      >
        <defs>
          <filter id="hm-final-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path ref={pathRef} d={CABLE} fill="none" stroke="none" />
        <g ref={dotsRef} filter="url(#hm-final-glow)">
          {Array.from({ length: PACKETS }, (_, i) => (
            <circle key={i} r="2.6" fill="#e8ffd9" style={{ opacity: 0 }} />
          ))}
        </g>
      </svg>
      {/* F-27: the home pillar cards' frosted panel (white 84%, 10px blur,
          22px radius) instead of a white glow on the saturated sky. */}
      <div className="absolute top-[28%] left-[6vw] z-[2] -ml-[clamp(14px,1.6vw,26px)] rounded-[22px] bg-white/84 px-[clamp(14px,1.6vw,26px)] py-[clamp(10px,1.2vw,20px)] backdrop-blur-[10px] max-[600px]:top-[22%] max-[600px]:rounded-[16px]">
        <h2
          id="hm-final-h"
          className="text-[min(clamp(28px,3.6vw,38px),var(--h1-cap,38px))] font-extrabold! leading-[1.05]! tracking-[-.02em] text-[#14202c]!"
        >
          One clean line.
          <br />
          Let&apos;s find yours.
        </h2>
      </div>
      {/* Under the headline on the footage; below the clip on phones, where the
          16:9 frame is too short to hold both. The top is the panel's top
          (28%) plus its two padding bands, the two lines (2 x 1.05 x font
          size) and a gap. */}
      <div className="absolute top-[calc(28%+2*clamp(10px,1.2vw,20px)+2.1*clamp(28px,3.6vw,60px)+clamp(18px,2vw,30px))] left-[6vw] z-[2] flex flex-wrap items-center gap-x-[22px] gap-y-[12px] max-[600px]:static max-[600px]:px-[6vw] max-[600px]:pt-[22px] max-[600px]:pb-[30px]">
        <a
          href="#get-started"
          className="inline-flex min-h-[48px] items-center gap-[8px] rounded-[12px] bg-[var(--color-accent-cta)] px-[22px] text-[18px] font-bold text-white no-underline shadow-[0_10px_15px_-3px_rgba(201,80,0,0.25)] transition-colors hover:bg-[var(--color-accent-cta-hover)]"
        >
          Let&apos;s Connect <span aria-hidden="true">→</span>
        </a>
        <a
          href={company.phoneLink}
          onClick={() => trackContactClick({ method: 'phone' })}
          aria-label={`Call Insero at ${company.phoneFormatted}`}
          className="inline-flex min-h-[44px] items-center gap-[8px] text-[18px] font-bold text-[#14202c] no-underline [text-shadow:0_0_14px_#fff,0_0_6px_#fff] hover:text-green-text"
        >
          <Phone weight="bold" aria-hidden="true" className="h-[20px] w-[20px] text-green-text" />
          {company.phoneFormatted}
        </a>
      </div>
      {canReplay && (
        <button
          type="button"
          aria-label="Replay video"
          onClick={() => playRef.current()}
          className="absolute right-[clamp(12px,2vw,28px)] bottom-[clamp(12px,2vw,28px)] z-[4] cursor-pointer rounded-full border-0 bg-white/70 px-[14px] py-[7px] font-[inherit] text-[14px] font-bold text-[#14202c] shadow-[0_4px_14px_rgba(20,32,44,.12)] backdrop-blur-[6px] transition-colors hover:bg-white/90 focus-visible:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-bright"
        >
          <span aria-hidden="true">↺</span> Replay
        </button>
      )}
    </section>
  );
}

export default FinalScene;
