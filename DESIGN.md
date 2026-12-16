---
name: Insero
description: Independent technology sourcing for businesses. The carriers pay us, never you.
colors:
  # Source of truth: src/app/globals.css :root. Keys are the CSS custom property names without "--color-".
  primary: "#008838"
  primary-dark: "#005C28"
  primary-light: "#1FA855"
  primary-50: "#E6F5EC"
  primary-100: "#C6E8D3"
  primary-900: "#001A0A"
  secondary: "#1a2530"
  secondary-light: "#2D3B47"
  secondary-dark: "#0D1419"
  accent: "#F97316"
  accent-light: "#FFB02C"
  accent-cta: "#C95000"
  accent-cta-hover: "#9A3412"
  green-bright: "#1fa64a"
  green-text: "#008838"
  white: "#ffffff"
  off-white: "#fafcfc"
  gray-50: "#e2e8ec"
  gray-100: "#eef2f4"
  gray-200: "#dde4e8"
  gray-300: "#b8c4cc"
  gray-400: "#8a9aa6"
  gray-500: "#5f7282"
  gray-600: "#455563"
  gray-700: "#2d3b47"
  gray-800: "#1a252e"
  gray-900: "#0d1419"
  internet: "#1fa64a"
  internet-text: "#008838"
  voice: "#d4601a"
  voice-text: "#b4520a"
  pots: "#b8692e"
  pots-text: "#8f4c1c"
  sdwan: "#2f5fe0"
  sdwan-text: "#1d3f9e"
  colocation: "#0e8f86"
  colocation-text: "#0b6b65"
  security: "#7a3fe0"
  security-text: "#5b2bb0"
typography:
  display:
    fontFamily: "var(--font-jakarta), system-ui, sans-serif"
    fontSize: "clamp(38px, 5.2vw, 96px)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "var(--font-jakarta), system-ui, sans-serif"
    fontSize: "clamp(28px, 4vw, 46px)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "var(--font-jakarta), system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "var(--font-open-sans), system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "var(--font-jakarta), system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.08em"
rounded:
  sm: "0.375rem"
  md: "0.5rem"
  lg: "0.75rem"
  xl: "1rem"
  2xl: "1.5rem"
  full: "9999px"
spacing:
  container-max: "1280px"
  container-padding: "1.5rem"
  header-h: "68px"
  section-padding: "6rem"
  section-padding-lg: "8rem"
components:
  button-cta:
    backgroundColor: "{colors.accent-cta}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "10px"
    padding: "14px 22px"
  button-cta-hover:
    backgroundColor: "{colors.accent-cta-hover}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.white}"
    rounded: "{rounded.md}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.primary-dark}"
  icon-tile:
    backgroundColor: "#e8f6ec"
    textColor: "{colors.green-text}"
    rounded: "14px"
    size: "48px"
---

# Design System: Insero

<!--
Captured from the shipped code on branch chore/impeccable (2026-12-13). Nothing
was changed to write this. src/app/globals.css is the source of truth: if this
file and globals.css ever disagree, globals.css wins and this file is stale.
Where the code uses a value outside the globals tokens it is labelled
"(local)" with its file.
-->

## Overview

**Creative North Star: "Tech Clarity"**

The name comes from the header of `globals.css`: *"Theme: Tech Clarity - Modern, Innovative, Dynamic. A design system that embodies simplification of complexity. Bold typography, clean grids, dynamic animations."* The site takes a confusing purchase (carriers, contracts, copper lines) and lays it out as a few clear pieces on bright white, in forest green with a burnt-orange call to action.

The homepage is the signature surface (Homepage v3, ported from an approved prototype). It opens on a full-bleed hero video with INZO the robot, has pinned scroll scenes (a green line that runs through the page, pillar stack, proposal reveal, a $0.00 receipt), and uses heavy Plus Jakarta Sans headlines where the key phrase in each one turns green (`<em>`, never italic). Inner pages (services, carrier pages, about, learn) use the same tokens with calmer, card-based layouts.

