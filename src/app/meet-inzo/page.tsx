import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { preload } from 'react-dom';
import { company } from '@/config/company';
import { carrierCountLabel } from '@/data/carrier-access';
import { BeforeAfter } from '@/components/how-it-works/BeforeAfter';
import { InzoQuip } from '@/components/meet-inzo/InzoQuip';
import { LoopVideo } from '@/components/meet-inzo/LoopVideo';
import '@/components/service-page/service-page.css';
import '@/components/how-it-works/how-it-works.css';
import '@/components/meet-inzo/meet-inzo.css';
import { TrackedContactLink } from '@/components/analytics/TrackedContactLink';

// /meet-inzo: "What's the deal with the robot?" Layout and copy from Speck's
// "Meet INZO - final mockup" (WEB 43), with the "Cinema band" top (option B
// of "INZO page top options"). Sits in .sp-page for the shared tokens and
// type; the slider is the /how-it-works BeforeAfter with the SMZN/INZO pair.

const title = "Meet INZO — What's the deal with the robot? | Insero";
const description =
  "Meet INZO, Insero's robot mascot: from SMZN in 2003 to INZO today. A short, fun history of why a technology advisor has a robot.";
const url = 'https://insero.cloud/meet-inzo';
const ogImage = { url: '/og/meet-inzo.jpg', width: 1200, height: 630, alt: 'INZO the robot rolling across green hills' };

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: 'website', images: [ogImage] },
  twitter: { card: 'summary_large_image', title, description, images: [ogImage.url] },
};

const TIMELINE = [
  {
    yr: '1996',
    t: 'It starts with GCW',
    d: "Speck Hansen starts GCW, the company that's now Insero.",
    img: '/meet-inzo/timeline-1996.webp',
    alt: 'A sunny 1990s office: a beige computer, a desk phone and moving boxes on the floor',
  },
  {
    yr: '2003',
    t: 'SMZN is born',
    d: "Speck and his business partner acquired infoStructure, a local internet provider that became a phone company. That's also where our mascot was born: they named him SMZN, after Speck's dog, Sampson.",
    quip: "Named after a dog. I've made peace with it.",
    img: '/meet-inzo/timeline-2003.webp',
    alt: 'SMZN, a silver robot with SMZN on his chest, stands in an early-2000s office next to a black and white dog',
  },
  {
    yr: '2013',
    t: 'A new look',
    d: 'infoStructure acquires Rio Communications, and SMZN gets a makeover to match.',
    img: '/meet-inzo/timeline-2013.webp',
    alt: 'A restyled SMZN with colored lights on his chest waves a wrench on a rooftop beside a cell tower, the dog at his side',
  },
  {
    yr: '2023',
    t: 'SMZN retires',
    d: 'infoStructure is sold to Hunter Communications. SMZN hangs up his wrenches, and GCW becomes Insero.',
    quip: 'Retirement lasted three years. I got bored.',
    img: '/meet-inzo/timeline-2023.webp',
    alt: 'SMZN in a fishing hat and sunglasses, fishing from a lawn chair on a lake dock at sunset',
  },
  {
    yr: '2026',
    t: 'INZO is reborn',
    d: 'Rebuilt, rewired and renamed. Same wrench hands, same treads, new name.',
    img: '/meet-inzo/timeline-2025.webp',
    alt: 'INZO, now green with a glass dome head, rolls across bright green hills under a sunny sky',
  },
];

const SPECS: [string, string][] = [
  ['Formerly', 'SMZN (2003–2023)'],
  ['Named after', 'Sampson, a dog'],
  ['Head', 'Glass dome'],
  ['Hands', 'Wrenches'],
  ['Drive', 'Tank treads'],
  ['Top speed', 'Leisurely'],
  ['Carriers chased', `0 (we work with ${carrierCountLabel})`],
];

