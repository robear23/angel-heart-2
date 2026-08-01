# La Tatuajería — Design Identity

> **Source:** https://latatuajeria.com/
> **Extracted:** 2026-07-30
> **Aesthetic:** Bold (brutalist editorial)
> **Platform:** WordPress + Neve (child theme) + Elementor Pro
> **Award:** Awwwards Honorable Mention — 14 Mar 2025, community avg ≈ 8.26/10. Studio: Dominiozero.

---

## Screenshot

`screenshot.jpg` — above-the-fold capture, 1280×1066, via thum.io.
Saved as JPEG (not PNG) because the target volume had <5 MB free at extraction time.

---

## Brand Personality

Pure black, one violent red, and type at a scale that refuses to be polite. This is the loudest of
the three references and the most confident. The homepage is a black void in which a 150px
**BDO Grotesk** wordmark ("TATTOO STUDIO") is set so tight it nearly collides with itself, and a
blood-red script — **Great Warrior**, an italic display face — is *overlapped* across it. That
deliberate collision of two unrelated typefaces at two unrelated scales is the whole identity in
one gesture.

Everything else is deliberately utilitarian: addresses and micro-labels are set in **Overpass Mono**
at 12–14px with wide tracking, giving the page an archival, document-like counterweight to the
display drama. Navigation is reduced to a single word — "MENU" — that opens a fullscreen overlay.

Colour discipline is absolute: black `#000000` ground, white type, and `#F70806` red used *only*
for the script logotype and hover states. There is no third colour.

**Why it matters for Angel Heart:** this is the reference for confidence and typographic
scale — how to make a small studio feel like a cultural institution. Steal the type contrast, not
the coldness.

---

## Color System

### Core Palette

| Token | Hex | RGB | HSL | Semantic Role |
|-------|-----|-----|-----|---------------|
| `--color-primary` | #F70806 | rgb(247,8,6) | hsl(0.3,95.4%,49.6%) | Blood red — script logotype, hover, links |
| `--color-primary-dark` | #C40604 | rgb(196,6,4) | hsl(0.6,96%,39.2%) | Hover / pressed (inferred, −20% L) |
| `--color-primary-light` | #FF4A48 | rgb(255,74,72) | hsl(0.7,100%,64.1%) | Focus rings, tinted states (inferred) |
| `--color-secondary` | #FFFFFF | rgb(255,255,255) | hsl(0,0%,100%) | Display type on black — carries most of the layout |
| `--color-accent` | #FFBC7D | rgb(255,188,125) | hsl(29.1,100%,74.5%) | Page-transition wipe colour (extracted) |

### Neutral Scale

| Token | Hex | Use | Source |
|-------|-----|-----|--------|
| `--color-neutral-50` | #F8F8F8 | Light-section background (`nvlightbg`) | extracted |
| `--color-neutral-100` | #EDEDED | Card / panel background | inferred |
| `--color-neutral-200` | #D4D4D4 | Dividers, borders | inferred |
| `--color-neutral-300` | #A9A9A9 | Disabled borders | inferred |
| `--color-neutral-400` | #69727D | Placeholder text | extracted |
| `--color-neutral-500` | #54595F | Muted / secondary text (Elementor `secondary`) | extracted |
| `--color-neutral-600` | #3A3D42 | Body text | inferred |
| `--color-neutral-700` | #2C2C2C | Strong body text (`nvtextcolor`) | extracted |
| `--color-neutral-800` | #1F2124 | Heading text | extracted |
| `--color-neutral-900` | #0D1821 | Deep ink (`nvdarkbg`) — a *blue*-black | extracted |

Note `--color-neutral-900` is `#0D1821`, a slightly blue-shifted black. The **page** background,
however, is true `#000000` — the two are used for different purposes.

### Semantic Colors

All four extracted (Bootstrap-derived, present in the compiled CSS).

| Token | Hex | Use |
|-------|-----|-----|
| `--color-success` | #5CB85C | Success states, form confirmation |
| `--color-warning` | #F0AD4E | Warnings, caution |
| `--color-error` | #D9534F | Errors, destructive actions |
| `--color-info` | #5BC0DE | Informational messages |

Additional brand-adjacent extras present in the theme: `#77B978` (green), `#F37262` (salmon),
`#61CE70` (Elementor default accent — unused in the visible design).

### Surface Colors

