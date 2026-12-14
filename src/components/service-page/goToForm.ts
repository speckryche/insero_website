import { PREFILL_EVENT } from '@/components/home/CtaFormSection';

/**
 * Hand-off from a page widget to the shared lead form: write `message` into
 * the form's message box, scroll to #get-started, then put focus on the first
 * visible field (never the hidden `source` input, which cannot take focus)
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
  window.setTimeout(
    () =>
      form
        .querySelector<HTMLElement>(
          ':is(input, select, textarea):not([type="hidden"]):not([tabindex="-1"]):not([disabled])',
        )
        ?.focus({ preventScroll: true }),
    reduce ? 0 : 600,
  );
}
