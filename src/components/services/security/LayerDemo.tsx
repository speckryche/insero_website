'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Bug, EnvelopeSimple, FishSimple, Key, LockKey, Phone, X } from '@phosphor-icons/react';

/*
 * "Try it. Knock on the door." (prototype .demo on the Security page).
 * Everyday traffic (green) flows in along two lines through three layers:
 * firewall, email security, endpoint + login. Pick a threat and a red packet
 * heads in and is caught at the layer that handles it.
 *
 * Ported from the prototype's script: packets are plain SVG nodes moved in a
 * requestAnimationFrame loop. The loop runs only while the demo is on screen
 * and not at all under prefers-reduced-motion; then a threat button shows the
 * outcome straight away. It's a simplified illustration and says so.
 */

type Threat = 'phish' | 'ransom' | 'pass' | 'scan';

const GATES = [
  { x: 190, n: ['FIREWALL', ''] },
  { x: 290, n: ['EMAIL', 'SECURITY'] },
  { x: 390, n: ['ENDPOINT', '+ LOGIN'] },
];

const THREATS: Record<Threat, { Icon: typeof Bug; gate: number; name: string; why: string }> = {
  phish: {
    Icon: FishSimple,
    gate: 1,
    name: 'Phishing email',
    why: 'Email security spotted a fake login link and pulled the message before it reached an inbox.',
  },
  ransom: {
    Icon: LockKey,
    gate: 2,
    name: 'Ransomware',
    why: 'Endpoint protection caught the file trying to lock up a laptop and stopped it.',
  },
  pass: {
    Icon: Key,
    gate: 2,
    name: 'Stolen password',
    why: "The login check asked for a second step the attacker didn't have. Access denied.",
  },
  scan: {
    Icon: Bug,
    gate: 0,
    name: 'Network scan',
    why: 'The firewall saw someone probing for open doors and blocked them at the edge.',
  },
};
const ORDER: Threat[] = ['phish', 'ransom', 'pass', 'scan'];

const IDLE = { head: 'Open for business', exp: 'Everyday traffic flows in through every layer. Pick a threat above.', dot: '#5cf774' };
const NS = 'http://www.w3.org/2000/svg';
const THREAT_SPEED = 0.15;
const GOOD_SPEED = 0.19;

type Packet = { g: SVGGElement; p: SVGPathElement; L: number; d: number; threat?: Threat; stop: number; sp: number; dead?: boolean };

