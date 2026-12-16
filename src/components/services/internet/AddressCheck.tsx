'use client';

import { useId, useRef, useState, type FormEvent } from 'react';
import { MapPin } from '@phosphor-icons/react';
import { goToForm } from '@/components/service-page/goToForm';

/*
 * Hero address box: pre-fills the shared form with "Internet options for:
 * <address>" and jumps to it (see goToForm). An empty address goes nowhere
 * (F-19): an inline hint asks for it and focus stays in the box, so no lead
 * is started without an address.
 */

export function AddressCheck() {
  const id = useId();
  const [addr, setAddr] = useState('');
  const [missing, setMissing] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const a = addr.trim();
    if (!a) {
      setMissing(true);
      inputRef.current?.focus();
      return;
    }
    goToForm(`Internet options for: ${a}`);
  };

  return (
    <>
      <form className="in-addr" onSubmit={onSubmit} role="search" aria-label="Check internet options at your address">
        <MapPin className="in-pin" size={22} weight="fill" aria-hidden="true" />
        <label htmlFor={`${id}-addr`} className="sr-only">
          Business address
        </label>
        <input
          ref={inputRef}
          id={`${id}-addr`}
          value={addr}
          onChange={(e) => {
            setAddr(e.target.value);
            if (missing && e.target.value.trim()) setMissing(false);
          }}
          aria-invalid={missing || undefined}
          aria-describedby={`${id}-hint`}
          placeholder="Enter your business address"
          autoComplete="street-address"
        />
        <button type="submit">
          Check my address<span aria-hidden="true" className="max-[760px]:whitespace-nowrap"> →</span>
        </button>
      </form>
      {/* Always in the DOM so the live region is announced when it fills. */}
      <p id={`${id}-hint`} className="in-addr-hint" aria-live="polite">
        {missing ? 'Enter your address first' : ''}
      </p>
      <small className="in-addr-note">
        {/* N-22: the button doesn't look anything up itself; say who does. */}
        We&apos;ll check the carriers that serve this address for you. Free to you, because the carriers pay us.
      </small>
    </>
  );
}

export default AddressCheck;
