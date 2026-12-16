'use client';

import { useState, type CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PREFILL_EVENT } from '@/components/home/CtaFormSection';
import { SERVICES, prefetchFor, type ServiceKey } from './services-data';

/*
 * "Not sure where to start?" (prototype section.fit). Checking problems swaps
 * the browse-all row for a "Start here" panel listing the matching services,
 * in hub order. The panel's button pre-fills the form's message with those
 * services and jumps to it.
 */

const PROBLEMS: { label: string; match: ServiceKey[] }[] = [
  { label: 'Our internet is slow or keeps dropping', match: ['inet', 'sdwan'] },
  { label: 'Calls drop when the internet dies', match: ['sdwan', 'voice'] },
  { label: 'Our voice system is old or overpriced', match: ['voice'] },
  { label: 'Alarms, fax or elevators are on copper', match: ['pots'] },
  { label: "We're worried about hackers or phishing", match: ['sec'] },
  { label: 'Our servers live in a closet', match: ['colo'] },
  { label: 'We have more than one location', match: ['sdwan', 'sec'] },
  { label: 'Our contract is ending soon', match: ['inet', 'voice'] },
];

const ALSO = [
  { name: 'Contact Center', href: '/services/voice#contact-center' },
  { name: 'SIP Trunking', href: '/services/voice#sip-trunking' },
  { name: 'RingCentral', href: '/ringcentral' },
  { name: 'Zoom', href: '/zoom' },
  { name: 'Nextiva', href: '/nextiva' },
];

/**
 * WEB 92: rendered twice on /services so reading order matches what you see.
 * `slot="early"` sits inside the tour right after the hero and shows only on
 * phones (<760px); the default `slot="late"` sits after the six scenes and
 * shows from 760px up. The hidden copy is display: none, so it is out of the
 * tab order and the accessibility tree. Each copy has its own ids.
 */
export function ProblemChecklist({ slot = 'late' }: { slot?: 'early' | 'late' }) {
  const sfx = slot === 'early' ? '-top' : '';
  const [checked, setChecked] = useState<Set<number>>(new Set());

  const hits = new Set<ServiceKey>();
  checked.forEach((i) => PROBLEMS[i].match.forEach((k) => hits.add(k)));
  const matches = SERVICES.filter((s) => hits.has(s.key));

  const toggle = (i: number) =>
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  const prefill = () => {
    window.dispatchEvent(
      new CustomEvent(PREFILL_EVENT, {
        detail: `Interested in: ${matches.map((s) => s.name).join(', ')}`,
      }),
    );
  };

  return (
    <section id={`not-sure${sfx}`} className={`sv-fit sv-fit-${slot}`} aria-labelledby={`sv-fit-h${sfx}`}>
      <div className="sv-fw">
        <div className="sv-fhd">
          <h2 id={`sv-fit-h${sfx}`}>
            Not sure where to start?
            <br />
            <em>Tell us what&apos;s bugging you.</em>
          </h2>
          <p className="sv-sub">Check everything that sounds familiar. We&apos;ll show you where to start.</p>
        </div>

        <div className="sv-agrid" role="group" aria-label="Problems that sound familiar">
          {PROBLEMS.map((p, i) => {
            const on = checked.has(i);
            return (
              <button
                key={p.label}
                type="button"
                className={`sv-ck${on ? ' is-on' : ''}`}
                aria-pressed={on}
                onClick={() => toggle(i)}
              >
                <i aria-hidden="true" />
                <span>{p.label}</span>
              </button>
            );
          })}
        </div>

        <div className="sv-startw" aria-live="polite">
          {matches.length === 0 ? (
            <div>
              <p className="sv-bl">OR BROWSE ALL SIX</p>
              <div className="sv-minis">
                {SERVICES.map((s, i) => (
                  <Link key={s.key} href={s.href} prefetch={prefetchFor(s.href)} className="sv-mc" style={{ '--c': s.text } as CSSProperties}>
                    <Image src={s.img} alt="" width={400} height={300} sizes="(min-width: 900px) 200px, 45vw" />
                    <b>{s.name}</b>
                    <span>
                      {String(i + 1).padStart(2, '0')} / {String(SERVICES.length).padStart(2, '0')}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <div className="sv-panel2">
              <div className="sv-ptop">
                <div>
                  <span className="sv-sh2">START HERE</span>
                  <h3>{matches.length === 1 ? 'One service to look at' : `${matches.length} services to look at`}</h3>
                </div>
                <button type="button" className="sv-clr" onClick={() => setChecked(new Set())}>
                  Clear
                </button>
              </div>
              <div className="sv-svs">
                {matches.map((s) => (
                  <Link key={s.key} href={s.href} prefetch={prefetchFor(s.href)} className="sv-sv" style={{ '--c': s.text } as CSSProperties}>
                    <Image src={s.img} alt="" width={192} height={140} sizes="96px" />
                    <div>
                      <b>{s.name}</b>
                      <p>{s.tagline}</p>
                      <em>
                        Explore<span aria-hidden="true" className="max-[760px]:whitespace-nowrap"> →</span>
                      </em>
                    </div>
                  </Link>
                ))}
              </div>
              <a className="sv-go2" href="#get-started" onClick={prefill}>
                Ask about these<span aria-hidden="true" className="max-[760px]:whitespace-nowrap"> →</span>
              </a>
            </div>
          )}
        </div>

        <p className="sv-also">
          Also:{' '}
          {ALSO.map((a, i) => (
            <span key={a.name}>
              {i > 0 && ' · '}
              <Link href={a.href}>{a.name}</Link>
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}

export default ProblemChecklist;
