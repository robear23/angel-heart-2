# Atelier Eva — Design Identity

> **Source:** https://www.ateliereva.com/
> **Extracted:** 2026-07-30
> **Aesthetic:** Editorial (luxury gallery / spa)
> **Platform:** Squarespace 7.1 (custom CSS overrides)

---

## Screenshot

`screenshot.jpg` — above-the-fold capture, 1280×1066, via thum.io.
Saved as JPEG (not PNG) because the target volume had <5 MB free at extraction time. Format
is irrelevant to its purpose as a visual ground-truth reference.

---

## Brand Personality

A warm, hushed, gallery-grade luxury identity — the visual equivalent of a treatment room, not a
tattoo parlour. The entire palette is rotated into a narrow warm hue band (H ≈ 15–24°): clay,
terracotta, oat, blush-cream. Nothing is neutral-grey by accident; even the "white" is a warm
#FBF3EE. Against that warmth sits pure black used as a full-bleed cinematic canvas — dark hero
video, black sections — so the site breathes in alternating bands of warm-light and deep-dark.

Typography is the luxury signal: **Matrix II**, a high-contrast wedge-serif from Emigre, set at
weight 700 with tight −0.03em tracking for headlines, paired with plain, unfussy **Arimo** for
body. The serif does all the emotional work; the sans gets out of the way.

Interactions are deliberately restrained. The primary CTA is a sharp-cornered outline button that
inverts on hover (white→black) over 300ms — no lifts, no shadows, no bounce. Whitespace is
generous and sectional; each band of colour is a full-width room you walk through.

**Why it matters for Angel Heart:** this is the single best reference for "feeling of home." The
warmth comes entirely from hue-rotating the neutrals, not from decoration.

---

## Color System

### Core Palette

| Token | Hex | RGB | HSL | Semantic Role |
|-------|-----|-----|-----|---------------|
| `--color-primary` | #B27659 | rgb(178,118,89) | hsl(19.6,36.6%,52.4%) | Terracotta accent — links, active states, rules |
| `--color-primary-dark` | #804834 | rgb(128,72,52) | hsl(15.8,42.2%,35.3%) | Hover / pressed (site `darkAccent`) |
| `--color-primary-light` | #EDDCD5 | rgb(237,220,213) | hsl(17.5,40%,88.2%) | Tinted backgrounds, focus rings (site `lightAccent`) |
| `--color-secondary` | #CCAD99 | rgb(204,173,153) | hsl(23.5,33.3%,70%) | Clay/tan — the navigation bar fill |
| `--color-accent` | #000000 | rgb(0,0,0) | hsl(0,0%,0%) | Pure black — CTA fill, cinematic sections |

### Neutral Scale

Extracted from the compiled Squarespace stylesheet. Note these are true greys — the *warmth*
in this identity lives in the Surface tokens, not the neutral ramp.

| Token | Hex | Use |
|-------|-----|-----|
| `--color-neutral-50` | #FAFAFA | Page background (cool variant) |
| `--color-neutral-100` | #F6F6F6 | Card / panel background |
| `--color-neutral-200` | #E7E7E7 | Dividers, borders |
| `--color-neutral-300` | #D0D0D0 | Disabled borders |
| `--color-neutral-400` | #C4C4C4 | Placeholder text |
| `--color-neutral-500` | #797979 | Muted / secondary text |
| `--color-neutral-600` | #6E6E6E | Body text |
| `--color-neutral-700` | #3E3E3E | Strong body text |
| `--color-neutral-800` | #272727 | Heading text |
| `--color-neutral-900` | #0E0E0E | High-contrast text |

### Semantic Colors

| Token | Hex | Use | Source |
|-------|-----|-----|--------|
| `--color-success` | #16A34A | Success states | inferred |
| `--color-warning` | #D97706 | Warnings | inferred |
| `--color-error` | #F0523D | Errors, form validation | extracted |
| `--color-info` | #00B2FF | Informational | extracted |

### Surface Colors

**This is the heart of the identity.** Squarespace section themes cycle these five backgrounds.

