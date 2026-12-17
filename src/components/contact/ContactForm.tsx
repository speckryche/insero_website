'use client';

import { useEffect, useId, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { CheckCircle, WarningCircle } from '@phosphor-icons/react';
import { submitContactForm, type ContactFormData } from '@/app/contact/actions';
import { PREFILL_EVENT } from '@/components/home/CtaFormSection';
import { trackContactClick, trackLead } from '@/lib/analytics';
import { useFormTimer } from '@/lib/use-form-timer';
import { company as companyInfo } from '@/config/company';
import { SAVE_FAILED_MESSAGE } from '@/lib/form-messages';

/*
 * One pane of the Contact page form. `kind="talk"` is the general form (with
 * service chips and a message); `kind="bill"` is the bill-review request.
 *
 * Both submit through the same server action as before (submitContactForm →
 * website_leads → the portal's on_website_lead_created trigger), with the
 * same field names, honeypot, browser-measured fill time (_elapsed) and the
 * services guard: react-hook-form reports an unticked checkbox group as
 * `false`, not [], so anything that isn't an array means "no services".
 *
 * A bill review is sent as the service "Bill review". It deliberately does
 * not use the "[AUDIT]" prefix, which the portal reserves for the old
 * /audit form (removed; /audit now redirects here).
 */

export const CONTACT_SERVICES = [
  'Internet',
  'Voice',
  'POTS Replacement',
  'SD-WAN (backup internet)',
  'Colocation & Data Center',
  'Security',
  'Not sure',
];

type Fields = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  services: string[] | false;
  message: string;
  _hp?: string;
};

const EMAIL_RE = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;

