import localFont from 'next/font/local';

/*
 * Site fonts, self-hosted (see src/app/fonts/README.md). These replace the
 * Google Fonts @import that globals.css used to load at runtime, with the
 * same weights, latin subset and font-display: swap. No size-adjusted
 * fallback face (adjustFontFallback: false), so the fallback is plain
 * system-ui, as it was before.
 *
 * The CSS variables are set on <html> in layout.tsx and read by
 * --font-display / --font-body in globals.css (and home.css, ecential.css).
 */

export const jakarta = localFont({
  src: './fonts/plus-jakarta-sans-latin.woff2',
  weight: '500 800',
  style: 'normal',
  display: 'swap',
  variable: '--font-jakarta',
  adjustFontFallback: false,
  fallback: ['system-ui', 'sans-serif'],
});

export const openSans = localFont({
  src: './fonts/open-sans-latin.woff2',
  weight: '400 700',
  style: 'normal',
  display: 'swap',
  variable: '--font-open-sans',
  adjustFontFallback: false,
  fallback: ['system-ui', 'sans-serif'],
});
