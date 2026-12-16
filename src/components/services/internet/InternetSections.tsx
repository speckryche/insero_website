import Link from 'next/link';
import { Check, FileText, MagnifyingGlass, MapPin } from '@phosphor-icons/react/dist/ssr';
import { BackupDemo } from './BackupDemo';
import { PhoneToggle } from '@/components/ui/PhoneToggle';
import type { Way } from '@/components/service-page/WaysTrack';
import type { Step } from '@/components/service-page/StepsRow';

/*
 * The Internet page's own sections and data, from
 * docs/prototype/internet.html: the three ways in and the steps (rendered by
 * the shared WaysTrack / StepsRow), the comparison table and the backup
 * band. Shared pieces live in components/service-page and components/home.
 */

/* ───────────── Three ways to get connected ───────────── */

export const INTERNET_WAYS: Way[] = [
  {
    title: 'Wired',
    c: '#1fa64a',
    img: '/services/internet/wired.webp',
    w: 800,
    h: 599,
    lead: 'Fiber and cable, underground or on the pole.',
    body: 'Fiber is the fastest and most reliable; cable is widely available. Which wires reach your door depends on your address.',
    inc: 'Fiber (including dedicated internet access) · Cable (coax)',
  },
  {
    title: 'Through the air',
    c: '#2f5fe0',
    img: '/services/internet/air.webp',
    w: 800,
    h: 599,
    lead: '4G/5G and fixed wireless from a nearby tower or antenna.',
    body: 'No digging, quick to install. Great as a main line in the right spot, or as a backup.',
    inc: '4G/5G · Fixed wireless',
  },
  {
    title: 'From the sky',
    c: '#7a3fe0',
    img: '/services/internet/sky.webp',
    w: 800,
    h: 600,
    lead: 'Satellite service that reaches almost anywhere.',
    body: "The answer when nothing else reaches, or a backup that doesn't share a single wire with your main line.",
    inc: 'Low Earth orbit (like Starlink) · Traditional satellite',
  },
];

/* ───────────── Compare, up close ───────────── */

const COLS = ['Download', 'Upload', 'Availability', 'Price for speed'] as const;
const ROWS: { name: string; v: [number, number, number, number] }[] = [
  { name: 'Fiber', v: [5, 5, 3, 3] },
  { name: 'Cable (coax)', v: [4, 2, 4, 4] },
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
          <p className="sp-sub">Here&apos;s how they stack up, with wired split into fiber and cable.</p>
        </div>
        {/* Phones (WEB 71c): the table starts folded behind this button. */}
        <PhoneToggle label="Compare in detail" controls="in-spec" />
        <div className="in-spec" id="in-spec">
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
                    <td key={COLS[i]} data-label={COLS[i]}>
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

export const INTERNET_STEPS: Step[] = [
  { Icon: MapPin, t: 'You tell us where', d: 'Your address, plus anything we should know: team size, current provider, contract end date.' },
  { Icon: MagnifyingGlass, t: 'We check who serves you', d: 'Wired, wireless and satellite: who actually serves your building, not just your zip code.' },
  { Icon: FileText, t: 'We get the quotes', d: 'Real pricing and install timelines, straight from each carrier.' },
  { Icon: Check, t: 'You pick what fits', d: 'We lay it out and give you our honest pick. No pressure.' },
];

export const INTERNET_LOOK = [
  'The carriers available at your exact address',
  "Speed you need vs. speed you're paying for",
  'Install timeline',
  'Contract length and fine print',
  'Total monthly cost, including fees',
  'A backup option, if uptime matters',
];

/* ───────────── Backup internet ───────────── */

export function BackupBand() {
  return (
    <section className="in-bk" aria-labelledby="in-bk-h">
      <div className="sp-w">
        <div>
          <span className="sp-eb in-eb-dark">BACKUP INTERNET</span>
          <h2 id="in-bk-h" className="sp-h2 sp-mt">
            Stay online <em>when one line drops.</em>
          </h2>
          <p>
            A wired main line and a wireless or satellite backup don&apos;t share the same weak spots. Add SD-WAN
            (a software-defined wide area network) and traffic moves to the backup on its own.
          </p>
          <Link href="/services/sd-wan">
            See SD-WAN<span aria-hidden="true" className="max-[760px]:whitespace-nowrap"> →</span>
          </Link>
        </div>
        <BackupDemo />
      </div>
    </section>
  );
}
