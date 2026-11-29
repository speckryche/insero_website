'use client';

import { useId, useState, type FormEvent } from 'react';
import { MapPin } from '@phosphor-icons/react';
import { PREFILL_EVENT } from '@/components/home/CtaFormSection';

/*
 * Hero address box. Nothing is sent from here: it writes "Internet options
 * for: <address>" into the shared form's message and jumps to the form, so
 * the lead still goes through the one validated, spam-checked path.
 */

export function AddressCheck() {
  const id = useId();
  const [addr, setAddr] = useState('');

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const a = addr.trim();
    window.dispatchEvent(new CustomEvent(PREFILL_EVENT, { detail: `Internet options for: ${a || '[address]'}` }));
    const form = document.getElementById('get-started');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    form?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    // Move focus to the first empty field so keyboard users land in the form.
    window.setTimeout(() => form?.querySelector<HTMLInputElement>('input:not([tabindex="-1"])')?.focus({ preventScroll: true }), reduce ? 0 : 600);
  };

  return (
    <>
      <form className="in-addr" onSubmit={onSubmit} role="search" aria-label="Check internet options at your address">
        <MapPin className="in-pin" size={22} weight="fill" aria-hidden="true" />
        <label htmlFor={`${id}-addr`} className="sr-only">
          Business address
        </label>
        <input
          id={`${id}-addr`}
          value={addr}
          onChange={(e) => setAddr(e.target.value)}
          placeholder="Enter your business address"
          autoComplete="street-address"
        />
        <button type="submit">
          Let&apos;s Connect <span aria-hidden="true">→</span>
        </button>
      </form>
      <small className="in-addr-note">
        We&apos;ll check every carrier at this address and send you what&apos;s available. Free to you, because the
        carriers pay us.
      </small>
    </>
  );
}

export default AddressCheck;