export function ContactForm({ kind }: { kind: 'talk' | 'bill' }) {
  const id = useId();
  const pathname = usePathname();
  const formElapsed = useFormTimer();
  const [done, setDone] = useState(false);
  const [failed, setFailed] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<Fields>();

  // Pre-fill from goToForm() (e.g. "Internet options for: …") on this page.
  useEffect(() => {
    if (kind !== 'talk') return;
    const onPrefill = (e: Event) => {
      const text = (e as CustomEvent<string>).detail;
      if (typeof text === 'string') setValue('message', text);
    };
    window.addEventListener(PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_EVENT, onPrefill);
  }, [kind, setValue]);

  const onSubmit = async (data: Fields) => {
    setFailed(null);
    const picked = Array.isArray(data.services) ? data.services.filter(Boolean) : [];
    const services = kind === 'bill' ? ['Bill review'] : picked;
    const payload: ContactFormData = {
      firstName: data.firstName.trim(),
      lastName: data.lastName.trim(),
      email: data.email.trim(),
      phone: data.phone?.trim() || undefined,
      company: data.company?.trim() || undefined,
      services: services.length > 0 ? services : undefined,
      message: kind === 'bill' ? 'Bill review requested from the Contact page.' : data.message?.trim() || undefined,
      _hp: data._hp,
      _elapsed: formElapsed(),
    };
    try {
      const result = await submitContactForm(payload);
      if (result.success) {
        // `ref`, not `success`: blocked spam also answers success without a lead.
        if (result.ref) {
          trackLead({
            form_name: kind === 'bill' ? 'contact-bill-review' : 'contact',
            lead_source: services.join(', ') || undefined,
            page_path: pathname,
          });
        }
        setDone(true);
      } else {
        setFailed(result.error || SAVE_FAILED_MESSAGE);
      }
    } catch {
      setFailed(SAVE_FAILED_MESSAGE);
    }
  };

  if (done) {
    return (
      <div role="status" className="ct-done">
        <CheckCircle size={44} weight="fill" aria-hidden="true" />
        <p className="ct-done-h">Thanks, we&apos;ve got it.</p>
        <p>
          {kind === 'bill'
            ? `If you haven't sent your bill yet, email it to ${companyInfo.email} now, or we'll follow up to get it.`
            : 'A real person will read it and get back to you.'}
        </p>
        <button
          type="button"
          className="ct-again"
          onClick={() => {
            reset();
            setDone(false);
          }}
        >
          Send another
        </button>
      </div>
    );
  }

  const f = (name: keyof Fields) => `${id}-${String(name)}`;
  const err = (name: keyof Fields) =>
    errors[name] ? (
      <span id={`${f(name)}-err`} className="ct-err">
        {String(errors[name]?.message)}
      </span>
    ) : null;
  const aria = (name: keyof Fields) => ({
    id: f(name),
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${f(name)}-err` : undefined,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate aria-busy={isSubmitting}>
      {/* Honeypot: hidden from people, filled by bots. */}
      <div aria-hidden="true" className="ct-hp">
        <label htmlFor={f('_hp')}>Website</label>
        <input type="text" id={f('_hp')} tabIndex={-1} autoComplete="off" {...register('_hp')} />
      </div>

      {kind === 'bill' && (
        <div className="ct-bn">
          <p>
            Fill this in, then email us your latest bill. We&apos;ll tell you, in plain English,{' '}
            <b>what you&apos;re paying for and what else is out there.</b> Free to you, because the carriers pay us. No
            obligation to switch.
          </p>
          <ul>
            <li>What each charge actually is</li>
            <li>Services you might not need anymore</li>
            <li>When your contract ends</li>
            <li>What else serves your address</li>
          </ul>
        </div>
      )}

      <fieldset className="ct-grp">
        <legend>ABOUT YOU</legend>
        <div className="ct-g2">
          <div>
            <label className="ct-lb" htmlFor={f('firstName')}>
              First name <i aria-hidden="true">*</i>
            </label>
            <input
              className="form-field ct-inp"
              autoComplete="given-name"
              required
              {...aria('firstName')}
              {...register('firstName', { required: 'Please enter your first name.' })}
            />
            {err('firstName')}
          </div>
          <div>
            <label className="ct-lb" htmlFor={f('lastName')}>
              Last name <i aria-hidden="true">*</i>
            </label>
            <input
              className="form-field ct-inp"
              autoComplete="family-name"
              required
              {...aria('lastName')}
              {...register('lastName', { required: 'Please enter your last name.' })}
            />
            {err('lastName')}
          </div>
        </div>
        <label className="ct-lb" htmlFor={f('company')}>
          Company <small>(optional)</small>
        </label>
        <input className="form-field ct-inp" autoComplete="organization" {...aria('company')} {...register('company')} />
        <div className="ct-g2">
          <div>
            <label className="ct-lb" htmlFor={f('email')}>
              Email <i aria-hidden="true">*</i>
            </label>
            <input
              className="form-field ct-inp"
              type="email"
              autoComplete="email"
              required
              {...aria('email')}
              {...register('email', {
                required: 'Please enter your email.',
                pattern: { value: EMAIL_RE, message: 'Please enter a valid email address.' },
              })}
            />
            {err('email')}
          </div>
          <div>
            <label className="ct-lb" htmlFor={f('phone')}>
              Phone <small>(optional)</small>
            </label>
            <input className="form-field ct-inp" type="tel" autoComplete="tel" id={f('phone')} {...register('phone')} />
          </div>
        </div>
      </fieldset>

      {kind === 'talk' && (
        <fieldset className="ct-grp">
          <legend>HOW CAN WE HELP?</legend>
          <div className="ct-cps" role="group" aria-label="Services you're interested in (optional)">
            {CONTACT_SERVICES.map((s) => (
              <label key={s} className="ct-cp">
                <input type="checkbox" value={s} {...register('services')} />
                <span>{s}</span>
              </label>
            ))}
          </div>
          <label className="ct-lb" htmlFor={f('message')}>
            Anything we should know? <small>(optional)</small>
          </label>
          <textarea
            className="form-field ct-inp"
            id={f('message')}
            rows={4}
            placeholder="A contract ending soon, a new office, how many people..."
            {...register('message')}
          />
        </fieldset>
      )}

      {failed && (
        <p role="alert" className="ct-fail">
          <WarningCircle size={18} weight="fill" aria-hidden="true" /> {failed}
        </p>
      )}

      <button type="submit" className="ct-go" disabled={isSubmitting}>
        {/* R19: every form submit reads "Let's Connect". */}
        {isSubmitting ? 'Sending…' : "Let's Connect →"}
      </button>
      {kind === 'bill' && (
        <>
          {/* Secondary action: the bill itself can go by email right now. */}
          <a
            className="ct-alt"
            href={`${companyInfo.emailLink}?subject=Bill%20review`}
            onClick={() => trackContactClick({ method: 'email' })}
          >
            Or email your bill to {companyInfo.email}
          </a>
          <p className="ct-small">Email it now, or send the form and we&apos;ll follow up to get it.</p>
        </>
      )}
      <p className="ct-small">
        By submitting, you agree we can contact you about your request. We only share your details with carriers as
        needed to get your quotes. <Link href="/privacy">Privacy Policy</Link>
      </p>
    </form>
  );
}

export default ContactForm;
