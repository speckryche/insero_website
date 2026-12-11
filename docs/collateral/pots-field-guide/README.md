# POTS Replacement Field Guide (source)

`index.html` is the source of truth for the gated PDF at
`src/assets/collateral/pots-replacement-field-guide.pdf`, which
`/api/lead-magnets/pots-replacement-field-guide` serves after the email form.
Three US Letter pages, real text (searchable, screen-reader friendly).

## Edit

- Copy lives in the three `<section class="page">` blocks in `index.html`.
  Each section is exactly one printed page (8.5in × 11in, `overflow: hidden`),
  so check that longer copy still fits.
- Images sit beside it: three INZO scenes as JPEG (`inzo-cover.jpg`,
  `inzo-cutaway.jpg`, `inzo-swap.jpg`, 2160×2880) and two logos as WebP
  (`logo-light.webp`, `logo-dark.webp`). Keep the scenes JPEG: Chrome embeds
  JPEG in the PDF as-is, while it stores WebP/PNG losslessly, which is much
  bigger. If the PDF goes over ~3 MB, recompress the JPEGs (quality 80) rather
  than shrinking them below 1800 px wide.
- The numbered pins on page 2 are positioned in % over `inzo-cutaway.jpg`
  (`left`/`top` on each `.pin`). If that image changes, re-check every pin.
- The "Get your POTS quote →" button links to https://insero.cloud/contact
  until /services/pots-replacement is live; switch it back at launch and
  re-render.
- Open `index.html` in Chrome to preview; File → Print shows the page breaks.

## Re-render

```sh
npm i --no-save playwright-core
node scripts/render-field-guide.mjs
```

Needs a network connection (Plus Jakarta Sans and Open Sans load from Google
Fonts; the script fails if either didn't load). It writes over the PDF at the
same path, so links already emailed serve the new version. Then check:

```sh
pdfinfo  src/assets/collateral/pots-replacement-field-guide.pdf   # 3 pages, Letter, title
pdffonts src/assets/collateral/pots-replacement-field-guide.pdf   # both fonts embedded
```

If the page count changes, update the "three-page" wording in
`src/data/guides.ts`, `src/components/lead-magnets/FieldGuidePromo.tsx`,
`src/components/mdx/GuideDownload.tsx` and
`src/components/article/mdx/GuideDownload.tsx`.
