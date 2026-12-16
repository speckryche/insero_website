import type { CSSProperties } from 'react';
import Link from 'next/link';
import { SwipeRow } from '@/components/ui/SwipeRow';

/*
 * "Learn the basics." (spec section.learn). Three guide covers as tilted
 * booklets with a darker spine; the INZO art fades up into the cover colour.
 * On hover a cover straightens and lifts. Each links to its article.
 */

export type Guide = {
  href: string;
  bg: string;
  r: string;
  kicker: string;
  title: string;
  /** Cover art; without it the cover is the colour and title only. */
  img?: string;
  alt: string;
  blurb: string;
  /** Pill text on the cover; defaults to "Insero · guide". */
  pill?: string;
};

export const GUIDES: Guide[] = [
  {
    href: '/resources/how-a-telecom-broker-works',
    bg: '#028145',
    r: '-3deg',
    kicker: 'HOW WE WORK',
    title: 'How a Telecom Broker Actually Works (And Why It Costs You Nothing)',
    img: '/home/learn/broker.jpg',
    alt: 'INZO the robot at a chalkboard, pointing to a diagram of three carrier towers feeding one office building',
    blurb: 'The honest answer to “how do you not charge me?” — plus what brokers do that going direct doesn\'t.',
  },
  {
    href: '/resources/pots-line-replacement-options',
    bg: '#bd581e',
    r: '2deg',
    kicker: 'POTS REPLACEMENT',
    title: 'POTS Lines Are Going Away: Your Replacement Options',
    img: '/home/learn/pots.jpg',
    alt: 'INZO the robot holding an old rotary telephone in one hand and a small modern router in the other',
    blurb: 'Copper lines are being retired and getting pricier. How to plan the move for alarms, elevators, fax and more.',
  },
  {
    href: '/resources/fiber-vs-cable-business-internet',
    bg: '#1f4398',
    r: '-2deg',
    kicker: 'INTERNET',
    title: 'Fiber vs Cable for Business: An Honest Comparison',
    img: '/home/learn/fiber-vs-cable.jpg',
    alt: 'INZO the robot at a workbench comparing a glowing fiber optic strand with a coaxial cable',
    blurb: 'Fiber is usually right — but not always. When cable still wins, and how to find what\'s available at your address.',
  },
];

// Cover box. FULL is the tilted booklet; COMPACT (phone SwipeRow, WEB 71a) is
// shorter, flat, with a shadow small enough not to be clipped by the row.
const FULL =
  'aspect-[3/4.1] shadow-[0_26px_50px_rgba(20,32,44,.22),inset_14px_0_0_rgba(0,0,0,.18)] transition-[transform,box-shadow] duration-[350ms] group-hover:[transform:rotate(0)_translateY(-8px)] group-hover:shadow-[0_34px_64px_rgba(20,32,44,.28),inset_14px_0_0_rgba(0,0,0,.18)] motion-reduce:transition-none motion-reduce:group-hover:[transform:rotate(0)]';
const COMPACT = 'aspect-[5/4] shadow-[0_6px_14px_rgba(20,32,44,.16),inset_14px_0_0_rgba(0,0,0,.18)]';