| Token | Hex | Use |
|-------|-----|-----|
| `--color-surface` | #000000 | Page background (`nvsitebg`) — true black |
| `--color-surface-raised` | #0D1821 | Cards, panels — blue-black |
| `--color-surface-light` | #F8F8F8 | Inverted light sections |
| `--color-surface-overlay` | #000000 | Fullscreen MENU overlay |

### Usage Rules

- **Red is never a fill.** `#F70806` appears as display type and hover state only. The moment it
  becomes a button background, the identity collapses into generic "edgy tattoo shop".
- Black is the ground, white is the content, red is the signature. **No fourth colour** in the
  visible design — the greens and salmons in the CSS are framework leftovers, not brand.
- The blue-black `#0D1821` is for raised surfaces only; page background stays `#000000` so the
  raised panels read as *slightly lifted* rather than tinted.
- Light sections (`#F8F8F8`) are rare and used as a hard cut, never a gradient.

---

## Typography

Three faces, three jobs, zero overlap. This is the site's core asset.

### Font Stack

| Role | Family | Weights | Import |
|------|--------|---------|--------|
| Display / Headings | **BDO Grotesk** (Medium) | 500 | Self-hosted (Blaze Type — licensed) |
| Script / Logotype | **Great Warrior** | 400 normal + italic | Self-hosted WOFF2/WOFF/TTF |
| Body / UI / Labels | **Overpass Mono** | 300, 400, 500 | Google Fonts |
| Fallback | Arial, Helvetica, sans-serif | — | system (`--nv-fallback-ff`) |
| Elementor defaults | Roboto (600/400/500), Roboto Slab (400) | — | Google Fonts — framework only |

```css
/* Overpass Mono — the only freely available face of the three */
@import url("https://fonts.googleapis.com/css?family=Overpass+Mono:300,400,500&display=swap");

/* Great Warrior — self-hosted */
@font-face {
  font-family: 'Great Warrior';
  font-style: normal;
  font-weight: normal;
  font-display: auto;
  src: url('/fonts/greatwarrior-webfont.woff2') format('woff2'),
       url('/fonts/greatwarrior-webfont.woff')  format('woff');
}
@font-face {
  font-family: 'Great Warrior';
  font-style: italic;
  font-weight: normal;
  font-display: auto;
  src: url('/fonts/greatwarrior-italic-webfont.woff2') format('woff2'),
       url('/fonts/greatwarrior-italic-webfont.woff')  format('woff');
}
```

**Substitution note:** BDO Grotesk is a licensed Blaze Type face. Closest free stand-ins with the
same tight, wide-set neo-grotesque character: *Archivo* (weight 500–600), *Inter Tight*, or
*Space Grotesk*. Great Warrior is a decorative script — any bold brush/blackletter display works;
what matters is the *overlap gesture*, not the exact face.

### Type Scale

Extracted verbatim from the Neve theme variables and the Elementor kit.

| Token | px | rem | Weight | Line Height | Letter Spacing | Use |
|-------|----|-----|--------|-------------|----------------|-----|
| `--text-xs` | 12px | 0.75rem | 400 | 1.5 | 0.3px | Overpass Mono micro-labels |
| `--text-sm` | 14px | 0.875rem | 400 | 1.5 | 0.35px | H5/H6 mobile, address block |
| `--text-base` | 16px | 1rem | 400 | 1.6 | 0.35px | Body text, H4/H5/H6 |
| `--text-lg` | 20px | 1.25rem | 500 | 1.4 | 0.3px | H3 mobile / H4 desktop |
| `--text-xl` | 24px | 1.5rem | 500 | 1.3 | 0.3px | H3 desktop |
| `--text-2xl` | 34px | 2.125rem | 500 | 1.25 | 0.3px | H2 tablet |
| `--text-3xl` | 46px | 2.875rem | 500 | 1.2 | 0.7px | H2 desktop |
| `--text-4xl` | 70px | 4.375rem | 500 | 1.1 | 0 | H1 tablet |
| `--text-5xl` | 104px | 6.5rem | 500 | 110px (1.06) | −0.01em | H2 hero (Elementor kit) |
| `--text-6xl` | 150px | 9.375rem | 500 | 1.0 | −0.02em | **H1 display — the signature scale** |

Great Warrior logotype: **85px**, weight 500.

### Responsive H1 ramp (extracted)

| Viewport | H1 size | H2 size / line-height |
|----------|---------|-----------------------|
| > 1440px | 150px | 104px / 110px |
| ≤ 1440px | 120px / lh 120px | — |
| ≤ 1200px | 100px | 80px / 86px |
| ≤ 1024px | 80px | 70px / 70px |
| ≤ 768px | 60px | — |
| ≤ 425px | 55px / lh 55px | 32px / 40px |

