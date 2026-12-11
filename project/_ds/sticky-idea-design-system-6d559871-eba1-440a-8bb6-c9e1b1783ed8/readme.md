# Sticky Idea Design System

Sticky Idea is an AI-powered integrated marketing agency based in Tamil Nadu, India. It sells
one thing: an integrated team that covers brand, content, digital, performance, PR and
traditional media under one roof, with AI-driven insight layered on top. Its strapline is
*"Making Brands Unforgettable. AI-Powered. Creativity-Led. Results-Driven."*

The whole identity is built on one metaphor — **the sticky note pinned to a cork board**.
Warm paper background, near-black ink, one saturated yellow, and nothing sitting perfectly
square.

## Sources

Everything here was derived from the five hand-written HTML pages the user supplied
(also archived as `sticky-idea-website.zip`):

- `uploads/sticky ideas website/sticky-idea-home.html` → `sources/sticky-idea-home.html`
- `…-services.html`, `…-portfolio.html`, `…-about.html`, `…-contact.html` → `sources/`

No Figma file, brand book, logo file, photography, or icon set was provided. All values in
`tokens/` are copied verbatim from those pages' CSS — nothing was rounded or invented.

## Content fundamentals

- **Voice:** first-person plural, addressed to "you"/"your brand". Confident, plain, never
  jargon-heavy. *"We measure success by your growth, not just deliverables."*
- **Headlines** are one sentence and end in a full stop: *"Everything a brand needs, under one
  roof."*, *"Brands we've helped stick."*, *"Tell us about your idea."* Sentence case, never
  title case, except sticky-note words which are ALL CAPS single words (MAKE / YOUR / BRAND /
  STICK.).
- **Eyebrows** are 2–4 words, sentence case in the source, uppercased by CSS: "What we do",
  "Why choose us", "Portfolio 2026", "About us", "Let's build your brand".
- **Handwritten asides** are lowercase, often wrapped in em dashes: *"— an idea worth pinning
  up —"*, *"pinned up in the studio —"*, *"our vision"*, *"we have more designs to showcase."*
- **Body copy** is 2–4 sentence paragraphs; British-leaning spelling ("optimise", "analyse",
  "recognised").
- **CTAs** are verb-first and short: "Start a project", "See our work", "Let's talk", "Book a
  consultation", "Get in touch", "Send message".
- **Placeholders are deliberate** on the contact page — `[ add phone number ]` — and are kept
  in the UI kit. Replace them with real details, don't invent any.
- **No emoji anywhere.** The one non-alphabetic glyph in the source is the `☰` hamburger.
- Sticky-note pun is used sparingly (stick / pinned / board) — roughly once per page, never
  twice in the same block.

## Visual foundations

**Colour.** Warm paper `#F2F0E8` page, warm near-black `#1A1712` ink, sticky-note yellow
`#FFD400`, and `#C9A900` for note folds, handwriting and link hover. Cork board `#E4E0D2` for
panels; pure white `#FFFFFF` only for "paper" notes and cards. Text steps down through
`#4A4640` (body), `#6B6455` (muted) and `#8A8370` (eyebrows/fine print). No other hues exist —
there are no semantic success/error colours in the source, so none were invented. At most two
background colours appear per page (paper + board), plus the single ink CTA band.

**Type.** Three families, strictly divided by job: **Space Grotesk** for everything structural
(700 for headings/notes/buttons, 500 for nav and pin titles, 400 for body); **Caveat** for
handwritten asides only; **JetBrains Mono** for eyebrows, group headings, deliverable chips and
the footer strapline. Display sizes are fluid `clamp()` values; UI sizes are fixed
(17/16/15/14/13.5/13/12/11.5). Line-height runs 1 on note words, 1.15–1.3 on headings,
1.7–1.8 on body. Letter-spacing is only used on mono (.1em eyebrows, .08em group headings).

**Layout.** One 1180px column, 40px gutters (20px below 700px). Sections are 60px tall on the
home page, 50px on About, 36px on Services, 30px on Portfolio. Grids: 4-up service board,
3-up service groups, 2-up portfolio/vision-mission, 1.1fr/0.9fr contact split. Long-form copy
is capped at 720px, hero leads at 600px, CTA copy at 480px. The header is the only fixed
element: `position: sticky` with 92%-opaque paper and a 6px backdrop blur.

