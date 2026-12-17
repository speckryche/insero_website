import type { CSSProperties } from 'react';
import Link from 'next/link';
import { CardVideo } from './CardVideo';
import { PillarTabs, type PillarTab } from './PillarTabs';
import { logoSize } from './carrier-logo-size';
import { PillarMore } from './PillarMore';

/*
 * The four pillar cards, layout "A + C" (WEB 38). Every card sticks at the
 * same top offset and sits above the one before, so each new card fully
 * covers the last. The scene video fills the card and a frosted panel on the
 * left holds the copy (the scenes keep their subject on the right). Copy is
 * the spec's, verbatim.
 *
 * One shared tab strip (WEB 42, PillarTabs) is pinned under the header while
 * the stack is on screen. Cards stick TUCK px higher than the strip's bottom
 * edge, so their rounded top corners sit hidden under the (opaque) strip and
 * the strip's own rounded top corners read as the card's: card 1 looks as it
 * did, and cards 2-4 slide up, rounded, and tuck under the strip.
 *
 * Below 900px there is no strip and the cards are not sticky (a phone card is
 * taller than the screen, so the next card would cover its buttons): they
 * stack as a 16:9 scene, then the copy on the card colour.
 */

type Pillar = {
  id: string;
  tab: string;
  title: string;
  lead: string;
  leadEm: string;
  body: string;
  /** `pre`: small text above the mark, for a logo that doesn't carry the
   *  product name (WEB 76f: "VeloCloud by" over the Arista mark). */
  logos: { name: string; src: string; h?: number; pre?: string }[];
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
    lead: 'Your internet options,',
    leadEm: 'compared.',
    body: 'Fiber, coax, 5G wireless and satellite. We check the carriers available at your address and line up their quotes in one place.',
    logos: [
      { name: 'AT&T', src: '/home/carriers/att.svg' },
      { name: 'Comcast Business', src: '/home/carriers/comcast.svg' },
      { name: 'Lumen', src: '/home/carriers/lumen.svg' },
    ],
    talk: "Let's talk internet",
    explore: 'Explore internet',
    href: '/services/internet',
    video: 'internet',
    videoLabel: 'A small office on a floating grass island, wired to the internet by a glowing green cable.',
    colors: { bg: '#ecf8ef', ac: 'var(--color-internet)', c1: '#0f3b22', tx: 'var(--color-internet-text)' },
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
      { name: 'Zoom', src: '/home/carriers/zoom.svg' },
    ],
    talk: "Let's talk voice",
    explore: 'Explore voice',
    href: '/services/voice',
    video: 'voice',
    videoLabel: 'An orange desk telephone on a floating grass island in warm clouds, connected by a glowing green cable.',
    colors: { bg: '#fff3ea', ac: 'var(--color-voice)', c1: '#4a1e07', tx: 'var(--color-voice-text)' },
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
      { name: 'VeloCloud by Arista', src: '/home/carriers/arista.png', h: 18, pre: 'VeloCloud by' },
    ],
    talk: "Let's talk SD-WAN",
    explore: 'Explore SD-WAN',
    href: '/services/sd-wan',
    video: 'sdwan',
    videoLabel: 'An office on a floating island with two cables; one sparks out and the backup keeps it connected.',
    colors: { bg: '#edf3ff', ac: 'var(--color-sdwan)', c1: '#0e1d4d' },
  },
  {
    id: 'svc-security',
    tab: 'Security',
    title: 'Security.',
    lead: 'Protection that fits',
    leadEm: 'how you work.',
    body: 'Firewalls, managed security and endpoint protection, sized for you and quoted with the trade-offs laid out.',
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
    colors: { bg: '#f5efff', ac: 'var(--color-security)', c1: '#2b1052' },
  },
];

const TOP = 88; // header height: where the strip sticks
const STRIP = 44; // strip height
const TUCK = 28; // how far each card's top runs under the strip (= corner radius)
const CARD_TOP = TOP + STRIP - TUCK; // where the cards stick
const CARD_H = 600 - STRIP + TUCK; // strip + visible card = 600, as before

const TABS: PillarTab[] = PILLARS.map((p) => ({
  id: p.id,
  tab: p.tab,
  bg: p.colors.bg,
  ac: p.colors.ac,
  tx: p.colors.tx ?? p.colors.ac,
}));

