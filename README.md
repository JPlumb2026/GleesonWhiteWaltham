# Land east of Waltham Road — public consultation site

Next.js 15 (App Router) + TypeScript, deployed on Vercel. Built on the Gleeson Homes design system in `design-system/` (source of truth: tokens, components, UI kits, build plan in `design-system/docs/BUILD_PLAN.md`).

## Develop
```
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (what Vercel runs)
npm run typecheck
```
`design-system/assets` is copied to `public/assets` before `dev` and `build` (`scripts/copy-assets.mjs`); don't edit `public/assets` directly.

## Branches and environments
- **`production`** — what the public domain serves (Vercel → Settings → Environments → Production → Branch Tracking). Only changes when something is merged into it.
- **`claude/kind-johnson-fjap9y`** — development. Every push makes a private **Preview** deployment (protected by Vercel Authentication), never touching the live domain.

## Holding page → full site
`NEXT_PUBLIC_SITE_MODE` controls what a build shows:
- not set (Production today) — **holding mode**: only the holding page (`components/consult/Holding.tsx`) at `/`, every other URL redirects to it (`middleware.ts`), header/footer have no links.
- `live` (set for Preview) — the full site.

Go-live (date to be confirmed): merge the development branch into `production`, add `NEXT_PUBLIC_SITE_MODE` = `live` for Production, redeploy. To roll back to the holding page, remove the Production variable and redeploy. Locally: `NEXT_PUBLIC_SITE_MODE=live npm run dev`.

## Where things live
- `content/site.config.ts` — per-development details (name, council, contact, exhibition, consultation dates, map pin). A `null` value is unconfirmed and shows as a placeholder; the helpers in `components/consult/Sections.tsx` (`<Council />`, `<EmailLink />`, `<OpensAt />`, `<ClosesAt />`, `<ClosingDate />`…) render either the value or the placeholder.
- `content/nav.ts` — main navigation.
- `app/` — routes, mirroring the boards: `/` (who we are, about the consultation, where is the site), `/why` (`#why-this-site`, `#why-we-are-proposing-this`, `#why-new-homes`), `/the-proposals` (one flowing page: `#masterplan`, `#getting-around`, `#landscape-nature-heritage`, `#flooding-drainage-services`, `#homes`), `/have-your-say` (feedback while open, thank-you once `closesAt` has passed), `/faqs-and-contact`, `/privacy`, `/cookies`.
- Content source: the exhibition boards handoff takes priority over the website copy where they differ.
- `public/consultation/` — Gleeson Land logo (white). Add the plans, hero aerial and team logo strip here from the boards handoff, and swap each `<ImagePlaceholder>` for `<PlanFigure>` (`components/consult/Plan.tsx`).
- `components/ds/` — design-system components ported to TSX.
- `components/consult/` — header, footer, sections, holding page, consent-gated Google map.

## Placeholders
Anything [bracketed] in the website copy is built with `<Tbc>`, `<TbcNote>`, `<ImagePlaceholder>` or `tbcText()` (`components/Tbc.tsx`). On previews these render in yellow, with a staging banner. **A production build of the full site fails while any remain**, so the live domain keeps the previous deployment until every placeholder is resolved. Find them with `grep -rn "Tbc\|ImagePlaceholder\|tbcText" app components`.

The holding page is **not** guarded: it is what Production serves in holding mode, so check it has no placeholders before merging into `production`.

## Before go-live
- Fill in `content/site.config.ts` and resolve every placeholder (the production build of the full site enforces this).
- Plan keys can be rendered from a legend JSON file with `components/consult/PlanKey.tsx`.
