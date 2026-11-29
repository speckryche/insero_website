# Self-hosted fonts

Committed so builds never fetch Google Fonts (a transient fetch failure there
was failing Vercel builds). All three are SIL Open Font License 1.1, which
allows self-hosting and redistribution; each license sits next to its font.

| File | Family | Axis in file | Weights the site declares | Subset |
|---|---|---|---|---|
| `plus-jakarta-sans-latin.woff2` | Plus Jakarta Sans (headings) | wght 200–800 | 500–800 | latin |
| `open-sans-latin.woff2` | Open Sans (body) | wght 300–800 | 400–700 | latin |
| `jetbrains-mono-latin.woff2` | JetBrains Mono (homepage receipt) | wght 400–800 | 500, 700 | latin |

Source: the same latin-subset variable files Google Fonts served
(fonts.gstatic.com: plusjakartasans v12, opensans v44, jetbrainsmono v24).
Licenses: github.com/google/fonts `ofl/<family>/OFL.txt`.

Loaded with next/font/local in `src/app/fonts.ts` (Jakarta, Open Sans) and
`src/components/home/ReceiptSection.tsx` (JetBrains Mono).
