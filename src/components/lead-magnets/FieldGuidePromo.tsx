'use client';

import { useState } from 'react';
import { DownloadSimple } from '@phosphor-icons/react';
// N-26: the modal's code (and framer-motion) loads on first open.
import { LazyDownloadModal as DownloadModal } from './LazyDownloadModal';

export function FieldGuidePromo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="max-w-3xl mx-auto mt-10 bg-[#f8fafb] rounded-2xl border border-gray-200 p-6 lg:p-8 text-center">
        <h2 className="font-display font-bold text-xl text-[#1e293b] mb-2">Want the full field guide?</h2>
        <p className="text-sm text-[#475569] mb-5 max-w-md mx-auto">
          Get the POTS Replacement Field Guide as a three-page PDF, with the main replacement options and typical pricing for each.
        </p>
        {/* Secondary to the estimator's orange "Get Started" just above it (One
            Orange Rule), so an outlined button, not a second filled one (N-07).
            It opens the download form, so it stays a <button>. */}
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex min-h-[48px] items-center gap-2 px-6 py-3 bg-white text-[var(--color-secondary)] font-semibold rounded-xl border-2 border-[var(--color-gray-500)] hover:border-[var(--color-secondary)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
        >
          <DownloadSimple weight="bold" aria-hidden="true" className="w-5 h-5" />
          Download the Field Guide
        </button>
      </div>

      <DownloadModal
        isOpen={open}
        onClose={() => setOpen(false)}
        guideSlug="pots-replacement-field-guide"
        guideTitle="The POTS Replacement Field Guide"
        guideDescription="A three-page guide for businesses still on copper phone lines: what still runs on POTS (plain old telephone service) lines, the main replacement options, and typical pricing for each."
      />
    </>
  );
}
