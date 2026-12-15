'use client';

import { useRef } from 'react';
import { MotionToggle } from '@/components/ui/MotionToggle';
import { useMotionVideo } from '@/components/ui/useMotionVideo';

/**
 * The homepage hero's looping video plus its pause control (F-26).
 *
 * N-13: the <source> elements are attached only when motion is allowed and
 * the video is on screen (useMotionVideo), so under reduced motion, where
 * home.css hides the video and shows the poster as a background, no video
 * is downloaded. Until it starts, the poster shows; HomeHero preloads it on
 * phones and tablets, where it is the largest thing on screen.
 */
export function HomeHeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const { srcOn, paused, toggle } = useMotionVideo(ref);

  return (
    <>
      <video
        ref={ref}
        className="hm-hero-video"
        muted
        loop
        playsInline
        preload="metadata"
        poster="/hero/hero-poster.webp"
        aria-hidden="true"
      >
        {srcOn && (
          <>
            {/* WEB 67: 2560x1440 upscale from 1100px up, 1920x1080 below. */}
            <source src="/hero/hero-loop-1440p.webm" type="video/webm" media="(min-width: 1100px)" />
            <source src="/hero/hero-loop-1440p.mp4" type="video/mp4" media="(min-width: 1100px)" />
            <source src="/hero/hero-loop.webm" type="video/webm" />
            <source src="/hero/hero-loop.mp4" type="video/mp4" />
          </>
        )}
      </video>
      <MotionToggle
        paused={paused}
        onToggle={toggle}
        label="hero video"
        className="hm-hero-pause absolute right-3 bottom-3 z-[5]"
      />
    </>
  );
}

export default HomeHeroVideo;