export default function MeetInzoPage() {
  // The poster is the first screen's largest paint; fetch it early.
  preload('/meet-inzo/reborn-poster-v2-1440p.webp', { as: 'image', fetchPriority: 'high' });
  return (
    <div className="sp-page mi-page">
      {/* a. Cinema band */}
      <section className="mi-band" aria-labelledby="mi-h1">
        <div className="mi-band-top">
          <p className="mi-eb">MEET INZO</p>
          <h1 id="mi-h1">
            What&apos;s the deal with <em>the robot?</em>
          </h1>
          <p className="mi-band-sub">
            Fair question. He&apos;s been part of our story for more than 20 years, just under a different name.
          </p>
        </div>
        <figure className="mi-screen">
          <div className="mi-screen-frame">
            {/* Native controls, never autoplay: it has a voiceover.
                WEB 88a (Q17): the poster is the 11.5s frame (face up top,
                spring neck in the middle), so the centred play button no
                longer covers his chest. */}
            <video
              controls
              playsInline
              preload="metadata"
              poster="/meet-inzo/reborn-poster-v2-1440p.webp"
              width={2560}
              height={1440}
              aria-label="INZO is reborn: a 24-second video, with voiceover"
            >
              {/* WEB 67: 2560x1440 upscale from 1100px up, 1920x1080 below. */}
              {/* WEB 84a: 960px H.264 on phones, then H.264 before VP9. */}
              <source src="/meet-inzo/reborn-960.mp4" type="video/mp4" media="(max-width: 600px)" />
              <source src="/meet-inzo/reborn-1440p.mp4" type="video/mp4" media="(min-width: 1100px)" />
              <source src="/meet-inzo/reborn-1440p.webm" type="video/webm" media="(min-width: 1100px)" />
              <source src="/meet-inzo/reborn.mp4" type="video/mp4" />
              <source src="/meet-inzo/reborn.webm" type="video/webm" />
              {/* WEB 101: captions, off by default; the native CC control turns them on.
                  One track serves every source above (they share the same audio). */}
              <track kind="captions" srcLang="en" label="English" src="/meet-inzo/reborn.en.vtt" />
            </video>
          </div>
          <figcaption>The 24-second version. Keep scrolling for the full story.</figcaption>
        </figure>
      </section>

      {/* b. Short answer */}
      <section className="mi-sec" aria-labelledby="mi-short-h">
        <div className="mi-w mi-two">
          <div>
            <p className="sp-eb">THE SHORT ANSWER</p>
            <h2 id="mi-short-h" className="sp-h2 sp-mt">
              He doesn&apos;t do anything. <em>That&apos;s the point.</em>
            </h2>
            <p className="mi-lede">
              INZO doesn&apos;t source your internet, negotiate your pricing or pick your Voice service. People do that:{' '}
              <Link href="/about">real ones, with 25+ years in telecom</Link>. INZO is here because every good company has a story, and ours happens
              to have a robot in it.
            </p>
            <InzoQuip>Yes, those are wrench hands. No, I can&apos;t fix your Wi-Fi.</InzoQuip>
          </div>
          <LoopVideo name="idle-loop-2x" label="INZO idle video" width={1664} height={1248} className="mi-loop mi-loop-idle" />
        </div>
      </section>

      {/* c. Timeline */}
      <section className="mi-sec mi-shelf" aria-labelledby="mi-long-h">
        <div className="mi-w">
          <p className="sp-eb">THE LONG ANSWER</p>
          <h2 id="mi-long-h" className="sp-h2 sp-mt">
            From a dog named Sampson <em>to INZO.</em>
          </h2>
          <ol className="mi-tl">
            {TIMELINE.map((s) => (
              <li key={s.yr}>
                <span className="mi-yr">{s.yr}</span>
                <i className="mi-dot" aria-hidden="true" />
                <div className="mi-tl-txt">
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                  {s.quip && <InzoQuip>{s.quip}</InzoQuip>}
                </div>
                <Image
                  className="mi-shot"
                  src={s.img}
                  alt={s.alt}
                  width={1200}
                  height={675}
                  sizes="(min-width: 1000px) 440px, (min-width: 700px) 60vw, 80vw"
                />
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* d. Then and now */}
      <section className="mi-sec mi-center" aria-labelledby="mi-then-h">
        <div className="mi-w">
          <p className="sp-eb">THEN AND NOW</p>
          <h2 id="mi-then-h" className="sp-h2 sp-mt">
            Drag to see <em>23 years of upgrades.</em>
          </h2>
          <BeforeAfter
            className="mi-cmp"
            beforeSrc="/meet-inzo/smzn-2003-2x.webp"
            afterSrc="/meet-inzo/inzo-2026-2x.webp"
            beforeAlt="SMZN in 2003: a silver robot with a round head, wrench hands, tank treads and SMZN on his chest"
            afterAlt="INZO in 2026: the same robot rebuilt in green, with a glass dome head, the same wrench hands and treads"
            beforeLabel="SMZN · 2003"
            afterLabel="INZO · 2026"
            ariaLabel="Time scrubber: left for SMZN in 2003, right for INZO in 2026"
            scrubber
            beforeName="SMZN, 2003"
            afterName="INZO, 2026"
            sizes="(min-width: 960px) 880px, 92vw"
            priority={false}
          />
        </div>
      </section>

      {/* e. Spec sheet */}
      <section className="mi-sec mi-shelf" aria-labelledby="mi-spec-h">
        <div className="mi-w mi-two">
          <div>
            <p className="sp-eb">SPEC SHEET</p>
            <h2 id="mi-spec-h" className="sp-h2 sp-mt">
              The official <em>INZO card.</em>
            </h2>
            <p className="mi-lede">Collect all one of them.</p>
            <InzoQuip>I don&apos;t negotiate with carriers. The humans do. They&apos;re better at it.</InzoQuip>
          </div>
          <div className="mi-card">
            <div className="mi-card-in">
              <Image
                className="mi-card-img"
                src="/meet-inzo/spec-card-2x.webp"
                alt="INZO waving a wrench hand, with his glass dome head and tank treads"
                width={725}
                height={966}
                sizes="380px"
              />
              <p className="mi-card-nm">
                <b>INZO</b>
                <span>SINCE 2003</span>
              </p>
              <dl>
                {SPECS.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* f. Say hi: full-width center stage (WEB 63, option C). The section's
          backdrop matches the wave loop's own mint studio, so the video
          blends in with no card edge. */}
      <section className="mi-say" aria-labelledby="mi-hi-h">
        <div className="mi-say-head">
          <p className="sp-eb">SAY HI</p>
          <h2 id="mi-hi-h" className="sp-h2 sp-mt">
            He&apos;s watching. <em>Politely.</em>
          </h2>
          <p className="mi-lede">
            He waves while you&apos;re here. That&apos;s about the extent of his job description.
          </p>
        </div>
        <div className="mi-say-stage">
          <span className="mi-say-floor" aria-hidden="true" />
          <LoopVideo
            name="wave-loop"
            label="INZO wave video"
            width={1020}
            height={1360}
            className="mi-say-video"
            boxClassName="mi-say-box"
          />
          <InzoQuip>Hi. I&apos;ll be here. Rolling around.</InzoQuip>
        </div>
      </section>

      {/* g. CTA */}
      <section className="mi-cta" aria-labelledby="mi-cta-h">
        <h2 id="mi-cta-h">
          INZO can&apos;t chase carriers. <em>We can.</em>
        </h2>
        <p>
          We compare the carriers available at your address and negotiate the pricing. The carriers pay us, never you.
        </p>
        <div className="mi-cta-row">
          <Link className="mi-btn" href="/contact">
            Let&apos;s Connect<span aria-hidden="true" className="max-[760px]:whitespace-nowrap"> →</span>
          </Link>
          <TrackedContactLink method="phone" className="mi-tel" href={company.phoneLink}>
            or call {company.phoneFormatted}
          </TrackedContactLink>
        </div>
      </section>
    </div>
  );
}
