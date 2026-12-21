# Consultation site UI kit
Template for Gleeson community-consultation microsites (one per proposed development). Built on the gleesonhomes.co.uk visual language.
Standard pages (separate HTML files, shared header/footer): index.html (Home — hero with site name + strapline · welcome statement · About this consultation + Have your say panel · About Gleeson with community pledge) · the-site.html (about the site + key facts + Leaflet boundary map, set `window.CONSULT_SITE_BOUNDARY` · A sustainable location (what's around the site cards) · Planning context with housing-need / land-supply figures and Local Plan link · View our proposals CTA) · our-proposals.html (vision lede · "Our proposals include" list · interactive masterplan map — set `window.CONSULT_MASTERPLAN = { url, bounds }` for the plan overlay · themed MediaSplits: housing, transport, landscape/BNG/SuDS, sustainability + StatCircles, infrastructure/S106) · faqs.html · contact.html (contact details + message form) · have-your-say.html (placeholder box for the per-project feedback-form iframe). Each sets `window.CONSULT_PAGE`; `ConsultApp.jsx` renders the matching page.
All site names, dates, numbers and contact details are SAMPLE content — replace per consultation.
Files: `ConsultSections.jsx`, `ConsultFeedback.jsx`, `ConsultPages.jsx`, `ConsultProposals.jsx`, `ConsultHome.jsx`, `ConsultSitePage.jsx`, `ConsultApp.jsx`, one `.html` per page.

Map tiles: the default Esri World Street Map tiles are for preview only — production sites need a licensed/keyed tile source, set via `window.CONSULT_MAP_TILES = { road: { url, attribution }, satellite: { url, attribution } }` (map/satellite switcher) or a single `{ url, attribution }` for one layer.

Documents: consultation documents are not normally published on the site. `ConsultDocs` remains available but is not used on any page.

Optional: `ConsultExhibition` (ConsultHome.jsx) — public exhibition date/time/venue band. Not in the default template; add to Home after `ConsultAbout` when a project has an event.

Placeholders: [square-bracketed] text (policy refs, council name, housing figures) must be replaced per project.
