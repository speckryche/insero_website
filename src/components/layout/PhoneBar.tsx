'use client';

/*
 * WEB 87b (M-03): the phone call-and-connect bar.
 *
 * Fixed to the bottom on phones only (phone-bar.css sets where it can show:
 * ≤600px wide, or a touch screen ≤500px tall). Hidden on the first screen;
 * it slides up once the hero has scrolled away, and steps aside while the
 * lead form, the /contact form or the footer is on screen, and while a form
 * field has focus (the keyboard is up). Not on the partner page, privacy,
 * terms or the 404.
 *
 * "Let's Connect" goes to the page's own form (#get-started) when there is
 * one, else to /contact.
 */

import { useEffect, useState, type MouseEvent } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Phone } from '@phosphor-icons/react';
import { company } from '@/config/company';
import { trackContactClick, trackEvent } from '@/lib/analytics';
import { scrollToForm } from '@/components/service-page/scrollToForm';
import './phone-bar.css';

const OFF = new Set(['/partners/ecential', '/privacy', '/terms']);
const FIELD = 'input:not([type="checkbox"], [type="radio"], [type="range"], [type="submit"], [type="button"]), textarea, select';

export function PhoneBar() {
  const pathname = usePathname();
  const path = pathname.replace(/\/$/, '') || '/';
  const off = OFF.has(path);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (off) return;
    const main = document.getElementById('main');
    const hero = main?.querySelector('section');
    let past = false;
    let typing = false;
    const onScreen = new Set<Element>();
    const update = () => setShow(past && !typing && onScreen.size === 0);

    // Past the hero: its bottom has gone under the header. Capped at two
    // screens so a tall pinned hero doesn't keep the bar away for long, and
    // never on the first screen.
    let frame = 0;
    const measure = () => {
      frame = 0;
      const vh = window.innerHeight;
      const heroEnd = hero ? hero.getBoundingClientRect().bottom + window.scrollY : vh;
      const start = Math.max(Math.min(heroEnd - 68, 2 * vh), 0.5 * vh);
      past = window.scrollY > start;
      update();
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) onScreen.add(e.target);
        else onScreen.delete(e.target);
      }
      update();
    });
    document
      .querySelectorAll('#get-started, footer, main form:not(.sp-ask)')
      .forEach((el) => io.observe(el));

    const onFocusIn = (e: FocusEvent) => {
      if ((e.target as Element | null)?.matches?.(FIELD)) {
        typing = true;
        update();
      }
    };
    const onFocusOut = () => {
      typing = false;
      // Focus moving field to field fires out then in: settle a beat later.
      window.setTimeout(() => {
        if (document.activeElement?.matches?.(FIELD)) typing = true;
        update();
      }, 50);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('focusout', onFocusOut);
    frame = requestAnimationFrame(measure);
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      document.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('focusout', onFocusOut);
      setShow(false);
    };
  }, [off, pathname]);

  // WEB 88a (R-01): while the bar is up, the header's own Let's Connect
  // steps aside on phones (phone-bar.css), so there is one, not two.
  useEffect(() => {
    const root = document.documentElement;
    if (show) root.dataset.pbar = '';
    else delete root.dataset.pbar;
    return () => {
      delete root.dataset.pbar;
    };
  }, [show]);

  if (off) return null;

  // WEB 88a (Q8): which bar button was tapped, and where. Lead data unchanged.
  const track = (button: 'call' | 'connect') =>
    trackEvent('phone_bar_click', { button, page_path: window.location.pathname });

  const onConnect = (e: MouseEvent<HTMLAnchorElement>) => {
    track('connect');
    if (document.getElementById('get-started')) {
      e.preventDefault();
      scrollToForm();
    }
  };

  return (
    <nav className="pb-bar" aria-label="Call or contact Insero" data-show={show ? '' : undefined} inert={!show}>
      <a
        className="pb-call"
        href={company.phoneLink}
        aria-label={`Call Insero at ${company.phoneFormatted}`}
        onClick={() => {
          track('call');
          trackContactClick({ method: 'phone' });
        }}
      >
        <Phone weight="bold" aria-hidden="true" />
        Call
      </a>
      <Link className="pb-go" href="/contact" onClick={onConnect}>
        Let&apos;s Connect
      </Link>
    </nav>
  );
}
