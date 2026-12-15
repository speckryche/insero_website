'use client';

import { useId, useState, useSyncExternalStore, type ReactNode } from 'react';
import { HOW_LONG_QA } from '@/data/faq-shared';

/*
 * "Questions? Answers." (spec section.faq). One open at a time, first open
 * by default; opening another closes the rest, and clicking the open one
 * closes it. Each question is a real button with aria-expanded.
 *
 * Phones (<760px, WEB 71a): every question starts closed, and the spacing is
 * tighter. The server renders the desktop default (first open); on a phone it
 * closes right after hydration, which happens far below the first screen.
 *
 * Props are optional: with none it renders the homepage's questions; the How
 * It Works page passes its own title, intro and questions.
 */

const HOME_QA = [
  {
    q: 'What does Insero cost?',
    a: 'Nothing. The carriers pay us, never you. Your price is never higher than going to the carrier yourself.',
  },
  {
    q: "If carriers pay you, won't you just push one?",
    a: 'No. We have no quota with any single carrier, so we recommend what actually fits. You see your options and the trade-offs, and you pick.',
  },
  {
    q: 'What types of businesses do you work with?',
    a: 'Businesses of all sizes, from one location to hundreds. We bring in carrier specialists when a project calls for them.',
  },
  HOW_LONG_QA,
  {
    q: 'Do I have to switch everything at once?',
    a: 'Not at all. Many customers start with one service and add more later. No pressure.',
  },
];

const PHONE = '(max-width: 759px)';
const subscribePhone = (cb: () => void) => {
  const mq = window.matchMedia(PHONE);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};
const isPhone = () => window.matchMedia(PHONE).matches;

type Props = { qa?: { q: string; a: string }[]; title?: ReactNode; sub?: string };

export function FaqAccordion({
  qa = HOME_QA,
  title = (
    <>
      Questions? <span className="text-green-bright">Answers.</span>
    </>
  ),
  sub = 'The stuff people usually ask first.',
}: Props = {}) {
  // undefined until the visitor picks a question: then the default applies
  // (first open on desktop, all closed on phones).
  const [choice, setChoice] = useState<number | null | undefined>(undefined);
  const phone = useSyncExternalStore(subscribePhone, isPhone, () => false);
  const open = choice === undefined ? (phone ? null : 0) : choice;
  const setOpen = setChoice;
  const id = useId();

  return (
    <section aria-labelledby={`${id}-h`} className="bg-white px-[4vw] py-[16vh] font-display text-[#14202c] max-[759px]:py-[64px]">
      <div className="mx-auto grid max-w-[1200px] grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] items-start gap-[6vw] max-[900px]:grid-cols-1 max-[759px]:gap-[24px]">
        <div className="sticky top-[18vh] max-[900px]:static">
          <h2
            id={`${id}-h`}
            className="text-[min(clamp(34px,4vw,38px),var(--h1-cap,38px))] font-extrabold! leading-[1.05]! tracking-[-.025em] text-[#14202c]!"
          >
            {title}
          </h2>
          <p className="mt-[14px] text-[clamp(16px,1.2vw,19px)] leading-[1.5] text-[#5b6875]">{sub}</p>
        </div>

        <div className="relative z-[5] rounded-[28px] border-[1.5px] border-[#e3e8ec] bg-white px-[clamp(24px,2.6vw,44px)] py-[clamp(10px,1.4vw,22px)] shadow-[0_16px_40px_rgba(20,32,44,.08)]">
          {qa.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className="border-b-[1.5px] border-[#e3e8ec] last:border-b-0">
                <h3 className="m-0">
                  <button
                    type="button"
                    id={`${id}-q${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`${id}-a${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full cursor-pointer justify-between gap-[20px] bg-transparent py-[22px] text-left text-[clamp(18px,1.45vw,23px)] max-[759px]:py-[16px] font-extrabold text-[#14202c]"
                  >
                    {item.q}
                    <span
                      aria-hidden="true"
                      className={`text-[26px] leading-none text-green-bright transition-transform duration-300 motion-reduce:transition-none ${isOpen ? 'rotate-45' : ''}`}
                    >
                      +
                    </span>
                  </button>
                </h3>
                <div
                  id={`${id}-a${i}`}
                  role="region"
                  aria-labelledby={`${id}-q${i}`}
                  inert={!isOpen}
                  className={`grid transition-[grid-template-rows] duration-[350ms] motion-reduce:transition-none ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[38em] pb-[22px] max-[759px]:pb-[16px] text-[clamp(16px,1.15vw,18px)] leading-[1.55] text-[#33475b]">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FaqAccordion;
