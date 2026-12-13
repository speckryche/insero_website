# POTS Line Inventory Checklist

One US Letter page: a walk-the-building checklist (tick the equipment you find,
then one row per copper line) with Insero's contact details. Real text, fonts
embedded.

**Two ways out.** Speck attaches the PDF by hand in LinkedIn follow-ups, and
it is also a gated download on `/resources#downloads` (formerly `/guides`) (since WEB 35): the same email form as
the field guide, slug `pots-line-inventory-checklist`, so every download is a
row in `lead_magnet_downloads`. The served copy is
`src/assets/collateral/pots-line-inventory-checklist.pdf`, read by
`src/app/api/lead-magnets/[slug]/route.ts`. Never put it in `public/`: anything
there is fetchable by URL and skips the form.

- Source: `index.html` (one `<section class="page">`). Copy and layout are
  final; edit wording only with approval.
- Images are shared with the field guide, not copied:
  `../pots-field-guide/inzo-cutaway.jpg` and `../pots-field-guide/logo-light.webp`.
  If either changes there, re-render this file too.
- Output: `insero-pots-line-inventory-checklist.pdf` (this folder).

## Re-render

Needs a network connection (Google Fonts) and Google Chrome:

```sh
npm i --no-save playwright-core
node scripts/render-field-guide.mjs \
  docs/collateral/pots-inventory-checklist/index.html \
  docs/collateral/pots-inventory-checklist/insero-pots-line-inventory-checklist.pdf
```

The script stops if a font weight fails to load. Then update the served copy
and the /guides thumbnail (page 1, 240 px wide):

```sh
cp docs/collateral/pots-inventory-checklist/insero-pots-line-inventory-checklist.pdf \
   src/assets/collateral/pots-line-inventory-checklist.pdf
```

The thumbnail is `public/images/guides/pots-line-inventory-checklist.webp`
(render page 1 with `pdftoppm -r 60 -png`, then resize to 240 px wide WebP).
Also replace the copy in `~/Downloads` that gets attached in LinkedIn.

## Check

```sh
F=docs/collateral/pots-inventory-checklist/insero-pots-line-inventory-checklist.pdf
pdfinfo  "$F"   # 1 page, Letter, title "Insero POTS Line Inventory Checklist"
pdffonts "$F"   # Plus Jakarta Sans + Open Sans, emb = yes
pdftotext "$F" - | head   # "Find every copper line" extracts
```
