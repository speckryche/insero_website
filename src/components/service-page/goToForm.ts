import { PREFILL_EVENT } from '@/components/home/CtaFormSection';
import { scrollToForm } from './scrollToForm';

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
  scrollToForm();
}