Neve's own ramp runs 150px → 70px → 55px for H1 and 46px → 34px → 28px for H2.

---

## Spacing System

**Base unit:** 4px. Notably, Elementor widget spacing is **zeroed out** across the board
(`--widgets-spacing: 0px 0px`) — sections butt directly against each other with no default
rhythm, and all spacing is authored per-section. Paragraph margin-block-end is `13px`.

| Token | Value | Common Use |
|-------|-------|------------|
| `--space-1` | 4px | Tight inline gaps |
| `--space-2` | 8px | Small gaps |
| `--space-3` | 12px | Compact padding |
| `--space-3-5` | 13px | Paragraph margin-block-end (extracted) |
| `--space-4` | 16px | Standard component padding |
| `--space-5` | 20px | Medium gaps |
| `--space-6` | 24px | Section padding |
| `--space-8` | 32px | Large component spacing |
| `--space-10` | 40px | Section gaps |
| `--space-12` | 48px | Large section padding |
| `--space-16` | 64px | Section vertical margins |
| `--space-20` | 80px | Hero padding |
| `--space-24` | 96px | Large above-fold padding |
| `--space-32` | 128px | Band separation |

---

## Shape

Split personality: **pill buttons on sharp everything-else.**

| Token | Value | Use |
|-------|-------|-----|
| `--radius-none` | 0 | Images, sections, cards, media — the default |
| `--radius-sm` | 2px | Tags, badges (inferred) |
| `--radius-md` | 4px | Inputs (inferred) |
| `--radius-lg` | 8px | Panels (inferred) |
| `--radius-xl` | 16px | Large panels (inferred) |
| `--radius-pill` | 30px | **Buttons — extracted, the signature** |
| `--radius-full` | 9999px | Circular badges, rotating seal, avatars |

The rotating "CONTÁCTANOS" circular seal bottom-right uses `border-radius: 100%`.

---

## Shadows (Elevation)

No meaningful shadow system — depth comes from pure black-on-black layering and scale.

| Token | Value | Use |
|-------|-------|-----|
| `--shadow-none` | none | The default |
| `--shadow-sm` | 0 1px 3px 0 rgba(0,0,0,0.10), 0 1px 2px -1px rgba(0,0,0,0.10) | Subtle lift (inferred) |
| `--shadow-md` | 0 4px 6px -1px rgba(0,0,0,0.10), 0 2px 4px -2px rgba(0,0,0,0.10) | Cards (inferred) |
| `--shadow-lg` | 0 10px 15px -3px rgba(0,0,0,0.10), 0 4px 6px -4px rgba(0,0,0,0.10) | Dropdowns (inferred) |
| `--shadow-xl` | 0 20px 25px -5px rgba(0,0,0,0.10), 0 8px 10px -6px rgba(0,0,0,0.10) | Modals (inferred) |

---

## Motion

| Token | Value | Easing | Use |
|-------|-------|--------|-----|
| `--duration-instant` | 75ms | linear | Immediate feedback (inferred) |
| `--duration-fast` | 100ms | ease-out | Micro hover (inferred) |
| `--duration-normal` | 200ms | ease | Background / colour swaps (extracted) |
| `--duration-slow` | 300ms | ease | **Signature** — `transition: all .3s`, menu open, underline sweep (extracted) |
| `--ease-out` | cubic-bezier(0,0,0.2,1) | — | Elements entering (inferred) |
| `--ease-in` | cubic-bezier(0.4,0,1,1) | — | Elements leaving (inferred) |
| `--ease-in-out` | cubic-bezier(0.4,0,0.2,1) | — | State changes (inferred) |

Extracted literals:
`transition: all .3s` · `transition: background-color 0.2s ease` ·
`transition: background 0.2s, color 0.2s` · `transition: width 0.3s ease, left 0.3s ease`
(an animated underline that grows from a moving origin — the nav hover signature).

The site also uses a **full-page transition wipe** in `#FFBC7D` between routes.

---

## Layout & Breakpoints

| Token | Value | Use |
|-------|-------|-----|
| `--container-max` | 1412px | Max content width (extracted, both Elementor and Neve) |
| `--breakpoint-xs` | 425px | Small mobile |
| `--breakpoint-sm` | 768px | Mobile → tablet |
| `--breakpoint-md` | 1024px | Tablet → desktop (container drops to 1024px) |
| `--breakpoint-lg` | 1200px | Desktop |
| `--breakpoint-xl` | 1440px | Wide desktop |

