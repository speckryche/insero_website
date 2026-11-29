import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Check, FileText, MagnifyingGlass, MapPin } from '@phosphor-icons/react/dist/ssr';
import { BackupDemo } from './BackupDemo';

/*
 * The Internet page's own sections, from docs/prototype/internet.html:
 * three ways in, the comparison table, how we check an address, and the
 * backup band. Shared pieces (hero, carriers, FAQ, guides, form) live in
 * components/service-page and components/home.
 */

/* ───────────── Three ways to get connected ───────────── */

const WAYS = [
  {
    title: 'Wired',
    c: '#1fa64a',
    img: '/services/internet/wired.webp',
    lead: 'Fiber and cable, underground or on the pole.',
    body: 'The fastest, most reliable connections. Which wires reach your door depends on your address.',
    inc: 'Fiber (incl. dedicated) · Cable (coax)',
  },
  {
    title: 'Through the air',
    c: '#2f5fe0',
    img: '/services/internet/air.webp',
    lead: '4G/5G and fixed wireless from a nearby tower or antenna.',
    body: 'No digging, quick to install. Great as a main line in the right spot, or as a backup.',
    inc: '4G/5G · Fixed wireless',
  },
  {
    title: 'From the sky',
    c: '#7a3fe0',
    img: '/services/internet/sky.webp',
    lead: 'Satellite service that reaches almost anywhere.',
    body: "The answer when nothing else reaches, or a backup that doesn't share a single wire with your main line.",
    inc: 'Low-orbit (like Starlink) · Traditional satellite',
  },
];

export function ThreeWays() {
  return (
    <section className="in-ways" aria-labelledby="in-ways-h">
      <div className="sp-w">
        <div className="in-hd2">
          <h2 id="in-ways-h" className="sp-h2">
            Three ways to
            <br />
            <em>get connected.</em>
          </h2>
          <p className="sp-sub">
            Every internet connection reaches your building one of three ways. Which ones reach your door depends on
            your address.
          </p>
        </div>
        <div className="in-track">
          {WAYS.map((w) => (
            <article key={w.title} className="in-way" style={{ '--c': w.c } as CSSProperties}>
              <div className="in-wimg">
                <Image src={w.img} alt="" width={700} height={524} sizes="(min-width: 900px) 33vw, 100vw" />
              </div>
              <div className="in-wtx">
                <h3>{w.title}</h3>
                <p className="in-wl">{w.lead}</p>
                <p>{w.body}</p>
                <p className="in-inc">
                  <span>INCLUDES</span>
                  {w.inc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────── Compare, up close ───────────── */

const COLS = ['Download', 'Upload', 'Availability', 'Value'] as const;
const ROWS: { name: string; v: [number, number, number, number] }[] = [
  { name: 'Fiber', v: [5, 5, 3, 3] },
  { name: 'Cable (coax)', v: [4, 2, 5, 4] },
  { name: '4G/5G & fixed wireless', v: [3, 2, 4, 4] },
  { name: 'Satellite (Starlink)', v: [3, 2, 5, 3] },
];

export function CompareTable() {
  return (
    <section className="in-close" aria-labelledby="in-close-h">
      <div className="sp-w">
        <div>
          <span className="sp-eb">COMPARE, UP CLOSE</span>
          <h2 id="in-close-h" className="sp-h2 sp-mt">
            Not all connections <em>are equal.</em>
          </h2>
          <p className="sp-sub">Here&apos;s how the four main types of business internet compare, in plain terms.</p>
        </div>
        <div className="in-spec">
          <table>
            <caption className="sr-only">General comparison of business internet types, rated out of 5</caption>
            <thead>
              <tr>
                <th scope="col">
                  <span className="sr-only">Type</span>
                </th>
                {COLS.map((c) => (
                  <th key={c} scope="col">
                    {c.toUpperCase()}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r.name}>
                  <th scope="row">{r.name}</th>
                  {r.v.map((n, i) => (
                    <td key={COLS[i]}>
                      <span className="in-dt" aria-hidden="true">
                        {[0, 1, 2, 3, 4].map((k) => (
                          <i key={k} className={k < n ? 'on' : undefined} />
                        ))}
                      </span>
                      <span className="sr-only">{n} of 5</span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="in-k">
            General comparison. Real speeds and prices depend on your address and the carrier. Dedicated internet
            access (DIA) over fiber adds bandwidth that&apos;s yours alone and an uptime commitment in the
            carrier&apos;s service level agreement (SLA).
          </p>
        </div>
      </div>
    </section>
  );
}

/* ───────────── How we check your address ───────────── */

const STEPS = [
  { Icon: MapPin, t: 'You tell us where', d: 'Your address, plus anything we should know: team size, current provider, contract end date.' },
  { Icon: MagnifyingGlass, t: 'We check every carrier', d: 'Wired, wireless and satellite: who actually serves your building, not just your zip code.' },
  { Icon: FileText, t: 'We get the quotes', d: 'Real pricing and install timelines, straight from each carrier.' },
  { Icon: Check, t: 'You pick what fits', d: 'We lay it out and give you our honest pick. No pressure.' },
];

const LOOK = [
  'Every carrier that serves your exact address',
  "Speed you need vs. speed you're paying for",
  'Install timeline',
  'Contract length and fine print',
  'Total monthly cost, including fees',
  'A backup option, if uptime matters',
];

export function CheckSteps() {
  return (
    <section className="in-check" aria-labelledby="in-check-h">
      <div className="sp-w">
        <div className="in-c2hd">
          <span className="sp-eb">HOW WE CHECK YOUR ADDRESS</span>
          <h2 id="in-check-h" className="sp-h2 sp-mt">
            You send an address.
            <br />
            <em>We do the digging.</em>
          </h2>
        </div>
        <ol className="in-row4">
          {STEPS.map(({ Icon, t, d }, i) => (
            <li key={t} className={i === STEPS.length - 1 ? 'is-last' : undefined}>
              <span className="in-hn" aria-hidden="true">
                <Icon size={24} weight={i === STEPS.length - 1 ? 'bold' : 'regular'} />
              </span>
              <small>STEP {i + 1}</small>
              <b>{t}</b>
              <p>{d}</p>
            </li>
          ))}
        </ol>
        <div className="in-look">
          <h3>What we look at</h3>
          <ul>
            {LOOK.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Backup internet ───────────── */

export function BackupBand() {
  return (
    <section className="in-bk" aria-labelledby="in-bk-h">
      <div className="sp-w">
        <div>
          <span className="sp-eb in-eb-dark">BACKUP INTERNET</span>
          <h2 id="in-bk-h" className="sp-h2 sp-mt">
            One line goes down.
            <br />
            <em>You stay online.</em>
          </h2>
          <p>
            A wired main line plus a wireless or satellite backup don&apos;t share the same weak spots. Add SD-WAN
            (a software-defined wide area network) and it switches over on its own.
          </p>
          <Link href="/services/sdwan">
            See SD-WAN <span aria-hidden="true">→</span>
          </Link>
        </div>
        <BackupDemo />
      </div>
    </section>
  );
}
