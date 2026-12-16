'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import { ArrowCounterClockwise, ArrowRight, Plus } from '@phosphor-icons/react';
import { goToForm } from '@/components/service-page/goToForm';

/*
 * "Try it. Build your rack." (prototype .rk). Add equipment and watch a 42U
 * rack fill up, with a rough read on whether that's a partial, half or full
 * rack, or more. Rack units (U) are the standard measure of rack space.
 *
 * The prototype also showed a "rough power" meter built from guessed kW per
 * device. The knowledge base has no power figures, so it's left out; the
 * section's callout above the demo (WEB 74) says power is the real spec.
 *
 * F-32: where the layout stacks (900px and below) the rack drawing ends up far
 * below the buttons, so a small horizontal rack right under them fills with
 * each item as it is added, and it carries the "5U of 42U" count. The
 * original meter is hidden there, so the count is announced once.
 *
 * N-20: "This rack is full" only when nothing fits (no free U). When the item
 * picked is bigger than the space left, it says so and keeps the read. "Ask
 * about this rack" hands the result to the form message ("Rack: 9U, partial
 * rack").
 */

type Kind = { n: string; label: string; u: number; c: string };

const KINDS: Kind[] = [
  { n: '1U server', label: '1U server', u: 1, c: '#2dd4bf' },
  { n: '2U server', label: '2U server', u: 2, c: '#14b8a6' },
  { n: 'Storage', label: 'Storage', u: 2, c: '#a78bfa' },
  { n: 'Switch', label: 'Network switch', u: 1, c: '#60a5fa' },
  { n: 'Firewall', label: 'Firewall', u: 1, c: '#f472b6' },
];

const RACK_U = 42;
const SMALLEST_U = Math.min(...KINDS.map((k) => k.u));
const START: Kind[] = [KINDS[1], KINDS[3], KINDS[0], KINDS[0]];

/** `short`: the label that goes into the form message. */
function fitFor(u: number, full: boolean) {
  if (full)
    return { t: 'Multiple racks or a cage', short: 'more than one rack or a cage', d: "This rack is full. You'd need more than one, or a private cage." };
  if (!u) return { t: 'Add some gear to see', short: '', d: 'Partial rack, half rack, full rack or a private cage.' };
  if (u <= 10) return { t: 'A partial rack', short: 'partial rack', d: 'A few rack units in a shared rack. A simple way to start.' };
  if (u <= 21) return { t: 'A half rack', short: 'half rack', d: 'Room for a small setup to grow, often with its own locked door.' };
  return { t: 'A full rack', short: 'full rack', d: 'A whole cabinet to yourself.' };
}

export function RackBuilder() {
  const [items, setItems] = useState<Kind[]>(START);
  // The item that didn't fit, if the last add overflowed.
  const [blocked, setBlocked] = useState<Kind | null>(null);
  // WEB 88a (Q1): what Clear removed, kept for 5 seconds so it can be undone.
  const [cleared, setCleared] = useState<Kind[] | null>(null);
  useEffect(() => {
    if (!cleared) return;
    const id = window.setTimeout(() => setCleared(null), 5000);
    return () => window.clearTimeout(id);
  }, [cleared]);
  const used = items.reduce((a, i) => a + i.u, 0);
  const left = RACK_U - used;
  // Full only when no item fits at all, and someone tried to add more.
  const full = !!blocked && left < SMALLEST_U;
  const fit = fitFor(used, full);
  const note =
    blocked && !full
      ? `Only ${left}U left: the ${blocked.label.replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase())} needs ${blocked.u}U. Add something smaller, or plan for a second rack.`
      : null;

  const add = (k: Kind) => {
    if (k.u > left) {
      setBlocked(k);
      return;
    }
    setBlocked(null);
    setCleared(null);
    setItems((prev) => [...prev, k]);
  };
  const ask = () => goToForm(`Rack: ${used}U, ${fit.short}`);

  return (
    <div className="co-rk">
      <div className="co-rkc">
        <h3>Add equipment</h3>
        {/* WEB 84b (P-12): stacked layouts only. Above the buttons and sticky
            under the header, so each tap shows its result without scrolling;
            the fit name is repeated here (aria-hidden: .co-fit announces it). */}
        <div className="co-mini" aria-live="polite">
          <b>
            {used}U of {RACK_U}U
          </b>
          <i aria-hidden="true">
            {items.map((k, n) => (
              <em key={n} style={{ width: `${(k.u * 100) / RACK_U}%`, background: k.c }} />
            ))}
          </i>
          <span className="co-mini-fit" aria-hidden="true">
            {fit.t}
          </span>
        </div>
        <div className="co-adds">
          {KINDS.map((k) => (
            <button key={k.n} type="button" onClick={() => add(k)}>
              <Plus size={14} weight="bold" aria-hidden="true" />
              {k.label}
              <span className="sr-only"> ({k.u}U)</span>
            </button>
          ))}
        </div>
        <div className="co-rst">
          <button
            type="button"
            disabled={!items.length}
            onClick={() => {
              setBlocked(null);
              setCleared(null);
              setItems((prev) => prev.slice(0, -1));
            }}
          >
            <ArrowCounterClockwise size={14} weight="bold" aria-hidden="true" />
            Remove last
          </button>
          <button
            type="button"
            disabled={!items.length}
            onClick={() => {
              setBlocked(null);
              setCleared(items);
              setItems([]);
            }}
          >
            Clear
          </button>
        </div>
        <div className="co-toast" role="status">
          {cleared && (
            <>
              <span>Rack cleared</span>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => {
                  setItems(cleared);
                  setCleared(null);
                }}
              >
                Undo
              </button>
            </>
          )}
        </div>

        <div className="co-meter" aria-live="polite">
          <span>SPACE USED (RACK UNITS, U)</span>
          <b>
            {used}U of {RACK_U}U
          </b>
          <i aria-hidden="true">
            <em style={{ width: `${Math.min(100, (used / RACK_U) * 100)}%` }} />
          </i>
        </div>
        <div className="co-fit" aria-live="polite">
          <span>LOOKS LIKE</span>
          <b>{fit.t}</b>
          <p>{note ?? fit.d}</p>
        </div>
        <button type="button" className="co-ask" disabled={!used} onClick={ask}>
          Ask about this rack <ArrowRight size={16} weight="bold" aria-hidden="true" />
        </button>
        <p className="sr-only">Opens the contact form below with your rack size filled in.</p>
        <p className="co-fine">Rough guide to space only. Real needs depend on your exact equipment.</p>
      </div>

      <div className="co-rack" aria-hidden="true">
        <div className="co-rtop">42U RACK</div>
        <div className="co-slots">
          {items.map((k, n) => (
            <div
              key={n}
              className={`co-dev${k.u === 1 ? ' is-1u' : ''}`}
              style={{ height: `${(k.u * 100) / RACK_U}%`, background: k.c, '--u': k.u } as CSSProperties}
            >
              <span>{k.n}</span>
              <i />
              <i />
            </div>
          ))}
          {/* WEB 88a (Q9): phones show only the filled units plus this bar. */}
          {left > 0 && <div className="co-free">{left}U free</div>}
        </div>
      </div>
    </div>
  );
}

export default RackBuilder;
