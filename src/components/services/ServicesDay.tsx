'use client';

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePinProgress } from '@/components/home/usePinProgress';
import { MotionToggle } from '@/components/ui/MotionToggle';
import { useMotionVideo } from '@/components/ui/useMotionVideo';
import { SERVICES, prefetchFor } from './services-data';

/*
 * Hero + "A day on our street" (prototype section.day). On desktop the
 * section is tall (one viewport per scene) and holds a sticky stage under the
 * fixed header: scene 0 is the blue-sky hero, scenes 1-6 are the services.
 * Scroll position picks the scene; the "Services tour" strip jumps to one.
 *
 * F-27: on the pinned stage the scene copy sits on a frosted panel (the home
 * pillar cards' panel). WEB 61 (option C-1): one frosted strip at the top
 * left of the stage names every scene and ends with the skip link; it
 * replaces the right-hand dot panel and the top-right skip button. In the
 * stacked layout it sticks under the header as a row of chips.
 *
 * Below 900px, or under prefers-reduced-motion, services.css drops the tall
 * wrapper and the sticky stage, and the same markup reads as a plain stacked
 * list: hero, then one card per service. The JS below still runs but its
 * classes have no visual effect in that mode.
 *
 * Every scene's text is in the HTML from the server, so crawlers and screen
 * readers get all six services whatever the scroll position.
 */

const SCENES = SERVICES.length + 1; // hero + six services

/** True when the tall wrapper and sticky stage are on (see services.css). */
const isPinned = () => window.matchMedia('(min-width: 900px) and (prefers-reduced-motion: no-preference)').matches;
const headerH = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 0;
/** Height of the sticky strip in the stacked layout (0 when it isn't shown). */
const stripH = () => document.querySelector<HTMLElement>('.sv-nav-in')?.offsetHeight ?? 0;
/** Hero first, then the six service scenes, in tour order. */
const sceneEls = (root: HTMLElement | null) =>
  root ? Array.from(root.querySelectorAll<HTMLElement>('.sv-hero, .sv-scene')) : [];

