import type { ReactNode } from 'react';
import { FilmSlate, Info, Lightbulb, Warning } from '@phosphor-icons/react/dist/ssr';

/* New-template <Callout>. Same props as the old components/mdx/Callout (removed in N-29). */

const KINDS = {
  tip: { Icon: Lightbulb, label: 'Tip' },
  note: { Icon: Info, label: 'Note' },
  warning: { Icon: Warning, label: 'Heads up' },
  // N-31: a real, approved client story (knowledge base S-001). Uses the
  // tip colours.
  story: { Icon: FilmSlate, label: 'Client story' },
} as const;

export function Callout({ type = 'note', children }: { type?: keyof typeof KINDS; children: ReactNode }) {
  const k = KINDS[type] ?? KINDS.note;
  return (
    // role="note", not <aside aria-label>: several callouts on one page were
    // landmarks with the same name (axe landmark-unique, F-43). The visible
    // label below already names it.
    <div role="note" className={`ar-callout is-${type}`}>
      <span className="ar-callout-ic" aria-hidden="true">
        <k.Icon size={22} weight="fill" />
      </span>
      <div className="ar-callout-body">
        <b className="ar-callout-k">{k.label}</b>
        {children}
      </div>
    </div>
  );
}
