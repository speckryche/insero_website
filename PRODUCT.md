# Product

<!-- impeccable:product-schema 1 -->

<!--
Sourced from the repo only (site copy in src/, src/data/, src/config/company.ts,
src/components/services/services-data.ts, docs/). The Insero knowledge base
(~/Dev/insero_knowledge_base) was not on disk when this was written, so nothing
here has been checked against it. Anything inferred instead of read from copy is
marked [GUESS].
-->

## Platform

web

## Users

- **Primary:** owners, operators and IT leads at US businesses who need to buy or replace business technology (internet, voice, POTS replacement, SD-WAN/redundancy, colocation, security) and don't have time to research carriers. Approved testimonials come from an owner (Retail Profit Systems), a VP & CTO (Coming Attractions Theatres, four states) and an SVP at a partner MSP (Kelley Create).
- **Multi-location businesses** that need quotes and coordinated rollouts across sites (theater chain POTS migration; the "multi-location quotes" article).
- **Partner companies** (MSPs and resellers) whose sales teams send their clients' connectivity and voice deals to Insero (Kelley Create: "over 100 sales reps … they all go to Insero"). The password-gated `/partners/ecential` page serves one partner.
- The job: find out what's available at their address, compare options side by side, pick one, and have someone else coordinate the switch. [GUESS: the typical buyer is a small-to-mid-sized business; the copy says "businesses nationwide" and never names a size.]

## Product Purpose

Insero is an independent technology advisor. It compares the carriers and providers available at a business's address for each service, recommends what fits, negotiates the pricing, helps with the contract and coordinates the move to the new service. After the sale it stays involved: it escalates problems with the provider and re-shops before renewal.

Success for the visitor: the right service at a price no higher than going direct, without doing the legwork. Success for the site: the visitor asks for options (contact form, intake form, phone 844-252-3185, sales@insero.cloud). [GUESS: the contact and intake forms are the primary conversion goal; inferred from CtaFormSection, home-intake and the contact page.]

## Positioning