| Token | Hex | HSL | Use |
|-------|-----|-----|-----|
| `--color-surface` | #FBF3EE | hsl(23.1,61.9%,95.9%) | Warm cream — default page background |
| `--color-surface-raised` | #E7DCD5 | hsl(23.3,27.3%,87.1%) | Warm greige — cards, alternating bands |
| `--color-surface-clay` | #CCAD99 | hsl(23.5,33.3%,70%) | Clay — navigation bar, feature bands |
| `--color-surface-inverse` | #000000 | hsl(0,0%,0%) | Black — hero video, cinematic sections |
| `--color-surface-overlay` | #FFFFFF | hsl(0,0%,100%) | Modals, dropdowns, pure-white blocks |

### Usage Rules

- **Never use a cool grey as a page background.** Backgrounds are always drawn from the warm
  Surface set; the neutral ramp is for *text only*.
- Black is a **surface**, not an accent — it appears as full-bleed sections behind video and
  imagery, never as a small decorative element.
- The clay tone (`#CCAD99`) is reserved for the persistent nav bar and one or two feature bands.
  Overusing it flattens the warm-to-dark rhythm the whole layout depends on.
- Terracotta (`#B27659`) is a *text and rule* accent. It is never a large fill.
- Body copy on warm surfaces uses `--color-neutral-900`, not pure black, to avoid harshness.

---

## Typography

### Font Stack

| Role | Family | Weights | Import |
|------|--------|---------|--------|
| Display / Headings | **matrix-ii** (Matrix II, Emigre) | 700 | Adobe Fonts (Typekit) — `matrix-ii` |
| Body | **Arimo** | 400 | Google Fonts / Squarespace-hosted WOFF2 |
| UI / fallback | Clarkson, Helvetica Neue, Helvetica, Arial | 400, 500 | system + Squarespace |
| Monospace | system monospace | 400 | system |

```css
/* Adobe Fonts — Matrix II must be licensed via a Typekit kit */
@import url("https://use.typekit.net/YOUR_KIT_ID.css");
/* Arimo */
@import url("https://fonts.googleapis.com/css2?family=Arimo:wght@400;500;600;700&display=swap");
```

**Substitution note:** Matrix II is a paid Emigre/Adobe Fonts face. Closest free stand-ins with the
same high-contrast wedge-serif character: *Zilla Slab*, *Bitter*, or *Newsreader* (Google Fonts).

### Global Type Settings

| Property | Value |
|----------|-------|
| `--base-font-size` | 16px |
| Heading weight | 700 |
| Heading letter-spacing | −0.03em |
| Heading text-transform | none (sentence case) |
| Body weight | 400 |
| Body letter-spacing | 0em |
| Site title size | 1.5rem, Matrix II |

Squarespace renders headings with a fluid `clamp()` built from a unitless size value scaled by
`1.2vw` and capped against `min(100vh, 900px)`. The effect: type grows with the viewport but stops
scaling on very tall screens.

### Type Scale

| Token | px | rem | Weight | Line Height | Letter Spacing | Use |
|-------|----|-----|--------|-------------|----------------|-----|
| `--text-xs` | 12px | 0.75rem | 400 | 1.5 | 0.05em | Uppercase labels, captions |
| `--text-sm` | 14px | 0.875rem | 400 | 1.5 | 0 | Secondary body, helper text |
| `--text-base` | 16px | 1rem | 400 | 1.6 | 0 | Body text |
| `--text-lg` | 18px | 1.125rem | 400 | 1.5 | 0 | Large body, hero subcopy |
| `--text-xl` | 24px | 1.5rem | 700 | 1.3 | −0.03em | Site title, H4 |
| `--text-2xl` | 30px | 1.875rem | 700 | 1.25 | −0.03em | H3 |
| `--text-3xl` | 38px | 2.375rem | 700 | 1.2 | −0.03em | H2 |
| `--text-4xl` | 48px | 3rem | 700 | 1.1 | −0.03em | H1 |
| `--text-5xl` | 64px | 4rem | 700 | 1.05 | −0.03em | Hero heading |
| `--text-6xl` | 80px | 5rem | 700 | 1.0 | −0.03em | Display |

---

## Spacing System

**Base unit:** 4px (standard ramp — the source does not expose a bespoke spacing scale)