/** One tilted guide cover with its blurb. Shared with the service pages. */
export function GuideBooklet({
  g,
  blurb = true,
  meta,
  asLink = true,
  compact = false,
}: {
  g: Guide;
  blurb?: boolean;
  meta?: string;
  /** false renders the cover as a plain figure (e.g. on the article itself). */
  asLink?: boolean;
  /** Shorter, untilted card for the phone SwipeRow (WEB 71a). */
  compact?: boolean;
}) {
  const style = { '--bg': g.bg, '--r': compact ? '0deg' : g.r } as CSSProperties;
  const inner = (
    <>
      <div className={`relative flex ${compact ? COMPACT : FULL} [transform:rotate(var(--r))] flex-col overflow-hidden rounded-[10px_22px_22px_10px] bg-(--bg) text-white`}
      >
        <span
          className={`${compact ? 'pt-[20px] pl-[34px]' : 'pt-[28px] pl-[40px]'} pr-[26px] text-[12px] font-extrabold tracking-[.16em]`}
        >
          {g.kicker}
        </span>
        <b
          className={`relative z-[2] pr-[24px] ${compact ? 'pt-[8px] pl-[34px] text-[19px]' : 'pt-[12px] pl-[40px] text-[clamp(20px,1.9vw,28px)]'} leading-[1.14] font-extrabold tracking-[-.02em]`}
        >
          {g.title}
        </b>
        {g.img && (
          <div
            className={`absolute right-0 bottom-0 left-0 ${compact ? 'h-[52%]' : 'h-[62%]'} [mask-image:linear-gradient(transparent,#000_22%)]`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={g.img}
              alt={g.alt}
              loading="lazy"
              decoding="async"
              className="block h-full w-full object-cover object-[50%_70%] transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          </div>
        )}
        {/* N-30: a solid white pill and the cover colour darkened 20%, so the
            label reads at 5.5:1 or better on every cover, whatever the art
            behind it (the 92% pill let the image through: 4.14-4.45:1). */}
        <span
          className={`absolute ${compact ? 'bottom-[14px] left-[34px]' : 'bottom-[18px] left-[40px]'} z-[3] rounded-full bg-white px-[12px] py-[6px] text-[13px] max-[761px]:text-[14px] font-extrabold text-[color-mix(in_srgb,var(--bg)_80%,#000)]`}
        >
          {g.pill ?? 'Insero · guide'}
        </span>
      </div>
      {blurb && <p className="mt-[22px] px-[6px] text-[16px] leading-[1.5] text-[#33475b]">{g.blurb}</p>}
      {meta && <p className="mt-[16px] px-[6px] text-[14px] font-bold text-[#5b6875]">{meta}</p>}
    </>
  );
  return asLink ? (
    <Link href={g.href} style={style} className="group text-inherit no-underline">
      {inner}
    </Link>
  ) : (
    <div style={style} className="text-inherit">
      {inner}
    </div>
  );
}

export function LearnBooklets() {
  return (
    <section
      aria-labelledby="hm-learn-h"
      className="hm-bleed-4 bg-[#f6f8f9] px-[4vw] pt-[13vh] pb-[14vh] font-display text-[#14202c] max-[759px]:pt-[64px] max-[759px]:pb-[56px]"
    >
      <div className="mx-auto max-w-[1240px]">
        <div className="mb-[7vh] max-[759px]:mb-[18px] flex flex-wrap items-end justify-between gap-[20px]">
          <div>
            <h2
              id="hm-learn-h"
              className="text-[min(clamp(34px,4vw,38px),var(--h1-cap,38px))] font-extrabold! leading-[1.05]! tracking-[-.025em] text-[#14202c]!"
            >
              Learn the <em className="text-green-text not-italic">basics.</em>
            </h2>
            <p className="mt-[10px] text-[18px] text-[#5b6875]">Plain-English guides. No sales pitch.</p>
          </div>
          <Link href="/resources" className="hm-learn-all text-[17px] font-extrabold text-[var(--color-primary-dark)] no-underline">
            Browse all guides →
          </Link>
        </div>

        {/* Phones (<760px, WEB 71b): compact covers in a SwipeRow. From 760px
            up the grid renders unchanged. */}
        <SwipeRow
          label="Guides"
          desktop={
            <div className="grid grid-cols-3 gap-[clamp(26px,3vw,48px)] max-[900px]:grid-cols-1">
              {GUIDES.map((g) => (
                <GuideBooklet key={g.href} g={g} />
              ))}
            </div>
          }
        >
          {GUIDES.map((g) => (
            <GuideBooklet key={g.href} g={g} blurb={false} compact />
          ))}
        </SwipeRow>
      </div>
    </section>
  );
}

export default LearnBooklets;
