'use client';

import Link from 'next/link';
import { useId, useState, useSyncExternalStore } from 'react';
import { trackContactClick } from '@/lib/analytics';
import { company as companyInfo } from '@/config/company';
import { NAV_SERVICES, SERVICE_BY_KEY } from '@/components/services/services-data';

/*
 * Site footer, every page (rendered from app/layout.tsx). Layout and styling
 * follow the homepage v3 spec (footer.ft); the links are the ones the footer
 * has always carried.
 */

/**
 * The copyright year, correct without a redeploy.
 *
 * This file is a client component on statically prerendered pages, so a bare
 * `new Date().getFullYear()` bakes the BUILD year into the HTML and serves it
 * until someone ships again — wrong from every January 1st, and a hydration
 * mismatch the moment the two disagree.
 *
 * useSyncExternalStore is the sanctioned way to hold a value that legitimately
 * differs between server and client: React hydrates with the server snapshot,
 * then re-renders with the client one, and treats the difference as expected
 * rather than as a mismatch. Crawlers still get a year in the HTML. Nothing is
 * subscribed because the value cannot change within a session that matters.
 */
const NO_SUBSCRIBE = () => () => {};
const readYear = () => new Date().getFullYear();

function useCurrentYear(): number {
  return useSyncExternalStore(NO_SUBSCRIBE, readYear, readYear);
}

const columns = [
  {
    title: 'Services',
    links: [
      // Same list and order as the header's Services menu (services-data.ts).
      ...NAV_SERVICES.map(({ key, label }) => ({ name: label, href: SERVICE_BY_KEY[key].href })),
      { name: 'All services', href: '/services' },
      { name: 'RingCentral', href: '/ringcentral' },
      { name: 'Zoom', href: '/zoom' },
      { name: 'Nextiva', href: '/nextiva' },
    ],
  },
  {
    title: 'Learn',
    links: [
      { name: 'All guides', href: '/resources#library' },
      { name: 'Tools', href: '/resources#tools' },
      { name: 'POTS Field Guide', href: '/resources#downloads' },
      { name: 'POTS Replacement Options', href: '/resources/pots-line-replacement-options' },
      { name: 'Fiber vs Cable for Business', href: '/resources/fiber-vs-cable-business-internet' },
      { name: 'How a Telecom Broker Works', href: '/resources/how-a-telecom-broker-works' },
    ],
  },
  {
    title: 'Company',
    links: [
      // Same target as the header's How It Works.
      { name: 'How It Works', href: '/how-it-works' },
      { name: 'About', href: '/about' },
      // 44px tap target without changing the column's rhythm (WEB 43).
      { name: 'Meet INZO', href: '/meet-inzo', tap: true },
      { name: 'Contact', href: '/contact' },
    ],
  },
];

// Column labels are styled <p>, not headings: the footer has no section
// heading above them, so h4 broke the page's heading order.
const heading = 'mb-[16px] text-[13px] font-extrabold! uppercase tracking-[.14em] text-white!';
// N-32: on phones every footer link is a 44px-tall row (it was 32px). On
// wider screens, where a mouse is likely, the tighter 6px padding stays.
const link =
  'flex items-center gap-[10px] py-[6px] leading-[1.35] text-[#b8c4ce] no-underline transition-colors duration-200 hover:text-[#5cf774] max-[760px]:min-h-[44px] max-[760px]:py-0 pointer-coarse:min-h-[44px] pointer-coarse:py-0';
// Grows the box to 44px tall; the negative margin keeps the visual spacing.
// On phones every link is already 44px (above), so the margin is dropped
// there, or neighbouring rows would overlap.
const tapLink = 'min-h-[44px] -my-[5px] max-[760px]:my-0';
// Phones (<760px, WEB 71a): each link group is a tap-to-open row, closed by
// default, so the footer is about one screen instead of two.
const toggle =
  'flex min-h-[52px] w-full items-center justify-between border-t border-white/10 text-left text-[13px] font-extrabold uppercase tracking-[.14em] text-white min-[760px]:hidden';
const icon =
  'h-[18px] w-[18px] flex-[0_0_18px] fill-none stroke-green-bright [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2]';

