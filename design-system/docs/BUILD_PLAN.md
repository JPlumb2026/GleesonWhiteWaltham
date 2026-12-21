# Gleeson Consultation Site — Build Plan

A reusable Next.js site, copied once per proposed development, for public community consultation. Hosted on Vercel. Visual language: this design system (`styles.css`, `components/`, `ui_kits/consultation/`).

## Decisions
- **Model:** one GitHub template repo → "Use this template" per development → one Vercel project + **its own domain** each (e.g. `sutterton-consultation.co.uk`).
- **Who runs it:** the consultation is conducted by **Development Communications Limited (DevComms)** as **Data Processor** on behalf of **Gleeson Homes, the Data Controller**. Site footer, privacy notice and form consent text must say this.
- **Stack:** Next.js 15 (App Router) + TypeScript; plain CSS using the design-system tokens (`styles.css` imported in `app/layout.tsx`). Components ported from `components/**/*.jsx` to `.tsx` (same props as the `.d.ts` files).
- **Content (my pick):** everything per-development lives in `content/` — `site.config.ts` (name, address, domain, dates, contact, status, `dataController: "Gleeson Homes"`, `dataProcessor: "Development Communications Limited (DevComms)"`) + MDX files for proposals, FAQs, news. A developer edits these; a CMS can be added later without changing pages.
- **Feedback (my pick):** Supabase (Postgres, UK/EU region) via a Next.js Server Action → row insert + email alert to the consultation team via Resend. Staff export CSV from Supabase. Row-level security: insert-only from the site, no public reads.
- **Map:** Leaflet + OpenStreetMap tiles (no API key) with the site boundary as `content/site-boundary.geojson`; markers for event venues/key features. Static masterplan image option kept in config.
- **Analytics:** Vercel Web Analytics (cookieless) only.
- **Spam:** Cloudflare Turnstile + honeypot field + per-IP rate limit (Vercel KV/Upstash).

## Pages (App Router)
| Route | Content | DS reference |
|---|---|---|
| `/` | Hero + status badge, intro, key facts, timeline, latest news, CTA | `ConsultHero`, `ConsultFacts`, `ConsultTimeline` |
| `/proposals` | Proposals overview (MDX), interactive map, masterplan, pledge icons | `ConsultIntro`, `ConsultPledge` |
| `/have-your-say` | Feedback form → thank-you state | `ConsultFeedback` |
| `/timeline` | Full process timeline | `ConsultTimeline` |
| `/news`, `/news/[slug]` | Updates (MDX, dated) | new — Card + type scale |
| `/faqs` | Accordion | `Accordion` (`size="lg"`) |
| `/privacy`, `/cookies`, `/accessibility` | Legal (templated from config) | — |
Global: `ConsultHeader` (sticky), `ConsultFooter` (contact + alternative formats), cookie banner.

After close date (`site.config.ts → closesAt`): form swaps to "Consultation closed" message automatically; optional results summary MDX.

## Compliance
- **WCAG 2.2 AA:** semantic landmarks, skip link, visible focus ring (`--focus-ring`), 4.5:1 contrast (note: mint `#83C7AA` text only on forest, never on white), labelled form fields + error summary, map has a text alternative (address + list of features), reduced-motion respected. Test: axe + Lighthouse in CI, keyboard pass.
- **Cookie banner:** only needed for non-essential items (map tiles set none; Turnstile is essential). Implement a simple consent banner that gates any future embeds (YouTube etc.).
- **UK GDPR:** privacy notice from config (Data Controller = Gleeson Homes; Data Processor = Development Communications Limited (DevComms), which operates the site, Supabase and Resend accounts; DPA in place between them; lawful basis = legitimate interest/public task, retention e.g. 24 months after planning decision), collect minimum fields (name optional, postcode, comments, consent to updates separate & unticked). Supabase in EU/UK region. Deletion request route via email.

## Repo structure
```
app/            routes above + actions/feedback.ts
components/     ported DS components (Button, Accordion, Input, Radio, Checkbox, Badge, Toast, NavMenu, Icon) + consult/* sections
content/        site.config.ts, proposals.mdx, faqs.mdx, news/*.mdx, site-boundary.geojson, images/
design-system/  this folder, unchanged (source of truth)
lib/            supabase.ts, resend.ts, turnstile.ts, rateLimit.ts
public/         logo, pledge icons, photos, fonts
```

## Environment variables (Vercel)
`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, `FEEDBACK_ALERT_EMAIL`, `TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`.

## Build phases (Claude Code prompts)
1. **Scaffold** — `create-next-app`, import `design-system/styles.css`, self-host Montserrat, port components to TSX, layout + header/footer.
2. **Content model** — `site.config.ts` schema (zod), MDX pipeline, sample Sutterton content.
3. **Pages** — home, proposals, timeline, FAQs, news, legal.
4. **Map** — Leaflet client component, GeoJSON boundary, markers, text alternative.
5. **Feedback** — form, Server Action, Supabase table + RLS, Resend alert, Turnstile, rate limit, closed state.
6. **Compliance** — cookie banner, privacy/accessibility pages, axe/Lighthouse CI.
7. **Template-ise** — README "New consultation checklist", mark repo as GitHub template.
8. **Deploy** — Vercel project, env vars, custom domain, preview → production.

## Per-development checklist
1. Use template → new repo. 2. Edit `content/site.config.ts` + MDX + boundary GeoJSON + photos. 3. Create Supabase table (SQL in `/supabase/schema.sql`). 4. Register the development's domain, new Vercel project, env vars, attach domain. 5. Accessibility check + sign-off. 6. After close: export CSV, set results summary.

## Open items
- Real photography, masterplan images and boundary files per site.