/** `afterHero` (WEB 92): rendered right after the hero, inside the tour. */
export function ServicesDay({ afterHero }: { afterHero?: ReactNode } = {}) {
  const ref = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(0);
  // F-26 + N-13: sources attach only when motion is allowed and the video is
  // on screen; the visitor's pause wins over all of it.
  const { srcOn, paused, toggle: togglePause } = useMotionVideo(videoRef);

  const navRef = useRef<HTMLDivElement>(null);

  usePinProgress(ref, (p) => {
    if (isPinned()) {
      setActive(Math.min(SCENES - 1, Math.floor(Math.min(0.9999, p) * SCENES)));
      return;
    }
    // Stacked layout: the active scene is the last one whose top has
    // passed the sticky strip.
    const line = headerH() + stripH() + 40;
    const scenes = sceneEls(ref.current);
    let a = 0;
    scenes.forEach((s, i) => {
      if (s.getBoundingClientRect().top <= line) a = i;
    });
    setActive(a);
  });

  // Keep the active chip in view when the row scrolls sideways (phones).
  useEffect(() => {
    const row = navRef.current;
    const btn = row?.querySelectorAll('button')[active];
    if (!row || !btn || row.scrollWidth <= row.clientWidth) return;
    const left = btn.offsetLeft - (row.clientWidth - btn.offsetWidth) / 2;
    row.scrollTo({ left, behavior: 'instant' });
  }, [active]);

  const jump = useCallback((i: number) => {
    const el = ref.current;
    if (!el) return;
    const nh = headerH();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let top: number;
    if (isPinned()) {
      const span = el.offsetHeight - (window.innerHeight - nh);
      top = el.getBoundingClientRect().top + window.scrollY - nh + span * ((i + 0.5) / SCENES);
    } else {
      const target = sceneEls(el)[i];
      if (!target) return;
      top = target.getBoundingClientRect().top + window.scrollY - nh - (i === 0 ? 0 : stripH() + 8);
    }
    window.scrollTo({ top, behavior: reduce ? 'instant' : 'smooth' });
  }, []);

  return (
    <section ref={ref} className="sv-day" aria-labelledby="sv-h1">
      <div className="sv-stk">
        {/* WEB 61: one strip for every scene, top left of the stage. */}
        <nav className="sv-nav" aria-label="Services tour">
          <div className="sv-nav-in" ref={navRef}>
            {['Start', ...SERVICES.map((s) => s.short)].map((label, i) => (
              <button
                key={label}
                type="button"
                className={active === i ? 'is-on' : undefined}
                aria-current={active === i ? 'step' : undefined}
                onClick={() => jump(i)}
              >
                {label}
              </button>
            ))}
            <span className="sv-nav-div" aria-hidden="true" />
            {/* Short label under 1100px (WEB 61 follow-up); the full text
                stays the accessible name at every width. */}
            {/* WEB 92: one link per checklist copy; CSS shows the one for this width. */}
            <a className="sv-nav-skip sv-skip-early" href="#not-sure-top" aria-label="Not sure where to start?">
              <span className="sv-nav-long" aria-hidden="true">
                Not sure where to start?
              </span>
              <span className="sv-nav-short" aria-hidden="true">
                Not sure?
              </span>{' '}
              <span aria-hidden="true">↓</span>
            </a>
            <a className="sv-nav-skip sv-skip-late" href="#not-sure" aria-label="Not sure where to start?">
              <span className="sv-nav-long" aria-hidden="true">
                Not sure where to start?
              </span>
              <span className="sv-nav-short" aria-hidden="true">
                Not sure?
              </span>{' '}
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </nav>

        {/* Scene 0: hero */}
        <div className={`sv-hero${active > 0 ? ' is-off' : ''}`}>
          <Image
            src="/services/hero-poster-1440p.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="sv-hero-bg"
          />
          {/* No poster attribute (F-30): the optimised <Image> above sits
              behind the video and shows until the first frame, so the
              poster is downloaded once, not twice. */}
          <video
            ref={videoRef}
            className="sv-hero-bg sv-hero-video"
            muted
            loop
            playsInline
            autoPlay
            preload="metadata"
            aria-hidden="true"
          >
            {srcOn && (
              <>
                {/* WEB 65: 2560x1440 from 1100px up, 1920x1080 below. */}
                {/* WEB 84a: 960px H.264 on phones (≤600px). */}
                <source src="/services/hero-loop-960.mp4" type="video/mp4" media="(max-width: 600px)" />
                <source src="/services/hero-loop-1440p.mp4" type="video/mp4" media="(min-width: 1100px)" />
                <source src="/services/hero-loop-1440p.webm" type="video/webm" media="(min-width: 1100px)" />
                <source src="/services/hero-loop.mp4" type="video/mp4" />
                <source src="/services/hero-loop.webm" type="video/webm" />
              </>
            )}
          </video>
          <MotionToggle
            paused={paused}
            onToggle={togglePause}
            label="hero video"
            className="sv-hero-pause absolute right-3 bottom-3 z-[3]"
          />
          <div className="sv-hero-copy">
            <small>OUR SERVICES</small>
            <h1 id="sv-h1">
              Everything your business runs on.
              <br />
              <em>Every option.</em>
            </h1>
            <p>
              Internet, Voice, copper line replacement, backup connections, data center space and security. We shop
              the providers for each one. Free to you, because the carriers pay us.
            </p>
            <div className="sv-cue" aria-hidden="true">
              <i />
              Scroll to explore our services
            </div>
          </div>
        </div>

        {afterHero}

        <div className={`sv-lbl${active > 0 ? ' is-on' : ''}`} aria-hidden="true">
          <small>A DAY ON OUR STREET</small>
          <b>Six services, every option</b>
        </div>

        {SERVICES.map((s, i) => {
          const on = active === i + 1;
          return (
            <article
              key={s.key}
              className={`sv-scene${on ? ' is-on' : ''}`}
              aria-labelledby={`sv-scene-${s.key}`}
            >
              <div className="sv-media">
                <Image src={s.img} alt={s.alt} fill sizes="100vw" className="sv-img" />
              </div>
              <div className="sv-shade" aria-hidden="true" />
              <div className="sv-copy" style={{ '--tint': s.tint, '--ct': s.text } as CSSProperties}>
                <span className="sv-tm">
                  {String(i + 1).padStart(2, '0')} / {String(SERVICES.length).padStart(2, '0')}
                </span>
                <h2 id={`sv-scene-${s.key}`}>{s.name}</h2>
                <p className="sv-tg">{s.tagline}</p>
                <p className="sv-ds">{s.desc}</p>
                <Link href={s.href} prefetch={prefetchFor(s.href)} className="sv-go">
                  {s.cta}<span aria-hidden="true" className="max-[760px]:whitespace-nowrap"> →</span>
                </Link>
              </div>
            </article>
          );
        })}

      </div>
    </section>
  );
}

export default ServicesDay;
