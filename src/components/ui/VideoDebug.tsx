'use client';

import { useEffect, useState, type ComponentType, type RefObject } from 'react';

/**
 * WEB 82 (temporary): on-device debug readout for a looping hero video.
 * Shows only with ?videodebug=1. Without it this renders nothing, and the
 * readout's code (VideoDebugPanel) is never downloaded or run: the gate
 * only reads location.search once after mount.
 */
type PanelProps = { video: RefObject<HTMLVideoElement | null>; label: string };

export function VideoDebug(props: PanelProps) {
  const [Panel, setPanel] = useState<ComponentType<PanelProps> | null>(null);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('videodebug') !== '1') return;
    let live = true;
    import('./VideoDebugPanel').then((m) => {
      if (live) setPanel(() => m.VideoDebugPanel);
    });
    return () => {
      live = false;
    };
  }, []);

  return Panel ? <Panel {...props} /> : null;
}

export default VideoDebug;
