import { Medal, Handshake, Broadcast } from '@phosphor-icons/react/dist/ssr';
import Link from 'next/link';
import { preload } from 'react-dom';
import { HomeHeroVideo } from './HomeHeroVideo';
import { carrierAccessPhrase } from '@/data/carrier-access';

/**
 * Homepage hero. Full-viewport looping video; INZO is inside the footage, so
 * there is no separate INZO image anywhere on the page. All text stays HTML.
 *
 * Below 600px the copy and the footage stack: the copy sits on a sky wash and
 * the video becomes a near-square band cropped to INZO and the cable knot,
 * which a full-height portrait crop of the 16:9 clip cannot show together.
 */
const TRUST = [
  { icon: Medal, text: '25+ years in telecom' },
  { icon: Handshake, text: 'Former carrier owner' },
  { icon: Broadcast, text: carrierAccessPhrase },
];

export function HomeHero() {
  // N-13: below 1100px the hero stacks and its poster is the largest paint
  // (LCP), so fetch it straight away instead of waiting for the video element
  // or home.css to ask for it. preload() puts one <link> in <head>.
  preload('/hero/hero-poster.webp', {
    as: 'image',
    type: 'image/webp',
    media: '(max-width: 1099px)',
    fetchPriority: 'high',
  });
  return (
    <section className="hm-hero" data-line="start" aria-labelledby="hm-hero-title">
      {/* The looping video and its pause control (client island). */}
      <HomeHeroVideo />
      <div className="hm-hero-wash" aria-hidden="true" />
      <div className="hm-hero-copy">
        <h1 id="hm-hero-title">
          You run the business.
          <br />
          <em>We chase the carriers.</em>
        </h1>
        <p className="hm-lead">
          Independent technology sourcing for businesses nationwide. We find the right internet,
          voice, backup and other technology for how you work. The carriers pay us, never you.
        </p>
        {/* Trust row and button. On the desktop panel they sit side by side,
            button first (CSS order); stacked elsewhere, trust row first. */}
        <div className="hm-hero-row">
          <ul className="hm-trust">
            {TRUST.map(({ icon: Icon, text }) => (
              <li key={text}>
                <Icon weight="bold" aria-hidden="true" />
                {text}
              </li>
            ))}
          </ul>
          <a className="hm-btn" href="#get-started">
            Get my options<span aria-hidden="true" className="max-[760px]:whitespace-nowrap"> →</span>
          </a>
        </div>
        {/* WEB 98: a divider row to /meet-inzo, under the button and trust
            row. One link; reads as an aside, not a second button. */}
        <Link className="hm-robot" href="/meet-inzo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="hm-robot-face"
            src="/meet-inzo/inzo-face-28.webp"
            srcSet="/meet-inzo/inzo-face-28.webp 1x, /meet-inzo/inzo-face-56.webp 2x, /meet-inzo/inzo-face-84.webp 3x"
            width={28}
            height={28}
            alt=""
            decoding="async"
          />
          <span className="hm-robot-q">Curious about the robot?</span>
          <span className="hm-robot-go">
            <span className="hm-robot-t">Meet INZO</span>
            <span aria-hidden="true" className="hm-robot-arr">→</span>
          </span>
        </Link>
      </div>
    </section>
  );
}

export default HomeHero;