Accessibility is built into the palette. Every reading color has a measured AA-passing partner, and decorative colors are marked "DECORATIVE USE ONLY" in the source.

**Key Characteristics:**
- Bright white and off-white surfaces, dark charcoal-navy ink, forest green as the brand color.
- Burnt orange (`accent-cta`) for the main call to action; the brand tangerine (`accent`) is decoration only.
- Extra-bold geometric display type (Plus Jakarta Sans 700–800) over humanist body text (Open Sans).
- Soft, generous corner rounding (10–28px on cards and buttons).
- Motion on scroll (reveals, pinned scenes, a green line) that switches off under `prefers-reduced-motion`.
- INZO, the green robot mascot, appears in hero footage and illustrations.

## Colors

The palette: forest green leads, charcoal carries the text, burnt orange marks the one action that matters, and six service colors help with wayfinding.

### Primary
- **Forest Green** (#008838, `--color-primary`): the brand color. Links, focus rings, `::selection`, primary buttons, accented words in headlines. It shares its value with `--color-green-text` (#008838), the green for any text under 24px.
- **Deep Forest** (#005C28, `--color-primary-dark`): hover state for primary buttons and links.
- **Leaf** (#1FA855, `--color-primary-light`): homepage focus outline.
- **Bright Green** (#1fa64a, `--color-green-bright`): display text 24px and up, fills, icons, outlines. Never for small text (3.1:1 on white). White text on a green-bright fill only at 19px+ bold (large text, 3.18:1); any smaller label (tabs, badges, pills, buttons) sits on `primary` #008838 instead (white 4.59:1).
- **Mint Wash** (#E6F5EC, `--color-primary-50`) and **Mint** (#C6E8D3, `--color-primary-100`): tinted fills and inline code backgrounds.
- **Forest Night** (#001A0A, `--color-primary-900`): end stop of `.hero-gradient`.

### Secondary
- **Charcoal** (#1a2530, `--color-secondary`): all headings (`h1`–`h6`), nav text.
- **Charcoal Light** (#2D3B47, `--color-secondary-light`) and **Charcoal Dark** (#0D1419, `--color-secondary-dark`).
- **Ink** (#14202c, local: `service-page.css --ink`, hero h1, Why Insero, skip link): the darkest text color used on homepage and service-page surfaces.

### Tertiary (accent)
- **Burnt Orange** (#C95000, `--color-accent-cta`): every primary conversion button fill (header "Let's Connect", the homepage hero and pillar buttons, every lead-form submit, carrier and service-page CTAs). White on it is 4.53:1.
- **Rust** (#9A3412, `--color-accent-cta-hover`): CTA hover.
- **Tangerine** (#F97316, `--color-accent`) and **Amber** (#FFB02C, `--color-accent-light`): decorative only (2.80:1 on white). Used for the 5% glow behind testimonials, the header dropdown's gradient rule. No gradient text anywhere: the old `.text-gradient` / `.text-gradient-warm` classes were removed (F-44).

### Service colors
Six services, in the palette the scene art is painted in. Tokens in `globals.css`: `--color-<service>` and `--color-<service>-text`.
- **Internet** (#1fa64a / text #008838), **Voice** (#d4601a / text #b4520a), **POTS** (#b8692e / text #8f4c1c), **SD-WAN** (#2f5fe0 / text #1d3f9e), **Colocation** (#0e8f86 / text #0b6b65), **Security** (#7a3fe0 / text #5b2bb0).
- The base values are for art accents, icon fills, borders, glows and tints; the `-text` values (≥4.5:1 on white) are for anything a visitor reads, including service names.
- **Service colours never fill buttons; outline only.** A service button is white/transparent with a 1.5px border and text in the service's `-text` colour, so solid orange only ever means the primary CTA.

### Neutral
- **White** (#ffffff, `--color-white`): page background (`body`).
- **Off-White** (#fafcfc, `--color-off-white`): base of `.bg-mesh`.
- **Gray 50–900** (`--color-gray-50` #e2e8ec, `-100` #eef2f4, `-200` #dde4e8, `-300` #b8c4cc, `-400` #8a9aa6, `-500` #5f7282, `-600` #455563, `-700` #2d3b47, `-800` #1a252e, `-900` #0d1419). Body text is `gray-700`; dividers are `gray-200`. Note: `gray-50` is darker than `gray-100` in the current tokens.

### Named Rules
**The Readable Partner Rule.** Every decorative color has a darker partner for text: accent → `accent-cta`, green-bright → `green-text`, each service color → its `-text` variant. If a visitor reads it or clicks it, it takes the partner.

**The One Orange Rule.** Every primary conversion button (anything that submits a lead form or takes the visitor to one) is `accent-cta` with `accent-cta-hover`, with no exceptions: not green, not a service colour. Green is for secondary actions only (text links, outline buttons). Brand tangerine never carries text or a control.

**The Token-First Rule (F-15, WEB 76g, Dec 15, 2026).** In component CSS, a colour, shadow, radius or font size that equals a `globals.css` token is written as that token (`var(--color-white)`, `var(--color-secondary)`, `var(--color-primary)` …), not as a literal. The WEB 76g pass converted 266 exact matches in 16 CSS files with no visual change (pixel-diffed on all 22 pages at 1440, 768 and 390). Where a hex is shared by two tokens, it maps to one: #008838 → `primary`, #1fa64a → `green-bright`, #2d3b47 / #1a252e / #0d1419 → `gray-700` / `-800` / `-900`. Values with no exact token were left as they are (about 1,000 occurrences: px font sizes and radii, which equal the rem tokens only at the default root size, and local colours such as #33475b and #5cf774). Tailwind arbitrary values in TSX were not touched. A new component should use the tokens; a local value is labelled "(local)" here.

## Typography

**Display Font:** Plus Jakarta Sans (self-hosted variable woff2, weights 500–800, `--font-jakarta`, fallback `system-ui, sans-serif`). Geometric and confident; used for headings, nav, buttons, labels.
**Body Font:** Open Sans (self-hosted variable woff2, weights 400–700, `--font-open-sans`, fallback `system-ui, sans-serif`). Humanist and readable; used for paragraphs and long-form content.

**Mono Font:** JetBrains Mono (self-hosted latin woff2, weights 500–700), loaded only by the homepage receipt (`ReceiptSection.tsx`, via `next/font/local`), not in `fonts.ts`. It is not preloaded (`preload: false`): the receipt sits far below the fold, so the font downloads when that CSS is used.

### Hierarchy
- **Display** (800, `clamp(38px, 5.2vw, 96px)`, line-height 1.02, -0.02em, max 8.6em): the homepage hero H1 only, held to four lines.
- **Headline** (700, `clamp(28px, 4vw, 46px)`, 1.2, -0.02em): section H2s on the homepage (local sizes range from `clamp(22px, 3.4vw, 40px)` to `clamp(30px, 4.6vw, 52px)`).
- **Title** (700, 1.5rem / 1.875rem, 1.3): article H3/H2 (`.article-body`).
- **Body** (400, 1rem, line-height 1.7, `gray-700`): site default. The homepage sets 17px / 1.55 under `.hm`; the hero lead is `clamp(16px, 1.3vw, 22px)` / 1.5, weight 500, max 30em.
- **Label / Eyebrow** (700, 12px, 0.08em, uppercase): `.hm-eyebrow`.
- **Type scale tokens:** `--text-xs` 0.75rem, `-sm` 0.875rem, `-base` 1rem, `-lg` 1.125rem, `-xl` 1.25rem, `-2xl` 1.5rem, `-3xl` 1.875rem, `-4xl` 2.25rem, `-5xl` 3rem, `-6xl` 3.75rem, `-7xl` 4.5rem, `-8xl` 6rem.

### Named Rules
**The Green Phrase Rule.** In H1/H2, the key phrase is wrapped in `<em>` and turns green with `font-style: normal`: "Your tech, in *four simple pieces.*" Use `green-text` (#008838) wherever bright green would fall under 3:1, which includes every mint, grey, cream or blue tint. Small green text on a tint (eyebrows, labels, inline links, breadcrumbs) takes `primary-dark` (#005C28), because #008838 only reaches about 4.1–4.4:1 there. The shared overrides are in the "Green Phrase Rule on tints" block of `globals.css`.

## Layout

- **Containers:** `.container-custom` max 1280px (`--container-max`) with 1.5rem side padding (`--container-padding`). The homepage wraps at 1160px with 22px padding (`.hm-wrap`); the Why Insero strip at 1180px; many homepage sections use `6vw` side padding.
- **Header:** fixed, white, `--header-h` 68px, 84px from 761px up. Pinned homepage scenes sit directly under it.
- **Vertical rhythm:** `--section-padding` 6rem, `--section-padding-lg` 8rem; homepage sections use fluid padding such as `clamp(56px, 9vh, 104px)`.
- **Grids:** three-column strips that drop to one column (Why Insero at 860px); card grids on services and carrier pages.
- **Breakpoints (observed, max-width unless noted):** 900px (most common), 600px, 760px, 560px, 700px, 1000px, 1100px (min and max), 420px, 819/820px; header switch at 761px; Tailwind `lg` for the mobile nav.
- **Hero height:** `.min-h-hero` 90vh, 90svh where supported.

## Elevation & Depth

Mostly flat white surfaces, lifted with soft, cool-tinted shadows; green and orange glows are used sparingly.

**Shadow Vocabulary:**
- `--shadow-sm` `0 1px 2px rgba(15, 45, 61, 0.04)`: hairline lift.
- `--shadow-md` `0 4px 12px rgba(15, 45, 61, 0.08)`: buttons, cards at rest.
- `--shadow-lg` `0 8px 24px rgba(15, 45, 61, 0.12)`: button hover.
- `--shadow-xl` `0 16px 48px rgba(15, 45, 61, 0.16)`: `.hover-lift` card hover (with -4px translate).
- `--shadow-glow` `0 0 40px rgba(0, 136, 56, 0.3)` and `--shadow-glow-accent` `0 0 40px rgba(249, 115, 22, 0.3)`: `.glow-primary` / `.glow-accent`.
- Header (local): `0 4px 20px rgba(0,0,0,0.10)`. Header CTA (local): `0 10px 15px -3px rgba(201,80,0,0.25)`.
- Homepage scenes (local): `0 8px 20px rgba(20, 32, 44, 0.08)`, `0 30px 70px rgba(20, 32, 44, 0.14)`, green button glow `0 10px 22px rgba(31, 166, 74, 0.25)`.
- Desktop hero copy sits on frosted glass (white 55%, 6px blur).

## Shapes

- **Radius tokens:** `--radius-sm` 0.375rem, `-md` 0.5rem, `-lg` 0.75rem, `-xl` 1rem, `-2xl` 1.5rem, `-full` 9999px.
- **In use:** Tailwind `rounded-xl` (most common), `rounded-full`, `rounded-2xl`, `rounded-lg`; component CSS mostly 10–28px (18px, 16px, 14px, 12px most frequent), circles at 50%, pills at 99px/999px.
- **Buttons:** 10px. Icon tiles: 14px. Dropdown panels: `rounded-2xl`.
- **Logo:** glass ring icon; the style guide forbids recoloring, outlining, shadowing or flattening it.
- **Background textures:** `.bg-mesh` (four faint radial washes in green, leaf, violet, teal at 4–6%), `.bg-grid-pattern` (60px grid, 3% green), `.section-divider` (1px gray-200 line fading at the ends).

## Components

### Buttons
Solid, rounded, bold display type.
- **CTA (burnt orange):** `accent-cta` fill, white Jakarta 700, 10px radius, 14px 22px (homepage `.hm-btn`, 16px) or 13px 22px at 17px (header). Hover `accent-cta-hover`. Focus: 3px `primary-light` outline, 2px offset.
- **No shared button component.** The old `ui/Button` (and `ui/Card`, and the unused `components/sections/*` set) were deleted as dead code (F-15); buttons are styled where they're used, following the CTA rule above. The `--color-dark` / `--color-dark-muted` references went with `ui/Button`; neither is a token.

### Form fields
One shared style (`.form-field` in `globals.css`) for every input, select and textarea in a lead form (CtaFormSection, /contact, DownloadModal): 1px `gray-500` (#5f7282) border on a white fill (4.98:1, above the 3:1 non-text minimum). No `outline: none`: on `:focus-visible` the border turns `primary` and a 2px solid `primary` outline sits 2px off the field. An invalid field (`aria-invalid="true"`) keeps its red border (#c0362c).

### Navigation
Fixed white bar with a soft shadow. Links are Jakarta 600 at 19px in charcoal (#1A2530) that turn forest green on hover with an underline that grows in. The Services dropdown is a 400px white `rounded-2xl` panel with a green→tangerine→green gradient rule on top; items are `rounded-xl` rows with a 40px icon tile and a `gray-50` hover. On mobile: a 44px menu button, a compact orange CTA (from 390px), and a backdrop-blur overlay.

### Icon tiles
48px square, 14px radius, mint fill (#e8f6ec), green-text Phosphor icon (bold weight, 24px). Used in Why Insero and similar point lists.

### Cards
White, `rounded-xl` to 28px, soft shadow or `gray-200` border; service cards color their icon/badge with the service color. `.hover-lift` raises 4px to `--shadow-xl`.

### Signature components (homepage)
- **Hero:** full-bleed video with INZO; frosted copy panel top-left on desktop; trust row (25+ years in telecom, former carrier owner) and a quiet link to /meet-inzo.
- **Receipt:** a paper receipt listing each service at $0.00, total $0.00, stamped as paid by the carrier.
- **Green line, pillar stack, proposal reveal:** pinned scroll scenes (`usePinProgress`) that respect reduced motion.
- **Carrier band:** continuously scrolling carrier logos (`@keyframes scroll`).

### Motion
`--transition-fast` 150ms ease, `-base` 250ms ease, `-slow` 400ms ease, `-spring` 500ms `cubic-bezier(0.34, 1.56, 0.64, 1)`. Keyframes: `float`, `pulse-glow`, `slide-up`, `slide-in-left`, `scale-in`, `draw-line`, `scroll`. Homepage reveal: 24px rise, 0.7s. Reduced motion turns off animation, transitions and smooth scroll globally.

## Do's and Don'ts

### Do:
- **Do** take every color from the `globals.css` tokens; it's the source of truth.
- **Do** use `accent-cta` (#C95000) for CTA fills and `accent-cta-hover` (#9A3412) for their hover.
- **Do** use `green-text` (#008838) for green text under 24px, and `green-bright` (#1fa64a) only for 24px+ display text, fills, icons and outlines.
- **Do** put white text on `green-bright` only at 19px+ bold; otherwise fill with `primary` (#008838).
- **Do** use the service `-text` variants for any service-colored text.
- **Do** set headings in Plus Jakarta Sans 700–800 in charcoal/ink, with the key phrase in a non-italic green `<em>`.
- **Do** keep a visible focus outline (2px `primary`, or 3px `primary-light` on the homepage) with a 2px offset.
- **Do** honor `prefers-reduced-motion` in every new animation.

### Don't:
- **Don't** use `accent` (#F97316) or `accent-light` (#FFB02C) for text, buttons or anything clickable.
- **Don't** use the base service colors as text, or any service colour as a button fill.
- **Don't** recolor, outline, shadow or flatten the Insero glass logo icon.
- **Don't** bring back `--color-accent-dark` (#C4590C); it was removed because it failed AA.
- **Don't** follow `docs/insero-style-guide_2026.html` where it differs from `globals.css` (it lists Internet as #0891B2, Accent Light #FB923C and Accent Dark #C2410C; the code has moved on).
