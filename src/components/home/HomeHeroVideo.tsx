'use client';

import { useRef } from 'react';
import { MotionToggle } from '@/components/ui/MotionToggle';
import { useMotionVideo } from '@/components/ui/useMotionVideo';
import { VideoDebug } from '@/components/ui/VideoDebug';

/**
 * The homepage hero's looping video plus its pause control (F-26).
 *
 * N-13: the <source> elements are attached only when motion is allowed and
 * the video is on screen (useMotionVideo), so under reduced motion, where
 * home.css hides the video and shows the poster as a background, no video
 * is downloaded. Until it starts, the poster shows; HomeHero preloads it on
 * phones and tablets, where it is the largest thing on screen.
 *
 * WEB 76f (loop glitch): the poster is a CSS background on the video (see
 * home.css) rather than a poster attribute, so it also covers any blank
 * frame while the loop seeks back to the start, and desktop gets the 2560
 * still. preload="auto" keeps the whole short clip (1.6-2 MB) buffered once
 * its sources attach, so the seek at the loop point is served from memory.
 * Sources still attach only on screen with motion allowed (N-13).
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
        autoPlay
        preload="auto"
        aria-hidden="true"
      >
        {srcOn && (
          <>
            {/* WEB 67: 2560x1440 upscale from 1100px up, 1920x1080 below. */}
            <source src="/hero/hero-loop-1440p.mp4" type="video/mp4" media="(min-width: 1100px)" />
            <source src="/hero/hero-loop-1440p.webm" type="video/webm" media="(min-width: 1100px)" />
            <source src="/hero/hero-loop.mp4" type="video/mp4" />
            <source src="/hero/hero-loop.webm" type="video/webm" />
          </>
        )}
      </video>
      <MotionToggle
        paused={paused}
        onToggle={toggle}
        label="hero video"
        className="hm-hero-pause absolute right-3 bottom-3 z-[5]"
      />
      {/* WEB 82 (temporary): ?videodebug=1 readout; nothing without the param. */}
      <VideoDebug video={ref} label="home hero" />
    </>
  );
}

export default HomeHeroVideo;
