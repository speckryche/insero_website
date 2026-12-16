/*
 * New-template <Comparison>. Same props as components/mdx/Comparison: two
 * sides, each with `points` or label/value `items`. The right-hand side is
 * the highlighted one, as before.
 */

type Side = { title: string; items?: { label: string; value: string }[]; points?: string[] };

export function Comparison({ left, right }: { left: Side; right: Side }) {
  return (
    <div className="ar-cmp">
      {[left, right].map((side, i) => (
        <section key={side.title} className={`ar-cmp-side${i === 1 ? ' is-hi' : ''}`} aria-label={side.title}>
          <h3>{side.title}</h3>
          {side.points && (
            <ul>
              {side.points.map((p) => (
                // N-31: a plain dot, not a check: these lists mix pros and
                // cons, and a check mark beside a drawback reads as praise.
                <li key={p}>
                  <span className="ar-cmp-dot" aria-hidden="true" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          )}
          {side.items && (
            <dl>
              {side.items.map((it) => (
                <div key={it.label}>
                  <dt>{it.label}</dt>
                  <dd>{it.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </section>
      ))}
    </div>
  );
}
