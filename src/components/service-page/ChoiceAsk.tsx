'use client';

import { useId, useState, type FormEvent } from 'react';
import { goToForm } from './goToForm';

/*
 * Hero picker card ("How many people take calls?", "What's still on
 * copper?"). Real radio inputs (or checkboxes with `multiple`) styled as
 * pills, so keyboards and screen readers work natively. The button pre-fills
 * the shared form and jumps to it; `message` has "{v}" replaced with the
 * choice (multiple: the picks joined with commas, or `empty` if none).
 *
 * Pickers start with nothing selected (F-19): a preselected pill read like a
 * recommendation and put values in leads that the visitor never chose. In
 * single mode, submitting with no pick writes "Not specified".
 */

type Props = {
  legend: string;
  /** Shown after the legend in lighter type, e.g. "(pick all that apply)". */
  hint?: string;
  options: string[];
  /** Single mode: the option selected at first. Leave unset: pickers start empty. */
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
    const v = multiple ? options.filter((o) => picked.includes(o)).join(', ') || empty : picked[0] ?? 'Not specified';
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
          Get my options<span aria-hidden="true" className="max-[760px]:whitespace-nowrap"> →</span>
        </button>
      </form>
      <small className="sp-ask-note">{note}</small>
    </>
  );
}

export default ChoiceAsk;
