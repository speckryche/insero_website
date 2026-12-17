'use client';

import { useState, useEffect, useId, useRef, type FocusEvent as ReactFocusEvent, type KeyboardEvent as ReactKeyboardEvent, type MouseEvent } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from '@/components/ui/Logo';
import {
  List,
  X,
  CaretDown,
  Phone,
  Microphone,
  Globe,
  GitBranch,
  ShieldCheck,
  PhoneCall,
  HardDrives,
  Scales,
  type Icon,
} from '@phosphor-icons/react';
import { NAV_SERVICES, SERVICES, SERVICE_BY_KEY, type ServiceKey } from '@/components/services/services-data';
import { company } from '@/config/company';
import { trackContactClick } from '@/lib/analytics';
import { VOICE_COMPARE } from '@/data/compare-links';

// Service pages first (shared list and taglines from services-data, so the
// header, footer and hub can't drift), then the two partner product pages.
const SERVICE_ICONS: Record<ServiceKey, Icon> = {
  inet: Globe,
  voice: Microphone,
  sdwan: GitBranch,
  sec: ShieldCheck,
  // A working phone line, not a hang-up icon (F-41).
  pots: PhoneCall,
  colo: HardDrives,
};

const services = [
  ...NAV_SERVICES.map(({ key, label }) => ({
    name: label,
    href: SERVICE_BY_KEY[key].href,
    description: SERVICE_BY_KEY[key].tagline,
    icon: SERVICE_ICONS[key],
    color: SERVICE_BY_KEY[key].color,
  })),
  {
    name: 'RingCentral',
    href: '/ringcentral',
    description: 'AI-powered business voice',
    icon: Phone,
    // Insero green (--color-primary-dark), not a service colour: these two
    // are partner products, not service categories.
    color: '#005C28',
  },
  {
    name: 'Zoom',
    href: '/zoom',
    description: 'AI-first business voice',
    icon: Phone,
    // See RingCentral above.
    color: '#005C28',
  },
  {
    name: 'Nextiva',
    href: '/nextiva',
    description: 'Business voice, texting and video',
    icon: Phone,
    // See RingCentral above.
    color: '#005C28',
  },
  {
    // WEB 112: the three carriers side by side, directly under Nextiva.
    name: VOICE_COMPARE.label,
    href: VOICE_COMPARE.href,
    description: 'RingCentral, Zoom and Nextiva side by side',
    icon: Scales,
    // See RingCentral above.
    color: '#005C28',
  },
];

const navLinks = [
  { name: 'Services', href: '/services', hasDropdown: true },
  { name: 'How It Works', href: '/how-it-works' },
  { name: 'Learn', href: '/resources' },
  { name: 'About', href: '/about' },
];

/** Click-to-call, beside the CTA: text link on wide desktops, icon elsewhere. */
const CALL_LABEL = `Call Insero at ${company.phoneFormatted}`;
const onCallClick = () => trackContactClick({ method: 'phone' });

/** The one header CTA, desktop and mobile alike. */
const CTA = { label: "Let's Connect", href: '/contact' };

/**
 * Pages with their own lead form (#get-started): the six service pages and the
 * three carrier pages, plus the voice comparison page. There the header CTA scrolls to that form instead of
 * leaving for /contact, so anything picked in the hero isn't lost.
 */
const FORM_PAGES = new Set<string>([...SERVICES.map((s) => s.href), '/ringcentral', '/zoom', '/nextiva', VOICE_COMPARE.href]);

/**
 * On /contact and the FORM_PAGES the CTA's target is on the page, so instead of a no-op
 * link it scrolls to the form (#get-started) and focuses its first visible
 * field. Runs a beat later so a just-closed mobile menu has released its
 * scroll lock first. Under prefers-reduced-motion it jumps instead.
 */
function jumpToForm() {
  window.setTimeout(() => {
    const form = document.getElementById('get-started');
    if (!form) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    form.scrollIntoView({ behavior: reduce ? 'instant' : 'smooth', block: 'start' });
    const first = Array.from(
      form.querySelectorAll<HTMLInputElement>('input:not([type="hidden"]):not([tabindex="-1"])'),
    ).find((el) => el.offsetParent !== null);
    window.setTimeout(() => first?.focus({ preventScroll: true }), reduce ? 0 : 600);
  }, 30);
}

