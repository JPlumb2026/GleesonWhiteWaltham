# Gleeson Homes Design System

Gleeson Homes is a UK housebuilder (North of England & Midlands) building affordable, quality new homes for first-time buyers and local families. Tagline: **"Right where you belong"**. **Primary use of this system: community-consultation websites** for proposed Gleeson developments (inform residents, explain the process, collect feedback). The sales website (gleesonhomes.co.uk) is the visual reference.

## Sources
Only four uploaded files (no codebase, no Figma):
- `uploads/Gleeson_Homes_idhNnEXFdE_0.png` / `_1.svg` — green wordmark → `assets/logo.*`
- `uploads/Gleeson_Homes_id7WYwaWUl_2.jpeg` — white wordmark on forest (social avatar)
- `uploads/Gleeson_Homes_idapRpShVo_3.jpeg` — tagline banner, Montserrat Bold on forest
Everything else (scales, neutrals, components) is extrapolated from these.

## Content fundamentals
**Consultation tone:** listening, not selling. Lead with "We want to hear from you", explain what is and isn't decided, give dates and process plainly ("Nothing has been decided yet"). Avoid prices, offers and sales CTAs. Primary CTA = "Have your say". Always offer alternative formats and offline routes (freepost, phone, drop-in events).

- Warm, plain, local British English ("favourite", "colour", "£"). Speak to the buyer as **you**; the company is **we**.
- Sentence case everywhere (headlines, buttons): "Right where you belong", "Book a viewing", "Find your home".
- Short, reassuring, benefit-led; affordability is the hero ("Prices from £149,995"). Concrete facts over hype.
- No emoji. No exclamation stacking. Legal notes in small muted text.

## Visual foundations
- **Colour**: Forest `#003B30` (site), mint `#83C7AA`, slate `#5B6770`, mist `#E6EBEA` is the dominant brand surface; Gleeson Green `#49A942` (logo) is the accent. White and warm stone neutrals. White text on green fails contrast — put forest text on green, or use Green 700 `#2D7528` for green text on white.
- **Type**: Montserrat — self-hosted variable TTF (`assets/fonts/`, OFL) (tagline face) for display + body; bold 700 headings with slight negative tracking; 16px body, 1.6 line-height. The wordmark is a logo, never typeset.
- **Backgrounds**: flat solid forest blocks or white/stone; full-bleed photography of homes. No gradients, patterns or textures. Photography: warm, daylight, real homes & families.
- **Shape**: rectangular 4px-radius buttons; square-cornered photo/content blocks; 12px nav dropdowns; 8px cards/inputs; circular accordion icons.
- **Elevation**: soft forest-tinted shadows (`--shadow-sm/md/lg`); default cards use a hairline stone border instead.
- **States**: hover darkens (forest→700, green→600) or tints soft green; press scales to .98; focus = 3px translucent green ring. Cards lift 2px on hover.
- **Motion**: quick, calm — 120–320ms, `cubic-bezier(.2,0,0,1)`, fades/lifts only, no bounce.
- **Transparency**: only the forest scrim behind dialogs (55%). No blur.
- **Layout**: 1240px container, 24px gutter, 4px spacing scale.

## Iconography
**Pledge illustrations** (`assets/pledges/`): official artwork — thin mint line icons inside a forest outline circle, title + copy baked in. Use as whole images. This is the brand's own icon style: mint (#83C7AA) ~2px strokes, rounded joins, forest circle frame.

**Energy icons** (`assets/icons/energy-savings|epc|carbon.png`): official mint line houses (savings, EPC A/B, leaf), transparent, cut from the website stat block — circle is drawn by `StatCircle`.

No general UI icon set was supplied. **Substitution: Lucide** (outline, rounded joins) via CDN (`lucide-static@0.460.0`), wrapped by the `Icon` component (mask, inherits currentColor). No emoji or unicode icons.

## Components
`components/` — namespace `window.GleesonHomesDesignSystem_ad0648`
- core: Button, IconButton, Badge, Tag, Card, Icon
- forms: Input, Select, Checkbox, Radio, Switch
- navigation: Tabs (underline/pill/segment), Accordion, NavMenu
- feedback: Dialog, Toast, Tooltip
- property: DevelopmentCard
- content: MediaSplit (bleed image/text band), StatCircle (circle-icon key figure) — from the gleesonhomes.co.uk energy-efficiency page; copy context in `docs/content-energy.md`; community pledge text + icon placements in `docs/content-pledges.md`

Intentional additions (no source inventory existed — standard set authored): Icon (Lucide wrapper), DevelopmentCard (core housebuilder listing pattern).

## Index
- `styles.css` → `tokens/` (fonts, colors, typography, spacing, base)
- `guidelines/` — foundation specimen cards
- `assets/` — logo.svg/png, logo-white.svg, logo-forest.svg, social artwork
- `components/` — see above
- `SKILL.md`, `thumbnail.html`
- `ui_kits/consultation/` — **community consultation site template (primary)**
- `ui_kits/website/` — homepage, community engagement, development page recreation (visual reference)
- `assets/photos/` — site-manager.webp, ecologist-meadow.webp (originals); others cropped from screenshots
- `assets/pledges/` — six community-pledge artworks; `assets/pledges/icons/` — the icons alone (transparent PNG)

## Website observations (applied)
- Colours: forest #003B30 (header, sections, footer), mint #83C7AA (accent headings on forest, breadcrumb bar, "Register your interest" panel), slate #5B6770 ("My Gleeson" panel), pale grey #E6EBEA (inactive tabs, pledge section bg), green #49A942 (active search tab, CTA).
- Buttons: rectangular with ~4px radius (NOT pill), bold white Montserrat. Forest default, green CTA; disabled = pale green or grey.
- Headings: forest, regular/medium weight centred intros; mint semibold headings on forest; huge white+mint bold headline on a translucent forest band over photography.
- Accordion: hairline dividers, bold white titles, "+" turns into white-circle "×" when open.
- Nav dropdown: white panel, 12px radius, soft shadow, centred items with hairline separators; active top-level item in mint.
- Layout: 50/50 image/text splits, full-bleed photos, outline-icon pledge cards (thin border, square corners), footer = forest link columns + mint/slate panels with square arrow buttons.