export function Footer() {
  const year = useCurrentYear();
  const uid = useId();
  const [openCol, setOpenCol] = useState<string | null>(null);

  return (
    <footer className="bg-[#111c26] px-[6vw] pt-[clamp(56px,7vw,96px)] font-display max-[759px]:pt-[40px] text-[15px] font-medium text-[#b8c4ce]">
      <div className="mx-auto grid max-w-[1320px] grid-cols-[1.5fr_1fr_1.15fr_.8fr_1fr] gap-[clamp(24px,3.5vw,56px)] max-[1000px]:grid-cols-2 max-[759px]:grid-cols-1 max-[759px]:gap-0">
        <div className="max-[1000px]:col-span-full max-[759px]:mb-[22px]">
          {/* prefetch={false}: see the header logo (N-26). */}
          <Link href="/" prefetch={false} className="inline-block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/insero-logo-dark-with-tagline-retina.webp"
              alt="Insero — Technology. Simplified."
              width={583}
              height={240}
              loading="lazy"
              decoding="async"
              className="-ml-[6px] block h-auto w-[190px] mix-blend-screen"
            />
          </Link>
          <p className="mt-[18px] max-w-[22em] leading-[1.6] max-[759px]:hidden">
            Independent technology sourcing for businesses nationwide. No cost to you, because the carriers pay us.
          </p>
          <a
            href={companyInfo.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-[20px] inline-flex items-center gap-[10px] font-semibold max-[759px]:mt-[12px] text-[#b8c4ce] no-underline transition-colors duration-200 hover:text-[#5cf774] max-[760px]:min-h-[44px] pointer-coarse:min-h-[44px]"
          >
            <span
              aria-hidden="true"
              className="grid h-[34px] w-[34px] place-items-center rounded-[8px] bg-green-text text-[15px] font-extrabold text-white"
            >
              in
            </span>
            Follow us on LinkedIn
          </a>
        </div>

        {columns.map((col) => {
          const open = openCol === col.title;
          const listId = `${uid}-${col.title}`;
          return (
            <nav key={col.title} aria-label={col.title}>
              <p className={`${heading} max-[759px]:hidden`}>{col.title}</p>
              <button
                type="button"
                className={toggle}
                aria-expanded={open}
                aria-controls={listId}
                onClick={() => setOpenCol(open ? null : col.title)}
              >
                {col.title}
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className={`h-[18px] w-[18px] fill-none stroke-green-bright [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2.5] motion-safe:transition-transform ${open ? 'rotate-180' : ''}`}
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
              <div id={listId} className={open ? 'max-[759px]:pb-[10px]' : 'max-[759px]:hidden'}>
                {col.links.map((l) => (
                  <Link key={l.name} href={l.href} className={l.tap ? `${link} ${tapLink}` : link}>
                    {l.name}
                  </Link>
                ))}
              </div>
            </nav>
          );
        })}

        <div className="max-[759px]:border-t max-[759px]:border-white/10 max-[759px]:pt-[12px]">
          <p className={`${heading} max-[759px]:hidden`}>Contact</p>
          <a href={companyInfo.phoneLink} onClick={() => trackContactClick({ method: 'phone' })} className={link}>
            <svg viewBox="0 0 24 24" aria-hidden="true" className={icon}>
              <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
            </svg>
            {companyInfo.phoneFormatted}
          </a>
          <a href={companyInfo.emailLink} onClick={() => trackContactClick({ method: 'email' })} className={link}>
            <svg viewBox="0 0 24 24" aria-hidden="true" className={icon}>
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 6-10 7L2 6" />
            </svg>
            {companyInfo.email}
          </a>
          <span className={link.replace(' hover:text-[#5cf774]', '')}>
            <svg viewBox="0 0 24 24" aria-hidden="true" className={icon}>
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            {companyInfo.location.full}
          </span>
        </div>
      </div>

      <div className="mx-auto mt-[clamp(40px,5vw,72px)] flex max-w-[1320px] max-[759px]:mt-[16px] flex-wrap items-center justify-between gap-x-[16px] gap-y-[4px] border-t border-white/10 pt-[10px] pb-[18px] text-[13px] text-[#8a97a3]">
        <span>&copy; {year} Insero, LLC. All rights reserved.</span>
        <span>
          <Link
            href="/privacy"
            className="ml-[22px] inline-flex min-h-[44px] items-center text-[#8a97a3] no-underline hover:text-white max-[560px]:mr-[18px] max-[560px]:ml-0"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms"
            className="ml-[22px] inline-flex min-h-[44px] items-center text-[#8a97a3] no-underline hover:text-white max-[560px]:mr-[18px] max-[560px]:ml-0"
          >
            Terms of Service
          </Link>
        </span>
      </div>
    </footer>
  );
}

export default Footer;
