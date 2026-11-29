import type { ReactNode } from 'react';
import Image from 'next/image';

/*
 * "Carriers we shop." (prototype section.car). Full-colour logos on white
 * tiles. Only list carriers the knowledge base says we can source.
 */

export type CarrierLogo = {
  name: string;
  src: string;
  w: number;
  h: number;
  maxH: number;
  /** Visible line under the logo, when the mark alone doesn't say it. */
  caption?: string;
};

type Props = { title: ReactNode; sub: string; logos: CarrierLogo[]; more?: ReactNode };

export function CarrierGrid({ title, sub, logos, more }: Props) {
  return (
    <section className="sp-car" aria-labelledby="sp-car-h">
      <div className="sp-w">
        <h2 id="sp-car-h" className="sp-h2">
          {title}
        </h2>
        <p className="sp-sub">{sub}</p>
        <ul className="sp-cl">
          {logos.map((l) => (
            <li key={l.name} className={`sp-clg${l.caption ? ' has-cap' : ''}`}>
              <Image
                src={l.src}
                alt={l.name}
                width={l.w}
                height={l.h}
                style={{ maxHeight: l.maxH, width: 'auto', height: 'auto' }}
              />
              {l.caption && (
                <span className="sp-clg-cap" aria-hidden="true">
                  {l.caption}
                </span>
              )}
            </li>
          ))}
        </ul>
        {more && <p className="sp-more">{more}</p>}
      </div>
    </section>
  );
}

export default CarrierGrid;
