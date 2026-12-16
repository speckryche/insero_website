'use client';

import { useEffect, useState, type RefObject } from 'react';
import { createPortal } from 'react-dom';

/**
 * WEB 82 (temporary): the ?videodebug=1 readout itself, loaded only by
 * VideoDebug when the param is on. A small fixed box in the bottom-left
 * corner: live element state, then the last 8 media events and hook notes
 * (restart attempts, play() rejections, from useMotionVideo's debugNote).
 * Portalled to <body> so a masked or transformed hero cannot trap it.
 */
const EVENTS = [
  'play', 'playing', 'pause', 'ended', 'waiting', 'stalled', 'suspend',
  'seeking', 'seeked', 'emptied', 'error',
] as const;
const READY = ['NOTHING', 'METADATA', 'CURRENT', 'FUTURE', 'ENOUGH'];
const NETWORK = ['EMPTY', 'IDLE', 'LOADING', 'NO_SOURCE'];

type Snap = {
  src: string; t: string; d: string; paused: boolean; ended: boolean;
  ready: string; network: string; loop: boolean;
};

const fileName = (url: string) => url.split('/').pop()?.split('?')[0] || '(none)';

export function VideoDebugPanel({ video, label }: { video: RefObject<HTMLVideoElement | null>; label: string }) {
  const [snap, setSnap] = useState<Snap | null>(null);
  const [log, setLog] = useState<string[]>([]);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    v.setAttribute('data-videodebug', '1'); // turns on useMotionVideo's notes
    const t0 = performance.now();
    const push = (msg: string) => {
      const ts = ((performance.now() - t0) / 1000).toFixed(2).padStart(7);
      setLog((l) => [...l.slice(-7), `${ts}s ${msg}`]);
    };
    const onMedia = (e: Event) => {
      let msg = e.type;
      if (e.type === 'error' && v.error) msg += ` code ${v.error.code} ${v.error.message}`;
      if (e.type === 'seeking' || e.type === 'seeked' || e.type === 'ended') msg += ` @${v.currentTime.toFixed(2)}`;
      push(msg);
    };
    const onNote = (e: Event) => push(`hook: ${(e as CustomEvent<string>).detail}`);
    EVENTS.forEach((n) => v.addEventListener(n, onMedia));
    v.addEventListener('videodebug', onNote);
    const tick = window.setInterval(() => {
      setSnap({
        src: fileName(v.currentSrc),
        t: v.currentTime.toFixed(2),
        d: Number.isFinite(v.duration) ? v.duration.toFixed(2) : String(v.duration),
        paused: v.paused,
        ended: v.ended,
        ready: `${v.readyState} ${READY[v.readyState] ?? ''}`,
        network: `${v.networkState} ${NETWORK[v.networkState] ?? ''}`,
        loop: v.loop,
      });
    }, 250);
    return () => {
      window.clearInterval(tick);
      EVENTS.forEach((n) => v.removeEventListener(n, onMedia));
      v.removeEventListener('videodebug', onNote);
      v.removeAttribute('data-videodebug');
    };
  }, [video]);

  return createPortal(
    <div
      data-videodebug-panel=""
      aria-hidden="true"
      style={{
        position: 'fixed', left: 8, bottom: 8, zIndex: 2147483647,
        width: 'min(340px, calc(100vw - 16px))', maxHeight: '60vh', overflow: 'auto',
        padding: '8px 10px', borderRadius: 8, background: 'rgba(0,0,0,0.82)', color: '#d7ffd9',
        font: '11px/1.35 ui-monospace, SFMono-Regular, Menlo, monospace', whiteSpace: 'pre-wrap',
        pointerEvents: 'none',
      }}
    >
      <div style={{ color: '#fff', fontWeight: 700 }}>videodebug · {label}</div>
      {snap ? (
        <div>
          {`src     ${snap.src}
time    ${snap.t} / ${snap.d}
paused  ${snap.paused}  ended ${snap.ended}  loop ${snap.loop}
ready   ${snap.ready}
network ${snap.network}`}
        </div>
      ) : (
        <div>waiting for video…</div>
      )}
      <div style={{ marginTop: 6, color: '#9fd3ff' }}>{log.length ? log.join('\n') : '(no events yet)'}</div>
    </div>,
    document.body,
  );
}

export default VideoDebugPanel;
