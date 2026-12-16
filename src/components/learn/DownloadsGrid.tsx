'use client';

import { useState } from 'react';
import Image from 'next/image';
// N-26: the modal's code (and framer-motion) loads on first open.
import { LazyDownloadModal as DownloadModal } from '@/components/lead-magnets/LazyDownloadModal';
import { GUIDE_DOWNLOADS } from '@/data/guides';

/*
 * The gated PDFs on the Learn hub (/resources#downloads), formerly /guides.
 * Each card is a plain container with a real heading and its own button; the
 * button opens the shared DownloadModal email gate with the guide's slug, so
 * the lead-magnet action, Supabase row and email are the same as before.
 */
export function DownloadsGrid() {
  const [open, setOpen] = useState<string | null>(null);
  const current = GUIDE_DOWNLOADS.find((g) => g.slug === open);

  return (
    <>
      <ul className="lr-dg">
        {GUIDE_DOWNLOADS.map((g) => (
          <li key={g.slug} className="lr-dc">
            <Image src={g.cover.src} alt={g.cover.alt} width={240} height={311} className="lr-dc-cover" />
            <div>
              <small>{g.category}</small>
              <h3>{g.title}</h3>
              <p>{g.description}</p>
              <button type="button" className="lr-btn lr-dc-btn" onClick={() => setOpen(g.slug)}>
                {g.submitLabel}<span aria-hidden="true" className="max-[760px]:whitespace-nowrap"> →</span>
              </button>
              <span className="lr-dc-note">Enter your email and we&apos;ll send it to you.</span>
            </div>
          </li>
        ))}
      </ul>

      {current && (
        <DownloadModal
          isOpen={!!open}
          onClose={() => setOpen(null)}
          guideSlug={current.slug}
          guideTitle={current.title}
          guideDescription={current.description}
          submitLabel={current.submitLabel}
        />
      )}
    </>
  );
}
