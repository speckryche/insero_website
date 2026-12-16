/** Scroll to #get-started and focus its first empty required field (WEB 87b: also the phone bar). */
export function scrollToForm() {
  const form = document.getElementById('get-started');
  if (!form) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  form.scrollIntoView({ behavior: reduce ? 'instant' : 'smooth' });
  // WEB 87a (M-12): land on the first required field that is still empty
  // (not the optional Company box that some forms list first); fall back to
  // the first visible field.
  const fields = ':is(input, select, textarea):not([type="hidden"]):not([tabindex="-1"]):not([disabled])';
  window.setTimeout(() => {
    const target =
      [...form.querySelectorAll<HTMLInputElement>(`${fields}[required]`)].find((el) => !el.value) ??
      form.querySelector<HTMLElement>(fields);
    target?.focus({ preventScroll: true });
  }, reduce ? 0 : 600);
}
