import { PREFILL_EVENT } from '@/components/home/CtaFormSection';

/**
 * Hand-off from a page widget to the shared lead form: write `message` into
 * the form's message box, scroll to #get-started, then put focus on the first
 * empty required field (else the first visible field) (never the hidden `source` input, which cannot take focus)
 * so keyboard and screen-reader users land in the form too. Nothing is
 * sent from the widget itself; the lead still goes through the one validated,
 * spam-checked form.
 */
export function goToForm(message: string) {
  window.dispatchEvent(new CustomEvent(PREFILL_EVENT, { detail: message }));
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
