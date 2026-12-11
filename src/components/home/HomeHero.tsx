import { Medal, Handshake, Broadcast } from '@phosphor-icons/react/dist/ssr';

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
  { icon: Broadcast, text: '100+ carriers' },
];

export function HomeHero() {
  return (
    <section className="hm-hero" data-line="start" aria-labelledby="hm-hero-title">
      <video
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
      <div className="hm-hero-wash" aria-hidden="true" />
      <div className="hm-hero-copy">
        <h1 id="hm-hero-title">
          You run the business.
          <br />
          <em>We chase the carriers.</em>
        </h1>
        <p className="hm-lead">
          Independent technology advisors for businesses nationwide. We compare internet, voice and backup
          options from the carriers at your address, negotiate the pricing and coordinate the switch. The
          carriers pay us, never you.
        </p>
        {/* Trust row and button. On the desktop panel they sit side by side,
            button first (row-reverse); stacked elsewhere, trust row first. */}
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
            Let&apos;s Connect <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default HomeHero;
