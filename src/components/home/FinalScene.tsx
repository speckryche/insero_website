'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Phone } from '@phosphor-icons/react';
import { company } from '@/config/company';
import { trackContactClick } from '@/lib/analytics';
import { MotionToggle } from '@/components/ui/MotionToggle';
import { useMotionVideo } from '@/components/ui/useMotionVideo';

/** Screens that get the 2560x1440 media (WEB 65). */
const BIG = '(min-width: 1100px)';
/** Phones: 960px files, headline stacked under the clip (WEB 84a). Since WEB 89
 * they play the full story too: main clip, then the loop. */
const PHONE = '(max-width: 600px)';

/*
 * WEB 84a: where the main clip hands over to the loop. The main clip's last
 * frame is framed differently from the loop's first frame (SSIM 0.94 at
 * thumbnail size, a visible jump), so the crossfade starts at the closest
 * pair instead: main at 11.1 s against loop at 3.25 s (SSIM 0.98).
 * WEB 90: the main clip lost its repeated frames and now runs at an even
 * 18 fps; the same picture (old frame 266, new frame 199) starts at 11.06 s.
 */
const HANDOVER_AT = 11.06;
const LOOP_FROM = 3.25;

/*
 * Final scene (spec section.final).
 *
 * Every screen size (phones too, since WEB 89): the main clip plays once when
 * the scene is half way up the screen. At HANDOVER_AT the living loop crossfades in over it, starting
 * from LOOP_FROM, and light packets start running down the cable. Once the
 * scene has fully left the viewport, coming back to 50% visible plays the
 * main clip again, and a small Replay button appears after each handover.
 *
 * Phones (≤600px): 960px files (main-960 at a constant 18 fps, loop-960 at 24 fps, a
 * keyframe every second). WEB 89 undid the WEB 84a "loop only" choice, which
 * opened the scene mid-story on the loop. The headline and the CTA stack
 * under the clip instead of covering it (P-01).
 *
 * The loop runs on useMotionVideo (WEB 81 safety net, N-13 lazy sources,
 * F-26 pause button). It is held with the hook's `gate` until the main clip
 * hands over. The pause button also holds the main clip.
 *
 * Under prefers-reduced-motion nothing plays by itself: the poster stays up.
 * The Replay button (shown from the start) plays the main clip on request,
 * and it holds its last frame.
 */

// The cable from the top edge of the clip down to the building, in the
// clip's own 854x480 coordinates (measured from the footage).
const CABLE =
  'M475.5,0 L475.5,12 L476.0,24 L476.5,36 L476.5,48 L475.5,60 L474.0,72 L471.5,84 L465.5,96 L429.5,108 L413.5,114 L405.0,120 L400.5,132 L399.5,144 L398.5,156 L400.5,168 L401.5,180 L403.5,192 L404.5,204 L406.5,216 L407.5,228 L408.5,240 L409.5,252 L409.5,264 L407.5,276 L405.5,288 L402.5,300 L401.5,306';

const PACKETS = 5;
const SPEED = 260; // page px per second, as in the spec

