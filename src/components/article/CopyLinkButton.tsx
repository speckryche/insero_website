'use client';

import { useState } from 'react';
import { Check, LinkSimple } from '@phosphor-icons/react';

/* Copies the page URL. No third-party share widgets. */
export function CopyLinkButton() {
  const [copied, setCopied] = useState(false);
  return (
    <>
      <button
        type="button"
        className="ar-copy"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(window.location.href.split('#')[0]);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2000);
          } catch {
            /* Clipboard blocked: nothing to do; the URL bar still works. */
          }
        }}
      >
        {copied ? <Check size={16} weight="bold" aria-hidden="true" /> : <LinkSimple size={16} weight="bold" aria-hidden="true" />}
        {copied ? 'Link copied' : 'Copy link'}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? 'Link copied to clipboard' : ''}
      </span>
    </>
  );
}

export default CopyLinkButton;
