'use client';

import { useId, useState, type FormEvent } from 'react';
import { MapPin } from '@phosphor-icons/react';
import { goToForm } from '@/components/service-page/goToForm';

/*
 * Hero address box: pre-fills the shared form with "Internet options for:
 * <address>" and jumps to it (see goToForm).
 */

export function AddressCheck() {
  const id = useId();
  const [addr, setAddr] = useState('');

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    goToForm(`Internet options for: ${addr.trim() || '[address]'}`);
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
        We&apos;ll compare the carriers available at your address and send you what we find. Free to you, because the
        carriers pay us.
      </small>
    </>
  );
}

export default AddressCheck;
