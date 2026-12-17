// The basis for the "100+ carriers" figure used across the site.
//
// Unlike the RingCentral and Zoom data files, this one has no external
// sourceUrl, because the claim is not about somebody else's published number —
// it is about Insero's own supplier access. So the provenance recorded here is
// the thing itself: the direct agreements below, plus the national partners
// whose catalogs make up the rest. Partner names are kept out of this file on
// purpose: the site never names them.
//
// Rules for maintaining this file, matching the other data files:
//  - Update `lastVerified` in the same edit as any change to the lists below.
//  - If an agreement lapses, remove it here first and re-check that the total
//    still supports the claim before leaving the rendered figure alone.
//  - Render `carrierCountLabel` or `carrierAccessPhrase`; never retype "100+"
//    into a page. A literal typed into one page is a literal that can drift
//    from the other twelve places this claim appears.

/** When the access list below was last confirmed. */
export const lastVerified = '2026-12-13';

/** Carriers Insero holds an agreement with directly. */
export const directCarrierAgreements = [
  'Hunter Communications',
  'LS Networks',
  'TDS Telecom',
  'Nuwave',
];

/**
 * The rendered figure.
 *
 * Deliberately "100+" rather than an exact count. The precise total moves as
 * distributor catalogs change and is not something a visitor can verify, so a
 * floor that comfortably holds is the honest way to state it — the national
 * partners' catalogs alone exceed it before the direct agreements are counted.
 */
export const carrierCountLabel = '100+';

/** "100+ carriers", for prose and metadata. */
export const carrierAccessPhrase = `${carrierCountLabel} carriers`;

export type CarrierLogoItem = {
  name: string;
  src: string;
  /** Intrinsic size of the file, for next/image. */
  width: number;
  height: number;
  /** Display cap in px, tuned so every mark reads at a similar size in a 56px tile. */
  maxH: number;
  /** Visible line under the mark, when the mark alone doesn't say it. */
  caption?: string;
};

export type CarrierLogoGroup = { label: string; logos: CarrierLogoItem[] };

/**
 * Logos for the About page's "Small team. Big reach." box. Existing files in
 * public/home/carriers only. Carriers named here, not distributors.
 */
export const carrierLogoGroups: CarrierLogoGroup[] = [
  {
    label: 'Internet & fiber',
    logos: [
      { name: 'AT&T', src: '/home/carriers/att.svg', width: 1000, height: 411, maxH: 28 },
      { name: 'Comcast Business', src: '/home/carriers/comcast.svg', width: 1001, height: 347, maxH: 30 },
      { name: 'Spectrum Business', src: '/home/carriers/spectrum.png', width: 384, height: 109, maxH: 28 },
      { name: 'Lumen', src: '/home/carriers/lumen.svg', width: 160, height: 22, maxH: 16 },
      { name: 'Verizon', src: '/home/carriers/verizon.png', width: 800, height: 180, maxH: 16 },
      { name: 'Zayo', src: '/home/carriers/zayo.png', width: 288, height: 92, maxH: 20 },
      { name: 'Ziply Fiber', src: '/home/carriers/ziply.svg', width: 1170, height: 722, maxH: 38 },
      { name: 'Hunter Communications', src: '/home/carriers/hunter.png', width: 300, height: 59, maxH: 20 },
      { name: 'Fatbeam', src: '/home/carriers/fatbeam.png', width: 236, height: 229, maxH: 42 },
      { name: 'AireSpring', src: '/home/carriers/airespring.png', width: 278, height: 62, maxH: 22 },
    ],
  },
  {
    label: 'Voice & cloud phone systems (UCaaS)',
    logos: [
      { name: 'RingCentral', src: '/home/carriers/ringcentral.svg', width: 961, height: 146, maxH: 18 },
      { name: 'Zoom', src: '/home/carriers/zoom.svg', width: 384, height: 86, maxH: 16 },
      { name: 'Nextiva', src: '/home/carriers/nextiva.svg', width: 1450, height: 410, maxH: 22 },
      { name: 'GoTo', src: '/home/carriers/goto.png', width: 300, height: 147, maxH: 24 },
      { name: 'Ooma', src: '/home/carriers/ooma.png', width: 800, height: 204, maxH: 18 },
    ],
  },
  {
    label: 'SD-WAN, backup & security',
    logos: [
      // Arista acquired VeloCloud from Broadcom in July 2025, so VeloCloud shows
      // as the Arista mark with a caption (as on /services/sd-wan).
      {
        name: 'VeloCloud by Arista',
        src: '/home/carriers/arista.png',
        width: 800,
        height: 125,
        maxH: 13,
        caption: 'VeloCloud by Arista',
      },
      { name: 'Aryaka', src: '/home/carriers/aryaka.png', width: 800, height: 179, maxH: 20 },
      { name: 'Bigleaf', src: '/home/carriers/bigleaf.png', width: 293, height: 98, maxH: 26 },
      { name: 'Cato Networks', src: '/home/carriers/cato.png', width: 773, height: 287, maxH: 24 },
      { name: 'Cloudflare', src: '/home/carriers/cloudflare.png', width: 701, height: 100, maxH: 18 },
      { name: 'Starlink', src: '/home/carriers/starlink-wordmark.png', width: 587, height: 72, maxH: 13 },
    ],
  },
];
