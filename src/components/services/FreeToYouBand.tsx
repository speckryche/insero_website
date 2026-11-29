import Link from 'next/link';

/*
 * Dark "One request. Every provider." band (prototype section.free).
 * Prototype copy ended "...and you get one person to call for all of it";
 * that implies Insero is the contact for every carrier after the sale, which
 * the knowledge base rules out, so it uses the approved pricing line instead.
 */

const STEPS = [
  { t: 'You tell us what you need', d: 'One quick request, any service' },
  { t: 'We shop every provider', d: 'Real quotes, lined up for you' },
  { t: 'You pick what fits', d: 'We coordinate the rollout with your carrier' },
];

export function FreeToYouBand() {
  return (
    <section className="sv-free" aria-labelledby="sv-free-h">
      <div className="sv-free-w">
        <div>
          <small>FREE TO YOU, BECAUSE THE CARRIERS PAY US</small>
          <h2 id="sv-free-h">
            One request.
            <br />
            <em>Every provider.</em>
          </h2>
          <p>
            The providers pay us, never you. Your price is never higher than going to them yourself, and we often find
            better pricing and promotions.
          </p>
          <div className="sv-free-links">
            <Link href="/how-it-works#hw-paid-h">
              How we get paid <span aria-hidden="true">→</span>
            </Link>
            <Link href="/how-it-works">
              How it works <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
        <ol className="sv-st3">
          {STEPS.map((s, i) => (
            <li key={s.t}>
              <b aria-hidden="true">{i + 1}</b>
              <p>
                <strong>{s.t}</strong>
                <span>{s.d}</span>
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default FreeToYouBand;
