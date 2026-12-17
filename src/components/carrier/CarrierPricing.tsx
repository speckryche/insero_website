'use client';

import { useId, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { Calculator, Check, Sparkle, WarningCircle } from '@phosphor-icons/react';
import { goToForm } from '@/components/service-page/goToForm';
import { PhoneToggle } from '@/components/ui/PhoneToggle';
import { formatVerifiedDate } from '@/lib/dates';
import type { CarrierPricing as Pricing, LinesTab, PlansTab, UsageTab } from './types';

/*
 * Pricing block for a carrier page: tabbed plan cards, the "higher tier can
 * cost less" math (or a packaging callout), and a cost estimator in a navy
 * slab. The "How Insero prices this" text lives in CarrierPage's band. Every figure arrives from the
 * carrier's data file through its config; nothing is priced here.
 *
 * All tab panels stay mounted and are hidden with the `hidden` attribute, so
 * every published rate is in the prerendered HTML for crawlers.
 */

/** $20, $20.50, $1,250 — whole dollars without trailing .00. */
export function usd(n: number): string {
  const whole = Number.isInteger(n);
  return `$${n.toLocaleString('en-US', { minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: 2 })}`;
}

export function CarrierPricing({ pricing, carrier }: { pricing: Pricing; carrier: string }) {
  const uid = useId();
  const [active, setActive] = useState(pricing.tabs[0].id);
  // Shared by every plans tab so switching tabs keeps the visitor's choice.
  const [annual, setAnnual] = useState(true);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = pricing.tabs.length - 1;
    const next =
      e.key === 'ArrowRight' ? (i === last ? 0 : i + 1)
      : e.key === 'ArrowLeft' ? (i === 0 ? last : i - 1)
      : e.key === 'Home' ? 0
      : e.key === 'End' ? last
      : -1;
    if (next < 0) return;
    e.preventDefault();
    setActive(pricing.tabs[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <>
      <div className="cp-tabs" role="tablist" aria-label={pricing.ariaLabel}>
        {pricing.tabs.map((t, i) => (
          <button
            key={t.id}
            ref={(n) => {
              tabRefs.current[i] = n;
            }}
            type="button"
            role="tab"
            id={`${uid}-tab-${t.id}`}
            aria-selected={active === t.id}
            aria-controls={`${uid}-panel-${t.id}`}
            tabIndex={active === t.id ? 0 : -1}
            className={active === t.id ? 'is-on' : undefined}
            onClick={() => setActive(t.id)}
            onKeyDown={(e) => onKey(e, i)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {pricing.tabs.map((t) => (
        <div
          key={t.id}
          role="tabpanel"
          id={`${uid}-panel-${t.id}`}
          aria-labelledby={`${uid}-tab-${t.id}`}
          hidden={active !== t.id}
          className="cp-panel"
        >
          {t.kind === 'plans' && <PlansPanel tab={t} annual={annual} onToggle={setAnnual} />}
          {t.kind === 'usage' && <UsagePanel tab={t} />}
          {t.kind === 'lines' && <LinesPanel tab={t} />}
          {pricing.tierMath?.tab === t.id && <TierMathCard math={pricing.tierMath} />}
          {pricing.callout?.tab === t.id && <CalloutCard callout={pricing.callout} />}
        </div>
      ))}

      {/* Cards without a tab show under every tab. */}
      {pricing.tierMath && !pricing.tierMath.tab && <TierMathCard math={pricing.tierMath} />}
      {pricing.callout && !pricing.callout.tab && <CalloutCard callout={pricing.callout} />}

      <Estimator pricing={pricing} carrier={carrier} annual={annual} />

      <p className="cp-source">
        Prices from{' '}
        <a href={pricing.source.url} target="_blank" rel="noopener noreferrer">
          {pricing.source.label}
        </a>
        , last checked {formatVerifiedDate(pricing.source.checked)}.
      </p>
    </>
  );
}

/* Phones (<760px, WEB 71d): a plan card shows its price and first KEY
   features; the rest (.cp-ph-x: description, other billing line, further
   features, AI, "more") opens with "See everything included". */
const KEY = 3;
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');
const hasMore = (t: PlansTab['tiers'][number]) =>
  Boolean(
    t.description ||
      t.annual !== t.monthly ||
      (t.features && (t.features.items.length > KEY || (t.features.ai?.length ?? 0) > 0 || t.features.more)),
  );

function PlansPanel({ tab, annual, onToggle }: { tab: PlansTab; annual: boolean; onToggle: (v: boolean) => void }) {
  return (
    <>
      <div className="cp-bill" role="group" aria-label="Billing">
        <button type="button" aria-pressed={annual} className={annual ? 'is-on' : undefined} onClick={() => onToggle(true)}>
          Annual
        </button>
        <button type="button" aria-pressed={!annual} className={!annual ? 'is-on' : undefined} onClick={() => onToggle(false)}>
          Monthly
        </button>
        {tab.savingsPercent > 0 && <span className="cp-bill-save">Annual saves up to {tab.savingsPercent}%</span>}
      </div>

      <ul className="cp-plans" style={{ '--cols': Math.min(4, tab.tiers.length + tab.quoted.length) } as CSSProperties}>
        {tab.tiers.map((t) => (
          <li key={t.name} className={`cp-plan${t.popular ? ' is-pop' : ''}`}>
            {t.popular && <span className="cp-pop">Most popular</span>}
            <h3 className="cp-plan-name">{t.name}</h3>
            {t.note && <p className="cp-plan-note">{t.note}</p>}
            {t.description && <p className="cp-plan-desc cp-ph-x">{t.description}</p>}
            <p className="cp-plan-price">
              {tab.startingAt && <small>from</small>}
              <b>{usd(annual ? t.annual : t.monthly)}</b>
              <span className="cp-plan-per">/user/mo list price, {annual ? 'billed annually' : 'month to month'}</span>
            </p>
            {/* The other billing option as a plain second line, not struck
                through: a strike read like a sale the carrier isn't running (F-25). */}
            {t.annual !== t.monthly && (
              <p className="cp-plan-alt cp-ph-x">
                {tab.startingAt && 'from '}
                {annual ? `${usd(t.monthly)}/user/mo list price, month to month` : `${usd(t.annual)}/user/mo list price, billed annually`}
              </p>
            )}
            {t.features && (
              <div className="cp-plan-feat" id={`${tab.id}-${slug(t.name)}-feat`}>
                {t.features.inherits && <p className="cp-plan-inh">Everything in {t.features.inherits}, plus:</p>}
                <ul>
                  {t.features.items.map((f, i) => (
                    <li key={f} className={i >= KEY ? 'cp-ph-x' : undefined}>
                      <Check weight="bold" aria-hidden="true" /> {f}
                    </li>
                  ))}
                </ul>
                {t.features.ai && t.features.ai.length > 0 && (
                  <>
                    <p className="cp-plan-ai cp-ph-x">AI</p>
                    <ul className="cp-ph-x">
                      {t.features.ai.map((a) => (
                        <li key={a.name}>
                          <Sparkle weight="fill" aria-hidden="true" /> {a.name}
                          {a.addOn && <span className="cp-addon">Add-on</span>}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
                {t.features.more && <p className="cp-plan-more cp-ph-x">{t.features.more}</p>}
              </div>
            )}
            {hasMore(t) && (
              <PhoneToggle
                label="See everything included"
                controls={`${tab.id}-${slug(t.name)}-feat`}
                scope=".cp-plan"
                className="cp-plan-tg"
              />
            )}
          </li>
        ))}
        {tab.quoted.map((q) => (
          <li key={q.name} className="cp-plan is-quote">
            <h3 className="cp-plan-name">{q.name}</h3>
            {q.description && <p className="cp-plan-desc cp-ph-x">{q.description}</p>}
            <p className="cp-plan-price">
              <b className="is-word">Custom</b>
            </p>
            <p className="cp-plan-unit">{q.note}</p>
            <div className="cp-plan-feat" id={`${tab.id}-${slug(q.name)}-feat`}>
              <ul>
                {q.features.map((f, i) => (
                  <li key={f} className={i >= KEY ? 'cp-ph-x' : undefined}>
                    <Check weight="bold" aria-hidden="true" /> {f}
                  </li>
                ))}
              </ul>
            </div>
            {(q.description || q.features.length > KEY) && (
              <PhoneToggle
                label="See everything included"
                controls={`${tab.id}-${slug(q.name)}-feat`}
                scope=".cp-plan"
                className="cp-plan-tg"
              />
            )}
          </li>
        ))}
      </ul>

      {tab.included && (
        <div className="cp-co cp-incl">
          <span className="cp-ic" aria-hidden="true">
            <Sparkle weight="duotone" />
          </span>
          <div>
            <small>{tab.included.eyebrow}</small>
            <p>
              <b>{tab.included.title}</b> <span>{tab.included.value}</span>
            </p>
            <p className="cp-incl-note">{tab.included.note}</p>
          </div>
        </div>
      )}

      {tab.footnote && <p className="cp-foot">{tab.footnote}</p>}
      {tab.glossary && <p className="cp-gloss">{tab.glossary}</p>}

      {tab.notice && (
        <div className="cp-co cp-notice">
          <span className="cp-ic" aria-hidden="true">
            <WarningCircle weight="duotone" />
          </span>
          <p>
            <b>{tab.notice.title}</b> {tab.notice.body}{' '}
            <a href="#get-started">{tab.notice.link}</a>
          </p>
        </div>
      )}
    </>
  );
}

function UsagePanel({ tab }: { tab: UsageTab }) {
  return (
    <div className="cp-usage">
      <h3 className="cp-usage-h">{tab.title}</h3>
      <p className="cp-usage-intro">{tab.intro}</p>
      <ul className="cp-usage-cards">
        {tab.cards.map((c) => (
          <li key={c.title}>
            <p className="cp-plan-name">{c.title}</p>
            <p className="cp-plan-price">
              <b>{c.amount}</b>
            </p>
            <p className="cp-plan-unit">{c.unit}</p>
            <p className="cp-plan-desc">{c.desc}</p>
          </li>
        ))}
      </ul>
      <ul className="cp-usage-bul">
        {tab.bullets.map((b) => (
          <li key={b}>
            <Check weight="bold" aria-hidden="true" /> {b}
          </li>
        ))}
      </ul>
      {tab.note && (
        <p className="cp-usage-note">
          <b>{tab.note.lead}</b> {tab.note.body}
        </p>
      )}
    </div>
  );
}

function LinesPanel({ tab }: { tab: LinesTab }) {
  return (
    <div className="cp-lines">
      {tab.groups.map((g) => (
        <div key={g.title} className="cp-lines-group">
          <p className="cp-lines-h">
            {g.title} <span>{g.subtitle}</span>
          </p>
          <ul>
            {g.items.map((it) => (
              <li key={it.name}>
                <div>
                  <p className="cp-line-name">{it.name}</p>
                  {it.note && <p className="cp-line-note">{it.note}</p>}
                </div>
                <p className="cp-line-price">
                  {it.price}
                  {it.unit && <span>{it.unit}</span>}
                </p>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function TierMathCard({ math }: { math: NonNullable<Pricing['tierMath']> }) {
  return (
    <div className="cp-co cp-co-big cp-math">
      <span className="cp-ic" aria-hidden="true">
        <Calculator weight="duotone" />
      </span>
      <div className="cp-co-body">
        <p className="cp-card-h">{math.title}</p>
        <p className="cp-card-intro">{math.intro}</p>
        <div className="cp-math-rows">
          {math.rows.map((r) => (
            <div key={`${r.from}-${r.to}`} className="cp-math-row">
              <p className="cp-math-eb">
                {r.from} → {r.to}
              </p>
              <ul>
                {r.lines.map((l) => (
                  <li key={l.label}>
                    <span>{l.label}</span>
                    <span>{l.value}</span>
                  </li>
                ))}
              </ul>
              <p className="cp-math-total">
                <span>Built à la carte</span>
                <span>{r.total}</span>
              </p>
              <div className="cp-math-win">
                <p>
                  <span>{r.target}</span>
                  <b>{r.targetPrice}</b>
                </p>
                <small>Saves {r.savings}</small>
              </div>
            </div>
          ))}
        </div>
        <p className="cp-card-close">{math.close}</p>
      </div>
    </div>
  );
}

function CalloutCard({ callout }: { callout: NonNullable<Pricing['callout']> }) {
  return (
    <div className="cp-co cp-co-big cp-callout">
      <span className="cp-ic" aria-hidden="true">
        <Sparkle weight="duotone" />
      </span>
      <div className="cp-co-body">
        <p className="cp-card-h">{callout.title}</p>
        <p className="cp-card-intro">{callout.intro}</p>
        <div className="cp-callout-cards">
          {callout.cards.map((c) => (
            <div key={c.eyebrow}>
              <small>{c.eyebrow}</small>
              <b>{c.value}</b>
              <p>{c.desc}</p>
            </div>
          ))}
        </div>
        {callout.caveat && <p className="cp-callout-caveat">{callout.caveat}</p>}
        {callout.sub && (
          <div className="cp-callout-sub">
            <p className="cp-callout-sub-h">{callout.sub.title}</p>
            <p className="cp-card-intro">{callout.sub.intro}</p>
            <ul>
              {callout.sub.rows.map((r) => (
                <li key={r.label}>
                  <span>{r.label}</span>
                  <span>
                    {r.value}
                    {r.tag && <em>{r.tag}</em>}
                </span>
                </li>
              ))}
            </ul>
          </div>
        )}
        {callout.close && <p className="cp-card-close">{callout.close}</p>}
      </div>
    </div>
  );
}

function Estimator({ pricing, carrier, annual }: { pricing: Pricing; carrier: string; annual: boolean }) {
  const e = pricing.estimator;
  const uid = useId();
  const [plan, setPlan] = useState(e.defaultPlan);
  const [users, setUsers] = useState(e.defaultUsers);
  // N-11: follow the Annual/Monthly toggle above the plan cards.
  const rateOf = (p: { annual: number; monthly: number }) => (annual ? p.annual : p.monthly);
  const rate = rateOf(e.plans.find((p) => p.name === plan) ?? e.plans[0]);
  const total = rate * users;
  const billing = annual ? 'billed annually' : 'month to month';
  const setSeats = (n: number) => setUsers(Math.min(e.maxUsers, Math.max(1, n)));

  const ask = () =>
    goToForm(
      e.quoteMessage
        .replace('{plan}', plan)
        .replace('{users}', String(users))
        .replace('{total}', usd(total))
        .replace('{billing}', billing),
    );

  return (
    <div className="cp-slab">
      <div className="cp-slab-tx">
        <h3 id={`${uid}-est-h`} className="cp-slab-h">
          What would your team pay?
        </h3>
        <p className="cp-est-label">List price before discounts, taxes and fees. We&apos;ll get your real quote.</p>
        {e.capNote && (
          <p className="cp-est-cap">
            {e.capNote}{' '}
            <a href="#get-started">
              Talk to us about your seat count<span aria-hidden="true" className="max-[760px]:whitespace-nowrap"> →</span>
            </a>
          </p>
        )}
      </div>
      <div className="cp-est" role="group" aria-labelledby={`${uid}-est-h`}>
        <fieldset className="cp-est-plans">
          <legend>Plan</legend>
          <div>
            {e.plans.map((p) => (
              <label key={p.name} className={plan === p.name ? 'is-on' : undefined}>
                <input type="radio" name={`${uid}-plan`} value={p.name} checked={plan === p.name} onChange={() => setPlan(p.name)} />
                {p.name}
                <small>{usd(rateOf(p))}</small>
                {p.note && <small className="cp-est-note">{p.note}</small>}
              </label>
            ))}
          </div>
        </fieldset>

        <label className="cp-est-users" htmlFor={`${uid}-users`}>
          <span>Users</span>
          <output htmlFor={`${uid}-users`}>{users}</output>
        </label>
        {/* N-11: −/+ steppers beside the slider on phones (CSS shows them
            under 700px), where dragging to an exact count is fiddly. */}
        <div className="cp-est-seats">
          <button
            type="button"
            className="cp-step"
            aria-label="One fewer user"
            aria-controls={`${uid}-users`}
            disabled={users <= 1}
            onClick={() => setSeats(users - 1)}
          >
            <span aria-hidden="true">−</span>
          </button>
          <input
            id={`${uid}-users`}
            type="range"
            min={1}
            max={e.maxUsers}
            value={users}
            onChange={(ev) => setSeats(Number(ev.target.value))}
            className="cp-range rng-touch"
            style={{ '--p': `${((users - 1) / (e.maxUsers - 1)) * 100}%` } as CSSProperties}
          />
          <button
            type="button"
            className="cp-step"
            aria-label="One more user"
            aria-controls={`${uid}-users`}
            disabled={users >= e.maxUsers}
            onClick={() => setSeats(users + 1)}
          >
            <span aria-hidden="true">+</span>
          </button>
        </div>

        <p className="cp-est-total" aria-live="polite">
          <b>{usd(total)}</b> <span>/ month</span>
          <small className="cp-est-bill">List price, {billing}</small>
        </p>

        <button type="button" className="cp-btn cp-btn-full" onClick={ask}>
          Let&apos;s Connect for a real quote<span aria-hidden="true" className="max-[760px]:whitespace-nowrap"> →</span>
        </button>
        <p className="sr-only">Opens the contact form below with your {carrier} plan and user count filled in.</p>
      </div>
    </div>
  );
}
