'use client';

import { useId, useRef, useState, useMemo, useSyncExternalStore, type CSSProperties } from 'react';
import { EstimateBar } from './EstimateBar';
import './tools.css';
import { trackContactClick } from '@/lib/analytics';
import Link from 'next/link';
import { Phone, ArrowRight, CurrencyDollar, Info } from '@phosphor-icons/react';
import { company } from '@/config/company';

const URGENCY_OPTIONS = [
  { id: 'researching', label: 'Just researching — no rush' },
  { id: 'sixMonths', label: 'Within the next 6 months' },
  { id: 'ninetyDays', label: 'Within 90 days — carrier is forcing the issue' },
  { id: 'rightNow', label: 'Right now — service has been disrupted or rates just spiked' },
] as const;

type UrgencyId = typeof URGENCY_OPTIONS[number]['id'];

const COST_PER_LINE = 55;

const SHORT_Q = '(pointer: coarse), (max-width: 760px)';
function subscribeShort(cb: () => void) {
  const mq = window.matchMedia(SHORT_Q);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
}
function isShort() {
  return window.matchMedia(SHORT_Q).matches;
}

/** The per-line cost box: "", or a number from 0 to 500 with up to 2 decimals. */
function parseCost(raw: string): number | null {
  const s = raw.replace(/[$\s]/g, '').replace(',', '.');
  if (s === '' || !/^\d*\.?\d*$/.test(s) || s === '.') return null;
  return Math.min(500, Math.max(0, Number(s)));
}

function fmt(n: number): string {
  return '$' + Math.round(n).toLocaleString();
}

// N-07: the shared .form-field border and focus ring (globals.css), plus a
// visible ring on the whole option card when its radio has focus.
const CARD_FOCUS = 'has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--color-primary)]';

