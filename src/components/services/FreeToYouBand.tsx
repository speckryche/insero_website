import Link from 'next/link';

/*
 * Dark "free to you" band (prototype section.free). The prototype's headline
 * and closing line claimed more than the knowledge base allows (that we shop
 * every provider, and that Insero is the one contact for all of them after
 * the sale), so it uses a narrower headline and the approved pricing line.
 */

const STEPS = [
  { t: 'You tell us what you need', d: 'One quick request, any service' },
  { t: 'We shop the carriers for you', d: 'Real quotes, lined up for you' },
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
            <em>We do the shopping.</em>
          </h2>
          <p>
            The carriers pay us, never you. Your price is never higher than going to them yourself, and we often find
            better pricing and promotions.
          </p>
          <div className="sv-free-links">
            <Link href="/how-it-works#hw-paid-h">
              How we get paid<span aria-hidden="true" className="max-[760px]:whitespace-nowrap"> →</span>
            </Link>
            <Link href="/how-it-works">
              How it works<span aria-hidden="true" className="max-[760px]:whitespace-nowrap"> →</span>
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
