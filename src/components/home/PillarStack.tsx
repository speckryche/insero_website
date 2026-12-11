import type { CSSProperties } from 'react';
import Link from 'next/link';
import { CardVideo } from './CardVideo';
import { logoSize } from './carrier-logo-size';

/*
 * The four pillar cards, layout "A + C" (WEB 38). Every card sticks at the
 * same top offset and sits above the one before, so each new card fully
 * covers the last. The scene video fills the card; a tab strip runs across
 * the top and a frosted panel on the left holds the copy (the scenes keep
 * their subject on the right). Copy is the spec's, verbatim.
 * Below 900px the cards are not sticky (a phone card is taller than the
 * screen, so the next card would cover its buttons) and stack as tabs, a
 * 16:9 scene, then the copy on the card colour.
 */

type Pillar = {
  id: string;
  tab: string;
  title: string;
  lead: string;
  leadEm: string;
  body: string;
  logos: { name: string; src: string; h?: number }[];
  talk: string;
  explore: string;
  href: string;
  video: string;
  videoLabel: string;
  /** object-position for the scene; nudged per card if the panel would cover the subject. */
  pos?: string;
  // `tx` is the accent for text on the frosted panel and the tab strip, where
  // it must pass WCAG AA (4.5:1 small, 3:1 large) over any scene. Defaults to ac.
  colors: { bg: string; ac: string; c1: string; tx?: string };
};

const PILLARS: Pillar[] = [
  {
    id: 'svc-internet',
    tab: 'Internet',
    title: 'Internet.',
    lead: 'Every internet option.',
    leadEm: 'Side by side.',
    body: 'Fiber, coax, 5G wireless and satellite. We compare the carriers available at your address and line up the quotes so you can compare in one place.',
    logos: [
      { name: 'AT&T', src: '/home/carriers/att.svg' },
      { name: 'Comcast Business', src: '/home/carriers/comcast.svg' },
      { name: 'Lumen', src: '/home/carriers/lumen.png' },
    ],
    talk: "Let's talk internet",
    explore: 'Explore internet',
    href: '/services/internet',
    video: 'internet',
    videoLabel: 'A small office on a floating grass island, wired to the internet by a glowing green cable.',
    colors: { bg: '#ecf8ef', ac: 'var(--color-green-bright)', c1: '#0f3b22', tx: 'var(--color-green-text)' },
  },
  {
    id: 'svc-voice',
    tab: 'Voice',
    title: 'Voice.',
    lead: 'Business voice,',
    leadEm: 'minus the guesswork.',
    body: 'Hosted PBX (a phone system run in the cloud), contact center, SIP trunks (internet lines for the phone system you already have) and POTS replacement (for old copper phone lines). We line up voice options that fit how your team actually works.',
    logos: [
      { name: 'Nextiva', src: '/home/carriers/nextiva.svg' },
      { name: 'RingCentral', src: '/home/carriers/ringcentral.svg' },
      { name: 'Zoom', src: '/home/carriers/zoom.png' },
    ],
    talk: "Let's talk voice",
    explore: 'Explore voice',
    href: '/services/voice',
    video: 'voice',
    videoLabel: 'An orange desk telephone on a floating grass island in warm clouds, connected by a glowing green cable.',
    colors: { bg: '#fff3ea', ac: '#d4601a', c1: '#4a1e07', tx: '#b8500f' },
  },
  {
    id: 'svc-sd-wan',
    tab: 'SD-WAN',
    title: 'SD-WAN.',
    lead: 'Stay online',
    leadEm: 'when a line goes down.',
    body: "Redundancy built in. Backup connections and SD-WAN (software that steers your traffic across more than one line) switch over on their own, so one outage doesn't stop the business.",
    logos: [
      { name: 'AireSpring', src: '/home/carriers/airespring.png', h: 28 },
      { name: 'Bigleaf Networks', src: '/home/carriers/bigleaf.png' },
      { name: 'Arista', src: '/home/carriers/arista.png', h: 18 },
    ],
    talk: "Let's talk SD-WAN",
    explore: 'Explore SD-WAN',
    href: '/services/sd-wan',
    video: 'sdwan',
    videoLabel: 'An office on a floating island with two cables; one sparks out and the backup keeps it connected.',
    colors: { bg: '#edf3ff', ac: '#2f5fe0', c1: '#0e1d4d' },
  },
  {
    id: 'svc-security',
    tab: 'Security',
    title: 'Security.',
    lead: 'Protection that fits',
    leadEm: 'how you work.',
    body: 'Firewall, threat detection and compliance support from the providers we work with, quoted the same side-by-side way.',
    logos: [
      { name: 'Aryaka', src: '/home/carriers/aryaka.png', h: 24 },
      { name: 'Cato Networks', src: '/home/carriers/cato.png', h: 34 },
      { name: 'Cloudflare', src: '/home/carriers/cloudflare.png', h: 30 },
    ],
    talk: "Let's talk security",
    explore: 'Explore security',
    href: '/services/security',
    video: 'security',
    videoLabel: 'An office on a floating island at dusk, guarded by a glowing purple shield gate.',
    colors: { bg: '#f5efff', ac: '#7a3fe0', c1: '#2b1052' },
  },
];

