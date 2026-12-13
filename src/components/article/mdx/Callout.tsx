import type { ReactNode } from 'react';
import { Info, Lightbulb, Warning } from '@phosphor-icons/react/dist/ssr';

/* New-template <Callout>. Same props as components/mdx/Callout. */

const KINDS = {
  tip: { Icon: Lightbulb, label: 'Tip' },
  note: { Icon: Info, label: 'Note' },
  warning: { Icon: Warning, label: 'Heads up' },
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
