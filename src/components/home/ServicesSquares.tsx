import type { CSSProperties } from 'react';
import Link from 'next/link';

/*
 * "Whatever's on your list, we shop it." (spec section.svc2). Four square
 * tiles to the service pages, then the quieter ALSO row. Contact Center, POTS
 * Replacement, Colocation and SIP Trunking have no pages yet, so they point at
 * the form.
 *
 * WEB 79: each tile is an 800px square cropped from its pillar card's scene
 * (public/home/cards-v2), 2x its largest display (about 397px, at 760-900px).
 *
 * Below 420px the tiles go to one column, in a wider crop so four of them
 * don't make a 1,400px stack, and the label stops short of the arrow (F-23).
 */

const SQUARES = [
  { name: 'Internet', href: '/services/internet', img: 'internet', c: 'var(--color-internet)', alt: 'A small office on a floating grass island, wired up by a glowing green cable' },
  { name: 'Voice', href: '/services/voice', img: 'voice', c: 'var(--color-voice)', alt: 'An orange desk telephone on a floating grass island in warm clouds' },
  { name: 'SD-WAN', href: '/services/sd-wan', img: 'sdwan', c: 'var(--color-sdwan)', alt: 'An office on a floating island with a main and a backup cable' },
  { name: 'Security', href: '/services/security', img: 'security', c: 'var(--color-security)', alt: 'An office on a floating island at dusk behind a glowing purple shield gate' },
];

const ALSO = ['Contact Center', 'POTS Replacement', 'Colocation', 'SIP Trunking'];

// py + negative my grows the hit area to 44px without moving the row.
const alsoLink =
  'inline-block py-[8px] -my-[8px] border-b-2 border-[#e3e8ec] text-[18px] font-bold text-[#14202c] no-underline transition-[border-color,color] duration-[250ms] hover:border-green-bright hover:text-green-text';

export function ServicesSquares() {
  return (
    <section
      aria-labelledby="hm-svc-h"
      className="bg-white px-[5vw] pt-[14vh] pb-[11vh] text-center font-display text-[#14202c] max-[759px]:pt-[64px] max-[759px]:pb-[56px]"
    >
      <div>
        <h2
          id="hm-svc-h"
          className="text-[min(clamp(34px,4vw,38px),var(--h1-cap,38px))] font-extrabold! leading-[1.05]! tracking-[-.025em] text-[#14202c]!"
        >
          Whatever&apos;s on your list, <em className="text-green-bright not-italic">we shop it.</em>
        </h2>
        <p className="mt-[12px] text-[clamp(16px,1.25vw,19px)] text-[#5b6875]">
          Start with one of these four, or tell us what else you need.
        </p>
      </div>

      {/* Phones (WEB 71b): the squares are hidden (the same four services as the
          pillar cards); the ALSO row and "Ask us anything" stay. */}
      <div className="mx-auto mt-[7vh] grid max-w-[1240px] grid-cols-4 gap-[clamp(14px,1.6vw,24px)] max-[900px]:grid-cols-2 max-[420px]:grid-cols-1 max-[759px]:hidden">
        {SQUARES.map((s) => (
          <Link
            key={s.name}
            href={s.href}
            style={{ '--c': s.c } as CSSProperties}
            className="group relative block aspect-square overflow-hidden max-[420px]:aspect-[16/10] rounded-[24px] shadow-[0_14px_34px_rgba(20,32,44,.1)] transition-[transform,box-shadow] duration-[350ms] after:pointer-events-none after:absolute after:inset-0 after:bg-[linear-gradient(180deg,rgba(0,0,0,0)_55%,rgba(10,18,26,.45))] after:content-[''] hover:-translate-y-[6px] hover:shadow-[0_22px_46px_rgba(20,32,44,.16)] motion-reduce:hover:translate-y-0"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/home/squares/${s.img}.webp`}
              alt={s.alt}
              loading="lazy"
              decoding="async"
              className="block h-full w-full object-cover transition-transform duration-[600ms] group-hover:scale-[1.07] motion-reduce:group-hover:scale-100"
            />
            <span className="absolute right-[66px] bottom-[16px] left-[18px] z-[2] text-left text-[clamp(22px,2vw,30px)] leading-[1.15] font-extrabold tracking-[-.015em] text-white [text-shadow:0_2px_12px_rgba(0,0,0,.35)]">
              {s.name}
            </span>
            <span
              aria-hidden="true"
              className="absolute right-[16px] bottom-[16px] z-[2] grid h-[40px] w-[40px] place-items-center rounded-full bg-white text-[18px] font-extrabold text-(--c) transition-transform duration-300 group-hover:translate-x-[3px] motion-reduce:group-hover:translate-x-0"
            >
              →
            </span>
          </Link>
        ))}
      </div>

      <div className="mx-auto mt-[7vh] flex max-w-[960px] max-[759px]:mt-[28px] flex-wrap items-center justify-center gap-x-[28px] gap-y-[10px] border-t border-[#e9edf0] pt-[4vh]">
        <span className="text-[13px] font-extrabold tracking-[.16em] text-[var(--color-gray-500)]">ALSO</span>
        {ALSO.map((name) => (
          <a key={name} href="#get-started" className={alsoLink}>
            {name}
          </a>
        ))}
        <a
          href="#get-started"
          className="inline-block py-[8px] -my-[8px] border-b-2 border-green-bright text-[18px] font-bold text-green-text no-underline"
        >
          Ask us anything →
        </a>
      </div>
    </section>
  );
}

export default ServicesSquares;