Container steps: **1412px** desktop → **1024px** @≤1024 → **767px** @≤425.
Neve additionally defines 992px and 748px container variants.

---

## Component Patterns

### Button — Primary (pill)

```css
background: transparent;
color: #FFFFFF;
border: 1px solid #FFFFFF;
border-radius: 30px;              /* extracted — the signature */
padding: 14px 32px;
font-family: 'Overpass Mono', monospace;
font-size: 0.875rem;
font-weight: 500;
text-transform: uppercase;
letter-spacing: 0.7px;
transition: background 0.2s, color 0.2s;

/* Hover — fill with brand red */
&:hover {
  background: #F70806;
  border-color: #F70806;
  color: #FFFFFF;
}
```

### Button — Secondary / Ghost

```css
background: transparent;
color: #FFFFFF;
border: none;
border-radius: 0;
padding: 8px 0;
font-family: 'Overpass Mono', monospace;
text-transform: uppercase;
letter-spacing: 0.35px;
/* Hover: animated underline — transition: width 0.3s ease, left 0.3s ease */
```

### Card

```css
background: #0D1821;
border: none;
border-radius: 0;
box-shadow: none;
padding: 24px;
/* Hover: image scale(1.04), 300ms ease; caption colour → #F70806 */
```

### Input / Field

```css
background: transparent;
border: none;
border-bottom: 1px solid rgba(255,255,255,0.3);
border-radius: 0;
padding: 12px 0;
font-family: 'Overpass Mono', monospace;
font-size: 1rem;
color: #FFFFFF;
transition: border-color 0.2s ease;
/* Focus: border-bottom-color: #F70806; */
```

### Navigation

- Background: `#000000`, transparent over hero
- Height: ~72px
- Logo position: left — "La Tatuajería" set in BDO Grotesk Medium, white
- Centre: two-line address block in Overpass Mono, 12px, uppercase, letter-spacing 0.3px
- Right: the word **"MENU"** only → opens a fullscreen `#000000` overlay
- Link color: `#FFFFFF`; hover: `#F70806` with animated underline

### Hero — the signature composition

1. Full-bleed `#000000` canvas, no imagery behind the type
2. **Layer 1:** "LA TATUAJERÍA" in Great Warrior italic, `#F70806`, ~85px, upper third
3. **Layer 2:** "TATTOO" / "STUDIO" in BDO Grotesk Medium, `#FFFFFF`, 150px, line-height ~1.0,
   set to *overlap* the red script — the red passes behind the white
4. **Layer 3:** one small landscape video/photo thumbnail (~235×130) nested into the negative
   space of the final word
5. Rotating circular "CONTÁCTANOS" seal, bottom-right, `border-radius: 100%`

The overlap in step 3 is the entire trick. Two typefaces, two scales, one collision.

---

## Dark Mode

**Not applicable — the site is dark by default.** No `prefers-color-scheme` block and no
`[data-theme]` toggle exist. Light sections (`#F8F8F8`) are authored inversions used as hard cuts,
not a user-selectable mode.

If a light mode were needed: swap `--color-surface` to `#F8F8F8`, text to `#0D1821`, and keep
`#F70806` unchanged — it has sufficient contrast on both grounds.

---

## Extraction Notes & Limitations

- Colour tokens read from `--e-global-color-nv*` custom properties in the rendered HTML and the
  Elementor kit CSS (`post-9.css`) — ground truth, not inferred.
- Type ramp read from Neve's `--h1fontsize`…`--h6fontsize` variables plus the Elementor kit's
  responsive `@media` overrides — ground truth.
- BDO Grotesk and Great Warrior are self-hosted and **licensed**; only Overpass Mono is freely
  available. Plan substitutions before building.
- Shadow ramp, most radii, and easing curves are inferred — the source genuinely defines almost
  none, relying on flat colour and scale instead.
- Some scroll and menu animation is JS-driven (GSAP-style) and not visible in static CSS.

---

## How to Use This File

Load this file into your AI context. Reference tokens by their `--token-name` when writing CSS or
component code. For Tailwind projects use `tailwind.config.js` alongside this file; for raw CSS,
paste `tokens.css` into your project root stylesheet.

**The three things to steal:** the two-typeface overlap at wildly different scales, the
one-word "MENU" nav, and the discipline of exactly three colours.