export function PotsCostEstimator() {
  const id = useId();
  const [lines, setLines] = useState(4);
  // Starts empty (WEB 60c): the old $150 default had no source and read as a
  // typical POTS price. Until a cost is entered, "what you pay now" and the
  // difference show a dash instead of a number.
  // WEB 87a (M-02): the box keeps the typed text and is parsed here, so
  // "42.50" (and "$42.50" or "42,50") works; a controlled type="number" box
  // fought the decimal point and its step of 1 marked cents invalid.
  const [costText, setCostText] = useState('');
  const costPerLine = parseCost(costText);
  const hasCost = costPerLine !== null;
  // The full placeholder is cut off in the 112px box; touch and phone screens
  // get a short one. Set after mount so the server HTML (and desktop) is unchanged.
  const short = useSyncExternalStore(subscribeShort, isShort, () => false);
  const costHint = short ? 'e.g. 65' : 'From your bill';
  const [urgency, setUrgency] = useState<UrgencyId>('researching');
  const toolRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const result = useMemo(() => {
    const curMonthly = lines * (costPerLine ?? 0);
    const curAnnual = curMonthly * 12;
    const cur3Year = curAnnual * 3;

    const replMonthly = lines * COST_PER_LINE;
    const replAnnual = replMonthly * 12;
    const repl3Year = replAnnual * 3;

    const annualDiff = curAnnual - replAnnual;
    const diff3Year = cur3Year - repl3Year;

    const commentary: string[] = [];
    commentary.push("This is a rough estimate, not a quote. Actual pricing depends on your address, the provider, and what each line supports.");

    return { curMonthly, curAnnual, cur3Year, replMonthly, replAnnual, repl3Year, annualDiff, diff3Year, commentary };
  }, [lines, costPerLine]);

  const urgencyCta: Record<UrgencyId, string> = {
    researching: "Want real numbers for your situation? Tell us your setup and we'll line up quotes for replacement options. No cost to you, because providers pay us, and no commitment.",
    sixMonths: "Planning ahead gives you more options. Tell us your setup and we'll line up quotes for replacement options.",
    ninetyDays: "Tell us your setup and what each line supports, and we'll line up quotes for replacement options.",
    rightNow: "Call us or send your details, and we'll get back to you.",
  };

  return (
    <div className="max-w-3xl mx-auto" ref={toolRef}>
      <EstimateBar text={`Your estimate: ${fmt(result.replMonthly)}/mo`} tool={toolRef} result={resultRef} />
      {/* Inputs */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 lg:p-8 space-y-8">
        {/* Line count */}
        <div>
          <label htmlFor={`${id}-lines`} className="block font-display font-bold text-[#1e293b] mb-2 text-lg">How many POTS lines do you currently have?</label>
          <div className="flex items-center gap-4">
            <label htmlFor={`${id}-lines-r`} className="sr-only">How many POTS lines do you currently have? (slider)</label>
            <input id={`${id}-lines-r`} type="range" min={1} max={50} value={lines} onChange={e => setLines(Number(e.target.value))} className="flex-grow accent-[#008838] h-2 rng-touch" style={{ '--p': `${((lines - 1) / 49) * 100}%` } as CSSProperties} />
            <input id={`${id}-lines`} type="number" inputMode="numeric" min={1} max={50} value={lines} onChange={e => setLines(Math.min(50, Math.max(1, Number(e.target.value) || 1)))} className="form-field w-20 px-3 py-2 rounded-xl text-center font-semibold" />
          </div>
        </div>

        {/* Cost per line */}
        <div>
          <label htmlFor={`${id}-cost`} className="block font-display font-bold text-[#1e293b] mb-2 text-lg">What are you currently paying per POTS line per month?</label>
          <p id={`${id}-cost-hint`} className="text-sm text-[#64748b] mb-3">Use the per-line amount from a recent bill.</p>
          <div className="flex items-center gap-3">
            <span className="text-lg font-semibold text-[#1e293b]" aria-hidden="true">$</span>
            <input id={`${id}-cost`} aria-describedby={`${id}-cost-hint`} type="text" inputMode="decimal" autoComplete="off" value={costText} placeholder={costHint} onChange={e => setCostText(e.target.value.slice(0, 8))} className="form-field w-28 px-4 py-2 rounded-xl font-semibold" />
            <span className="text-sm text-[#64748b]">/ line / month</span>
          </div>
        </div>

        {/* Urgency */}
        <fieldset>
          <legend className="block font-display font-bold text-[#1e293b] mb-3 text-lg">How urgent is this for you?</legend>
          <div className="space-y-2">
            {URGENCY_OPTIONS.map(opt => (
              <label key={opt.id} className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-colors ${urgency === opt.id ? 'border-[#008838] bg-[#E6F5EC]' : 'border-gray-200 hover:border-[#008838]/50'} ${CARD_FOCUS}`}>
                <input type="radio" name="urgency" checked={urgency === opt.id} onChange={() => setUrgency(opt.id)} className="w-5 h-5 shrink-0 text-[#008838] focus:ring-[#008838] cursor-pointer" />
                <span className="text-sm text-[#1e293b]">{opt.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      {/* Results */}
      <div className="tl-result mt-8 space-y-6">

        {/* Section 1: Current cost */}
        <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm">
          <div className="bg-[#f8fafb] px-6 lg:px-8 py-4 border-b border-gray-200">
            <div className="flex items-center gap-2">
              <CurrencyDollar weight="fill" className="w-5 h-5 text-[#64748b]" />
              <h2 className="font-display font-bold text-[#1e293b]">What you pay now</h2>
            </div>
          </div>
          <div className="bg-white px-6 lg:px-8 py-5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <div className="text-sm text-[#64748b]">Monthly</div>
                <div className="text-2xl font-display font-extrabold text-[#1e293b]">{hasCost ? fmt(result.curMonthly) : '—'}</div>
              </div>
              <div>
                <div className="text-sm text-[#64748b]">Annual</div>
                <div className="text-2xl font-display font-extrabold text-[#1e293b]">{hasCost ? fmt(result.curAnnual) : '—'}</div>
              </div>
              <div>
                <div className="text-sm text-[#64748b]">3-Year</div>
                <div className="text-2xl font-display font-extrabold text-[#1e293b]">{hasCost ? fmt(result.cur3Year) : '—'}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Replacement cost (the estimate the phone pill repeats) */}
        <div className="rounded-2xl overflow-hidden border border-[#008838]/20 shadow-sm" ref={resultRef}>
          <div className="bg-[#008838] px-6 lg:px-8 py-4">
            {/* text-white! with the important modifier, not plain text-white: globals.css
                sets `h1..h6 { color: var(--color-secondary) }` outside any layer, and
                unlayered CSS beats @layer utilities no matter the source order. The
                plain utility was already here and was being silently dropped, which
                rendered this heading #1a2530 on #008838 -- 3.39:1. */}
            <h2 className="font-display font-bold text-white!">Replacement Cost: Rough Estimate (typical $55/line)</h2>
          </div>
          <div className="bg-white px-6 lg:px-8 py-5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
              <div>
                <div className="text-sm text-[#64748b]">Monthly</div>
                <div className="text-2xl font-display font-extrabold text-[#008838]">{fmt(result.replMonthly)}</div>
              </div>
              <div>
                <div className="text-sm text-[#64748b]">Annual</div>
                <div className="text-2xl font-display font-extrabold text-[#008838]">{fmt(result.replAnnual)}</div>
              </div>
              <div>
                <div className="text-sm text-[#64748b]">3-Year</div>
                <div className="text-2xl font-display font-extrabold text-[#008838]">{fmt(result.repl3Year)}</div>
              </div>
            </div>
            <p className="text-sm text-[#475569] leading-relaxed">
              One common option is a small box at your location that gives your equipment a dial tone over the internet, with cellular backup. It works like a POTS line.
            </p>
          </div>
        </div>

        {/* Section 3: Difference (rough estimate) */}
        <div className="bg-[#E6F5EC] rounded-2xl p-6 lg:p-8">
          <h2 className="font-display font-bold text-[#1e293b] mb-1">The difference</h2>
          <p className="text-sm text-[#475569] mb-4">
            {!hasCost
              ? 'Enter what you pay per line to see the difference.'
              : result.annualDiff > 0
              ? 'Rough estimate: replacement comes in lower than what you pay now.'
              : result.annualDiff < 0
                ? 'Rough estimate: replacement comes in higher than what you pay now.'
                : 'Rough estimate: about the same as what you pay now.'}
          </p>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <div className="text-sm text-[#475569]">Annual difference</div>
              <div className="text-3xl font-display font-extrabold text-[#1e293b]">{hasCost ? fmt(Math.abs(result.annualDiff)) : '—'}</div>
            </div>
            <div>
              <div className="text-sm text-[#475569]">3-Year difference</div>
              <div className="text-3xl font-display font-extrabold text-[#008838]">{hasCost ? fmt(Math.abs(result.diff3Year)) : '—'}</div>
            </div>
          </div>
        </div>

        {/* Section 4: Commentary */}
        <div className="bg-[#f8fafb] rounded-xl border border-gray-200 p-5 space-y-2">
          {result.commentary.map((line, i) => (
            <p key={i} className="text-sm text-[#475569] leading-relaxed">{line}</p>
          ))}
        </div>

        {/* Section 5: Compliance note */}
        <div className="flex gap-3 p-4 bg-[#FFF7ED] border border-[var(--color-accent-cta)]/20 rounded-xl">
          <Info weight="fill" className="w-5 h-5 text-[var(--color-accent-cta)] flex-shrink-0 mt-0.5" />
          <p className="text-sm text-[#475569] leading-relaxed">
            If any of your lines support fire alarms, elevator emergency phones, or credit card terminals, those have specific requirements (UL listings, NFPA fire codes, PCI card-security rules). Your alarm contractor, elevator contractor, payment processor and local code official decide what&apos;s acceptable; we bring them in early.
          </p>
        </div>

        {/* Section 6: CTA */}
        <div className="bg-[#E6F5EC] rounded-2xl p-6 lg:p-8 text-center">
          <p className="text-[#475569] mb-6 max-w-xl mx-auto">{urgencyCta[urgency]}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {urgency === 'rightNow' && (
              <a
                href={company.phoneLink}
                onClick={() => trackContactClick({ method: 'phone' })}
                className="inline-flex min-h-[48px] items-center gap-2 px-6 py-3 bg-white text-[#008838] font-semibold rounded-xl border-2 border-[#008838] no-underline hover:bg-[#008838] hover:text-white transition-colors"
              >
                <Phone weight="fill" aria-hidden="true" className="w-5 h-5" />
                <span>Call {company.phoneFormatted}</span>
              </a>
            )}
            {/* N-07: one link, not a <button> inside a <Link>; orange because
                it is the page's main action (One Orange Rule). */}
            <Link
              href="/contact"
              className="group inline-flex min-h-[48px] items-center gap-3 px-8 py-4 bg-[var(--color-accent-cta)] text-white font-semibold text-lg rounded-xl no-underline hover:bg-[var(--color-accent-cta-hover)] transition-colors shadow-[0_10px_15px_-3px_rgba(201,80,0,0.25)]"
            >
              <span>Get replacement quotes</span>
              <ArrowRight weight="bold" aria-hidden="true" className="w-5 h-5 transition-transform group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
            </Link>
          </div>
        </div>

        {/* Disclaimer */}
        <p className="text-xs max-[761px]:text-[13px] text-[var(--color-gray-500)] text-center max-w-xl mx-auto">
          All figures are a rough estimate, not a quote. Replacement pricing uses a typical $55 per line per month (POTS replacement devices usually run $45–$75 per line per month, plus the device), and the 3-year figures assume today&apos;s prices. Actual quotes vary with your address, the provider, line count, hardware and what your alarm or elevator contractor requires. We&apos;ll line up real quotes on request.
        </p>
      </div>
    </div>
  );
}
