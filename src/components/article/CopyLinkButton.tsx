'use client';

import { useState, useSyncExternalStore } from 'react';
import { Check, LinkSimple, ShareNetwork } from '@phosphor-icons/react';

/*
 * Copies the page URL. No third-party share widgets.
 *
 * WEB 88a (Q10): on touch screens that have the system share sheet
 * (navigator.share), the button opens it instead and reads "Share link".
 * Desktop with a mouse keeps "Copy link". If sharing fails (not a cancel),
 * it falls back to copying.
 */
const noop = () => () => {};
const canShare = () =>
  typeof navigator.share === 'function' && window.matchMedia('(pointer: coarse)').matches;

export function CopyLinkButton() {
  const [copied, setCopied] = useState(false);
  const share = useSyncExternalStore(noop, canShare, () => false);

  const copy = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* Clipboard blocked: nothing to do; the URL bar still works. */
    }
  };

  return (
    <>
      <button
        type="button"
        className="ar-copy"
        onClick={async () => {
          const url = window.location.href.split('#')[0];
          if (share) {
            try {
              await navigator.share({ title: document.title, url });
              return;
            } catch (e) {
              if (e instanceof DOMException && e.name === 'AbortError') return;
            }
          }
          await copy(url);
        }}
      >
        {copied ? (
          <Check size={16} weight="bold" aria-hidden="true" />
        ) : share ? (
          <ShareNetwork size={16} weight="bold" aria-hidden="true" />
        ) : (
          <LinkSimple size={16} weight="bold" aria-hidden="true" />
        )}
        {copied ? 'Link copied' : share ? 'Share link' : 'Copy link'}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? 'Link copied to clipboard' : ''}
      </span>
    </>
  );
}

export default CopyLinkButton;
