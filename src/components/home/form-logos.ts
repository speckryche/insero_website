/*
 * Logos for the strip under the lead form (CtaFormSection, WEB 72 / F-42).
 * Existing colour files in public/home/carriers, shown straight and still.
 * Order matters: phones show only the first PHONE_LOGOS (two rows at 390px).
 * Carrier pages pass their own family instead (CarrierPageConfig.formLogos),
 * so no competitor logo sits next to their "not affiliated" note.
 */

export const FORM_LOGOS = {
  att: { name: 'AT&T', src: '/home/carriers/att.svg' },
  comcast: { name: 'Comcast Business', src: '/home/carriers/comcast.svg' },
  zoom: { name: 'Zoom', src: '/home/carriers/zoom.png' },
  ziply: { name: 'Ziply Fiber', src: '/home/carriers/ziply.svg' },
  nextiva: { name: 'Nextiva', src: '/home/carriers/nextiva.svg' },
  goto: { name: 'GoTo', src: '/home/carriers/goto.png' },
  spectrum: { name: 'Spectrum Business', src: '/home/carriers/spectrum.png' },
  verizon: { name: 'Verizon', src: '/home/carriers/verizon.png' },
  ringcentral: { name: 'RingCentral', src: '/home/carriers/ringcentral.svg' },
  lumen: { name: 'Lumen', src: '/home/carriers/lumen.svg' },
  zayo: { name: 'Zayo', src: '/home/carriers/zayo.png' },
} as const;

export type FormLogoKey = keyof typeof FORM_LOGOS;

/** Default strip: 11 logos on desktop (two rows with "and many more"). */
export const DEFAULT_FORM_LOGOS = Object.keys(FORM_LOGOS) as FormLogoKey[];

/** How many of the default logos phones show (<760px), to stay within two rows. */
export const PHONE_LOGOS = 5;
