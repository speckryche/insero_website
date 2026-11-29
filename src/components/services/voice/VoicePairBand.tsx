import Link from 'next/link';
import { Check, Phone, Plug } from '@phosphor-icons/react/dist/ssr';

/*
 * "Voice runs on internet." (prototype section.bk2 on the Voice page): voice
 * service + solid internet with a backup = calls with a plan B. Worded so it
 * never promises calls can't drop.
 */

export function VoicePairBand() {
  return (
    <section className="vo-bk" aria-labelledby="vo-bk-h">
      <div className="sp-w">
        <div>
          <span className="sp-eb vo-eb-dark">KEEP CALLS COMING IN</span>
          <h2 id="vo-bk-h" className="sp-h2 sp-mt">
            Voice runs on internet.
            <br />
            <em>Make it count.</em>
          </h2>
          <p>
            Call quality depends on the connection underneath it. Pair your voice service with solid internet and a
            backup line, so calls have somewhere to go when one connection drops.
          </p>
          <div className="vo-lks">
            <Link href="/services/internet">
              See Internet <span aria-hidden="true">→</span>
            </Link>
            <Link href="/services/sdwan">
              See SD-WAN <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
        <ul className="vo-pair" aria-label="Voice service plus solid internet and a backup equals calls with a plan B">
          <li className="vo-pc">
            <span className="vo-ic" aria-hidden="true">
              <Phone size={24} />
            </span>
            <div>
              <b>Voice service</b>
              <span>Desk, app, mobile, contact center</span>
            </div>
          </li>
          <li className="vo-plus" aria-hidden="true">
            +
          </li>
          <li className="vo-pc">
            <span className="vo-ic" aria-hidden="true">
              <Plug size={24} />
            </span>
            <div>
              <b>Solid internet + a backup</b>
              <span>So calls stay clear and connected</span>
            </div>
          </li>
          <li className="vo-plus" aria-hidden="true">
            =
          </li>
          <li className="vo-pc is-res">
            <span className="vo-ic" aria-hidden="true">
              <Check size={24} weight="bold" />
            </span>
            <div>
              <b>Calls with a plan B.</b>
              <span>A backup ready when one line drops</span>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}

export default VoicePairBand;
