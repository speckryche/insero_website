'use client';

import { useState } from 'react';

/**
 * Phones only (<760px): a full-width "drop-down" button that shows or hides
 * part of its block (WEB 71c/71d). It sets data-open on the closest element
 * matching `scope` (default: its <section>); that block's CSS hides the parts
 * (ids in `controls`) below 760px while the attribute is absent. With
 * `heading`, the button sits inside an <h3> so it can stand in for a heading
 * that is hidden on phones. Hidden from 760px up, where everything shows.
 */
export function PhoneToggle({
  label,
  controls,
  scope = 'section',
  heading = false,
  className,
}: {
  label: string;
  controls: string;
  scope?: string;
  heading?: boolean;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const button = (
    <button
      type="button"
      className={className ? `ph-tg ${className}` : 'ph-tg'}
      aria-expanded={open}
      aria-controls={controls}
      onClick={(e) => {
        e.currentTarget.closest(scope)?.toggleAttribute('data-open', !open);
        setOpen(!open);
      }}
    >
      {label}
      <svg viewBox="0 0 24 24" aria-hidden="true" className={open ? 'is-open' : undefined}>
        <path d="m6 9 6 6 6-6" />
      </svg>
    </button>
  );
  return heading ? <h3 className="ph-tg-h">{button}</h3> : button;
}

export default PhoneToggle;
