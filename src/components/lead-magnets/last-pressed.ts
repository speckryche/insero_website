/*
 * WEB 94: the control that opened a dialog, for returning focus on close.
 *
 * document.activeElement is not reliable for that in Safari: clicking a button
 * does not focus it, so focus stays on <body>, or moves to the nearest
 * focusable ancestor (here <main tabindex="-1">, the skip-link target). So we
 * also remember the last control that was pressed.
 *
 * Imported by LazyDownloadModal, which ships with the page, so it is already
 * listening on the very first click, before the dialog's own code loads.
 */
const CONTROL = 'button, a[href], input, select, textarea, [role="button"]';

let lastPressed: HTMLElement | null = null;

if (typeof document !== 'undefined') {
  document.addEventListener(
    'pointerdown',
    (e) => {
      const el = (e.target as Element | null)?.closest?.(CONTROL);
      if (el instanceof HTMLElement) lastPressed = el;
    },
    true,
  );
}

/** The element focus should return to when a dialog that just opened closes. */
export function dialogOpener(): HTMLElement | null {
  const active = document.activeElement;
  if (active instanceof HTMLElement && active.matches(CONTROL)) return active;
  return lastPressed && lastPressed.isConnected ? lastPressed : null;
}