- **Independent, not a carrier.** No quota with any single carrier. "A carrier rep sells one network. We compare all of them, and we'll tell you when the cheapest option isn't the right one."
- **The carriers pay Insero, never the client.** Carriers pay a commission when the client signs, the same one they'd pay their own sales rep. The client's price is never higher than going direct, and often lower thanks to better pricing and promos. Cost to the client: $0.
- **Built by people who've run a phone company.** The founder spent 25+ years in telecom and ran a carrier (a CLEC in the Pacific Northwest) for 20 of them before selling it to Hunter Communications in 2023. That carrier-side knowledge (what carriers will and won't do, where the contract gotchas hide, how installs really go) now works for the customer.
- **Reach:** direct agent agreements with regional providers plus national partners that reach 100+ carriers and providers across the US.
- **A team, not one person.** Engineers and specialists (including the carriers' own experts) come in when a project needs them. Copy speaks as "we". ("You get a team that answers the phone" is retired, Dec 13, 2026: after the sale the carrier supports the customer and we step in to escalate. See knowledge base CONFLICTS.md R13.)

## Operating Context

- Visitors usually arrive with a specific need: a copper/POTS line being retired, a phone system that must integrate with a CRM, a contract renewal, a new location, a backup line. The site meets that with one page per service and interactive tools (bandwidth calculator, POTS cost estimator, address check, rack builder, traffic and layer demos).
- Carrier-specific pages (Nextiva, RingCentral, Zoom) carry pricing, stats and platform claims from `src/data/*` with their own verification dates.
- The Learn section (`content/articles/*.mdx`, `/guides`, `/resources`) is buyer education: internet buyer's guide, fiber vs cable, do you need SD-WAN, UCaaS explained, how a telecom broker works, POTS replacement options, plus downloadable PDFs (POTS field guide, POTS line inventory checklist).
- Sold nationally, based in Medford, OR, no public office.

## Capabilities and Constraints

- **Services (six):** Business Internet, Business Voice, POTS Replacement, SD-WAN & Redundancy, Colocation & Data Center, Business Security. The homepage frames "four simple pieces" (internet, voice, backup, security). [GUESS: four on the homepage vs six on /services is intentional grouping, not drift.]
- **Stack (existing):** Next.js 16 App Router, React 19, Tailwind CSS v4, framer-motion, MDX articles, Supabase (leads), Resend (email), self-hosted fonts via `next/font/local`.
- **Internal-only routes:** `/style-guide`, `/icon-preview`, `/demo` return 404 in production. `docs/` is never served.
- **Terminology:** "carriers and providers"; "technology sourcing"; "independent technology advisor". Older metadata still says "telecom broker" / "connectivity consultant" for search.
- **Approved copy:** some strings are marked approved and kept verbatim (e.g. the Why Insero points). Testimonials publish only with `approved: true`.
- **Undecided:** whether the root-layout metadata ("Telecom Broker & Connectivity Consultant") should move to the homepage's "Independent Technology Sourcing" positioning. [GUESS: not decided; the two coexist today.]

## Brand Commitments

- **Name:** Insero (legal name "Insero, LLC", always with the comma).
- **Mascot:** INZO, a green robot with a glass dome head, wrench hands and treads. He was SMZN from 2003 (named after the founder's dog, Sampson) and came back as INZO. He's in the hero video and on `/meet-inzo`. INZO never sources, negotiates or picks anything; people do that.
- **Voice:** plain, direct, a little wry, second person ("We chase the carriers."). No pressure selling: "If now isn't the right time, we'll say so." Answers the money question openly ("The question everyone asks").
- **Hard rules:**
  - Never present Insero as a carrier.
  - Never suggest the client pays Insero; the carriers pay.
  - Never name any technology services distributor (TSD) or master agent in copy.
  - Never make Insero read as a one-man show: use "we" and "our team", and say the founder leads a team.
  - Never say Insero sells or that clients 'buy' from us; we 'source'. Exception: 'Buyer's Guide' titles (SEO).
- **Logos:** `public/insero-logo-dark-with-tagline-retina.*`, `public/insero-logo-light-with-tagline-retina.webp`.

## Evidence on Hand

- **Testimonials (approved):** Scott Anderson (SVP, Kelley Create, partner company), Tom Pepple (Owner, Retail Profit Systems), James Sandberg (VP & CTO, Coming Attractions Theatres). Headshots and logos in `public/images/testimonials/`. A fourth entry is a placeholder (`approved: false`) and must never ship.
- **Founder history:** company started 1996 (as GCW); infoStructure CLEC (acquired 2003 by Speck and his business partner, not by GCW); Rio Communications acquisition; sold to Hunter Communications in 2023 (`/about`, `/meet-inzo`).
- **Figures:** 25+ years in telecom, 100+ carriers and providers (a deliberate floor, `src/data/carrier-access.ts`), $0 cost to the client.
- **Collateral:** `src/assets/collateral/*.pdf`, `docs/collateral/`.
- **Absent, do not invent:** client counts, savings percentages, case-study numbers, certifications, awards, press.

## Product Principles

1. **Say who pays.** Every surface that mentions price makes it clear the carriers pay and the client's price doesn't go up.
2. **Independence over inventory.** Recommend what fits, including when the cheapest option isn't the right one; never push one carrier.
3. **Carrier-side experience, used for the customer.** Lead with the inside knowledge of having run a carrier, delivered by a team.
4. **Do the legwork for them.** Research, quotes side by side, contract help, rollout coordination, re-shopping at renewal.
5. **Only real proof.** Approved testimonials and checkable figures only; floors ("100+") over precise claims nobody can verify.

## Accessibility & Inclusion

The codebase targets WCAG AA contrast: text colors are derived to clear 4.5:1 (`--color-accent-cta`, `--color-green-text`, the service `-text` variants). It also respects `prefers-reduced-motion` and has a skip link and visible `:focus-visible` outlines. [GUESS: WCAG 2.x AA is the target standard; the code comments measure against AA but no standard is formally declared.]
