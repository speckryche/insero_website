'use client';

import { useEffect, useEffectEvent, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, ArrowRight, DownloadSimple } from '@phosphor-icons/react';
import { submitLeadMagnetDownload } from '@/app/api/lead-magnets/download/actions';
import { SAVE_FAILED_MESSAGE } from '@/lib/lead-magnets/messages';
import { trackDownload, trackLead } from '@/lib/analytics';
import { dialogOpener } from './last-pressed';

export interface DownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
  guideSlug: string;
  guideTitle: string;
  guideDescription: string;
  /** Submit button label; defaults to the field guide's. */
  submitLabel?: string;
}

export function DownloadModal({
  isOpen,
  onClose,
  guideSlug,
  guideTitle,
  guideDescription,
  submitLabel = 'Get the Field Guide',
}: DownloadModalProps) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [emailSent, setEmailSent] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const uid = useId();
  const titleId = `${uid}-title`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) { setError('Please tick the box so we can email you the guide.'); return; }
    setError(null);
    setSubmitting(true);

    const sourceUrl = typeof window !== 'undefined' ? window.location.href : undefined;

    // A thrown action (network drop, server crash) is a failed save too:
    // never fall through to the success view without the server saying so.
    let result: Awaited<ReturnType<typeof submitLeadMagnetDownload>>;
    try {
      result = await submitLeadMagnetDownload({
        firstName,
        lastName,
        company,
        email,
        phone: phone || undefined,
        guideSlug,
        sourceUrl,
      });
    } catch {
      result = { success: false, error: SAVE_FAILED_MESSAGE };
    }

    setSubmitting(false);
    if (result.success) {
      // Fired from the handler, not the success view, which re-renders
      // whenever the modal reopens.
      if (result.ref) {
        trackDownload({ file_name: guideSlug, page_path: sourceUrl });
        // A guide download collects name and email, so it is a lead too (WEB 117).
        trackLead({ form_name: 'guide_download', lead_source: guideSlug, page_path: sourceUrl });
      }
      setSuccess(true);
      setDownloadUrl(result.downloadUrl || null);
      setEmailSent(result.emailSent === true);
    } else {
      setError(result.error || SAVE_FAILED_MESSAGE);
    }
  };

  const handleClose = () => {
    onClose();
    // Reset after close animation
    setTimeout(() => {
      setSuccess(false);
      setDownloadUrl(null);
      setEmailSent(false);
      setError(null);
      setFirstName('');
      setLastName('');
      setCompany('');
      setEmail('');
      setPhone('');
      setConsent(false);
    }, 300);
  };

  // Keyboard support while open: focus moves into the dialog, Tab and
  // Shift+Tab stay inside it, Escape closes it, and focus returns to whatever
  // opened it (the download button) on close.
  const onEscape = useEffectEvent(() => handleClose());
  useEffect(() => {
    if (!isOpen) return;
    // WEB 94: see last-pressed.ts (Safari does not focus clicked buttons).
    const opener = dialogOpener();
    const focusables = () =>
      Array.from(
        dialogRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      );
    // After the enter animation's first frame, so the node exists.
    const raf = requestAnimationFrame(() => {
      const first = dialogRef.current?.querySelector<HTMLElement>('input, a[href]');
      (first ?? dialogRef.current)?.focus();
    });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onEscape();
        return;
      }
      if (e.key !== 'Tab' || !dialogRef.current) return;
      // WEB 94: move focus ourselves on every Tab. Safari's default Tab skips
      // buttons and links, so letting the browser move it (and only catching
      // the wrap) let focus walk out of the dialog from the checkbox.
      e.preventDefault();
      const items = focusables();
      if (items.length === 0) {
        dialogRef.current.focus();
        return;
      }
      const i = items.indexOf(document.activeElement as HTMLElement);
      const next = e.shiftKey
        ? i <= 0 ? items.length - 1 : i - 1
        : i === -1 || i === items.length - 1 ? 0 : i + 1;
      items[next].focus();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('keydown', onKey);
      opener?.focus();
    };
  }, [isOpen]);

  // The submit button unmounts when the success view replaces the form, which
  // would drop focus to <body>. Move it to the download link (or the dialog).
  useEffect(() => {
    if (!isOpen || !success) return;
    const link = dialogRef.current?.querySelector<HTMLElement>('a[href]');
    (link ?? dialogRef.current)?.focus();
  }, [isOpen, success]);

  // Rendered into document.body rather than where it is mounted.
  //
  // This is load-bearing, not tidiness. GuideDownload is an MDX component, so
  // in an article this modal was a DOM descendant of
  // `<article class="article-body">` — position:fixed moves where a box paints,
  // not where it sits in the tree, and the cascade only cares about the tree.
  // globals.css has `.article-body a { color: #008838 }` at specificity (0,1,1),
  // which outranks Tailwind's `.text-white` at (0,1,0). The success state's
  // download button is a green-filled anchor, so its label and its
  // currentColor icon both rendered #008838 on #008838: a 1.00:1 green pill
  // with the text present in the DOM and invisible on screen.
  //
  // The anchor was the visible casualty; it was not the only one. `.article-body`
  // also restyles h3 (24px with a 32px top margin against the modal's intended
  // 20px and none), p (a 20px bottom margin the layout never asked for) and
  // strong. Portalling fixes the whole class at once, which pinning one colour
  // would not have — and it is what makes `text-white` win here, so do not
  // un-portal this and expect the button to survive.
  //
  // Guarded on `document` rather than a mounted flag in an effect: the effect
  // version trips react-hooks/set-state-in-effect, and this needs no state.
  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 overscroll-contain"
        >
          {/* Backdrop. WEB 94: inert on purpose. A click, tap or scroll outside
              never closes the form (a stray tap lost what visitors had typed);
              only Cancel, the × button or Escape do. */}
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" aria-hidden="true" />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            className="relative focus:outline-none bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto overscroll-contain"
          >
            {/* Close button. WEB 94: a 44px target (was 28px), same icon spot. */}
            <button type="button" aria-label="Close" onClick={handleClose} className="absolute top-1 right-1 flex h-11 w-11 items-center justify-center rounded-full text-[var(--color-gray-500)] hover:text-[#1e293b] transition-colors">
              <X weight="bold" className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="p-6 lg:p-8">
              {success ? (
                /* Success state */
                <div className="text-center py-4">
                  <div className="w-16 h-16 bg-[#E6F5EC] rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle weight="fill" className="w-8 h-8 text-[#008838]" />
                  </div>
                  {/* Only claim the email went out when Resend accepted it. */}
                  {emailSent ? (
                    <>
                      <h3 id={titleId} className="font-display font-bold text-xl text-[#1e293b] mb-2">Check your email!</h3>
                      <p className="text-sm text-[#64748b] mb-6">
                        We&apos;ve sent <strong>{guideTitle}</strong> to <strong>{email}</strong>. If you don&apos;t see it, check your spam folder.
                      </p>
                    </>
                  ) : (
                    <>
                      <h3 id={titleId} className="font-display font-bold text-xl text-[#1e293b] mb-2">You&apos;re all set.</h3>
                      <p className="text-sm text-[#64748b] mb-6">Use the button below to download the guide.</p>
                    </>
                  )}
                  {/* Always rendered with its label. It used to be wrapped in
                      `downloadUrl && (...)`, which hid the whole control rather
                      than explaining itself on the one path where the action
                      can answer success without a URL. */}
                  {downloadUrl ? (
                    <a
                      href={downloadUrl}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-accent-cta text-white font-semibold rounded-xl hover:bg-accent-cta-hover transition-colors"
                    >
                      <DownloadSimple weight="bold" className="w-5 h-5" />
                      <span>Download now</span>
                    </a>
                  ) : (
                    <span
                      aria-disabled="true"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[#008838] text-white font-semibold rounded-xl opacity-60 cursor-not-allowed"
                    >
                      <DownloadSimple weight="bold" className="w-5 h-5" />
                      <span>Download now</span>
                    </span>
                  )}
                  {emailSent && (
                    <p className="text-xs text-[var(--color-gray-500)] mt-4">Or download from the link in your email within 7 days.</p>
                  )}
                </div>
              ) : (
                /* Form */
                <>
                  <h3 id={titleId} className="font-display font-bold text-xl text-[#1e293b] mb-1">{guideTitle}</h3>
                  <p className="text-sm text-[#64748b] mb-6">{guideDescription}</p>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor={`${uid}-first`} className="block text-xs font-semibold text-[#1e293b] mb-1">First name *</label>
                        <input
                          id={`${uid}-first`} type="text" autoComplete="given-name" required value={firstName} onChange={e => setFirstName(e.target.value)}
                          className="form-field w-full px-3 py-2.5 rounded-xl text-sm"
                          placeholder="John"
                        />
                      </div>
                      <div>
                        <label htmlFor={`${uid}-last`} className="block text-xs font-semibold text-[#1e293b] mb-1">Last name *</label>
                        <input
                          id={`${uid}-last`} type="text" autoComplete="family-name" required value={lastName} onChange={e => setLastName(e.target.value)}
                          className="form-field w-full px-3 py-2.5 rounded-xl text-sm"
                          placeholder="Doe"
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor={`${uid}-company`} className="block text-xs font-semibold text-[#1e293b] mb-1">Company *</label>
                      <input
                        id={`${uid}-company`} type="text" autoComplete="organization" required value={company} onChange={e => setCompany(e.target.value)}
                        className="form-field w-full px-3 py-2.5 rounded-xl text-sm"
                        placeholder="Your Company"
                      />
                    </div>
                    <div>
                      <label htmlFor={`${uid}-email`} className="block text-xs font-semibold text-[#1e293b] mb-1">Email *</label>
                      <input
                        id={`${uid}-email`} type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)}
                        className="form-field w-full px-3 py-2.5 rounded-xl text-sm"
                        placeholder="john@company.com"
                      />
                    </div>
                    <div>
                      <label htmlFor={`${uid}-phone`} className="block text-xs font-semibold text-[#1e293b] mb-1">Phone <span className="text-[var(--color-gray-500)] font-normal">(optional)</span></label>
                      <input
                        id={`${uid}-phone`} type="tel" autoComplete="tel" value={phone} onChange={e => setPhone(e.target.value)}
                        className="form-field w-full px-3 py-2.5 rounded-xl text-sm"
                        placeholder="(123) 456-7890"
                      />
                    </div>

                    <label className="flex items-start gap-3 p-3 bg-[#f8fafb] rounded-xl cursor-pointer">
                      <input
                        type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)}
                        className="w-5 h-5 mt-0.5 shrink-0 rounded border-gray-300 text-[#008838] focus:ring-[#008838] cursor-pointer"
                      />
                      <span className="text-xs text-[#64748b] leading-relaxed">
                        I agree to receive this guide and occasional related emails from Insero. Unsubscribe anytime.
                      </span>
                    </label>

                    {/* red-700, not red-600: measured in the browser, red-600 on
                        red-50 is 4.36:1, which misses AA for 14px text. red-700
                        is 5.87:1 on the same fill. */}
                    {error && (
                      <p role="alert" className="text-sm text-red-700 bg-red-50 p-3 rounded-xl">{error}</p>
                    )}

                    {/* WEB 94: Cancel next to the submit, in the secondary style
                        (white, dark border, as the phone bar's Call). Submit
                        first in the DOM and on screen: stacked on phones, side
                        by side from 480px. */}
                    <div className="flex flex-col gap-3 min-[480px]:flex-row">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex-1 min-w-0 flex items-center justify-center gap-2 px-6 py-3 min-h-11 bg-accent-cta text-white font-semibold rounded-xl hover:bg-accent-cta-hover transition-colors disabled:opacity-50"
                    >
                      {submitting ? 'Sending…' : (
                        <>
                          <span>{submitLabel}</span>
                          <ArrowRight weight="bold" className="w-4 h-4" />
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleClose}
                      className="shrink-0 flex items-center justify-center px-6 py-3 min-h-11 bg-white text-[#1a2530] border-2 border-[#1a2530] font-semibold rounded-xl hover:bg-[#f1f5f9] transition-colors"
                    >
                      Cancel
                    </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
