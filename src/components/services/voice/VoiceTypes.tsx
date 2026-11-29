'use client';

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import Link from 'next/link';
import { ArrowsLeftRight, Cloud, Headset, Phone } from '@phosphor-icons/react';
import { goToForm } from '@/components/service-page/goToForm';
import { prefetchFor } from '@/components/services/services-data';

/*
 * "Find the right voice setup." (prototype section.vt). A tablist of the four
 * voice types beside one panel. Deep links work: /services/voice#sip-trunking
 * opens that tab (the ids are the prototype's). "Ask about…" pre-fills the
 * form with the type.
 *
 * Every panel is in the HTML (inactive ones are `hidden`), so all four
 * descriptions are crawlable.
 */

type VoiceType = {
  id: string;
  tab: string;
  Icon: typeof Cloud;
  title: string;
  body: ReactNode;
  bestFor: string;
  ask: string;
  more?: { href: string; label: string };
};

const TYPES: VoiceType[] = [
  {
    id: 'ucaas',
    tab: 'Hosted PBX / UCaaS',
    Icon: Cloud,
    title: 'Hosted PBX / UCaaS',
    body: (
      <>
        A full voice system in the cloud: numbers, extensions, voicemail, video and chat. No hardware closet. Hosted PBX
        (private branch exchange) and UCaaS (unified communications as a service) are two names for the same thing.
      </>
    ),
    bestFor: 'Most businesses replacing an old voice system',
    ask: 'Hosted PBX / UCaaS',
  },
  {
    id: 'contact-center',
    tab: 'Contact Center (CCaaS)',
    Icon: Headset,
    title: 'Contact Center (CCaaS)',
    body: (
      <>
        Contact center as a service: smart routing, queues, call recording and reporting for teams that live on calls.
      </>
    ),
    bestFor: 'Support desks, sales teams, appointment lines',
    ask: 'Contact Center',
  },
  {
    id: 'sip-trunking',
    tab: 'SIP Trunking',
    Icon: ArrowsLeftRight,
    title: 'SIP Trunking',
    body: (
      <>
        Keep the on-site system you already own and swap the old lines behind it for SIP (Session Initiation Protocol)
        trunks: modern voice lines that run over the internet.
      </>
    ),
    bestFor: 'Businesses with a newer on-site system',
    ask: 'SIP Trunking',
  },
  {
    id: 'pots-replacement',
    tab: 'POTS Replacement',
    Icon: Phone,
    title: 'POTS Replacement',
    body: (
      <>
        Copper POTS (plain old telephone service) lines are being retired. Move alarms, elevators, fax and gate lines to
        a modern service that works the same way.
      </>
    ),
    bestFor: 'Alarm panels, elevators, fax, fire systems',
    ask: 'POTS Replacement',
    more: { href: '/services/pots-replacement', label: 'See POTS replacement' },
  },
];

export function VoiceTypes() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  // Open the tab named in the URL hash, on load and when the hash changes.
  useEffect(() => {
    const fromHash = () => {
      const i = TYPES.findIndex((t) => t.id === window.location.hash.slice(1));
      if (i >= 0) setActive(i);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, number> = {
      ArrowDown: 1,
      ArrowRight: 1,
      ArrowUp: -1,
      ArrowLeft: -1,
    };
    let next = active;
    if (e.key in keys) next = (active + keys[e.key] + TYPES.length) % TYPES.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = TYPES.length - 1;
    else return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section className="vo-vt" aria-labelledby="vo-vt-h">
      <div className="sp-w">
        <span className="sp-eb">TYPES OF BUSINESS VOICE</span>
        <h2 id="vo-vt-h" className="sp-h2 sp-mt">
          Find the right
          <br />
          <em>voice setup.</em>
        </h2>
        <p className="sp-sub">Pick each one to see what it is and who it&apos;s for.</p>

        <div className="vo-bw">
          <div className="vo-tabs" role="tablist" aria-label="Types of business voice" aria-orientation="vertical" onKeyDown={onKey}>
            {TYPES.map((t, i) => (
              <button
                key={t.id}
                id={t.id}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-controls={`${t.id}-panel`}
                tabIndex={i === active ? 0 : -1}
                className={`vo-tb${i === active ? ' is-on' : ''}`}
                onClick={() => setActive(i)}
              >
                <span className="vo-tii" aria-hidden="true">
                  <t.Icon size={22} />
                </span>
                {t.tab}
              </button>
            ))}
          </div>

          <div className="vo-stage">
            {TYPES.map((t, i) => (
              <div
                key={t.id}
                id={`${t.id}-panel`}
                role="tabpanel"
                aria-labelledby={t.id}
                hidden={i !== active}
                tabIndex={0}
                className="vo-vpn"
              >
                <span className="vo-ti" aria-hidden="true">
                  <t.Icon size={32} color="#fff" />
                </span>
                <h3>{t.title}</h3>
                <p>{t.body}</p>
                <div className="vo-bf">
                  <span>BEST FOR</span>
                  {t.bestFor}
                </div>
                <div className="vo-vlinks">
                  <a
                    href="#get-started"
                    onClick={(e) => {
                      e.preventDefault();
                      goToForm(`Voice: ${t.ask}`);
                    }}
                  >
                    Ask about {t.ask} <span aria-hidden="true">→</span>
                  </a>
                  {t.more && (
                    <Link href={t.more.href} prefetch={prefetchFor(t.more.href)}>
                      {t.more.label} <span aria-hidden="true">→</span>
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default VoiceTypes;
