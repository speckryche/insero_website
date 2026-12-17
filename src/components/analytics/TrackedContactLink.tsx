'use client';

import type { AnchorHTMLAttributes } from 'react';
import { trackContactClick } from '@/lib/analytics';

/**
 * A phone or email link that reports a GA4 `contact_click` (WEB 117).
 *
 * For server components, which can't attach onClick themselves. Renders a
 * plain <a> with the props it's given, so the link itself behaves exactly as
 * before; the click is only reported.
 */
export function TrackedContactLink({
  method,
  onClick,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { method: 'phone' | 'email' }) {
  return (
    <a
      {...props}
      onClick={(e) => {
        trackContactClick({ method });
        onClick?.(e);
      }}
    />
  );
}
