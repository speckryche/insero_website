'use client';

import { useRef, useState, useSyncExternalStore } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import { logoSize } from './carrier-logo-size';

/*
 * Pinned proposal scene (spec section.prop). The section is 300vh with a
 * sticky 100vh stage. Over the first 45% of the scroll the card tilts from
 * rotateX(38deg) to flat; past 60% the headline swaps and the AT&T row is
 * picked. Under prefers-reduced-motion the card is flat from the start and
 * the swap is instant.
 *
 * Its id is still #how-it-works, so old /#how-it-works links land here. The
 * header and footer "How It Works" links now go to the /how-it-works page.
 * Its scroll margin lands the section top just under the fixed header.
 *
 * Deviation from the spec: at 640px and below only CARRIER, MONTHLY and TERM
 * show, at 14px (F-21), so the table fits the card instead of being clipped,
 * and the headline box grows to hold two lines.
 *
 * The card's entrance is tilt and scale only. It used to fade up from 30%
 * opacity too, which left the whole card failing contrast whenever the scene
 * was at its start (axe color-contrast on /).
 */

// Sample data with real carrier logos, labelled "Example only" on the card
// (Speck's decision, KB CONFLICTS.md R33).
const ROWS = [
  { name: 'AT&T', src: '/home/carriers/att.svg', h: 22, type: 'Fiber', speed: '1 Gig', term: '36 mo', monthly: '$189/mo', install: '$0', win: true },
  { name: 'Lumen', src: '/home/carriers/lumen.png', h: 16, type: 'Fiber', speed: '1 Gig', term: '36 mo', monthly: '$215/mo', install: '$0' },
  { name: 'Comcast Business', src: '/home/carriers/comcast.svg', h: 26, type: 'Coax', speed: '600 Mbps', term: '24 mo', monthly: '$169/mo', install: '$99' },
  { name: 'Spectrum Business', src: '/home/carriers/spectrum.png', h: 26, type: 'Coax', speed: '500 Mbps', term: '12 mo', monthly: '$149/mo', install: '$0', low: true },
  { name: 'Ziply Fiber', src: '/home/carriers/ziply.svg', h: 24, type: 'Fiber', speed: '500 Mbps', term: '36 mo', monthly: '$199/mo', install: '$250' },
];

const easeOutCubic = (q: number) => 1 - Math.pow(1 - q, 3);

/*
 * Reduced motion, hydration-safe (N-03). framer-motion's useReducedMotion
 * reads the preference on the client's first render, so hydration "matches"
 * a tree the server rendered without it: React keeps the server's tilted
 * inline transform and transition classes. useSyncExternalStore hydrates with
 * the server snapshot (false) and then re-renders with the real value, so the
 * flat card actually reaches the DOM.
 */
const RM = '(prefers-reduced-motion: reduce)';
const subscribeRM = (cb: () => void) => {
  const mq = window.matchMedia(RM);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};
const readRM = () => window.matchMedia(RM).matches;
const serverRM = () => false;

/*
 * WEB 84b (P-04, P-08): on short screens below 1100px (landscape phones,
 * small phones such as 375x667) the card can't fit a pinned screen, so the
 * scene is not pinned: it scrolls as a normal section, flat and already
 * picked, as under reduced motion. Must match SHORT_MQ in the class names.
 */
const SHORT = '(max-width: 1099px) and (max-height: 700px)';
const subscribeShort = (cb: () => void) => {
  const mq = window.matchMedia(SHORT);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};
const readShort = () => window.matchMedia(SHORT).matches;

