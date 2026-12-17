import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';

/*
 * Top of every v3 service page (prototype section.xh): full-bleed scene with
 * a white wash on the left, breadcrumb, the service's icon + name, the H1,
 * a line of description, then whatever the page puts in `children` (the
 * Internet page's address box, for one).
 */

type Props = {
  name: string;
  /** Breadcrumb label; defaults to the name without a leading "Business ". */
  crumb?: string;
  color: string;
  icon: ReactNode;
  img: string;
  alt: string;
  title: ReactNode;
  desc: ReactNode;
  /** Optional line of Insero's own proof under the description (F-22). */
  proof?: ReactNode;
  children?: ReactNode;
};

export function ServiceHero({ name, crumb, color, icon, img, alt, title, desc, proof, children }: Props) {
  return (
    <section className="sp-hero" aria-labelledby="sp-h1">
      {/* WEB 117: the hero is the LCP image; fetchPriority makes the preload high priority. */}
      <Image src={img} alt={alt} fill priority fetchPriority="high" sizes="100vw" className="sp-hero-img" />
      <div className="sp-hero-in">
        <nav aria-label="Breadcrumb" className="sp-crumb">
          <Link href="/services">Services</Link> <span aria-hidden="true">/</span> {crumb ?? name.replace(/^Business /, '')}
        </nav>
        <div className="sp-svl">
          <span className="sp-si" style={{ background: color }} aria-hidden="true">
            {icon}
          </span>
          {/* The name is text: the page's readable -text accent, not the base. */}
          <b style={{ color: 'var(--at)' }}>{name}</b>
        </div>
        <h1 id="sp-h1">{title}</h1>
        <p className="sp-d">{desc}</p>
        {proof && <p className="sp-proof">{proof}</p>}
        {children}
      </div>
    </section>
  );
}

export default ServiceHero;
