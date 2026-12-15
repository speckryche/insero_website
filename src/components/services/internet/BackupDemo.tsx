'use client';

import { useEffect, useState } from 'react';
import { Broadcast, Plug } from '@phosphor-icons/react';
import { MotionToggle } from '@/components/ui/MotionToggle';

/*
 * The "Your connections" status board (prototype section.bk2): every 3s the
 * main line drops and the backup takes over, then it recovers. Illustrative
 * only.
 *
 * N-12 / WCAG 2.2.2: the cycling board has a pause button. Under
 * prefers-reduced-motion it doesn't cycle at all; instead internet.css swaps
 * in both states side by side ("Normal day" / "Main line down"), so those
 * visitors still see the failover rather than a board frozen on the healthy
 * state. Both versions are in the HTML; CSS picks one, so there is no
 * hydration flash.
 *
 * The boards are aria-hidden (announcing a change every 3s would be noise);
 * the figcaption describes the idea once for screen readers.
 */

function Lines({ down }: { down: boolean }) {
  return (
    <>
      <div className={`in-ln${down ? ' is-down' : ''}`}>
        <div className="in-ic">
          <Plug size={26} />
        </div>
        <div>
          <b>Main line · Wired</b>
          <span>Fiber or cable</span>
        </div>
        <span className="in-st">{down ? 'Down' : 'Active'}</span>
      </div>
      <div className="in-ln">
        <div className="in-ic">
          <Broadcast size={26} />
        </div>
        <div>
          <b>Backup · 4G/5G or satellite</b>
          <span>Different path</span>
        </div>
        <span className="in-st">{down ? 'Active' : 'Standby'}</span>
      </div>
      <p className="in-bar">
        {down ? (
          <>
            Main line dropped. <b>Switched to backup automatically.</b>
          </>
        ) : (
          "Everything's running on the main line."
        )}
      </p>
    </>
  );
}

export function BackupDemo() {
  const [down, setDown] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches || paused) return;
    const t = window.setInterval(() => setDown((d) => !d), 3000);
    return () => window.clearInterval(t);
  }, [paused]);

  return (
    <figure className="in-sbd">
      <figcaption className="sr-only">
        Illustration: a wired main line and a 4G/5G or satellite backup. When the main line drops, traffic switches to
        the backup.
      </figcaption>

      {/* Cycling board (motion allowed). */}
      <div className="in-sbd-live">
        <div className="in-sbh">
          <span aria-hidden="true">YOUR CONNECTIONS</span>
          <span className="in-sbh-r">
            <span className="in-on1" aria-hidden="true">
              <i />
              ONLINE
            </span>
            <MotionToggle
              paused={paused}
              onToggle={() => setPaused((p) => !p)}
              label="backup demo"
              className="-my-[10px] -mr-[10px]"
            />
          </span>
        </div>
        <div aria-hidden="true">
          <Lines down={down} />
        </div>
      </div>

      {/* Both states at once (reduced motion). */}
      <div className="in-sbd-pair" aria-hidden="true">
        <div>
          <p className="in-sbh">NORMAL DAY</p>
          <Lines down={false} />
        </div>
        <div>
          <p className="in-sbh">MAIN LINE DOWN</p>
          <Lines down />
        </div>
      </div>
    </figure>
  );
}

export default BackupDemo;
