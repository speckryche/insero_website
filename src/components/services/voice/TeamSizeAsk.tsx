'use client';

import { useId, useState, type FormEvent } from 'react';
import { goToForm } from '@/components/service-page/goToForm';

/*
 * Hero "How many people take calls?" picker (prototype .ask). Real radio
 * inputs styled as pills, so arrow keys and screen readers work natively.
 * The button pre-fills the shared form and jumps to it.
 */

const SIZES = ['1–5', '6–20', '21–50', '50+'];

export function TeamSizeAsk() {
  const id = useId();
  const [size, setSize] = useState('6–20');

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    goToForm(`Voice for a team of ${size} people`);
  };

  return (
    <>
      <form className="vo-ask" onSubmit={onSubmit}>
        <fieldset>
          <legend>How many people take calls?</legend>
          <div className="vo-ch">
            {SIZES.map((s) => (
              <label key={s} className={s === size ? 'is-on' : undefined}>
                <input
                  type="radio"
                  name={`${id}-size`}
                  value={s}
                  checked={s === size}
                  onChange={() => setSize(s)}
                />
                {s}
              </label>
            ))}
          </div>
        </fieldset>
        <button type="submit" className="vo-go">
          Let&apos;s Connect <span aria-hidden="true">→</span>
        </button>
      </form>
      <small className="vo-ask-note">
        We&apos;ll compare voice providers for a team your size and send you what fits. Free to you, because the
        carriers pay us.
      </small>
    </>
  );
}

export default TeamSizeAsk;
