import { testimonials } from "@/data/testimonials";
import { SwipeRow } from "@/components/ui/SwipeRow";

/*
 * "Don't take our word for it" (homepage, concept A, WEB 37). All three
 * testimonials at once as equal-height cards: full-colour logo, a short tag,
 * the quote, and a footer pinned to the bottom with a small round photo.
 * Replaces the TestimonialRotator carousel. One column below 900px.
 *
 * Quotes come verbatim from data/testimonials.ts, and only approved entries
 * render (the gate that file describes). The relationship note renders as its
 * own line in the attribution at the title line's size and colour, as that
 * file requires.
 */

// Card order and tags for the homepage. Entries not listed here don't render.
const CARDS: { id: string; tag: string; logoH: number }[] = [
  { id: "scott-anderson", tag: "PARTNER · MSP", logoH: 78 },
  { id: "tom-pepple", tag: "VOICE + FIBER", logoH: 78 },
  // Near-square mark, so it gets more height to read at the same weight.
  { id: "james-sandberg", tag: "POTS REPLACEMENT", logoH: 100 },
];

const ITEMS = CARDS.flatMap((c) => {
  const t = testimonials.find((x) => x.id === c.id && x.approved);
  return t ? [{ ...c, t }] : [];
});

type Item = (typeof ITEMS)[number];

/** Logo, tag, quote and attribution: shared by the grid and the phone row. */
function CardBody({ item: { tag, logoH, t } }: { item: Item }) {
  return (
    <>
      {t.logo && (
        <div
          className="flex items-center self-end max-[900px]:self-start"
          style={{ height: logoH }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={t.logo}
            alt={t.company}
            width={t.logoWidth}
            height={t.logoHeight}
            loading="lazy"
            decoding="async"
            className="block h-full w-auto max-w-full object-contain object-left"
          />
        </div>
      )}

      <span className="mt-[18px] self-start justify-self-start rounded-full bg-[#E6F5EC] px-[11px] py-[5px] text-[11px] max-[761px]:text-[12px] font-bold tracking-[.08em] text-[#005c28]">
        {tag}
      </span>

      <blockquote className="mt-[16px] mb-[24px] font-body text-[15.5px] leading-[1.6] text-[#14202c]">
        &ldquo;{t.quote}&rdquo;
      </blockquote>

      <figcaption className="mt-auto flex items-center gap-[14px] self-stretch border-t min-[900px]:mt-0 border-[#e7ecef] pt-[18px]">
        {t.headshot && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={t.headshot}
            alt={t.name}
            width={52}
            height={52}
            loading="lazy"
            decoding="async"
            className="h-[52px] w-[52px] flex-none rounded-full border-[3px] border-white object-cover [object-position:center_25%] shadow-[0_2px_8px_rgba(20,32,44,.18)]"
          />
        )}
        <span className="min-w-0 text-[14px] leading-[1.4]">
          <b className="block text-[15.5px] font-extrabold">{t.name}</b>
          <span className="block text-[#33475b]">
            {t.title}, {t.company}
          </span>
          {"relationshipNote" in t && t.relationshipNote && (
            <span className="block text-[#33475b]">{t.relationshipNote}</span>
          )}
        </span>
      </figcaption>
    </>
  );
}

export function TestimonialCards() {
  return (
    <section
      aria-labelledby="hm-tst-h"
      className="hm-bleed-4 border-t-[3px] border-gray-300 bg-gray-200 px-[4vw] pt-[12vh] pb-[13vh] font-display text-[#14202c] max-[759px]:pt-[64px] max-[759px]:pb-[56px]"
    >
      <div className="mb-[5vh] text-center max-[759px]:mb-[20px]">
        <h2
          id="hm-tst-h"
          className="text-[min(clamp(34px,4.2vw,38px),var(--h1-cap,38px))] font-extrabold! leading-[1.05]! tracking-[-.025em] text-[#14202c]!"
        >
          Don&apos;t take our word for it
        </h2>
        <p className="mt-[14px] text-[clamp(16px,1.25vw,20px)] text-[var(--color-gray-600)]">
          A few of the businesses we work with, in their words.
        </p>
      </div>

      {/* Phones (<760px, WEB 71b): the same cards in a SwipeRow, one at a
          time. From 760px up the grid below renders unchanged. */}
      <SwipeRow
        label="Testimonials"
        desktop={
          <>
            {/* Wide: one row of cards whose logo, tag, quote and footer rows line up
            across all three (subgrid), so the footer dividers sit level. Narrow:
            one column, each card sized to its own content. */}
            <ul className="mx-auto grid max-w-[1180px] list-none grid-cols-3 grid-rows-[auto_auto_1fr_auto] gap-x-[24px] gap-y-0 p-0 max-[900px]:max-w-[560px] max-[900px]:grid-cols-1 max-[900px]:grid-rows-none max-[900px]:gap-y-[24px]">
              {ITEMS.map((item) => (
                <li
                  key={item.id}
                  className="row-span-4 grid grid-rows-subgrid max-[900px]:row-span-1 max-[900px]:flex"
                >
                  <figure className="row-span-4 m-0 grid grid-rows-subgrid gap-0 rounded-[22px] max-[900px]:flex max-[900px]:w-full max-[900px]:flex-col bg-white px-[28px] py-[30px] shadow-[0_14px_38px_rgba(20,32,44,.08)]">
                    <CardBody item={item} />
                  </figure>
                </li>
              ))}
            </ul>
          </>
        }
      >
        {ITEMS.map((item) => (
          <figure
            key={item.id}
            className="m-0 flex h-full flex-col rounded-[22px] bg-white px-[22px] py-[24px] shadow-[0_8px_22px_rgba(20,32,44,.08)]"
          >
            <CardBody item={item} />
          </figure>
        ))}
      </SwipeRow>
    </section>
  );
}

export default TestimonialCards;
