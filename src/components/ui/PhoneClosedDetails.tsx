'use client';

import { useEffect, useRef } from 'react';

/**
 * WEB 71a: on phones (<760px) every FAQ starts closed. Rendered inside a
 * section of native <details> (server markup, some open by default for
 * desktop), it closes the open ones once, right after hydration. Desktop
 * keeps the server's open state. Renders a hidden, empty span.
 */
export function PhoneClosedDetails() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!window.matchMedia('(max-width: 759px)').matches) return;
    ref.current
      ?.closest('section')
      ?.querySelectorAll<HTMLDetailsElement>('details[open]')
      .forEach((d) => {
        d.open = false;
      });
  }, []);
  return <span ref={ref} hidden />;
}

export default PhoneClosedDetails;
