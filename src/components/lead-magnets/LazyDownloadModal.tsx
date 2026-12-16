'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import type { DownloadModalProps } from './DownloadModal';
// Side effect: starts tracking the last pressed control (WEB 94), so focus
// can return to the download button even on the first open in Safari.
import './last-pressed';

/*
 * N-26: DownloadModal animates with framer-motion (~114 KB of JS). Imported
 * directly, that chunk shipped with every page that has a download button
 * (/resources, the articles, the POTS estimator), and the desktop nav's
 * prefetch of /resources then pulled it into every other page too.
 *
 * This wrapper loads the modal's code the first time someone opens it, and
 * keeps it mounted after that so its close animation still plays. Same props
 * as DownloadModal.
 */
const DownloadModal = dynamic(() => import('./DownloadModal').then((m) => m.DownloadModal), { ssr: false });

export function LazyDownloadModal(props: DownloadModalProps) {
  const [wanted, setWanted] = useState(false);
  // Adjusting state while rendering (React's documented pattern), so the
  // modal mounts in the same render that opens it.
  if (props.isOpen && !wanted) setWanted(true);
  return wanted ? <DownloadModal {...props} /> : null;
}

export default LazyDownloadModal;