/** Header section a path belongs to, for the active link (aria-current). */
function sectionFor(path: string): string | null {
  if (path === '/services' || path.startsWith('/services/')) return '/services';
  if (path === '/resources' || path.startsWith('/resources/')) return '/resources';
  if (path === '/how-it-works') return '/how-it-works';
  if (path === '/about') return '/about';
  return null;
}

/** Everything keyboard-focusable inside `root`, in DOM order. */
function focusables(root: HTMLElement | null): HTMLElement[] {
  if (!root) return [];
  return Array.from(
    root.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'),
  ).filter((el) => el.offsetParent !== null);
}

// Motion is CSS transitions, not framer-motion (F-14: it was ~114 KB of JS on
// every page for a few fades). Every transition and the entry slide are
// switched off under prefers-reduced-motion (motion-reduce: and globals.css).
const fade = 'transition-[opacity,transform,visibility] duration-200 ease-out motion-reduce:transition-none';

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const pathname = usePathname();
  const servicesWrapRef = useRef<HTMLDivElement>(null);
  const servicesBtnRef = useRef<HTMLButtonElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const menuPanelRef = useRef<HTMLDivElement>(null);
  const servicesPanelId = useId();
  const mobilePanelId = useId();

  const path = pathname.replace(/\/$/, '') || '/';
  const activeSection = sectionFor(path);
  const onFormPage = FORM_PAGES.has(path);
  // On a form page the href is the in-page anchor, so the link still works
  // before hydration; the click handler adds the focus hand-off.
  const ctaHref = onFormPage ? '#get-started' : CTA.href;

  const onCtaClick = (e: MouseEvent<HTMLAnchorElement>) => {
    setIsMobileMenuOpen(false);
    if (onFormPage || path === CTA.href) {
      e.preventDefault();
      jumpToForm();
    }
  };

  // A new page closes both menus (state adjusted during render, not in an
  // effect, so there is no extra render pass).
  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setIsServicesOpen(false);
    setIsMobileMenuOpen(false);
  }

  // Lock body scroll while the mobile panel is open, and restore whatever was
  // there before rather than assuming ''. Paired with overscroll-contain on the
  // panel: iOS Safari will chain a scroll past the panel's own bounds through to
  // the body even when the body is overflow:hidden, and only overscroll-behavior
  // stops that.
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isMobileMenuOpen]);

  // Mobile menu keyboard handling (F-12): focus moves into the panel on open,
  // Tab and Shift+Tab cycle between the menu button and the panel, Escape
  // closes it and puts focus back on the menu button.
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const t = window.setTimeout(() => focusables(menuPanelRef.current)[0]?.focus(), 30);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setIsMobileMenuOpen(false);
        menuBtnRef.current?.focus();
        return;
      }
      if (e.key !== 'Tab') return;
      const ring = [menuBtnRef.current, ...focusables(menuPanelRef.current)].filter(Boolean) as HTMLElement[];
      if (ring.length === 0) return;
      const i = ring.indexOf(document.activeElement as HTMLElement);
      const next = e.shiftKey ? (i <= 0 ? ring.length - 1 : i - 1) : i === -1 || i === ring.length - 1 ? 0 : i + 1;
      e.preventDefault();
      ring[next].focus();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener('keydown', onKey);
    };
  }, [isMobileMenuOpen]);

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Services dropdown (F-12): a disclosure button. Hover still opens it for a
  // mouse; Escape closes it and returns focus to the button; it also closes
  // when focus leaves the Services item.
  const onServicesKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape' && isServicesOpen) {
      e.preventDefault();
      setIsServicesOpen(false);
      servicesBtnRef.current?.focus();
    }
  };
  const onServicesBlur = (e: ReactFocusEvent<HTMLDivElement>) => {
    if (!servicesWrapRef.current?.contains(e.relatedTarget as Node | null)) setIsServicesOpen(false);
  };

  // The dropdown and the mobile panel stay mounted (for the CSS fades), and
  // `invisible` content still intersects the viewport, so Next would prefetch
  // every link in them on load. Prefetch only while they are open, as before.
  const dropPrefetch = isServicesOpen ? undefined : false;
  const menuPrefetch = isMobileMenuOpen ? undefined : false;

  const navLinkClass = (active: boolean) =>
    `group flex items-center gap-1.5 py-2 rounded-lg font-display font-semibold text-[19px] transition-colors duration-300 ${
      active ? 'text-[#008838]' : 'text-[#1A2530] hover:text-[#008838]'
    }`;
  // Active: a full-width 2px underline in #008838 (F-13). Otherwise it grows in on hover.
  const underline = (active: boolean, open = false) =>
    `absolute -bottom-1 left-0 h-0.5 bg-current transition-all duration-300 motion-reduce:transition-none ${
      active || open ? 'w-full' : 'w-0 group-hover:w-full'
    }`;

  return (
    <>
      {/* Backdrop, deliberately OUTSIDE <header>: <header> is `fixed z-50`, a
          stacking context, so a backdrop inside it painted over the logo and the
          toggle. Out here it is a sibling at z-40, under the header's z-50. */}
      <div
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-black/20 backdrop-blur-sm lg:hidden transition-opacity duration-300 motion-reduce:transition-none ${
          isMobileMenuOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      />

      <header
        // Full-width white bar on every page. Height comes from --header-h
        // (globals.css: the logo plus 14px padding top and bottom), which the
        // homepage's pinned scroll stages also read, so the two cannot drift.
        // hdr-in is the entry slide (globals.css); it leaves no transform
        // behind once it ends.
        className="hdr-in fixed top-0 left-0 right-0 z-50 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.10)]"
      >
      <div className="px-[4.5%] py-[14px]">
        <nav className="flex items-center justify-between gap-3 h-[calc(var(--header-h)-28px)]">
          {/* Logo. prefetch={false} (N-26): prefetching "/" pulled the home
              page's framer-motion chunk (ProposalPick) into every page. The
              home page still loads instantly on click; it's static. */}
          <Link
            href="/"
            prefetch={false}
            className="flex items-center relative group shrink-0 max-[760px]:min-h-[44px] pointer-coarse:min-h-[44px]"
          >
            <div className="transition-transform duration-200 group-hover:scale-[1.02] motion-reduce:transition-none">
              <Logo
                variant="light"
                alt="Insero home"
                priority
                className="hdr-logo h-[40px] min-[761px]:h-[56px] w-auto max-w-none"
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => {
              const active = activeSection === link.href;
              if (!link.hasDropdown) {
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    aria-current={active ? 'page' : undefined}
                    className={navLinkClass(active)}
                  >
                    <span className="relative">
                      {link.name}
                      <span className={underline(active)} />
                    </span>
                  </Link>
                );
              }
              return (
                <div
                  key={link.name}
                  ref={servicesWrapRef}
                  className="relative flex items-center"
                  onMouseEnter={() => setIsServicesOpen(true)}
                  onMouseLeave={() => setIsServicesOpen(false)}
                  onKeyDown={onServicesKey}
                  onBlur={onServicesBlur}
                >
                  <Link href={link.href} aria-current={active ? 'page' : undefined} className={navLinkClass(active)}>
                    <span className="relative">
                      {link.name}
                      <span className={underline(active, isServicesOpen)} />
                    </span>
                  </Link>
                  <button
                    ref={servicesBtnRef}
                    type="button"
                    aria-label="Services menu"
                    aria-expanded={isServicesOpen}
                    aria-controls={servicesPanelId}
                    onClick={() => setIsServicesOpen((o) => !o)}
                    className={`-ml-0.5 grid h-[44px] w-[28px] place-items-center rounded-md ${
                      active ? 'text-[#008838]' : 'text-[#1A2530] hover:text-[#008838]'
                    }`}
                  >
                    <CaretDown
                      weight="bold"
                      aria-hidden="true"
                      className={`w-4 h-4 transition-transform duration-300 motion-reduce:transition-none ${
                        isServicesOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {/* Services Mega Dropdown. Always in the DOM so it can fade
                      out; `invisible` when closed keeps it out of the tab order
                      and the accessibility tree. */}
                  <div
                    id={servicesPanelId}
                    className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[400px] p-2 flex flex-col max-h-[calc(100dvh-var(--header-h)-16px)] bg-white rounded-2xl shadow-2xl border border-gray-100 origin-top ${fade} ${
                      isServicesOpen ? 'visible opacity-100 translate-y-0 scale-100' : 'invisible opacity-0 translate-y-2.5 scale-95'
                    }`}
                  >
                    {/* Decorative top border */}
                    <div className="absolute top-0 left-6 right-6 h-1 bg-gradient-to-r from-[var(--color-primary)] via-[var(--color-accent)] to-[var(--color-primary)] rounded-full -translate-y-0.5" />

                    {/* WEB 112: on a short window the list scrolls inside the
                        panel; the header is fixed, so an overflowing panel could
                        not be scrolled to. */}
                    <ul className="grid gap-1 pt-2 min-h-0 overflow-y-auto overscroll-contain">
                      {services.map((service, index) => {
                        const Icon = service.icon;
                        return (
                          <li
                            key={service.name}
                            className={`transition-[opacity,transform] duration-300 motion-reduce:transition-none ${
                              isServicesOpen ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2.5'
                            }`}
                            style={{ transitionDelay: isServicesOpen ? `${index * 50}ms` : '0ms' }}
                          >
                            <Link
                              prefetch={dropPrefetch}
                              href={service.href}
                              aria-current={path === service.href ? 'page' : undefined}
                              className="group/item flex items-start gap-4 p-3 rounded-xl hover:bg-[var(--color-gray-50)] transition-all duration-200"
                            >
                              <div
                                className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 group-hover/item:scale-110"
                                style={{
                                  backgroundColor: `color-mix(in srgb, ${service.color} 8%, transparent)`,
                                  color: service.color
                                }}
                              >
                                <Icon weight="fill" className="w-5 h-5" />
                              </div>
                              <div>
                                <div className="font-semibold text-[var(--color-secondary)] group-hover/item:text-[var(--color-primary)] transition-colors">
                                  {service.name}
                                </div>
                                <div className="text-sm text-[var(--color-gray-500)]">
                                  {service.description}
                                </div>
                              </div>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>

                    {/* View all services link */}
                    <div className="mt-2 pt-2 border-t border-gray-100">
                      <Link
                              prefetch={dropPrefetch}
                        href="/services"
                        className="flex items-center justify-center gap-2 py-2 text-sm font-medium text-[var(--color-primary)] hover:text-[var(--color-primary-dark)] transition-colors"
                      >
                        View all services
                        <CaretDown weight="bold" className="w-3 h-3 -rotate-90" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Click-to-call. The number as text from 1280px; between 1024 and
                1279 the nav is too tight for it, so the phone icon alone. */}
            <a
              href={company.phoneLink}
              onClick={onCallClick}
              aria-label={CALL_LABEL}
              className="-mr-5 inline-flex min-h-[44px] items-center gap-2 rounded-lg px-2 font-display font-semibold text-[17px] text-[#1A2530] whitespace-nowrap hover:text-[#008838] transition-colors duration-300"
            >
              <Phone weight="bold" aria-hidden="true" className="h-5 w-5 shrink-0" />
              <span className="hidden xl:inline">{company.phoneFormatted}</span>
            </a>

            {/* CTA Button */}
            <Link
              href={ctaHref}
              onClick={onCtaClick}
              className="inline-flex items-center px-[22px] py-[13px] rounded-[10px] font-display font-bold text-[17px] text-white bg-[var(--color-accent-cta)] hover:bg-[var(--color-accent-cta-hover)] shadow-[0_10px_15px_-3px_rgba(201,80,0,0.25)] transition-colors whitespace-nowrap"
            >
              {CTA.label}
            </Link>
          </div>

          {/* Mobile: the CTA stays in the bar wherever it fits, beside the
              menu toggle. Below 390px it lives in the menu panel only. */}
          <div className="flex items-center gap-1 lg:hidden">
          <a
            href={company.phoneLink}
            onClick={onCallClick}
            aria-label={CALL_LABEL}
            className="grid h-[44px] w-[44px] place-items-center rounded-xl text-[#1A2530] hover:bg-gray-100 transition-colors duration-300"
          >
            <Phone weight="bold" aria-hidden="true" className="w-6 h-6" />
          </a>
          <Link
            href={ctaHref}
            onClick={onCtaClick}
            className="hdr-m-cta hidden min-[390px]:inline-flex items-center px-[14px] py-[10px] rounded-[10px] font-display font-bold text-[14px] text-white bg-[var(--color-accent-cta)] hover:bg-[var(--color-accent-cta-hover)] whitespace-nowrap"
          >
            {CTA.label}
          </Link>
          <button
            ref={menuBtnRef}
            type="button"
            className="relative grid h-[44px] w-[44px] place-items-center rounded-xl text-[#1A2530] hover:bg-gray-100 active:scale-95 transition-[background-color,transform] duration-300 motion-reduce:transition-none"
            onClick={() => setIsMobileMenuOpen((o) => !o)}
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls={mobilePanelId}
          >
            {/* The two icons cross-fade with a quarter turn, as before. */}
            <List
              weight="bold"
              aria-hidden="true"
              className={`absolute w-6 h-6 transition-[opacity,transform] duration-200 motion-reduce:transition-none ${
                isMobileMenuOpen ? 'opacity-0 rotate-90' : 'opacity-100 rotate-0'
              }`}
            />
            <X
              weight="bold"
              aria-hidden="true"
              className={`absolute w-6 h-6 transition-[opacity,transform] duration-200 motion-reduce:transition-none ${
                isMobileMenuOpen ? 'opacity-100 rotate-0' : 'opacity-0 -rotate-90'
              }`}
            />
          </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu. Always in the DOM so it can fade out; `inert` while
          closed takes it out of the tab order and the accessibility tree. */}
      <div
        id={mobilePanelId}
        ref={menuPanelRef}
        inert={!isMobileMenuOpen}
        className={`absolute top-full left-0 right-0 lg:hidden max-h-[calc(100dvh-var(--header-h))] bg-white shadow-2xl border-t border-gray-100 overflow-x-hidden overflow-y-auto overscroll-contain transition-[opacity,transform,visibility] duration-300 ease-out motion-reduce:transition-none ${
          isMobileMenuOpen ? 'visible opacity-100 translate-y-0' : 'invisible opacity-0 -translate-y-5'
        }`}
      >
        <div className="container-custom py-6 space-y-2">
          {navLinks.map((link, index) => {
            const active = activeSection === link.href;
            return (
              <div
                key={link.name}
                className={`transition-[opacity,transform] duration-300 motion-reduce:transition-none ${
                  isMobileMenuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-5'
                }`}
                style={{ transitionDelay: isMobileMenuOpen ? `${index * 100}ms` : '0ms' }}
              >
                <Link
                  prefetch={menuPrefetch}
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={`block px-4 py-3 text-lg font-semibold rounded-xl transition-all hover:bg-[var(--color-gray-50)] ${
                    active
                      ? 'text-[#008838] underline decoration-2 decoration-[#008838] underline-offset-[6px]'
                      : 'text-[var(--color-secondary)] hover:text-[var(--color-primary)]'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
                {link.hasDropdown && (
                  <ul className="ml-4 mt-1 space-y-1">
                    {services.map((service) => {
                      const Icon = service.icon;
                      return (
                        <li key={service.name}>
                          <Link
                  prefetch={menuPrefetch}
                            href={service.href}
                            aria-current={path === service.href ? 'page' : undefined}
                            className="flex items-center gap-3 px-4 py-2.5 text-[var(--color-gray-600)] hover:text-[var(--color-primary)] hover:bg-[var(--color-gray-50)] rounded-lg transition-all"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            <Icon
                              weight="fill"
                              aria-hidden="true"
                              className="w-5 h-5"
                              style={{ color: service.color }}
                            />
                            <span>{service.name}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })}

          {/* Click-to-call */}
          <div>
            <a
              href={company.phoneLink}
              onClick={onCallClick}
              aria-label={CALL_LABEL}
              className="flex items-center gap-3 px-4 py-3 text-lg font-semibold text-[var(--color-secondary)] hover:text-[var(--color-primary)] hover:bg-[var(--color-gray-50)] rounded-xl transition-all"
            >
              <Phone weight="bold" aria-hidden="true" className="w-5 h-5 text-[var(--color-primary)]" />
              {company.phoneFormatted}
            </a>
          </div>

          {/* Mobile CTA */}
          <div className="pt-4">
            <Link
                  prefetch={menuPrefetch}
              href={ctaHref}
              onClick={onCtaClick}
              className="flex items-center justify-center gap-2 w-full px-6 py-4 bg-[var(--color-accent-cta)] hover:bg-[var(--color-accent-cta-hover)] text-white font-display font-bold rounded-xl shadow-lg shadow-[var(--color-accent-cta)]/25"
            >
              <span>{CTA.label}</span>
            </Link>
          </div>
        </div>
      </div>
      </header>
    </>
  );
}

export default Header;
