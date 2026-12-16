'use client';

import { usePathname } from 'next/navigation';
import { company } from '@/config/company';
import { trackContactClick } from '@/lib/analytics';

/*
 * The dark strip under the form: call, email, location. Client-side only for
 * the click tracking the old Contact page had (trackContactClick).
 */
export function ContactLinks() {
  const pathname = usePathname();
  return (
    <div className="ct-black">
      <a href={company.phoneLink} onClick={() => trackContactClick({ method: 'phone', page_path: pathname })}>
        <small>CALL</small>
        <b>{company.phoneFormatted}</b>
      </a>
      <a href={company.emailLink} onClick={() => trackContactClick({ method: 'email', page_path: pathname })}>
        <small>EMAIL</small>
        <b>{company.email}</b>
      </a>
      <div>
        <small>BASED IN</small>
        {/* WEB 85c: two lines at every width. */}
        <b>
          Oregon <span className="ct-sub">Serving the entire US</span>
        </b>
      </div>
    </div>
  );
}

export default ContactLinks;
