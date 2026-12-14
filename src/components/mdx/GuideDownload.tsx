'use client';

import { useState } from 'react';
import { DownloadSimple } from '@phosphor-icons/react';
// N-26: the modal's code (and framer-motion) loads on first open.
import { LazyDownloadModal as DownloadModal } from '@/components/lead-magnets/LazyDownloadModal';

const GUIDES: Record<string, { title: string; description: string }> = {
  'pots-replacement-field-guide': {
    title: 'The POTS Replacement Field Guide',
    description: 'A three-page guide for businesses still on copper phone lines: what still runs on POTS, the main replacement options, and typical pricing for each.',
  },
};

export function GuideDownload({ guide }: { guide: string }) {
  const [open, setOpen] = useState(false);
  const meta = GUIDES[guide];
  if (!meta) return null;

  return (
    <>
      <div className="bg-[#E6F5EC] rounded-2xl p-6 my-8 border border-[#008838]/15">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-[#008838] rounded-xl flex items-center justify-center flex-shrink-0">
            <DownloadSimple weight="bold" className="w-6 h-6 text-white" />
          </div>
          <div>
            <h4 className="font-display font-bold text-[#1e293b] text-lg mb-1">Want this as a downloadable field guide?</h4>
            <p className="text-sm text-[#475569] mb-3">Get the POTS Replacement Field Guide as a three-page PDF, with the main replacement options and typical pricing for each.</p>
            <button
              onClick={() => setOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#008838] text-white font-semibold text-sm rounded-xl hover:bg-[#005C28] transition-colors"
            >
              <DownloadSimple weight="bold" className="w-4 h-4" />
              Download the Field Guide
            </button>
          </div>
        </div>
      </div>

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
