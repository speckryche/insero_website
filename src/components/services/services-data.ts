/*
 * The six services on the /services hub, in scroll order. Copy is the
 * prototype's (docs/prototype/services-hub.html), adjusted to the knowledge
 * base rules (Voice, not phones).
 *
 * pots-replacement and colocation-data-center have no pages yet: their links
 * 404 until those routes are built.
 */

export type ServiceKey = 'inet' | 'voice' | 'pots' | 'sdwan' | 'colo' | 'sec';

export type HubService = {
  key: ServiceKey;
  name: string;
  /** Short label for the progress dots. */
  short: string;
  tagline: string;
  desc: string;
  href: string;
  cta: string;
  /** Service base colour (globals.css token): art accents, borders, tints.
   *  Never a button fill. */
  color: string;
  /** Readable partner (4.5:1+ on white): service names, outline buttons. */
  text: string;
  /** Lighter tint for the "01 / 06" counter on the dark scene. */
  tint: string;
  img: string;
  alt: string;
};

export const SERVICES: HubService[] = [
  {
    key: 'inet',
    name: 'Business Internet',
    short: 'Internet',
    tagline: "What's available at your address?",
    desc: 'Wired, wireless or satellite. We check the carriers available at your address.',
    href: '/services/internet',
    cta: 'Explore Internet',
    color: 'var(--color-internet)',
    text: 'var(--color-internet-text)',
    tint: '#5cf774',
    img: '/services/inet.webp',
    alt: 'A small shop on a sunny street, fed by a glowing green fiber line, a cell tower and a satellite dish',
  },
  {
    key: 'voice',
    name: 'Business Voice',
    short: 'Voice',
    tagline: 'Every call, answered your way.',
    desc: 'On desks, in an app, on mobile, or a full contact center.',
    href: '/services/voice',
    cta: 'Explore Voice',
    color: 'var(--color-voice)',
    text: 'var(--color-voice-text)',
    tint: '#ffb27a',
    img: '/services/voice.webp',
    alt: 'The same shop at sunset, with sound waves ringing out from inside',
  },
  {
    key: 'pots',
    name: 'POTS Replacement',
    short: 'POTS',
    tagline: 'Copper lines are going away.',
    desc: 'Alarms, fax, elevators and fire panels, moved before the line goes quiet.',
    href: '/services/pots-replacement',
    cta: 'Explore POTS Replacement',
    color: 'var(--color-pots)',
    text: 'var(--color-pots-text)',
    tint: '#f0b98a',
    img: '/services/pots.webp',
    alt: 'The shop in golden late-day light, with old copper lines fraying off the telephone pole',
  },
  {
    key: 'sdwan',
    name: 'SD-WAN & Redundancy',
    short: 'SD-WAN',
    tagline: "A second connection, so one outage doesn't stop you.",
    desc: 'Two connections and a smart box that switches when one drops.',
    href: '/services/sd-wan',
    cta: 'Explore SD-WAN',
    color: 'var(--color-sdwan)',
    text: 'var(--color-sdwan-text)',
    tint: '#7fa2ff',
    img: '/services/sdwan.webp',
    alt: 'The shop in early morning light with two connections: a green underground line and a wireless link',
  },
  {
    key: 'colo',
    name: 'Colocation & Data Center',
    short: 'Data Center',
    tagline: 'A better home for your servers.',
    desc: 'Power, cooling, security and carriers, without building it yourself.',
    href: '/services/colocation-data-center',
    cta: 'Explore Data Centers',
    color: 'var(--color-colocation)',
    text: 'var(--color-colocation-text)',
    tint: '#7fe0d6',
    img: '/services/colo.webp',
    alt: 'A small data center building with cooling fans on the roof and a green line running into it',
  },
  {
    key: 'sec',
    name: 'Business Security',
    short: 'Security',
    tagline: "Lock the doors you can't see.",
    desc: 'Firewall, email, endpoint and login protection, in the right layers.',
    href: '/services/security',
    cta: 'Explore Security',
    color: 'var(--color-security)',
    text: 'var(--color-security-text)',
    tint: '#c9a8ff',
    img: '/services/sec.webp',
    alt: 'The shop at dusk inside a glowing purple protective dome',
  },
];

/**
 * Routes linked from the site that aren't built yet. Links to them pass
 * `prefetch={false}`: Next.js prefetches links in view, and a prefetch of a
 * missing route logs a 404 in the console. Empty now that every service page
 * exists; add a path here if a link ever has to point at a page before it
 * ships, and remove it when the page does.
 */
export const PENDING_ROUTES = new Set<string>([]);

/** `prefetch` value for a Link: off for routes that don't exist yet. */
export const prefetchFor = (href: string) => (PENDING_ROUTES.has(href) ? false : undefined);

/**
 * Service links for the header menu and footer: the hub's order (SERVICES
 * above), with the short page names. Descriptions are the hub taglines.
 */
const NAV_LABELS: Record<ServiceKey, string> = {
  inet: 'Internet',
  voice: 'Voice',
  pots: 'POTS Replacement',
  sdwan: 'SD-WAN',
  colo: 'Colocation & Data Center',
  sec: 'Security',
};

export const NAV_SERVICES: { key: ServiceKey; label: string }[] = SERVICES.map((s) => ({
  key: s.key,
  label: NAV_LABELS[s.key],
}));

export const SERVICE_BY_KEY = Object.fromEntries(SERVICES.map((s) => [s.key, s])) as Record<ServiceKey, HubService>;
