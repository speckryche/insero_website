'use client';

import { useSyncExternalStore, type CSSProperties } from 'react';
import Link from 'next/link';
import { GuideBooklet } from '@/components/home/LearnBooklets';
import type { LearnCard } from '@/data/learn';

/*
 * "Pick a topic." library (prototype .lib). Topic buttons filter the cards;
 * the choice lives in the URL as ?topic=voice (replaceState, so it doesn't
 * spam history; Back/Forward and a shared link still restore it). Every card
 * is in the server HTML, so all articles are crawlable before any filtering.
 * The result count is announced politely for screen readers.
 *
 * `featured`: the article already shown in the "Start here" block above. It
 * stays out of the "All" view so it isn't listed twice (F-20); its topic
 * filter still includes it.
 *
 * Phones (<760px, WEB 71e): each guide is a compact row instead (small cover
 * left; title, one-line summary and read time right). Both are in the HTML;
 * learn.css shows one per side of 760px.
 */

type Topic = { slug: string; label: string };

// The topic lives in the URL. Subscribe to Back/Forward (popstate) and to our
// own replaceState calls (TOPIC_EVENT); the server render always shows "all".
const TOPIC_EVENT = 'learn:topic';
const subscribe = (cb: () => void) => {
  window.addEventListener('popstate', cb);
  window.addEventListener(TOPIC_EVENT, cb);
  return () => {
    window.removeEventListener('popstate', cb);
    window.removeEventListener(TOPIC_EVENT, cb);
  };
};
const readTopic = () => new URLSearchParams(window.location.search).get('topic') ?? 'all';

export function LibraryFilter({
  cards,
  topics,
  featured,
}: {
  cards: LearnCard[];
  topics: Topic[];
  featured?: string;
}) {
  const raw = useSyncExternalStore(subscribe, readTopic, () => 'all');
  const topic = topics.some((t) => t.slug === raw) ? raw : 'all';

  const choose = (slug: string) => {
    const url = new URL(window.location.href);
    if (slug === 'all') url.searchParams.delete('topic');
    else url.searchParams.set('topic', slug);
    window.history.replaceState(null, '', url.pathname + url.search + url.hash);
    window.dispatchEvent(new Event(TOPIC_EVENT));
  };

  const shown = topic === 'all' ? cards.filter((c) => c.slug !== featured) : cards.filter((c) => c.topic === topic);
  const label = topic === 'all' ? 'all topics' : topics.find((t) => t.slug === topic)?.label;

  return (
    <>
      <div className="lr-fls" role="group" aria-label="Filter guides by topic">
        {[{ slug: 'all', label: 'All' }, ...topics].map((t) => (
          <button
            key={t.slug}
            type="button"
            className={topic === t.slug ? 'is-on' : undefined}
            aria-pressed={topic === t.slug}
            onClick={() => choose(t.slug)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {shown.length} {shown.length === 1 ? 'guide' : 'guides'} for {label}.
      </p>
      <ul className="lr-lg">
        {shown.map((c) => (
          <li key={c.slug}>
            <div className="lr-lgd">
              {/* N-21: one-line summary under each cover. */}
              <GuideBooklet g={{ ...c, blurb: c.summary }} meta={c.readingTime} />
            </div>
            <Link href={c.href} className="lr-row" style={{ '--bg': c.bg } as CSSProperties}>
              <span className="lr-row-th" aria-hidden="true">
                {c.img && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={c.img} alt="" loading="lazy" decoding="async" />
                )}
              </span>
              <span className="lr-row-tx">
                <b>{c.title}</b>
                <span className="lr-row-sum">{c.summary}</span>
                <span className="lr-row-rt">{c.readingTime}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

export default LibraryFilter;
