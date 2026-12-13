'use client';

import { useState, useEffect, type MouseEvent } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from '@/components/ui/Logo';
import { motion, AnimatePresence } from 'framer-motion';
import {
  List,
  X,
  CaretDown,
  Phone,
  Microphone,
  Globe,
  GitBranch,
  ShieldCheck,
  PhoneDisconnect,
  HardDrives,
  type Icon,
} from '@phosphor-icons/react';
import { NAV_SERVICES, SERVICES, SERVICE_BY_KEY, type ServiceKey } from '@/components/services/services-data';
import { company } from '@/config/company';
import { trackContactClick } from '@/lib/analytics';

// Service pages first (shared list and taglines from services-data, so the
// header, footer and hub can't drift), then the two partner product pages.
// Colours are hex because the icon tile appends a "15" alpha to them.
const SERVICE_ICONS: Record<ServiceKey, Icon> = {
  inet: Globe,
  voice: Microphone,
  sdwan: GitBranch,
  sec: ShieldCheck,
  pots: PhoneDisconnect,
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
    description: 'AI-powered business Voice',
    icon: Phone,
    // Insero green (--color-primary-dark), not a service colour: these two
    // are partner products, not service categories.
    color: '#005C28',
  },
  {
    name: 'Zoom',
    href: '/zoom',
    description: 'AI-first business Voice',
    icon: Phone,
    // See RingCentral above.
    color: '#005C28',
  },
  {
    name: 'Nextiva',
    href: '/nextiva',
    description: 'Business Voice, texting and video',
    icon: Phone,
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
 * three carrier pages. There the header CTA scrolls to that form instead of
 * leaving for /contact, so anything picked in the hero isn't lost.
 */
const FORM_PAGES = new Set<string>([...SERVICES.map((s) => s.href), '/ringcentral', '/zoom', '/nextiva']);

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

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const pathname = usePathname();

  const path = pathname.replace(/\/$/, '') || '/';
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

  return (
    <>
      {/* Backdrop, deliberately OUTSIDE <header>.
          Two reasons, either of which alone would justify it. First, <header>
          is `fixed z-50`, which makes it a stacking context; inside it a
          positioned child with z-index:auto paints in DOM order, so a backdrop
          declared after the nav painted over the logo and the toggle — the
          toggle was rendering its X correctly and was simply buried.
          Second, framer-motion animates the header with a transform, and a
          transformed ancestor makes position:fixed resolve against that
          ancestor rather than the viewport. That is not firing today because
          the transform is cleared once the entry animation settles, but it is
          not a behaviour to depend on. Out here the backdrop is a sibling at
          z-40, under the header's z-50, and fixed means fixed. */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm lg:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
      // Full-width white bar on every page. Height comes from --header-h
      // (globals.css: the logo plus 14px padding top and bottom), which the
      // homepage's pinned scroll stages also read, so the two cannot drift.
      className="fixed top-0 left-0 right-0 z-50 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.10)]"
    >
      <div className="px-[4.5%] py-[14px]">
        <nav className="flex items-center justify-between gap-3 h-[calc(var(--header-h)-28px)]">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center relative group shrink-0"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <Logo
                variant="light"
                alt="Insero home"
                priority
                className="h-[40px] min-[761px]:h-[56px] w-auto max-w-none"
              />
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <div
                key={link.name}
                className="relative"
                onMouseEnter={() => link.hasDropdown && setIsServicesOpen(true)}
                onMouseLeave={() => link.hasDropdown && setIsServicesOpen(false)}
              >
                <Link
                  href={link.href}
                  className="group flex items-center gap-1.5 py-2 rounded-lg font-display font-semibold text-[19px] text-[#1A2530] hover:text-[#008838] transition-colors duration-300"
                >
                  <span className="relative">
                    {link.name}
                    <span className={`absolute -bottom-1 left-0 h-0.5 bg-current transition-all duration-300 ${
                      link.hasDropdown && isServicesOpen ? 'w-full' : 'w-0 group-hover:w-full'
                    }`} />
                  </span>
                  {link.hasDropdown && (
                    <CaretDown
                      weight="bold"
                      className={`w-4 h-4 transition-transform duration-300 ${
                        isServicesOpen ? 'rotate-180' : ''
                      }`}
                    />
                  )}
                </Link>

                {/* Services Mega Dropdown */}
                {link.hasDropdown && (
                  <AnimatePresence>
                    {isServicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2, ease: 'easeOut' }}
                        className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[400px] p-2 bg-white rounded-2xl shadow-2xl border border-gray-100"
                      >
                        {/* Decorative top border */}
                        <div className="absolute top-0 left-6 right-6 h-1 bg-gradient-to-r from-[var(--color-primary)] via-[var(--color-accent)] to-[var(--color-primary)] rounded-full -translate-y-0.5" />

                        <div className="grid gap-1 pt-2">
                          {services.map((service, index) => {
                            const Icon = service.icon;
                            return (
                              <motion.div
                                key={service.name}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05 }}
                              >
                                <Link
                                  href={service.href}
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
                              </motion.div>
                            );
                          })}
                        </div>

                        {/* View all services link */}
                        <div className="mt-2 pt-2 border-t border-gray-100">
                          <Link
                            href="/services"
                            className="flex items-center justify-center gap-2 py-2 text-sm font-medium text-[var(--color-primary)] hover:text-[var(--color-primary-dark)] transition-colors"
                          >
                            View All Services
                            <CaretDown weight="bold" className="w-3 h-3 -rotate-90" />
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}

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
            className="hidden min-[390px]:inline-flex items-center px-[14px] py-[10px] rounded-[10px] font-display font-bold text-[14px] text-white bg-[var(--color-accent-cta)] hover:bg-[var(--color-accent-cta-hover)] whitespace-nowrap"
          >
            {CTA.label}
          </Link>
          <motion.button
            whileTap={{ scale: 0.95 }}
            className="p-2.5 rounded-xl text-[#1A2530] hover:bg-gray-100 transition-colors duration-300"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            <AnimatePresence mode="wait">
              {isMobileMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X weight="bold" className="w-6 h-6" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <List weight="bold" className="w-6 h-6" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Menu Panel */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="absolute top-full left-0 right-0 lg:hidden bg-white shadow-2xl border-t border-gray-100 overflow-hidden overscroll-contain"
            >
              <div className="container-custom py-6 space-y-2">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      href={link.href}
                      className="block px-4 py-3 text-lg font-semibold text-[var(--color-secondary)] hover:text-[var(--color-primary)] hover:bg-[var(--color-gray-50)] rounded-xl transition-all"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                    {link.hasDropdown && (
                      <div className="ml-4 mt-1 space-y-1">
                        {services.map((service, serviceIndex) => {
                          const Icon = service.icon;
                          return (
                            <motion.div
                              key={service.name}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: (index * 0.1) + (serviceIndex * 0.05) }}
                            >
                              <Link
                                href={service.href}
                                className="flex items-center gap-3 px-4 py-2.5 text-[var(--color-gray-600)] hover:text-[var(--color-primary)] hover:bg-[var(--color-gray-50)] rounded-lg transition-all"
                                onClick={() => setIsMobileMenuOpen(false)}
                              >
                                <Icon
                                  weight="fill"
                                  className="w-5 h-5"
                                  style={{ color: service.color }}
                                />
                                <span>{service.name}</span>
                              </Link>
                            </motion.div>
                          );
                        })}
                      </div>
                    )}
                  </motion.div>
                ))}

                {/* Click-to-call */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: navLinks.length * 0.1 }}
                >
                  <a
                    href={company.phoneLink}
                    onClick={onCallClick}
                    aria-label={CALL_LABEL}
                    className="flex items-center gap-3 px-4 py-3 text-lg font-semibold text-[var(--color-secondary)] hover:text-[var(--color-primary)] hover:bg-[var(--color-gray-50)] rounded-xl transition-all"
                  >
                    <Phone weight="bold" aria-hidden="true" className="w-5 h-5 text-[var(--color-primary)]" />
                    {company.phoneFormatted}
                  </a>
                </motion.div>

                {/* Mobile CTA */}
                <motion.div
                  className="pt-4"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <Link
                    href={ctaHref}
                    onClick={onCtaClick}
                    className="flex items-center justify-center gap-2 w-full px-6 py-4 bg-[var(--color-accent-cta)] hover:bg-[var(--color-accent-cta-hover)] text-white font-display font-bold rounded-xl shadow-lg shadow-[var(--color-accent-cta)]/25"
                  >
                    <span>{CTA.label}</span>
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      </motion.header>
    </>
  );
}

export default Header;
