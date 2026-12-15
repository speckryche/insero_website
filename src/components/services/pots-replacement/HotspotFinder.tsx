'use client';

import { useState } from 'react';
import Image from 'next/image';

/*
 * "Find the copper in your building." (prototype .hsw). Five numbered spots
 * on a cutaway of the shop; picking one fills the side panel with what that
 * line does and what usually replaces it. The spots are buttons labelled
 * with the device name, so the section works without seeing the picture.
 *
 * Below 700px the spots are too small and too close to tap, so they are
 * hidden and the same five buttons appear as a list under the picture (F-23).
 */

type Spot = { k: string; n: string; left: string; top: string; why: string; replace: string };

const SPOTS: Spot[] = [
  {
    k: 'alarm',
    n: 'Alarm panel',
    left: '7%',
    top: '48%',
    why: 'Your alarm calls the monitoring center over a phone line. If that line goes dead, alarms may not get through.',
    replace: 'A POTS replacement device or a cellular communicator your alarm company supports.',
  },
  {
    k: 'fax',
    n: 'Fax machine',
    left: '32%',
    top: '55%',
    why: 'Still how many pharmacies, clinics, suppliers and legal offices send documents.',
    replace: 'A fax-ready replacement line, or cloud fax that arrives as email.',
  },
  {
    k: 'elevator',
    n: 'Elevator emergency phone',
    left: '42%',
    top: '52%',
    why: "The phone in the elevator is there for emergencies, and it usually runs on copper.",
    replace: 'A POTS replacement made for elevator lines, with battery backup.',
  },
  {
    k: 'fire',
    n: 'Fire alarm panel',
    left: '64%',
    top: '47%',
    why: 'Fire panels typically report to monitoring over phone lines, and your local fire code official sets the rules for how.',
    replace: 'A replacement made for fire alarm reporting, coordinated with your fire alarm vendor.',
  },
  {
    k: 'gate',
    n: 'Door or gate entry',
    left: '75%',
    top: '48%',
    why: 'Buzzers and gate boxes often dial a phone to let visitors in.',
    replace: 'A POTS replacement device, or a modern cloud-based entry system.',
  },
];

const INTRO = {
  title: 'Five lines, one building',
  why: 'Many buildings have more copper lines than anyone remembers. Pick a number to see what each one does.',
  replace: "Something that works the same way, on a line that isn't being retired.",
};

export function HotspotFinder() {
  const [i, setI] = useState<number | null>(null);
  const s = i === null ? null : SPOTS[i];

  return (
    <div className="pr-hsw">
      <div className="pr-hsi">
        <Image
          src="/services/pots-replacement/building.webp"
          alt="Inside a small business: an alarm panel, a fax machine, an elevator emergency phone, a fire alarm panel and a door entry box, each wired to copper"
          width={1600}
          height={678}
          sizes="(min-width: 900px) 62vw, 92vw"
        />
        {SPOTS.map((p, n) => (
          <button
            key={p.k}
            type="button"
            className={`pr-hs${i === n ? ' is-on' : ''}`}
            style={{ left: p.left, top: p.top }}
            aria-pressed={i === n}
            aria-label={`${n + 1}: ${p.n}`}
            onClick={() => setI(n)}
          >
            {n + 1}
          </button>
        ))}
      </div>
      <ol className="pr-hsl" aria-label="Spots in the building">
        {SPOTS.map((p, n) => (
          <li key={p.k}>
            <button type="button" className={i === n ? 'is-on' : undefined} aria-pressed={i === n} onClick={() => setI(n)}>
              <b aria-hidden="true">{n + 1}</b>
              {p.n}
            </button>
          </li>
        ))}
      </ol>
      <div className="pr-hsp" aria-live="polite">
        <div className="pr-hsp-in" key={i ?? 'intro'}>
          <span className="sp-eb">{s ? 'WHAT THIS LINE DOES' : 'PICK A SPOT'}</span>
          <h3>{s ? `${(i ?? 0) + 1} · ${s.n}` : INTRO.title}</h3>
          <div className="pr-hb">
            <span>WHY IT MATTERS</span>
            <p>{s ? s.why : INTRO.why}</p>
          </div>
          <div className="pr-hb">
            <span>WHAT REPLACES IT</span>
            <p>{s ? s.replace : INTRO.replace}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HotspotFinder;