| Token | Value | Common Use |
|-------|-------|------------|
| `--space-1` | 4px | Icon padding, tight inline gaps |
| `--space-2` | 8px | Small gaps between related items |
| `--space-3` | 12px | Compact padding |
| `--space-4` | 16px | Standard component padding |
| `--space-5` | 20px | Button horizontal padding (extracted) |
| `--space-6` | 24px | Section padding, card gaps |
| `--space-8` | 32px | Large component spacing |
| `--space-10` | 40px | Section gaps |
| `--space-12` | 48px | Large section padding |
| `--space-16` | 64px | Section vertical margins |
| `--space-20` | 80px | Hero padding |
| `--space-24` | 96px | Large above-fold padding |
| `--space-32` | 128px | Band separation on desktop |

Extracted literal: primary buttons use `padding: 10px 20px`.

---

## Shape

Sharp-cornered by intent. The only rounding in the system is on form fields.

| Token | Value | Use |
|-------|-------|-----|
| `--radius-none` | 0 | Buttons, cards, images, sections — the default |
| `--radius-sm` | 2px | Tags, badges |
| `--radius-md` | 5px | Inputs / form fields (extracted) |
| `--radius-lg` | 8px | Panels |
| `--radius-xl` | 12px | Large modals |
| `--radius-2xl` | 16px | Feature sections |
| `--radius-full` | 9999px | Avatars only |

Border widths: **2px** on primary buttons (extracted), 1px on rules and dividers.

---

## Shadows (Elevation)

The source uses **effectively no shadows** — depth is created by colour-band contrast, not
elevation. Values below are a conservative ramp for cases the source does not cover.

| Token | Value | Use |
|-------|-------|-----|
| `--shadow-none` | none | Default for cards, buttons, images |
| `--shadow-sm` | 0 1px 3px 0 rgba(0,0,0,0.10), 0 1px 2px -1px rgba(0,0,0,0.10) | Subtle lift (inferred) |
| `--shadow-md` | 0 4px 6px -1px rgba(0,0,0,0.10), 0 2px 4px -2px rgba(0,0,0,0.10) | Dropdowns (inferred) |
| `--shadow-lg` | 0 10px 15px -3px rgba(0,0,0,0.10), 0 4px 6px -4px rgba(0,0,0,0.10) | Popovers (inferred) |
| `--shadow-xl` | 0 20px 25px -5px rgba(0,0,0,0.10), 0 8px 10px -6px rgba(0,0,0,0.10) | Modals (inferred) |
| `--shadow-inner` | inset 0 2px 4px 0 rgba(0,0,0,0.06) | Pressed fields (inferred) |

---

## Motion

| Token | Value | Easing | Use |
|-------|-------|--------|-----|
| `--duration-instant` | 75ms | linear | Immediate feedback (inferred) |
| `--duration-fast` | 150ms | ease-out | Fill/background hover (extracted) |
| `--duration-normal` | 200ms | ease-out | State transitions (extracted) |
| `--duration-slow` | 300ms | ease | **Signature** — button invert, all CTA hovers (extracted) |
| `--ease-out` | cubic-bezier(0.33, 1, 0.68, 1) | — | **Signature** — the site's own `--fx-ease-out` |
| `--ease-in` | cubic-bezier(0.4, 0, 1, 1) | — | Elements leaving (inferred) |
| `--ease-in-out` | cubic-bezier(0.4, 0, 0.2, 1) | — | State changes (inferred) |

Extracted literals: `transition: all .3s ease` on buttons;
`--fill-hover-transition: 0.15s background-color cubic-bezier(0.33, 1, 0.68, 1)`;
`border-color 0.2s var(--fx-ease-out)` on form fields.

There is **no scroll-jacking, no parallax, no bounce**. Restraint is the point.

---

## Layout & Breakpoints

Squarespace 7.1 is effectively single-breakpoint at the theme level.

| Token | Value | Use |
|-------|-------|-----|
| `--container-max` | 1440px | Max content width (`--maxPageWidth`) |
| `--breakpoint-sm` | 640px | Mobile → large mobile (inferred) |
| `--breakpoint-md` | 768px | **Mobile → desktop (extracted — the only real breakpoint)** |
| `--breakpoint-lg` | 1024px | Desktop (inferred) |
| `--breakpoint-xl` | 1280px | Wide desktop (inferred) |

