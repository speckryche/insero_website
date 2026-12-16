'use client';

import { useRef } from 'react';
import { MotionToggle } from '@/components/ui/MotionToggle';
import { useMotionVideo } from '@/components/ui/useMotionVideo';

/**
 * A short, silent, seamless loop for /meet-inzo (idle and wave).
 *
 * - Lazy (N-13): its sources attach only once it is on screen and motion is
 *   allowed, so it costs nothing until then; the poster shows meanwhile.
 * - Plays only while on screen, pauses when scrolled away.
 * - Never plays under prefers-reduced-motion: the poster stays up.
 * - N-12 / WCAG 2.2.2: a pause button in its corner (hidden under reduced
 *   motion, where nothing moves). The visitor's pause sticks while they stay.
 * - The video itself is decorative (the copy beside it carries the meaning),
 *   so it is hidden from screen readers; the button is not.
 */
export function LoopVideo({
  name,
  label,
  width,
  height,
  className,
  boxClassName,
}: {
  /** File stem in /public/meet-inzo: {name}.mp4, {name}-960.mp4, {name}.webm, {name}-poster.webp. */
  name: string;
  /** Names the pause button: "INZO idle video" gives "Pause INZO idle video". */
  label: string;
  width: number;
  height: number;
  className?: string;
  /** Extra class on the wrapper (it positions the pause button). */
  boxClassName?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const { srcOn, paused, toggle } = useMotionVideo(ref, 0.2);

  return (
    <div className={`mi-loop-box${boxClassName ? ` ${boxClassName}` : ''}`}>
      <video
        ref={ref}
        className={className}
        width={width}
        height={height}
        muted
        loop
        playsInline
        preload="none"
        poster={`/meet-inzo/${name}-poster.webp`}
        aria-hidden="true"
        tabIndex={-1}
      >
        {srcOn && (
          <>
            {/* WEB 84a: H.264 first; 960px on phones. */}
            <source src={`/meet-inzo/${name}-960.mp4`} type="video/mp4" media="(max-width: 600px)" />
            <source src={`/meet-inzo/${name}.mp4`} type="video/mp4" />
            <source src={`/meet-inzo/${name}.webm`} type="video/webm" />
          </>
        )}
      </video>
      <MotionToggle paused={paused} onToggle={toggle} label={label} className="absolute right-2 bottom-2" />
    </div>
  );
}

export default LoopVideo;
