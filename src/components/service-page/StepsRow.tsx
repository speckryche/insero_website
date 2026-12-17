import type { ReactNode } from 'react';
import type { Icon } from '@phosphor-icons/react';

/*
 * "How we check / how we shop it": four numbered steps on a dashed line,
 * then a "What we look at" checklist. The last step is always the green
 * "you pick" step; the others take the page accent.
 */

export type Step = { Icon: Icon; t: string; d: string };

type Props = { id: string; /** Optional since WEB 110 (no page passes one). */ eyebrow?: string; title: ReactNode; steps: Step[]; look: string[] };

export function StepsRow({ id, eyebrow, title, steps, look }: Props) {
  return (
    <section className="sp-steps" aria-labelledby={id}>
      <div className="sp-w">
        <div className="sp-c2hd">
          {eyebrow && <span className="sp-eb">{eyebrow}</span>}
          <h2 id={id} className={`sp-h2${eyebrow ? ' sp-mt' : ''}`}>
            {title}
          </h2>
        </div>
        <ol className="sp-row4">
          {steps.map(({ Icon, t, d }, i) => {
            const last = i === steps.length - 1;
            return (
              <li key={t} className={last ? 'is-last' : undefined}>
                <span className="sp-hn" aria-hidden="true">
                  <Icon size={24} weight={last ? 'bold' : 'regular'} />
                </span>
                <small>STEP {i + 1}</small>
                <b>{t}</b>
                <p>{d}</p>
              </li>
            );
          })}
        </ol>
        <div className="sp-look">
          <h3>What we look at</h3>
          <ul>
            {look.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default StepsRow;
