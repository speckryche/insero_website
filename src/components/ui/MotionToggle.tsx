'use client';

import { Pause, Play } from '@phosphor-icons/react';

/**
 * Pause / play control for moving content (F-26, WCAG 2.2.2): the looping
 * hero videos and the carrier logo band. Low-key on purpose: a 32px
 * translucent disc inside a 44px hit area, with a visible focus ring.
 * Hidden under prefers-reduced-motion, where nothing moves to begin with.
 *
 * `label` names what it controls ("hero video", "carrier logos"), so two
 * toggles on one page never share a name (N-23): "Pause hero video",
 * "Play hero video".
 */
export function MotionToggle({
  paused,
  onToggle,
  label,
  className = '',
  tone = 'dark',
}: {
  paused: boolean;
  /** What moves, in lower case: "hero video", "carrier logos". */
  label: string;
  onToggle: () => void;
  /** Positioning classes from the caller. */
  className?: string;
  /** dark: a dark disc for light or busy footage; light: a white disc on a grey band. */
  tone?: 'dark' | 'light';
}) {
  const disc =
    tone === 'dark'
      ? 'bg-[rgba(20,32,44,0.6)] text-white group-hover/mt:bg-[rgba(20,32,44,0.8)]'
      : 'bg-white text-[var(--color-gray-600)] border border-[var(--color-gray-300)] group-hover/mt:text-[var(--color-secondary)]';
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`${paused ? 'Play' : 'Pause'} ${label}`}
      className={`group/mt grid h-11 w-11 place-items-center rounded-full motion-reduce:hidden focus-visible:outline-none ${className}`}
    >
      <span
        aria-hidden="true"
        className={`grid h-8 w-8 place-items-center rounded-full transition-colors duration-200 group-focus-visible/mt:outline group-focus-visible/mt:outline-[3px] group-focus-visible/mt:outline-offset-2 group-focus-visible/mt:outline-[var(--color-primary)] ${disc}`}
      >
        {paused ? <Play weight="fill" className="h-3.5 w-3.5" /> : <Pause weight="fill" className="h-3.5 w-3.5" />}
      </span>
    </button>
  );
}

export default MotionToggle;
