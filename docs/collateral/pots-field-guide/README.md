# POTS Replacement Field Guide (source)

`index.html` is the source of truth for the gated PDF at
`src/assets/collateral/pots-replacement-field-guide.pdf`, which
`/api/lead-magnets/pots-replacement-field-guide` serves after the email form.
Four US Letter pages, real text (searchable, screen-reader friendly).

## Edit

- Copy lives in the four `<section class="page">` blocks in `index.html`.
  Each section is exactly one printed page (8.5in × 11in, `overflow: hidden`),
  so check that longer copy still fits.
- Images sit beside it as WebP files (`logo-light`, `logo-dark`, `inzo-phone`,
  `inzo-airdial`, `inzo-cord`). Keep them at most ~300 ppi at their printed
  size: Chrome stores images losslessly in the PDF, so extra pixels add size
  quickly.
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
pdfinfo  src/assets/collateral/pots-replacement-field-guide.pdf   # 4 pages, Letter, title
pdffonts src/assets/collateral/pots-replacement-field-guide.pdf   # both fonts embedded
```

If the page count changes, update the "four-page" wording in
`src/data/guides.ts`, `src/components/lead-magnets/FieldGuidePromo.tsx`,
`src/components/mdx/GuideDownload.tsx` and
`src/components/article/mdx/GuideDownload.tsx`.
