'use client';

import { useRef, useState } from 'react';
import { MotionToggle } from '@/components/ui/MotionToggle';

/**
 * The homepage hero's looping video plus its pause control (F-26). The video
 * markup is unchanged from HomeHero; under reduced motion home.css hides the
 * video (the poster shows) and the toggle hides itself.
 */
export function HomeHeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (paused) {
      v.play().catch(() => {});
      setPaused(false);
    } else {
      v.pause();
      setPaused(true);
    }
  };

  return (
    <>
      <video
        ref={ref}
        className="hm-hero-video"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/hero/hero-poster.webp"
        aria-hidden="true"
      >
        <source src="/hero/hero-loop.webm" type="video/webm" />
        <source src="/hero/hero-loop.mp4" type="video/mp4" />
      </video>
      <MotionToggle paused={paused} onToggle={toggle} className="hm-hero-pause absolute right-3 bottom-3 z-[5]" />
    </>
  );
}

export default HomeHeroVideo;
