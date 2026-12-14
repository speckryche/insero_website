'use client';

import { useState } from 'react';
import { DownloadSimple } from '@phosphor-icons/react';
// N-26: the modal's code (and framer-motion) loads on first open.
import { LazyDownloadModal as DownloadModal } from '@/components/lead-magnets/LazyDownloadModal';
import { GUIDE_DOWNLOADS } from '@/data/guides';

/*
 * New-template <GuideDownload guide="…">. Same props, wording and download
 * flow (DownloadModal, email capture) as components/mdx/GuideDownload; the
 * guide's title and description come from src/data/guides.ts.
 */

export function GuideDownload({ guide }: { guide: string }) {
  const [open, setOpen] = useState(false);
  const meta = GUIDE_DOWNLOADS.find((g) => g.slug === guide);
  if (!meta) return null;
  return (
    <>
      <aside className="ar-dl" aria-label="Downloadable guide">
        <span className="ar-dl-ic" aria-hidden="true">
          <DownloadSimple size={24} weight="bold" />
        </span>
        <div>
          <b className="ar-dl-h">Want this as a downloadable field guide?</b>
          <p>
            Get the POTS Replacement Field Guide as a three-page PDF, with the main replacement options and typical
            pricing for each.
          </p>
          <button type="button" className="ar-dl-btn" onClick={() => setOpen(true)}>
            <DownloadSimple size={16} weight="bold" aria-hidden="true" />
            Download the Field Guide
          </button>
        </div>
      </aside>
      <DownloadModal
        isOpen={open}
        onClose={() => setOpen(false)}
        guideSlug={guide}
        guideTitle={meta.title}
        guideDescription={meta.description}
      />
    </>
  );
}

export default GuideDownload;