const TOP = 88;

export function PillarStack() {
  return (
    <div className="pt-[7vh] pb-[4vh] font-display">
      <section aria-label="Our four services" className="mx-auto w-[min(1240px,92vw)] pb-[10vh]">
        {PILLARS.map((p, i) => (
          <PillarCard key={p.id} p={p} z={i + 1} />
        ))}
      </section>
    </div>
  );
}

function PillarCard({ p, z }: { p: Pillar; z: number }) {
  return (
    <>
      {/* In-flow jump target: a sticky card's own position moves, so the tabs aim here. */}
      <span id={p.id} aria-hidden="true" className="block h-0" style={{ scrollMarginTop: TOP }} />
      <article
        aria-labelledby={`${p.id}-h`}
        style={
          {
            top: TOP,
            zIndex: z,
            '--bg': p.colors.bg,
            '--ac': p.colors.ac,
            '--c1': p.colors.c1,
            '--tx': p.colors.tx ?? p.colors.ac,
          } as CSSProperties
        }
        className="sticky mb-[8vh] h-[600px] overflow-hidden rounded-[28px] bg-(--bg) shadow-[0_-6px_30px_rgba(20,32,44,.08)] max-[899px]:static max-[899px]:h-auto max-[899px]:mb-[6vh]"
      >
        <nav
          aria-label="Jump to a service"
          className="absolute inset-x-0 top-0 z-[3] flex h-[44px] bg-white/92 backdrop-blur-[8px] max-[899px]:static max-[899px]:overflow-x-auto"
        >
          {PILLARS.map((t) => {
            const on = t.id === p.id;
            return (
              <a
                key={t.id}
                href={`#${t.id}`}
                aria-current={on ? 'true' : undefined}
                className={`flex flex-1 shrink-0 items-center justify-center border-b-[3px] px-[14px] text-[13px] font-bold whitespace-nowrap no-underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#14202c] ${
                  on ? 'border-(--ac) bg-white text-(--tx)' : 'border-transparent text-[#4a5866] hover:text-[#14202c]'
                }`}
              >
                {t.tab}
              </a>
            );
          })}
        </nav>

        <div className="absolute inset-0 bg-[#cfe3f7] max-[899px]:relative max-[899px]:inset-auto max-[899px]:aspect-video">
          <CardVideo name={p.video} label={p.videoLabel} pos={p.pos} />
        </div>

        <div className="absolute top-[72px] bottom-[28px] left-[28px] z-[2] flex w-[440px] flex-col rounded-[22px] bg-white/84 px-[24px] py-[30px] backdrop-blur-[10px] max-[899px]:static max-[899px]:w-auto max-[899px]:rounded-none max-[899px]:bg-transparent max-[899px]:px-[clamp(20px,5vw,32px)] max-[899px]:pt-[24px] max-[899px]:pb-[28px] max-[899px]:backdrop-blur-none">
          <h2
            id={`${p.id}-h`}
            className="text-[52px] font-extrabold! leading-[1]! tracking-[-.03em] text-(--tx)! max-[899px]:text-[clamp(40px,11vw,52px)]"
          >
            {p.title}
          </h2>
          <h3 className="mt-[12px] text-[21px] font-bold! leading-[1.2]! tracking-[-.02em] text-(--c1)!">
            {p.lead}
            <br />
            <em className="text-(--tx) not-italic">{p.leadEm}</em>
          </h3>
          <p className="mt-[12px] text-[15px] leading-[1.55] text-[#2c3a47]">{p.body}</p>
          <div className="mt-auto pt-[18px]">
            <div className="flex flex-wrap items-center gap-[6px]">
              {p.logos.map((l) => (
                <span
                  key={l.name}
                  className="grid h-[44px] w-[92px] place-items-center rounded-[10px] bg-white shadow-[0_2px_8px_rgba(20,32,44,.08)]"
                >
                  {/* Plain <img>: several of these are SVG, which next/image won't optimise. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={l.src}
                    {...logoSize(l.src)}
                    alt={`${l.name} logo`}
                    style={{ maxHeight: Math.round((l.h ?? 26) * 0.85) }}
                    className="h-auto w-auto max-w-[74px]"
                    loading="lazy"
                    decoding="async"
                  />
                </span>
              ))}
              <span className="ml-[2px] text-[14px] font-bold text-(--c1)">and more</span>
            </div>
            <div className="mt-[18px] flex flex-wrap items-center gap-x-[12px] gap-y-[10px]">
              <a
                href="#get-started"
                className="inline-flex h-[48px] items-center gap-[8px] rounded-[12px] bg-(--ac) px-[14px] text-[19px] font-bold text-white no-underline"
              >
                {p.talk} <span aria-hidden="true">→</span>
              </a>
              <Link
                href={p.href}
                className="inline-flex min-h-[44px] items-center gap-[6px] rounded-[4px] text-[15px] font-bold whitespace-nowrap text-(--c1) no-underline underline-offset-[4px] hover:underline focus-visible:underline"
              >
                {p.explore} <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}

export default PillarStack;
