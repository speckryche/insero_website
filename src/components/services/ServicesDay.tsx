'use client';

import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePinProgress } from '@/components/home/usePinProgress';
import { MotionToggle } from '@/components/ui/MotionToggle';
import { SERVICES, prefetchFor } from './services-data';

/*
 * Hero + "A day on our street" (prototype section.day). On desktop the
 * section is tall (one viewport per scene) and holds a sticky stage under the
 * fixed header: scene 0 is the blue-sky hero, scenes 1-6 are the services.
 * Scroll position picks the scene; the dots jump to one.
 *
 * F-27/F-31: on the pinned stage the scene copy sits on a frosted panel (the
 * home pillar cards' panel), the dots carry visible service names on a panel
 * of their own, and the skip link is a button at the top right.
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

export function ServicesDay() {
  const ref = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(0);
  // F-26: the visitor's pause wins over autoplay.
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  const togglePause = () => {
    const v = videoRef.current;
    const next = !pausedRef.current;
    pausedRef.current = next;
    setPaused(next);
    if (!v) return;
    if (next) v.pause();
    else v.play().catch(() => {});
  };

  usePinProgress(ref, (p) => {
    setActive(Math.min(SCENES - 1, Math.floor(Math.min(0.9999, p) * SCENES)));
  });

  // No looping video under reduced motion: the poster image stays.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => {
      if (mq.matches || pausedRef.current) v.pause();
      else v.play().catch(() => {});
    };
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  const jump = useCallback((i: number) => {
    const el = ref.current;
    if (!el) return;
    const nh = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 0;
    const span = el.offsetHeight - (window.innerHeight - nh);
    const top = el.getBoundingClientRect().top + window.scrollY - nh + span * ((i + 0.5) / SCENES);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top, behavior: reduce ? 'instant' : 'smooth' });
  }, []);

  return (
    <section ref={ref} className="sv-day" aria-labelledby="sv-h1">
      <div className="sv-stk">
        {/* Scene 0: hero */}
        <div className={`sv-hero${active > 0 ? ' is-off' : ''}`}>
          <Image
            src="/services/hero-poster.webp"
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
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          >
            <source src="/services/hero-loop.webm" type="video/webm" />
            <source src="/services/hero-loop.mp4" type="video/mp4" />
          </video>
          <MotionToggle
            paused={paused}
            onToggle={togglePause}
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
              Internet, Voice, backup connections, security, copper line replacement and data center space. We shop
              the providers for each one. Free to you, because the carriers pay us.
            </p>
            <div className="sv-cue" aria-hidden="true">
              <i />
              Scroll to explore our services
            </div>
          </div>
        </div>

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
                  {s.cta} <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          );
        })}

        <nav className="sv-prog" aria-label="Jump to a service">
          {['Start', ...SERVICES.map((s) => s.short)].map((label, i) => (
            <button
              key={label}
              type="button"
              className={active === i ? 'is-on' : undefined}
              aria-current={active === i ? 'step' : undefined}
              onClick={() => jump(i)}
            >
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <a className="sv-skip" href="#not-sure">
          Skip to &ldquo;Not sure where to start?&rdquo; <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}

export default ServicesDay;