**Paper physics.** This is the system's signature. Nothing is square: notes tilt −4° to +3°,
pins ±0.8–1.8° in a repeating sequence, cards ±0.8–1.5°. Shadows are soft and warm-neutral,
in five sizes — note `0 8px 16px /.14`, white note `/.10`, pin `0 4px 10px /.08`, card
`0 6px 16px /.06`, frame `0 10px 24px /.06`. Yellow notes carry a 16px folded triangle in
`#C9A900`; white notes fold to `#CFCBBC`. Radii are deliberately mixed: 2px on pinned paper,
4px buttons/chips, 6px inputs, 8px icon tiles, 12px cards/boards, 16px CTA band.

**Backgrounds & imagery.** Flat colour only — no gradients, no textures, no patterns, no
photography in the source. Where imagery would go (portfolio cases) the site uses a yellow
numbered square. If you add photography, keep it warm-toned; do not introduce gradients.

**Motion & states.** Almost none: `scroll-behavior: smooth` and hover feedback. Buttons fade
to 85% opacity on hover; nav links shift to `#C9A900`. There are no transitions, no entrance
animations, no press states in the source — keep new motion at this level (a fade or a small
opacity change), never bounces or slides.

**Borders & transparency.** Hairlines only: `rgba(26,23,18,0.1)` for rules between list rows
and above the footer, `0.08` under the header, `0.15` on input borders. The outline button is
the only 2px border. Transparency and blur appear exactly once — the sticky header scrim.

## Iconography

There is no icon set. The brand deliberately uses **letters in yellow tiles** instead of icons
(`P`, `E`, `W`, `L`, `IG` in 38px rounded squares on the contact page; `01`–`04` in 56px
squares on portfolio cards) and a single unicode `☰` for the mobile menu. No emoji, no SVG
icons, no icon font. **Keep it that way** — if a project genuinely needs icons, ask the user
before introducing a set, and flag it as an addition.

## Logo

**No logo file was supplied.** The site's lockup is plain type — "Sticky Idea" in Space Grotesk
700 at 20px, preceded by a 10px yellow square rotated 20° with a small drop shadow. The
`Logo` component reproduces exactly that. Do not draw or approximate a mark.

## Index

- `styles.css` — the single stylesheet consumers link; imports everything below.
- `tokens/` — `fonts.css`, `colors.css`, `typography.css`, `spacing.css`, `effects.css`, `base.css`.
- `guidelines/` — 17 foundation specimen cards (Colors, Type, Spacing, Brand).
- `components/`
  - `brand/` — `Logo`, `StickyNote`, `Eyebrow`, `HandNote`, `GroupHeading`
  - `core/` — `Button`, `Card`, `Board`, `Pin`, `Chip`, `CtaBand`, `BrandCard`, `CorkFrame`, `FeatureList`, `InfoRow`
  - `forms/` — `Field`, `TextInput`, `TextArea`
  - `layout/` — `Container`, `Section`, `PageHero`
  - `navigation/` — `SiteHeader`, `SiteFooter`
- `ui_kits/website/` — click-through recreation of the five-page marketing site.
- `sources/` — the original supplied HTML pages.
- `SKILL.md` — Agent-Skills entry point.

### Intentional additions

The source is a website, not a component library, so components were extracted from repeated
markup rather than a defined inventory. Two are groupings rather than 1:1 lifts:

- `Field` — wraps the source's bare `label` + `input` pairing so the two always travel together.
- `Container` / `Section` — the `.wrap` and `section` rules, promoted to components.

Nothing else was added: there are no toasts, modals, tabs, avatars, selects, checkboxes or
switches in the source, so none exist here.

### Known gaps / substitutions

- **Fonts load from the Google Fonts CDN** (`tokens/fonts.css`). No font binaries were
  supplied. Drop `.woff2` files into `assets/fonts/` and swap in `@font-face` rules if you need
  offline or self-hosted use.
- No logo, photography, illustration or icon assets exist to copy — `assets/` is therefore
  empty and the kit uses the source's own type-and-square stand-ins.
- The source defines no mobile-menu open state beyond `display:flex`, no focus rings, and no
  disabled states; those are genuinely undefined by the brand.
