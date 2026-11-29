'use client';

import { useId, useState, type FormEvent } from 'react';
import { goToForm } from './goToForm';

/*
 * Hero picker card ("How many people take calls?", "What's still on
 * copper?"). Real radio inputs (or checkboxes with `multiple`) styled as
 * pills, so keyboards and screen readers work natively. The button pre-fills
 * the shared form and jumps to it; `message` has "{v}" replaced with the
 * choice (multiple: the picks joined with commas, or `empty` if none).
 */

type Props = {
  legend: string;
  /** Shown after the legend in lighter type, e.g. "(pick all that apply)". */
  hint?: string;
  options: string[];
  /** Single mode: the option selected at first. */
  initial?: string;
  multiple?: boolean;
  /** Multiple mode: what "{v}" becomes when nothing is picked. */
  empty?: string;
  message: string;
  note: string;
};

export function ChoiceAsk({ legend, hint, options, initial, multiple, empty = '', message, note }: Props) {
  const id = useId();
  const [picked, setPicked] = useState<string[]>(initial ? [initial] : []);

  const choose = (o: string) =>
    setPicked((prev) => (multiple ? (prev.includes(o) ? prev.filter((p) => p !== o) : [...prev, o]) : [o]));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const v = multiple ? options.filter((o) => picked.includes(o)).join(', ') || empty : picked[0] ?? '';
    goToForm(message.replace('{v}', v));
  };

  return (
    <>
      <form className="sp-ask" onSubmit={onSubmit}>
        <fieldset>
          <legend>
            {legend}
            {hint && <span className="sp-ask-hint"> {hint}</span>}
          </legend>
          <div className="sp-ch">
            {options.map((o) => (
              <label key={o} className={picked.includes(o) ? 'is-on' : undefined}>
                <input
                  type={multiple ? 'checkbox' : 'radio'}
                  name={`${id}-v`}
                  value={o}
                  checked={picked.includes(o)}
                  onChange={() => choose(o)}
                />
                {o}
              </label>
            ))}
          </div>
        </fieldset>
        <button type="submit" className="sp-go">
          Let&apos;s Connect <span aria-hidden="true">→</span>
        </button>
      </form>
      <small className="sp-ask-note">{note}</small>
    </>
  );
}

export default ChoiceAsk;
