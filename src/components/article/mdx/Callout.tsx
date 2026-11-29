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
    <aside className={`ar-callout is-${type}`} aria-label={k.label}>
      <span className="ar-callout-ic" aria-hidden="true">
        <k.Icon size={22} weight="fill" />
      </span>
      <div className="ar-callout-body">
        <b className="ar-callout-k">{k.label}</b>
        {children}
      </div>
    </aside>
  );
}
