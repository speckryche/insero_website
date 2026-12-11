'use client';

import { useEffect, useEffectEvent, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, ArrowRight, DownloadSimple } from '@phosphor-icons/react';
import { submitLeadMagnetDownload } from '@/app/api/lead-magnets/download/actions';
import { SAVE_FAILED_MESSAGE } from '@/lib/lead-magnets/messages';
import { trackDownload } from '@/lib/analytics';

interface DownloadModalProps {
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
    if (!consent) { setError('Please agree to receive the guide.'); return; }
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
      }
      setSuccess(true);
      setDownloadUrl(result.downloadUrl || null);
      setEmailSent(result.emailSent === true);
    } else {
      setError(result.error || 'Something went wrong. Please try again.');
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
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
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
      const items = focusables();
      if (items.length === 0) {
        e.preventDefault();
        dialogRef.current.focus();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      const inside = dialogRef.current.contains(active);
      if (e.shiftKey && (active === first || !inside)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !inside)) {
        e.preventDefault();
        first.focus();
      }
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
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          onClick={handleClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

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
            onClick={e => e.stopPropagation()}
            className="relative focus:outline-none bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto"
          >
            {/* Close button */}
            <button type="button" aria-label="Close" onClick={handleClose} className="absolute top-4 right-4 p-1 text-[var(--color-gray-500)] hover:text-[#1e293b] transition-colors">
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
                        We&apos;ve sent <strong>{guideTitle}</strong> to <strong>{email}</strong>. It may take a minute.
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
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[#008838] text-white font-semibold rounded-xl hover:bg-[#005C28] transition-colors"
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
                        <label htmlFor={`${uid}-first`} className="block text-xs font-semibold text-[#1e293b] mb-1">First Name *</label>
                        <input
                          id={`${uid}-first`} type="text" autoComplete="given-name" required value={firstName} onChange={e => setFirstName(e.target.value)}
                          className="w-full px-3 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:border-[#008838] focus:outline-none"
                          placeholder="John"
                        />
                      </div>
                      <div>
                        <label htmlFor={`${uid}-last`} className="block text-xs font-semibold text-[#1e293b] mb-1">Last Name *</label>
                        <input
                          id={`${uid}-last`} type="text" autoComplete="family-name" required value={lastName} onChange={e => setLastName(e.target.value)}
                          className="w-full px-3 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:border-[#008838] focus:outline-none"
                          placeholder="Doe"
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor={`${uid}-company`} className="block text-xs font-semibold text-[#1e293b] mb-1">Company *</label>
                      <input
                        id={`${uid}-company`} type="text" autoComplete="organization" required value={company} onChange={e => setCompany(e.target.value)}
                        className="w-full px-3 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:border-[#008838] focus:outline-none"
                        placeholder="Your Company"
                      />
                    </div>
                    <div>
                      <label htmlFor={`${uid}-email`} className="block text-xs font-semibold text-[#1e293b] mb-1">Email *</label>
                      <input
                        id={`${uid}-email`} type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)}
                        className="w-full px-3 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:border-[#008838] focus:outline-none"
                        placeholder="john@company.com"
                      />
                    </div>
                    <div>
                      <label htmlFor={`${uid}-phone`} className="block text-xs font-semibold text-[#1e293b] mb-1">Phone <span className="text-[var(--color-gray-500)] font-normal">(optional)</span></label>
                      <input
                        id={`${uid}-phone`} type="tel" autoComplete="tel" value={phone} onChange={e => setPhone(e.target.value)}
                        className="w-full px-3 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:border-[#008838] focus:outline-none"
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

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-[#008838] text-white font-semibold rounded-xl hover:bg-[#005C28] transition-colors disabled:opacity-50"
                    >
                      {submitting ? 'Sending...' : (
                        <>
                          <span>{submitLabel}</span>
                          <ArrowRight weight="bold" className="w-4 h-4" />
                        </>
                      )}
                    </button>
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