Sections are **full-bleed**; content is constrained inside them. Mobile/desktop variants of whole
sections are swapped with `display:none` rather than reflowed (extracted from custom CSS).

---

## Component Patterns

### Button — Primary (extracted verbatim)

```css
background-color: #ffffff;
color: #000000;
border: 2px solid #000000;
border-radius: 0;
padding: 10px 20px;
font-weight: bold;
text-transform: uppercase;
letter-spacing: 0.05em;
display: inline-block;
text-align: center;
transition: all 0.3s ease;

/* Hover — full inversion */
&:hover {
  background-color: #000000;
  color: #ffffff;
}
```

This is the "BOOK YOUR VISIT" button. On dark hero imagery it reads as a crisp white-outlined
rectangle; the hover inversion is the site's single most characteristic interaction.

### Button — Nav CTA ("CREATE YOUR TATTOO")

```css
background: #000000;
color: #FBF3EE;
border: none;
border-radius: 2px;
padding: 12px 24px;
font-family: 'Arimo', sans-serif;
font-weight: 700;
font-size: 0.8125rem;
text-transform: uppercase;
letter-spacing: 0.08em;
transition: opacity 0.3s ease;
```

### Card

```css
background: var(--color-surface-raised);   /* #E7DCD5 */
border: none;
border-radius: 0;
box-shadow: none;
padding: var(--space-6);
/* Hover: image scale 1.03, 300ms ease — no shadow change */
```

### Input / Field (extracted)

```css
border: 1px solid var(--color-neutral-300);
border-radius: 5px;
padding: var(--space-3) var(--space-4);
font-family: 'Arimo', sans-serif;
font-size: var(--text-base);
background: transparent;
transition: border-color 0.2s cubic-bezier(0.33, 1, 0.68, 1);
/* Focus: border-color: var(--color-primary); */
```

### Navigation

- Background: `#CCAD99` (clay) — opaque, persistent
- Height: ~84px desktop
- Logo position: left, custom high-contrast display wordmark "ATELIER EVA"
- Link color: `#000000`, Arimo 400, sentence case, ~15px
- Active link: no underline — colour shift to `--color-primary-dark`
- Right-aligned black CTA button

### Hero

- Full-viewport black section with **auto-playing muted background video** of tattoo work
- Video sits at low luminance; a dark scrim keeps text legible
- Centred Matrix II serif H1, white, ~48–64px
- Centred Arimo subcopy, ~18px, max-width ~640px
- Single outlined CTA below

---

## Dark Mode

**No `prefers-color-scheme` support and no `[data-theme]` toggle.** Instead Squarespace *section
colour themes* let each band declare its own background from the five Surface tokens. Black
sections are an authored design choice, not a user-toggled mode.

If you implement a real dark mode for Angel Heart, invert like this:

- `--color-surface`: `#0E0E0E`
- `--color-surface-raised`: `#1A1A1A`
- `--color-neutral-900` (text): `#FBF3EE` — keep the warm cream, never pure white
- `--color-primary`: `#C68A6B` — lift terracotta ~8% for contrast on dark

---

## Extraction Notes & Limitations

- Squarespace compiles theme tokens into a versioned `site.css`; all colour and font values above
  were read from that compiled output, so they are ground-truth rather than inferred.
- Matrix II is served via Adobe Fonts and is **licensed** — it cannot be self-hosted without a
  Typekit/Adobe subscription. Plan a substitution.
- Shadow ramp and most breakpoints are inferred; the source genuinely does not define them.
- Semantic success/warning colours are inferred; error and info are extracted Squarespace defaults.

---

## How to Use This File

Load this file into your AI context. Reference tokens by their `--token-name` when writing CSS or
component code. For Tailwind projects use `tailwind.config.js` alongside this file; for raw CSS,
paste `tokens.css` into your project root stylesheet.

**The three things to steal:** the warm hue-rotated neutral system, the Matrix II / Arimo
serif-plus-plain-sans pairing, and the 300ms full-inversion outline button.
