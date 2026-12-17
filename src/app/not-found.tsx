import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, House, SquaresFour, BookOpen, ChatCircleText } from '@phosphor-icons/react/dist/ssr';
import { company } from '@/config/company';
import '@/components/service-page/service-page.css';
import '@/components/how-it-works/how-it-works.css';
import './not-found.css';
import { TrackedContactLink } from '@/components/analytics/TrackedContactLink';

/*
 * Custom 404 (WEB 60b). Same shell as /how-it-works (.sp-page tokens, the
 * .hw-hero type) so it reads as part of the site. No INZO: his placements are
 * the hero, final CTA and guide covers, and a 404 isn't one of them.
 */

export const metadata: Metadata = {
  title: 'Page not found',
  description:
    "This page doesn't exist or has moved. Head back to the homepage, browse our services and guides, or contact Insero for help finding what you need.",
  robots: { index: false, follow: true },
};

const LINKS = [
  { href: '/', Icon: House, t: 'Home', d: 'Start from the top' },
  { href: '/services', Icon: SquaresFour, t: 'Services', d: 'Internet, Voice and more' },
  { href: '/resources', Icon: BookOpen, t: 'Learn', d: 'Plain-English guides and tools' },
  { href: '/contact', Icon: ChatCircleText, t: 'Contact', d: 'Ask a real person' },
];

export default function NotFound() {
  return (
    <div className="sp-page hw-page">
      <section className="hw-hero nf-hero" aria-labelledby="nf-h1">
        <span className="sp-eb">404 · PAGE NOT FOUND</span>
        <h1 id="nf-h1">
          This page took
          <br />
          <em>a wrong turn.</em>
        </h1>
        <p className="hw-lead">It may have moved, or the link has a typo. Here&apos;s where to go next.</p>

        <ul className="nf-links">
          {LINKS.map(({ href, Icon, t, d }) => (
            <li key={href}>
              <Link href={href}>
                <span className="nf-ic" aria-hidden="true">
                  <Icon weight="bold" />
                </span>
                <span className="nf-tx">
                  <b>{t}</b>
                  <small>{d}</small>
                </span>
                <ArrowRight className="nf-go" weight="bold" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>

        <p className="nf-call">
          Rather talk? Call us at <TrackedContactLink method="phone" href={company.phoneLink}>{company.phoneFormatted}</TrackedContactLink>.
        </p>
      </section>
    </div>
  );
}
