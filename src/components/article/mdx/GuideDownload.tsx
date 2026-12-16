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

// Box wording per guide (N-31 adds the checklist, offered at the POTS
// article's Inventory step). Facts only from src/data/guides.ts.
const BOX: Record<string, { h: string; p: string; btn: string }> = {
  'pots-replacement-field-guide': {
    h: 'Want this as a downloadable field guide?',
    p: 'Get the POTS Replacement Field Guide as a three-page PDF, with the main replacement options and typical pricing for each.',
    btn: 'Download the Field Guide',
  },
  'pots-line-inventory-checklist': {
    h: 'Start your inventory with our checklist',
    p: 'A one-page checklist to find every copper line in your building, with a fill-in table for each line.',
    btn: 'Download the Checklist',
  },
};

export function GuideDownload({ guide }: { guide: string }) {
  const [open, setOpen] = useState(false);
  const meta = GUIDE_DOWNLOADS.find((g) => g.slug === guide);
  const box = BOX[guide];
  if (!meta || !box) return null;
  return (
    <>
      <aside className="ar-dl" aria-label={`Download: ${meta.title}`}>
        <span className="ar-dl-ic" aria-hidden="true">
          <DownloadSimple size={24} weight="bold" />
        </span>
        <div>
          <b className="ar-dl-h">{box.h}</b>
          <p>{box.p}</p>
          <button type="button" className="ar-dl-btn" onClick={() => setOpen(true)}>
            <DownloadSimple size={16} weight="bold" aria-hidden="true" />
            {box.btn}
          </button>
        </div>
      </aside>
      <DownloadModal
        isOpen={open}
        onClose={() => setOpen(false)}
        guideSlug={guide}
        guideTitle={meta.title}
        guideDescription={meta.description}
        submitLabel={meta.submitLabel}
      />
    </>
  );
}

export default GuideDownload;
