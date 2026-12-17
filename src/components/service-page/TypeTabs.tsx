'use client';

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import Link from 'next/link';
import { goToForm } from './goToForm';
import { prefetchFor } from '@/components/services/services-data';

/*
 * "Types of…" section: a vertical tablist beside one panel (Voice's "Find the
 * right VoIP phone system", SD-WAN's "How much backup do you need?"). Deep links
 * work: /services/voice#sip-trunking opens that tab. "Ask about…" pre-fills
 * the form with `${askPrefix}: ${ask}`.
 *
 * Every panel is in the HTML (inactive ones are `hidden`), so all of them are
 * crawlable. Icons come in as rendered Phosphor elements with no size set;
 * they default to 1em, so CSS font-size sizes them.
 */

export type TabType = {
  id: string;
  tab: string;
  icon: ReactNode;
  body: ReactNode;
  bestFor: string;
  ask: string;
  more?: { href: string; label: string };
};

type Props = {
  id: string;
  eyebrow: string;
  title: ReactNode;
  sub: string;
  label: string;
  types: TabType[];
  askPrefix: string;
  /** Optional note under the tabs. */
  tip?: ReactNode;
};

export function TypeTabs({ id, eyebrow, title, sub, label, types, askPrefix, tip }: Props) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  // Open the tab named in the URL hash, on load and when the hash changes.
  useEffect(() => {
    const fromHash = () => {
      const i = types.findIndex((t) => t.id === window.location.hash.slice(1));
      if (i >= 0) setActive(i);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, [types]);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    let next = active;
    if (e.key in step) next = (active + step[e.key] + types.length) % types.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = types.length - 1;
    else return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section className="sp-tt" aria-labelledby={id}>
      <div className="sp-w">
        <span className="sp-eb">{eyebrow}</span>
        <h2 id={id} className="sp-h2 sp-mt">
          {title}
        </h2>
        <p className="sp-sub">{sub}</p>

        <div className="sp-tt-bw">
          <div>
            <div className="sp-tt-tabs" role="tablist" aria-label={label} aria-orientation="vertical" onKeyDown={onKey}>
              {types.map((t, i) => (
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
                  className={`sp-tt-tb${i === active ? ' is-on' : ''}`}
                  onClick={() => setActive(i)}
                >
                  <span className="sp-tt-tii" aria-hidden="true">
                    {t.icon}
                  </span>
                  {t.tab}
                </button>
              ))}
            </div>
            {tip && <p className="sp-tt-tip">{tip}</p>}
          </div>

          <div className="sp-tt-stage">
            {types.map((t, i) => (
              <div
                key={t.id}
                id={`${t.id}-panel`}
                role="tabpanel"
                aria-labelledby={t.id}
                hidden={i !== active}
                tabIndex={0}
                className="sp-tt-pn"
              >
                <span className="sp-tt-ti" aria-hidden="true">
                  {t.icon}
                </span>
                <h3>{t.tab}</h3>
                <p>{t.body}</p>
                <div className="sp-tt-bf">
                  <span>BEST FOR</span>
                  {t.bestFor}
                </div>
                <div className="sp-tt-links">
                  <a
                    href="#get-started"
                    onClick={(e) => {
                      e.preventDefault();
                      goToForm(`${askPrefix}: ${t.ask}`);
                    }}
                  >
                    Ask about {t.ask}<span aria-hidden="true" className="max-[760px]:whitespace-nowrap"> →</span>
                  </a>
                  {t.more && (
                    <Link href={t.more.href} prefetch={prefetchFor(t.more.href)}>
                      {t.more.label}<span aria-hidden="true" className="max-[760px]:whitespace-nowrap"> →</span>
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

export default TypeTabs;
