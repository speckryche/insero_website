'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import Image from 'next/image';
import { EnvelopeSimple, Lightning, MusicNotes, Phone, Sun, HourglassMedium, VideoCamera } from '@phosphor-icons/react';

/*
 * "Try it. Give it a bad day." (prototype .demo). Two lines (fiber, 4G/5G)
 * feed the SD-WAN box on the shop wall; coloured packets for voice, video,
 * web and music flow along them. The scenario buttons change how traffic is
 * steered. Ported from the prototype's script: packets are plain SVG nodes
 * moved in a requestAnimationFrame loop (no React state per frame).
 *
 * The loop only runs while the demo is on screen, and not at all under
 * prefers-reduced-motion; the buttons still update the lines, readouts and
 * explanation then. The latency numbers are illustrative.
 */

type Scenario = 'normal' | 'slow' | 'down';
type Kind = 'voice' | 'video' | 'web' | 'music';
type PathId = 'p1' | 'p2';

const KINDS: Record<Kind, { color: string; rate: number; label: string; Icon: typeof Phone; note?: string }> = {
  voice: { color: '#ff8a3d', rate: 1.1, label: 'Voice', Icon: Phone, note: 'top priority' },
  video: { color: '#a06bff', rate: 0.8, label: 'Video calls', Icon: VideoCamera },
  web: { color: '#4f9cff', rate: 0.9, label: 'Web & email', Icon: EnvelopeSimple },
  music: { color: '#6b7a89', rate: 0.7, label: 'Music streaming', Icon: MusicNotes, note: 'lowest' },
};

const SCENARIOS: Record<
  Scenario,
  { button: string; Icon: typeof Sun; head: string; exp: string; m1: [number, string, string]; m2: [number, string, string]; dot: string }
> = {
  normal: {
    button: 'Normal day',
    Icon: Sun,
    head: 'Online · using both lines',
    exp: 'Traffic is spread across both lines. Voice rides the fastest path.',
    m1: [8, '#5cf774', '8 ms'],
    m2: [32, '#5cf774', '32 ms'],
    dot: '#5cf774',
  },
  slow: {
    button: 'Main line gets slow',
    Icon: HourglassMedium,
    head: 'Online · rerouting around a slow line',
    exp: "The fiber line is lagging. Voice now travels over both lines at once to keep calls clear, video shifts to 4G/5G, and music stays on the slow line. It doesn't mind.",
    m1: [180, '#ff9f43', '180 ms'],
    m2: [32, '#5cf774', '32 ms'],
    dot: '#ffd166',
  },
  down: {
    button: 'Main line goes down',
    Icon: Lightning,
    head: 'Online · fiber is down',
    exp: 'Everything moved to 4G/5G automatically. Voice and video keep priority; music gets turned down to make room.',
    m1: [0, '#ff6b4a', 'offline'],
    m2: [38, '#5cf774', '38 ms'],
    dot: '#5cf774',
  },
};

const ORDER: Scenario[] = ['normal', 'slow', 'down'];
const NS = 'http://www.w3.org/2000/svg';

type Packet = { g: SVGGElement; p: PathId; f: number; stage: 1 | 2; dead?: boolean };

const bar = (ms: number) => Math.max(4, Math.min(150, ms / 1.3));

