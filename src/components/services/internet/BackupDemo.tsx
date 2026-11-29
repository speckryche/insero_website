'use client';

import { useEffect, useState } from 'react';
import { Broadcast, Plug } from '@phosphor-icons/react';

/*
 * The "Your connections" status board (prototype section.bk2): every 3s the
 * main line drops and the backup takes over, then it recovers. Illustrative
 * only. Under prefers-reduced-motion it stays still on the healthy state.
 * The cycling board is aria-hidden (announcing it every 3s would be noise);
 * the figcaption describes it once for screen readers.
 */

export function BackupDemo() {
  const [down, setDown] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;
    const t = window.setInterval(() => setDown((d) => !d), 3000);
    return () => window.clearInterval(t);
  }, []);

  return (
    <figure className="in-sbd">
      <figcaption className="sr-only">
        Illustration: a wired main line and a 5G or satellite backup. When the main line drops, traffic switches to
        the backup.
      </figcaption>
      <div aria-hidden="true">
        <div className="in-sbh">
          <span>YOUR CONNECTIONS</span>
          <span className="in-on1">
            <i />
            ONLINE
          </span>
        </div>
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
      </div>
    </figure>
  );
}

export default BackupDemo;
