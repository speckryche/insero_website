'use client';

import { useId, useState, type FormEvent } from 'react';
import { goToForm } from './goToForm';

/*
 * Hero picker card ("How many people take calls?", "How many locations do you
 * have?"). Real radio inputs styled as pills, so arrow keys and screen
 * readers work natively. The button pre-fills the shared form and jumps to
 * it; `message` has "{v}" replaced with the chosen option.
 */

type Props = {
  legend: string;
  options: string[];
  initial: string;
  message: string;
  note: string;
};

export function ChoiceAsk({ legend, options, initial, message, note }: Props) {
  const id = useId();
  const [value, setValue] = useState(initial);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    goToForm(message.replace('{v}', value));
  };

  return (
    <>
      <form className="sp-ask" onSubmit={onSubmit}>
        <fieldset>
          <legend>{legend}</legend>
          <div className="sp-ch">
            {options.map((o) => (
              <label key={o} className={o === value ? 'is-on' : undefined}>
                <input type="radio" name={`${id}-v`} value={o} checked={o === value} onChange={() => setValue(o)} />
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