export function TrafficDemo() {
  const [scn, setScn] = useState<Scenario>('normal');
  const scnRef = useRef<Scenario>('normal');
  const svgRef = useRef<SVGSVGElement>(null);
  const p1 = useRef<SVGPathElement>(null);
  const p2 = useRef<SVGPathElement>(null);
  const p3 = useRef<SVGPathElement>(null);
  const layer = useRef<SVGGElement>(null);
  const packets = useRef<Packet[]>([]);

  const choose = (n: Scenario) => {
    scnRef.current = n;
    setScn(n);
    // Packets already on the fiber line vanish when it goes down.
    if (n === 'down') {
      packets.current
        .filter((k) => k.p === 'p1' && k.stage === 1)
        .forEach((k) => {
          k.g.remove();
          k.dead = true;
        });
    }
  };

  useEffect(() => {
    const svg = svgRef.current;
    const g = layer.current;
    if (!svg || !g) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let raf = 0;
    let visible = false;
    // eslint-disable-next-line react-hooks/purity -- runs in an effect or event handler, not during render
    let last = performance.now();
    let alt = 0;
    const acc: Record<Kind, number> = { voice: 0, video: 0, web: 0, music: 0 };
    const paths = { p1: p1.current!, p2: p2.current!, p3: p3.current! };

    const route = (k: Kind): PathId[] => {
      const s = scnRef.current;
      if (s === 'normal') return k === 'voice' ? ['p1'] : k === 'music' ? ['p2'] : [alt++ % 2 ? 'p1' : 'p2'];
      if (s === 'slow') return k === 'voice' ? ['p1', 'p2'] : k === 'music' ? ['p1'] : ['p2'];
      return ['p2'];
    };

    const spawn = (k: Kind) => {
      route(k).forEach((p) => {
        const node = document.createElementNS(NS, 'g');
        const c = document.createElementNS(NS, 'circle');
        c.setAttribute('r', '13');
        c.setAttribute('fill', KINDS[k].color);
        const u = document.createElementNS(NS, 'use');
        u.setAttribute('href', `#dm-ic-${k}`);
        u.setAttribute('x', '-7');
        u.setAttribute('y', '-7');
        u.setAttribute('width', '14');
        u.setAttribute('height', '14');
        node.append(c, u);
        if (scnRef.current === 'down' && k === 'music') node.setAttribute('opacity', '.45');
        g.appendChild(node);
        packets.current.push({ g: node, p, f: 0, stage: 1 });
      });
    };

    const tick = (t: number) => {
      const dt = Math.min(60, t - last);
      last = t;
      (Object.keys(KINDS) as Kind[]).forEach((k) => {
        const r = scnRef.current === 'down' && k === 'music' ? 0.25 : 1;
        acc[k] += (dt * KINDS[k].rate * r) / 900;
        while (acc[k] >= 1) {
          acc[k] -= 1;
          spawn(k);
        }
      });
      packets.current = packets.current.filter((k) => !k.dead);
      packets.current.forEach((k) => {
        const path = k.stage === 1 ? paths[k.p] : paths.p3;
        let dur = k.stage === 1 ? 2600 : 260;
        if (k.stage === 2) k.g.setAttribute('opacity', String(Math.max(0, 1 - k.f)));
        if (k.stage === 1 && k.p === 'p1' && scnRef.current === 'slow') dur *= 2.6;
        k.f += dt / dur;
        if (k.f >= 1) {
          if (k.stage === 1) {
            k.stage = 2;
            k.f = 0;
          } else {
            k.g.remove();
            k.dead = true;
            return;
          }
        }
        const pt = path.getPointAtLength(k.f * path.getTotalLength());
        k.g.setAttribute('transform', `translate(${pt.x},${pt.y})`);
      });
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (raf || !visible || reduce.matches) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(svg);
    const onMotion = () => {
      if (reduce.matches) {
        stop();
        packets.current.forEach((k) => k.g.remove());
        packets.current = [];
      } else start();
    };
    reduce.addEventListener('change', onMotion);
    return () => {
      stop();
      io.disconnect();
      reduce.removeEventListener('change', onMotion);
    };
  }, []);

  const c = SCENARIOS[scn];
  const fiberStroke = scn === 'down' ? '#4a5663' : scn === 'slow' ? '#ff9f43' : '#2bd45a';
  const fiberDash = scn === 'down' ? '4 22' : scn === 'slow' ? '18 10' : undefined;

  const meter = (y: number, m: [number, string, string]): ReactNode => (
    <g>
      <rect x="40" y={y} width="150" height="8" rx="4" fill="rgba(0,0,0,.45)" />
      <rect x="40" y={y} width={bar(m[0])} height="8" rx="4" fill={m[1]} />
      <text className="dm-ms" x="200" y={y + 9}>
        {m[2]}
      </text>
    </g>
  );

  return (
    <div className="dm-demo">
      <div className="dm-scn" role="group" aria-label="Pick a scenario">
        {ORDER.map((n) => {
          const S = SCENARIOS[n];
          return (
            <button key={n} type="button" aria-pressed={scn === n} className={scn === n ? 'is-on' : undefined} onClick={() => choose(n)}>
              <S.Icon size={18} weight="bold" aria-hidden="true" />
              {S.button}
            </button>
          );
        })}
      </div>

      <div className="dm-stage">
        <Image src="/services/sd-wan/demo.webp" alt="" fill sizes="(min-width: 1300px) 1180px, 92vw" className="dm-bg" />
        <svg ref={svgRef} viewBox="0 0 1000 424" aria-hidden="true">
          <defs>
            {(Object.keys(KINDS) as Kind[]).map((k) => {
              const I = KINDS[k].Icon;
              return (
                <symbol key={k} id={`dm-ic-${k}`} viewBox="0 0 256 256">
                  <I size={256} weight="fill" color="#fff" />
                </symbol>
              );
            })}
            <symbol id="dm-ic-cut" viewBox="0 0 256 256">
              <Lightning size={256} weight="fill" color="#ffd166" />
            </symbol>
          </defs>
          <text className="dm-lbl" x="40" y="66">
            MAIN · FIBER
          </text>
          <text className="dm-lbl" x="40" y="336">
            SECOND · 4G/5G
          </text>
          {meter(78, c.m1)}
          {meter(346, c.m2)}
          <path
            ref={p1}
            d="M40 120 H400 C490 120 500 262 572 262"
            fill="none"
            stroke={fiberStroke}
            strokeDasharray={fiberDash}
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path ref={p2} d="M40 384 H400 C490 384 500 262 572 262" fill="none" stroke="#4f7cff" strokeWidth="10" strokeLinecap="round" />
          <path ref={p3} d="M572 262 H600" fill="none" stroke="none" />
          <g opacity={scn === 'down' ? 1 : 0} className="dm-cut">
            <circle cx="290" cy="120" r="24" fill="#ff6b4a" opacity=".3" />
            <use href="#dm-ic-cut" x="277" y="107" width="26" height="26" />
          </g>
          <circle className="dm-pulse" cx="584" cy="262" r="22" fill="none" stroke="#7fa2ff" strokeWidth="3" />
          <circle cx="584" cy="262" r="15" fill="none" stroke="#9fb8ff" strokeWidth="3" />
          <text className="dm-sdl" x="584" y="312" textAnchor="middle">
            SD-WAN
          </text>
          <text className="dm-sds" x="584" y="330" textAnchor="middle">
            routes every packet
          </text>
          <g ref={layer} />
        </svg>
      </div>

      {/* Phones (F-21): the drawing's labels would render at ~5px, so they
          are hidden there and the same information is listed here as text. */}
      <ul className="dm-pk">
        <li>
          <i style={{ background: fiberStroke }} aria-hidden="true" />
          <b>MAIN · FIBER</b> <span>{c.m1[2]}</span>
        </li>
        <li>
          <i style={{ background: '#4f7cff' }} aria-hidden="true" />
          <b>SECOND · 4G/5G</b> <span>{c.m2[2]}</span>
        </li>
        <li>
          <i className="dm-pk-ring" aria-hidden="true" />
          <b>SD-WAN</b> <span>routes every packet</span>
        </li>
      </ul>

      <ul className="dm-leg" aria-label="Traffic types">
        {(Object.keys(KINDS) as Kind[]).map((k) => {
          const K = KINDS[k];
          return (
            <li key={k}>
              <i style={{ background: K.color }} aria-hidden="true">
                <K.Icon size={14} weight="fill" color="#fff" />
              </i>
              {K.label}
              {K.note && <b>{K.note}</b>}
            </li>
          );
        })}
      </ul>

      <div className="dm-dctl" aria-live="polite">
        <div className="dm-stat">
          <i style={{ background: c.dot, boxShadow: `0 0 12px ${c.dot}` }} aria-hidden="true" />
          <div>{c.head}</div>
        </div>
        <p>{c.exp}</p>
      </div>
      <p className="dm-note">Illustration. Real performance depends on your lines and provider.</p>
    </div>
  );
}

export default TrafficDemo;