export function LayerDemo() {
  const [status, setStatus] = useState(IDLE);
  const [picked, setPicked] = useState<Threat | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const p1 = useRef<SVGPathElement>(null);
  const p2 = useRef<SVGPathElement>(null);
  const pkLayer = useRef<SVGGElement>(null);
  const fxLayer = useRef<SVGGElement>(null);
  const gateRefs = useRef<(SVGRectElement | null)[]>([]);
  const packets = useRef<Packet[]>([]);
  const timers = useRef<number[]>([]);
  const animating = useRef(false);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const flash = (i: number) => {
    const r = gateRefs.current[i];
    if (!r) return;
    r.setAttribute('fill', '#ff5a5a');
    r.setAttribute('opacity', '1');
    later(() => {
      r.setAttribute('fill', '#b48cff');
      r.setAttribute('opacity', '.6');
    }, 700);
  };

  const boom = (x: number, y: number) => {
    const fx = fxLayer.current;
    if (!fx) return;
    const e = document.createElementNS(NS, 'g');
    e.setAttribute('transform', `translate(${x},${y})`);
    const c = document.createElementNS(NS, 'circle');
    c.setAttribute('r', '22');
    c.setAttribute('fill', 'none');
    c.setAttribute('stroke', '#ff5a5a');
    c.setAttribute('stroke-width', '4');
    const u = document.createElementNS(NS, 'use');
    u.setAttribute('href', '#ld-ic-x');
    u.setAttribute('x', '-11');
    u.setAttribute('y', '-11');
    u.setAttribute('width', '22');
    u.setAttribute('height', '22');
    e.append(c, u);
    fx.appendChild(e);
    later(() => e.remove(), 900);
  };

  const spawn = (threat?: Threat) => {
    const layer = pkLayer.current;
    if (!layer || !p1.current || !p2.current) return;
    const g = document.createElementNS(NS, 'g');
    const c = document.createElementNS(NS, 'circle');
    c.setAttribute('r', '14');
    c.setAttribute('fill', threat ? '#ff5a5a' : '#e9fff0');
    c.setAttribute('stroke', threat ? '#ffd0d0' : '#2bd45a');
    c.setAttribute('stroke-width', '2');
    const u = document.createElementNS(NS, 'use');
    // eslint-disable-next-line react-hooks/purity -- runs in an effect or event handler, not during render
    u.setAttribute('href', threat ? `#ld-ic-${threat}` : Math.random() < 0.5 ? '#ld-ic-mail' : '#ld-ic-call');
    u.setAttribute('x', '-7');
    u.setAttribute('y', '-7');
    u.setAttribute('width', '14');
    u.setAttribute('height', '14');
    g.append(c, u);
    layer.appendChild(g);
    // eslint-disable-next-line react-hooks/purity -- runs in an effect or event handler, not during render
    const p = Math.random() < 0.5 ? p1.current : p2.current;
    const L = p.getTotalLength();
    packets.current.push({
      g,
      p,
      L,
      d: 0,
      threat,
      stop: threat ? GATES[THREATS[threat].gate].x - 22 - 40 : L,
      sp: threat ? THREAT_SPEED : GOOD_SPEED,
    });
  };

  const send = (t: Threat) => {
    setPicked(t);
    const T = THREATS[t];
    const done = { head: 'Blocked · still open for business', exp: T.why, dot: '#5cf774' };
    if (!animating.current) {
      // Reduced motion or off screen: show the outcome without movement.
      flash(T.gate);
      setStatus(done);
      return;
    }
    spawn(t);
    setStatus({ head: `${T.name} incoming…`, exp: 'Watch which layer catches it.', dot: '#ffd166' });
    later(() => setStatus(done), Math.round((GATES[T.gate].x - 62) / THREAT_SPEED));
  };

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let raf = 0;
    let visible = false;
    // eslint-disable-next-line react-hooks/purity -- runs in an effect or event handler, not during render
    let last = performance.now();
    let acc = 0;

    const tick = (t: number) => {
      const dt = Math.min(60, t - last);
      last = t;
      acc += dt;
      if (acc > 520) {
        acc = 0;
        spawn();
      }
      packets.current.forEach((k) => {
        k.d += dt * k.sp;
        if (k.d >= k.stop) {
          if (k.threat) {
            const pt = k.p.getPointAtLength(Math.min(k.d, k.L));
            flash(THREATS[k.threat].gate);
            boom(pt.x, pt.y);
          }
          k.g.remove();
          k.dead = true;
          return;
        }
        const pt = k.p.getPointAtLength(k.d);
        k.g.setAttribute('transform', `translate(${pt.x},${pt.y})`);
        if (!k.threat && k.L - k.d < 50) k.g.setAttribute('opacity', String(Math.max(0, (k.L - k.d) / 50)));
      });
      packets.current = packets.current.filter((k) => !k.dead);
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (raf || !visible || reduce.matches) return;
      animating.current = true;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      animating.current = false;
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
    const pending = timers.current;
    return () => {
      stop();
      io.disconnect();
      reduce.removeEventListener('change', onMotion);
      pending.forEach((id) => window.clearTimeout(id));
    };
    // spawn/flash/boom only touch refs; they're stable for the component's life.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="dm-demo">
      <div className="dm-scn" role="group" aria-label="Send a threat">
        {ORDER.map((t) => {
          const T = THREATS[t];
          return (
            <button key={t} type="button" aria-pressed={picked === t} className={picked === t ? 'is-on' : undefined} onClick={() => send(t)}>
              <T.Icon size={18} weight="bold" aria-hidden="true" />
              {T.name}
            </button>
          );
        })}
      </div>

      <div className="dm-stage">
        <Image src="/services/security/demo.webp" alt="" fill sizes="(min-width: 1300px) 1180px, 92vw" className="dm-bg" />
        <svg ref={svgRef} viewBox="0 0 1000 424" aria-hidden="true">
          <defs>
            {ORDER.map((t) => {
              const I = THREATS[t].Icon;
              return (
                <symbol key={t} id={`ld-ic-${t}`} viewBox="0 0 256 256">
                  <I size={256} weight="fill" color="#fff" />
                </symbol>
              );
            })}
            <symbol id="ld-ic-mail" viewBox="0 0 256 256">
              <EnvelopeSimple size={256} weight="fill" color="#0f6b33" />
            </symbol>
            <symbol id="ld-ic-call" viewBox="0 0 256 256">
              <Phone size={256} weight="fill" color="#0f6b33" />
            </symbol>
            <symbol id="ld-ic-x" viewBox="0 0 256 256">
              <X size={256} weight="bold" color="#ff5a5a" />
            </symbol>
          </defs>
          <text className="dm-lbl" x="40" y="112">
            MAIN · FIBER
          </text>
          <text className="dm-lbl" x="40" y="414">
            SECOND · 4G/5G
          </text>
          <path ref={p1} d="M40 130 H430 C500 130 490 282 552 282" fill="none" stroke="#2bd45a" strokeWidth="10" strokeLinecap="round" />
          <path ref={p2} d="M40 384 H430 C500 384 490 282 552 282" fill="none" stroke="#4f7cff" strokeWidth="10" strokeLinecap="round" />
          <circle className="dm-pulse" cx="556" cy="282" r="20" fill="none" stroke="#c9a8ff" strokeWidth="3" />
          {GATES.map((g, i) => (
            <g key={g.x}>
              <rect
                ref={(el) => {
                  gateRefs.current[i] = el;
                }}
                x={g.x - 7}
                y="108"
                width="14"
                height="296"
                rx="7"
                fill="#b48cff"
                opacity=".6"
                className="ld-gate"
              />
              <text className="dm-lbl ld-gl" x={g.x} y={g.n[1] ? 66 : 82} textAnchor="middle">
                <tspan x={g.x}>{g.n[0]}</tspan>
                {g.n[1] && (
                  <tspan x={g.x} dy="16">
                    {g.n[1]}
                  </tspan>
                )}
              </text>
            </g>
          ))}
          <g ref={pkLayer} />
          <g ref={fxLayer} />
        </svg>
        {/* Phones only: numbered badges over the three gates, explained in the key below. */}
        {GATES.map((g, i) => (
          <span key={g.x} className="dm-gn" style={{ left: `${g.x / 10}%` }} aria-hidden="true">
            {i + 1}
          </span>
        ))}
      </div>

      {/* Phones (F-21): the drawing's labels would render at ~5px, so they
          are hidden there and the same information is listed here as text. */}
      <ul className="dm-pk">
        <li>
          <i style={{ background: '#2bd45a' }} aria-hidden="true" />
          <b>MAIN · FIBER</b>
        </li>
        <li>
          <i style={{ background: '#4f7cff' }} aria-hidden="true" />
          <b>SECOND · 4G/5G</b>
        </li>
        {GATES.map((g, i) => (
          <li key={g.x}>
            <i className="dm-pk-n" aria-hidden="true">
              {i + 1}
            </i>
            <b>{[g.n[0], g.n[1]].filter(Boolean).join(' ')}</b>
          </li>
        ))}
      </ul>

      <ul className="dm-leg" aria-label="Legend">
        <li>
          <i className="ld-good" aria-hidden="true">
            <EnvelopeSimple size={13} weight="fill" />
          </i>
          Everyday traffic
        </li>
        <li>
          <i className="ld-bad" aria-hidden="true">
            <Bug size={13} weight="fill" color="#fff" />
          </i>
          Threat
        </li>
      </ul>

      <div className="dm-dctl" aria-live="polite">
        <div className="dm-stat">
          <i style={{ background: status.dot, boxShadow: `0 0 12px ${status.dot}` }} aria-hidden="true" />
          <div>{status.head}</div>
        </div>
        <p>{status.exp}</p>
      </div>
      <p className="dm-note">Simplified illustration. Real protection depends on the services you choose.</p>
    </div>
  );
}

export default LayerDemo;