export function FinalScene() {
  const sceneRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLVideoElement>(null);
  const loopRef = useRef<HTMLVideoElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const dotsRef = useRef<SVGGElement>(null);
  const playRef = useRef<() => void>(() => {});
  // null until mounted: the server cannot know the screen width.
  const [phone, setPhone] = useState<boolean | null>(null);
  // The main clip has handed over and the loop is up.
  const [looping, setLooping] = useState(false);
  // Replay shows once the main clip has handed over (or, under reduced
  // motion, from the start, since nothing plays until it is asked to).
  const [canReplay, setCanReplay] = useState(false);
  // F-30: posters are set only once the scene is within a viewport of the
  // screen. WEB 65: 2560x1440 on screens 1100px and wider, 1920x1080 below,
  // 960x540 on phones (WEB 89).
  const [mainPoster, setMainPoster] = useState<string>();

  const { srcOn, paused, toggle } = useMotionVideo(loopRef, 0, looping);
  const pausedRef = useRef(false);
  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const mq = window.matchMedia(PHONE);
    const set = () => setPhone(mq.matches);
    set();
    mq.addEventListener('change', set);
    return () => mq.removeEventListener('change', set);
  }, []);

  // Posters, lazily (F-30).
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene || phone === null) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setMainPoster(
          phone
            ? '/home/final/poster-960.webp'
            : window.matchMedia(BIG).matches
              ? '/home/final/poster-1440p.webp'
              : '/home/final/poster.jpg',
        );
        io.disconnect();
      },
      { rootMargin: '100% 0px' },
    );
    io.observe(scene);
    return () => io.disconnect();
  }, [phone]);

  // Light packets run down the cable while the loop is playing.
  useEffect(() => {
    const loop = loopRef.current;
    const frame = frameRef.current;
    const path = pathRef.current;
    const dots = dotsRef.current;
    if (!loop || !frame || !path || !dots) return;
    let raf = 0;
    const tick = (t0: number) => (now: number) => {
      const scale = frame.clientWidth / 854; // clip px -> page px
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
    const start = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame((now) => tick(now)(now));
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      [...dots.children].forEach((c) => ((c as SVGElement).style.opacity = '0'));
    };
    loop.addEventListener('playing', start);
    loop.addEventListener('pause', stop);
    loop.addEventListener('emptied', stop);
    return () => {
      loop.removeEventListener('playing', start);
      loop.removeEventListener('pause', stop);
      loop.removeEventListener('emptied', stop);
      stop();
    };
  }, []);

  // The main clip, then the handover to the loop (every screen size; on
  // phones `phone` only picks the 960px files, through <source media>).
  useEffect(() => {
    const scene = sceneRef.current;
    const main = mainRef.current;
    const loop = loopRef.current;
    if (phone === null || !scene || !main || !loop) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Reduced motion: offering Replay from the start is the only way in. Set
    // from a frame callback rather than inline, so the effect never sets state.
    const showReplay = reduce ? requestAnimationFrame(() => setCanReplay(true)) : 0;

    let played = false;
    let left = false;
    let handed = false;
    let loaded = false;
    let waiting: (() => void) | null = null;
    let settle = 0;

    // Lazy load: switch the main clip to preload="auto" and call load() once
    // (Safari will not fetch after preload="none" without the explicit load).
    // The loop loads through useMotionVideo once it is on screen.
    const ensureLoaded = () => {
      if (loaded) return;
      loaded = true;
      main.preload = 'auto';
      main.load();
    };

    const handover = () => {
      if (handed) return;
      handed = true;
      setCanReplay(true);
      if (reduce) return; // hold the main clip's last frame; no loop under reduced motion
      const seek = () => {
        loop.currentTime = LOOP_FROM;
      };
      if (loop.readyState >= HTMLMediaElement.HAVE_METADATA) seek();
      else loop.addEventListener('loadedmetadata', seek, { once: true });
      setLooping(true); // opens the hook's gate: the loop plays and fades in
      // Stop decoding the main clip once the loop has faded in over it.
      window.clearTimeout(settle);
      settle = window.setTimeout(() => main.pause(), 700);
    };

    // From the top: hide the loop, rewind, play.
    const play = () => {
      played = true;
      left = false;
      handed = false;
      window.clearTimeout(settle);
      setCanReplay(false);
      setLooping(false); // closes the gate: the hook pauses the loop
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

    const onTime = () => {
      if (!reduce && main.currentTime >= HANDOVER_AT) handover();
    };
    main.addEventListener('timeupdate', onTime);
    main.addEventListener('ended', handover);

    const dropWaiting = () => {
      if (waiting) main.removeEventListener('canplay', waiting);
      waiting = null;
    };

    if (reduce) {
      return () => {
        cancelAnimationFrame(showReplay);
        main.removeEventListener('timeupdate', onTime);
        main.removeEventListener('ended', handover);
        dropWaiting();
      };
    }

    // Start loading about one viewport before the scene arrives.
    const near = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          ensureLoaded();
          near.disconnect();
        }
      },
      { rootMargin: '100% 0px' },
    );
    near.observe(scene);

    // First play: when the scene's top passes the middle of the screen, unless
    // the visitor has paused it.
    const check = () => {
      const r = main.getBoundingClientRect();
      if (!played && !pausedRef.current && r.top < innerHeight * 0.5 && r.bottom > 0) play();
    };
    window.addEventListener('scroll', check, { passive: true });
    check();

    // Replay: after the scene has fully left the viewport, coming back to 50%
    // visible plays it again.
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) {
          if (played) left = true;
        } else if (left && e.intersectionRatio >= 0.5 && !pausedRef.current) {
          play();
        }
      },
      { threshold: [0, 0.5] },
    );
    io.observe(scene);

    return () => {
      main.removeEventListener('timeupdate', onTime);
      main.removeEventListener('ended', handover);
      window.removeEventListener('scroll', check);
      window.clearTimeout(settle);
      io.disconnect();
      near.disconnect();
      dropWaiting();
    };
  }, [phone]);

  // F-26: the pause button holds the loop (through the hook) and the main
  // clip too while it is still playing.
  const mainHeld = useRef(false);
  const onToggle = useCallback(() => {
    const next = !pausedRef.current;
    toggle();
    const main = mainRef.current;
    if (!main || phone === null) return;
    if (next && !main.paused) {
      main.pause();
      mainHeld.current = true;
    } else if (!next && mainHeld.current) {
      mainHeld.current = false;
      main.play().catch(() => {});
    }
  }, [phone, toggle]);

  return (
    <section ref={sceneRef} aria-labelledby="hm-final-h" className="relative font-display">
      {/* The clip's own box: the videos, the packets and the pause button
          sit on it. On phones the headline and CTA follow it in the flow. */}
      <div ref={frameRef} className="relative">
        <video
          ref={mainRef}
          muted
          playsInline
          preload="none"
          poster={mainPoster}
          aria-hidden="true"
          className="block aspect-[1920/1080] w-full bg-[#7cb6ee] object-fill"
        >
          {/* WEB 65: 2560x1440 from 1100px up, 1920x1080 below. WEB 84a:
              H.264 first. WEB 89: 960x540 on phones. */}
          <source src="/home/final/main-960.mp4" type="video/mp4" media={PHONE} />
          <source src="/home/final/main-1440p.mp4" type="video/mp4" media={BIG} />
          <source src="/home/final/main-1440p.webm" type="video/webm" media={BIG} />
          <source src="/home/final/main.mp4" type="video/mp4" />
          <source src="/home/final/main.webm" type="video/webm" />
        </video>
        <video
          ref={loopRef}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          className={`absolute top-0 left-0 z-[1] block aspect-[1920/1080] w-full object-fill transition-opacity duration-[600ms] ease-in-out ${
            looping ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {srcOn && (
            <>
              {/* WEB 84a: 960px H.264 on phones, then H.264 before VP9. */}
              <source src="/home/final/loop-960.mp4" type="video/mp4" media={PHONE} />
              <source src="/home/final/loop-1440p.mp4" type="video/mp4" media={BIG} />
              <source src="/home/final/loop-1440p.webm" type="video/webm" media={BIG} />
              <source src="/home/final/loop.mp4" type="video/mp4" />
              <source src="/home/final/loop.webm" type="video/webm" />
            </>
          )}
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
        <MotionToggle
          paused={paused}
          onToggle={onToggle}
          label="closing video"
          className="absolute bottom-3 left-3 z-[4]"
        />
        {/* Inside the clip box (WEB 89), so on phones it sits on the clip and
            not under the CTA; on wider screens the box is the whole scene. */}
        {canReplay && phone !== null && (
          <button
            type="button"
            aria-label="Replay video"
            onClick={() => playRef.current()}
            className="absolute right-[clamp(12px,2vw,28px)] bottom-[clamp(12px,2vw,28px)] z-[4] cursor-pointer rounded-full border-0 bg-white/70 px-[14px] py-[7px] max-[600px]:min-h-[44px] pointer-coarse:min-h-[44px] font-[inherit] text-[14px] font-bold text-[#14202c] shadow-[0_4px_14px_rgba(20,32,44,.12)] backdrop-blur-[6px] transition-colors hover:bg-white/90 focus-visible:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-bright"
          >
            <span aria-hidden="true">↺</span> Replay
          </button>
        )}
      </div>
      {/* F-27: the home pillar cards' frosted panel (white 84%, 10px blur,
          22px radius) instead of a white glow on the saturated sky. WEB 84a
          (P-01): on phones it no longer covers the clip; it stacks under it
          as a light sky-tinted box. */}
      <div className="absolute top-[28%] left-[6vw] z-[2] -ml-[clamp(14px,1.6vw,26px)] rounded-[22px] bg-white/84 px-[clamp(14px,1.6vw,26px)] py-[clamp(10px,1.2vw,20px)] backdrop-blur-[10px] max-[600px]:static max-[600px]:mx-[6vw] max-[600px]:mt-[22px] max-[600px]:rounded-[16px] max-[600px]:bg-[#eaf3fc] max-[600px]:backdrop-blur-none">
        <h2
          id="hm-final-h"
          className="text-[min(clamp(28px,3.6vw,38px),var(--h1-cap,38px))] font-extrabold! leading-[1.05]! tracking-[-.02em] text-[#14202c]!"
        >
          One clean line.
          <br />
          Let&apos;s find yours.
        </h2>
      </div>
      {/* Under the headline on the footage; below the headline on phones,
          where the 16:9 frame is too short to hold either. The top is the
          panel's top (28%) plus its two padding bands, the two lines
          (2 x 1.05 x font size) and a gap. */}
      <div className="absolute top-[calc(28%+2*clamp(10px,1.2vw,20px)+2.1*clamp(28px,3.6vw,60px)+clamp(18px,2vw,30px))] left-[6vw] z-[2] flex flex-wrap items-center gap-x-[22px] gap-y-[12px] max-[600px]:static max-[600px]:px-[6vw] max-[600px]:pt-[18px] max-[600px]:pb-[30px]">
        <a
          href="#get-started"
          className="inline-flex min-h-[48px] items-center gap-[8px] rounded-[12px] bg-[var(--color-accent-cta)] px-[22px] text-[18px] font-bold text-white no-underline shadow-[0_10px_15px_-3px_rgba(201,80,0,0.25)] transition-colors hover:bg-[var(--color-accent-cta-hover)]"
        >
          Let&apos;s Connect<span aria-hidden="true" className="max-[760px]:whitespace-nowrap"> →</span>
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
    </section>
  );
}

export default FinalScene;
