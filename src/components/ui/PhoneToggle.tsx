'use client';

import { useState } from 'react';

/**
 * Phones only (<760px): a full-width "drop-down" button that shows or hides
 * part of its section (WEB 71c: Internet's "Compare in detail"). It sets
 * data-open on the closest <section>; the section's CSS hides the parts
 * (ids in `controls`) below 760px while that attribute is absent. Hidden
 * from 760px up, where everything always shows.
 */
export function PhoneToggle({ label, controls }: { label: string; controls: string }) {
  const [open, setOpen] = useState(false);
  return (
    <button
      type="button"
      className="ph-tg"
      aria-expanded={open}
      aria-controls={controls}
      onClick={(e) => {
        e.currentTarget.closest('section')?.toggleAttribute('data-open', !open);
        setOpen(!open);
      }}
    >
      {label}
      <svg viewBox="0 0 24 24" aria-hidden="true" className={open ? 'is-open' : undefined}>
        <path d="m6 9 6 6 6-6" />
      </svg>
    </button>
  );
}

export default PhoneToggle;
