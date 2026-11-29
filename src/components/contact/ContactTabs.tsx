'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { ChatsCircle, Receipt } from '@phosphor-icons/react';
import { ContactForm } from './ContactForm';

/*
 * "Choose one:" Talk to us / Bill review (prototype .tabs.big2). A real
 * tablist with arrow-key support. Both panes stay mounted (the inactive one is
 * hidden), so switching tabs never throws away what someone has typed.
 * /contact#bill-review or /contact?tab=bill-review opens the bill review tab
 * and scrolls it into view. The old /audit page 308s to the ?tab= form.
 */

const TABS = [
  { id: 'talk', Icon: ChatsCircle, t: 'Talk to us', d: 'Quotes, questions, anything' },
  { id: 'bill-review', Icon: Receipt, t: 'Bill review', d: "We'll explain your current bill" },
] as const;

export function ContactTabs() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const fromHash = () => {
      const wantsBill =
        window.location.hash === '#bill-review' ||
        new URLSearchParams(window.location.search).get('tab') === 'bill-review';
      if (!wantsBill) return;
      setActive(1);
      requestAnimationFrame(() => document.getElementById('ct-pick')?.scrollIntoView({ block: 'start' }));
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
    e.preventDefault();
    const next = e.key === 'Home' ? 0 : e.key === 'End' ? 1 : active === 0 ? 1 : 0;
    setActive(next);
    refs.current[next]?.focus();
  };

  return (
    <>
      <p className="ct-pick" id="ct-pick">
        Choose one:
      </p>
      <div className="ct-tabs" role="tablist" aria-labelledby="ct-pick" onKeyDown={onKey}>
        {TABS.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`ct-tab-${t.id}`}
            aria-selected={active === i}
            aria-controls={`ct-pane-${t.id}`}
            tabIndex={active === i ? 0 : -1}
            className={active === i ? 'is-on' : undefined}
            onClick={() => setActive(i)}
          >
            <span className="ct-ti" aria-hidden="true">
              <t.Icon size={24} />
            </span>
            <span className="ct-tt">
              <b>{t.t}</b>
              <small>{t.d}</small>
            </span>
          </button>
        ))}
      </div>
      {TABS.map((t, i) => (
        <div key={t.id} id={`ct-pane-${t.id}`} role="tabpanel" aria-labelledby={`ct-tab-${t.id}`} hidden={active !== i}>
          <ContactForm kind={i === 0 ? 'talk' : 'bill'} />
        </div>
      ))}
    </>
  );
}

export default ContactTabs;