export function ProposalPick() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useSyncExternalStore(subscribeRM, readRM, serverRM);
  const short = useSyncExternalStore(subscribeShort, readShort, serverRM);
  // Not pinned (short screens) reads like reduced motion: flat and picked.
  const reduce = reduceMotion || short;
  const [picked, setPick] = useState(false);
  const pick = picked || short;

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const e = useTransform(scrollYProgress, (p) => easeOutCubic(Math.min(1, p / 0.45)));
  const transform = useTransform(
    e,
    (v) => `translateY(${(1 - v) * 18}vh) rotateX(${(1 - v) * 38}deg) scale(${0.86 + 0.14 * v})`,
  );
  useMotionValueEvent(scrollYProgress, 'change', (p) => setPick(p > 0.6));

  const fade = reduce ? '' : 'transition-[opacity,transform] duration-[350ms]';
  const rowFx = reduce ? '' : 'transition-[transform,color] duration-[400ms] [&_img]:transition-[opacity,filter] [&_img]:duration-[400ms]';
  const th = 'px-[14px] text-left font-bold max-[640px]:px-[8px]';
  // Columns hidden on phones: carrier, monthly and term stay.
  const sm = 'max-[640px]:hidden';
  const phone = 'hidden max-[640px]:table-cell';

  return (
    <section
      ref={ref}
      id="how-it-works"
      aria-label="Sample proposal"
      className="relative h-[300vh] scroll-mt-(--header-h) bg-[#f6f8f9] font-display text-[#14202c] [@media(max-width:1099px)_and_(max-height:700px)]:h-auto">
      {/* WEB 84b (P-04): the stage is one small viewport (100svh, so the iOS
          toolbar never covers its bottom; 100vh where svh isn't supported).
          On phones it starts below the fixed header. Short screens: not
          pinned (see SHORT). */}
      <div className="sticky top-0 flex h-screen supports-[height:100svh]:h-svh flex-col items-center justify-center overflow-hidden px-[4vw] [perspective:1400px] max-[759px]:pt-(--header-h) max-[600px]:pb-[calc(64px+env(safe-area-inset-bottom))] [@media(max-width:1099px)_and_(max-height:700px)]:static [@media(max-width:1099px)_and_(max-height:700px)]:h-auto! [@media(max-width:1099px)_and_(max-height:700px)]:py-[48px]">
        <div className="relative mb-[3vh] h-[clamp(56px,6vw,96px)] w-full text-center max-[640px]:mb-[14px] max-[640px]:h-[76px]">
          <h2
            aria-hidden={pick}
            className={`absolute inset-0 text-[min(clamp(34px,4.4vw,38px),var(--h1-cap,38px))] font-extrabold! leading-[1.1]! tracking-[-.025em] text-[#14202c]! ${fade} ${pick ? '-translate-y-[14px] opacity-0' : ''}`}
          >
            No more <em className="text-green-text not-italic">chasing quotes.</em>
          </h2>
          <h2
            aria-hidden={!pick}
            className={`absolute inset-0 text-[min(clamp(34px,4.4vw,38px),var(--h1-cap,38px))] font-extrabold! leading-[1.1]! tracking-[-.025em] text-[#14202c]! ${fade} ${pick ? '' : 'translate-y-[14px] opacity-0'}`}
          >
            Just pick <em className="text-green-text not-italic">what fits.</em>
          </h2>
        </div>

        <motion.div
          // Reduced motion: framer-motion does not clear an inline transform when
          // the style prop switches from a motion value to a static one, so a new
          // key remounts the card flat, with every row visible (N-03).
          key={reduce ? 'still' : 'scroll'}
          style={{ transform: reduce ? 'none' : transform }}
          className="w-[min(1000px,92vw)] origin-bottom rounded-[18px] bg-white p-[clamp(18px,2.2vw,34px)] shadow-[0_30px_80px_rgba(20,32,44,.18)] will-change-transform"
        >
          <div className="flex items-center justify-between text-[13px] font-semibold text-[#5b6875]">
            <b className="text-[20px] font-extrabold text-[#14202c]">
              Insero <span className="text-green-text">×</span> Your Business
            </b>
            <span className="max-[640px]:hidden">Example proposal</span>
          </div>
          <div className="mt-[16px] text-[12px] font-extrabold tracking-[.08em] text-green-text">
            INTERNET · 5 QUOTES · SAMPLE DATA
          </div>
          <h3 className="mt-[4px] text-[clamp(22px,2.4vw,36px)] font-extrabold! tracking-[-.02em] text-[#14202c]!">
            Every Option. One Place.
          </h3>

          <table className="mt-[14px] w-full border-separate border-spacing-x-0 border-spacing-y-[8px] text-[clamp(12px,1vw,15px)] max-[640px]:text-[14px]">
            <thead>
              <tr className="text-left text-[12px] font-bold tracking-[.04em] text-[#5b6875] max-[640px]:text-[14px] max-[640px]:tracking-normal">
                <th className={th}>CARRIER</th>
                <th className={`${th} ${sm}`}>TYPE</th>
                <th className={`${th} ${sm}`}>SPEED</th>
                <th className={`${th} ${sm}`}>TERM</th>
                <th className={th}>MONTHLY</th>
                {/* Phones: TERM moves after MONTHLY (carrier / monthly / term). */}
                <th className={`${th} ${phone}`}>TERM</th>
                <th className={`${th} ${sm}`}>INSTALL</th>
                <th className="px-[14px] max-[640px]:px-[8px]">
                  <span className="sr-only">Picked</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => {
                const won = pick && r.win;
                const base = `px-[14px] max-[640px]:px-[8px] ${won ? 'bg-white' : r.low ? 'bg-[#eaf7ee]' : 'bg-[#f6f8f9]'} ${reduce ? '' : 'transition-[opacity,background-color] duration-[400ms]'}`;
                const cell = `${base} py-[13px] font-semibold max-[640px]:py-[9px] max-[640px]:whitespace-nowrap`;
                return (
                  <tr
                    key={r.name}
                    className={`${rowFx} ${pick && !r.win ? 'text-[#5b6875] [&_img]:opacity-45 [&_img]:grayscale' : ''} ${won ? 'scale-[1.03] rounded-[10px] shadow-[0_10px_24px_rgba(31,166,74,.18)] outline-2 -outline-offset-1 outline-green-bright' : ''}`}
                  >
                    <td className={`${base} rounded-l-[10px] py-[10px] font-extrabold max-[640px]:py-[8px]`}>
                      {/* Plain <img>: several of these are SVG, which next/image won't optimise. */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={r.src}
                        {...logoSize(r.src)}
                        alt={r.name}
                        style={{ height: r.h }}
                        className="block w-auto max-w-[110px] object-contain max-[640px]:max-w-[84px]"
                        loading="lazy"
                        decoding="async"
                      />
                    </td>
                    <td className={`${cell} ${sm}`}>{r.type}</td>
                    <td className={`${cell} ${sm}`}>{r.speed}</td>
                    <td className={`${cell} ${sm}`}>{r.term}</td>
                    <td className={`${cell} ${r.low ? 'shadow-[inset_0_-3px_0_#7cf55a]' : ''}`}>
                      {r.monthly}
                      {/* N-18: say it in words, not just the green tint. */}
                      {r.low && (
                        <span className="ml-[8px] inline-block rounded-full bg-white px-[8px] py-[2px] text-[12px] max-[761px]:text-[14px] font-extrabold whitespace-nowrap text-green-text max-[640px]:mt-[4px] max-[640px]:ml-0 max-[640px]:block max-[640px]:w-fit max-[640px]:px-[6px]">
                          Lowest price
                        </span>
                      )}
                    </td>
                    <td className={`${cell} ${phone} max-[640px]:pl-[4px]`}>{r.term}</td>
                    <td className={`${cell} ${sm}`}>{r.install}</td>
                    {/* WEB 87c (M-31): phones tighten the logo, badge and these two cells
                        so the rows fit inside the card (they ran up to 36px past it). */}
                    <td className={`${cell} rounded-r-[10px] text-right max-[640px]:pl-0`}>
                      <span
                        aria-hidden={!won}
                        className={`inline-grid h-[24px] w-[24px] place-items-center rounded-full bg-green-bright text-[14px] text-white ${reduce ? '' : 'transition-all duration-[350ms]'} ${won ? 'scale-100 opacity-100' : 'scale-[.4] opacity-0'}`}
                      >
                        ✓<span className="sr-only"> Picked</span>
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {/* N-18: why the pick isn't the cheapest row. */}
          <p
            aria-hidden={!pick}
            className={`mt-[10px] text-[clamp(13px,1vw,15px)] max-[761px]:text-[14px] font-semibold text-[#14202c] ${reduce ? '' : 'transition-opacity duration-[400ms]'} ${pick ? 'opacity-100' : 'opacity-0'}`}
          >
            <span className="text-green-text">Why AT&amp;T:</span> fiber at twice the speed, with the same price locked for 36
            months. The lowest price was cable on a 12-month term.
          </p>
          <div className="mt-[8px] text-[11px] max-[761px]:text-[13px] text-[#5b6875]">
            Example only. Prices and terms are for illustration, not actual carrier quotes.
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default ProposalPick;
