# POTS Line Inventory Checklist

One US Letter page: a walk-the-building checklist (tick the equipment you find,
then one row per copper line) with Insero's contact details. Real text, fonts
embedded.

**Direct-send only.** It is offered in a LinkedIn follow-up message and attached
by hand. It is not served by the website: keep it out of `public/`, `/guides`,
the sitemap and the lead-magnet route.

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

The script stops if a font weight fails to load.

## Check

```sh
F=docs/collateral/pots-inventory-checklist/insero-pots-line-inventory-checklist.pdf
pdfinfo  "$F"   # 1 page, Letter, title "Insero POTS Line Inventory Checklist"
pdffonts "$F"   # Plus Jakarta Sans + Open Sans, emb = yes
pdftotext "$F" - | head   # "Find every copper line" extracts
```