export function PillarStack() {
  return (
    <div className="pt-[7vh] pb-[4vh] font-display max-[759px]:pt-[24px] max-[759px]:pb-0">
      <section aria-label="Our four services" className="mx-auto w-[min(1240px,92vw)] pb-[10vh] max-[759px]:pb-[40px]">
        {/* pt = STRIP - TUCK: card 1's top runs TUCK px under the strip. */}
        <div className="relative flow-root pt-[16px] max-[899px]:pt-0">
          {/* The strip's track ends one visible card-height (plus the cards'
              8vh bottom margin) above the stack's end, so the strip starts to
              scroll away the moment card 4 does. flow-root keeps card 4's margin
              inside the wrapper (no collapse). Every card keeps that margin,
              the last included, or cards 1-3 would leave before 4 sticks. */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 z-[10] max-[899px]:hidden"
            style={{ bottom: `calc(${CARD_H - TUCK}px + 8vh)` }}
          >
            <PillarTabs tabs={TABS} cardTop={CARD_TOP} />
          </div>
          {PILLARS.map((p, i) => (
            <PillarCard key={p.id} p={p} z={i + 1} />
          ))}
        </div>
      </section>
    </div>
  );
}

function PillarCard({ p, z }: { p: Pillar; z: number }) {
  return (
    <>
      {/* In-flow jump target: a sticky card's own position moves, so the tabs aim here. */}
      <span id={p.id} aria-hidden="true" className="block h-0" style={{ scrollMarginTop: CARD_TOP }} />
      <article
        aria-labelledby={`${p.id}-h`}
        tabIndex={-1}
        style={
          {
            top: CARD_TOP,
            height: CARD_H,
            zIndex: z,
            '--bg': p.colors.bg,
            '--ac': p.colors.ac,
            '--c1': p.colors.c1,
            '--tx': p.colors.tx ?? p.colors.ac,
          } as CSSProperties
        }
        className="pc-card sticky mb-[8vh] overflow-hidden rounded-[28px] bg-(--bg) shadow-[0_-6px_30px_rgba(20,32,44,.08)] outline-none max-[899px]:static max-[899px]:h-auto! max-[899px]:mb-[6vh] max-[759px]:mb-[16px]"
      >
        <div className="absolute inset-0 bg-[#cfe3f7] max-[899px]:relative max-[899px]:inset-auto max-[899px]:aspect-video">
          <CardVideo name={p.video} label={p.videoLabel} pos={p.pos} />
        </div>

        <div className="absolute top-[56px] bottom-[28px] left-[28px] z-[2] flex w-[440px] flex-col rounded-[22px] bg-white/84 px-[24px] py-[30px] backdrop-blur-[10px] max-[899px]:static max-[899px]:w-auto max-[899px]:rounded-none max-[899px]:bg-transparent max-[899px]:px-[clamp(20px,5vw,32px)] max-[899px]:pt-[24px] max-[899px]:pb-[28px] max-[899px]:backdrop-blur-none max-[759px]:pt-[18px] max-[759px]:pb-[20px]">
          <h2
            id={`${p.id}-h`}
            className="text-[min(38px,var(--h1-cap,38px))] font-extrabold! leading-[1]! tracking-[-.03em] text-(--tx)!"
          >
            {p.title}
          </h2>
          <h3 className="mt-[12px] text-[21px] max-[759px]:mt-[8px] font-bold! leading-[1.2]! tracking-[-.02em] text-(--c1)!">
            {p.lead}
            <br />
            <em className="text-(--tx) not-italic">{p.leadEm}</em>
          </h3>
          <p id={`${p.id}-more-body`} className="pc-more mt-[12px] text-[15px] leading-[1.55] text-[#2c3a47]">
            {p.body}
          </p>
          <div className="mt-auto pt-[18px] max-[759px]:pt-[14px]">
            <div id={`${p.id}-more-logos`} className="pc-more flex flex-wrap items-center gap-[6px]">
              {p.logos.map((l) => (
                <span
                  key={l.name}
                  className={`grid h-[44px] w-[92px] place-items-center rounded-[10px] bg-white shadow-[0_2px_8px_rgba(20,32,44,.08)]${l.pre ? ' content-center gap-[3px]' : ''}`}
                >
                  {l.pre && (
                    <span className="text-[10px] leading-none font-bold tracking-[.01em] text-[#33475b]">{l.pre}</span>
                  )}
                  {/* Plain <img>: several of these are SVG, which next/image won't optimise. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={l.src}
                    {...logoSize(l.src)}
                    alt={l.pre ? `${l.name.replace(l.pre, '').trim()} logo` : `${l.name} logo`}
                    style={{ maxHeight: Math.round((l.h ?? 26) * 0.85) }}
                    className="h-auto w-auto max-w-[74px]"
                    loading="lazy"
                    decoding="async"
                  />
                </span>
              ))}
              <span className="ml-[2px] text-[14px] font-bold text-(--c1)">and more</span>
            </div>
            <div className="pc-btns mt-[18px] flex flex-wrap items-center gap-x-[12px] gap-y-[10px]">
              <a
                href="#get-started"
                className="inline-flex h-[48px] items-center gap-[8px] rounded-[12px] bg-accent-cta px-[14px] text-[19px] font-bold text-white no-underline transition-colors hover:bg-accent-cta-hover"
              >
                {p.talk}<span aria-hidden="true" className="max-[760px]:whitespace-nowrap"> →</span>
              </a>
              <PillarMore
                controls={`${p.id}-more-body ${p.id}-more-logos ${p.id}-more-explore`}
                topic={p.tab}
              />
              <Link
                id={`${p.id}-more-explore`}
                href={p.href}
                className="pc-more inline-flex min-h-[44px] items-center gap-[6px] rounded-[4px] text-[15px] font-bold whitespace-nowrap text-(--c1) no-underline underline-offset-[4px] hover:underline focus-visible:underline"
              >
                {p.explore}<span aria-hidden="true" className="max-[760px]:whitespace-nowrap"> →</span>
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}

export default PillarStack;
