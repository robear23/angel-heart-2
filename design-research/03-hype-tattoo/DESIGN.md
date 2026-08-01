# HYPE Tattoo — Design Identity

> **Source:** https://hype-tattoo.com/
> **Extracted:** 2026-07-30
> **Aesthetic:** Bold (cinematic editorial)
> **Platform:** WordPress, bespoke theme `HYPE_studio` + AOS scroll library
> **Award:** Awwwards Honorable Mention — 27 Jan 2025, community avg ≈ 7.28/10. Studio: BeforeAfter.

---

## Screenshot

`screenshot.jpg` — above-the-fold capture, 1280×1066, via thum.io.
Saved as JPEG (not PNG) because the target volume had <5 MB free at extraction time.

---

## Brand Personality

The people-first reference. Where Atelier Eva sells a room and La Tatuajería sells a logotype,
HYPE sells **the crew** — the hero is a full-bleed studio portrait of six artists shot against a
plain grey cyclorama, and the headline "WE MAKE ART NOT JUST TATTOOS" is set in enormous
**Druk** condensed and laid *across* the photograph so the figures pass in front of and behind
the letterforms. Type and photography occupy the same physical space.

The system's real signature is invisible until you resize the window: **almost every dimension is
expressed in `vw`.** Font sizes run from `0.6vw` to `27vw`; gaps, margins and paddings are `vw`
too. The layout doesn't respond in steps, it scales continuously — one composition, infinitely
zoomed. There is exactly **one** breakpoint (`1024px`), below which a separate `mobile.css`
takes over entirely.

Colour is near-monochrome: black, white, and a single electric cyan `#00D0D2` used sparingly as
an underline, a highlight bar, or a hover state. Corners are square (`border-radius: 0` dominates);
the only curves are perfect circles (`100%`) on badges and the rotating menu glyph.

**Why it matters for Angel Heart:** this is the reference for *warmth through people*. The studio
feels like somewhere you'd want to be because you can see who's in it.

---

## Color System

### Core Palette

| Token | Hex | RGB | HSL | Semantic Role |
|-------|-----|-----|-----|---------------|
| `--color-primary` | #00D0D2 | rgb(0,208,210) | hsl(180.6,100%,41.2%) | Electric cyan — underlines, highlight bars, hover |
| `--color-primary-dark` | #00A4A6 | rgb(0,164,166) | hsl(180.7,100%,32.5%) | Hover / pressed (inferred, −20% L) |
| `--color-primary-light` | #4FE4E5 | rgb(79,228,229) | hsl(180.4,74.6%,60.4%) | Focus rings, tinted states (inferred) |
| `--color-secondary` | #FFFFFF | rgb(255,255,255) | hsl(0,0%,100%) | Display type, dominant surface (51 uses) |
| `--color-accent` | #000000 | rgb(0,0,0) | hsl(0,0%,0%) | Type, inverted sections (23 uses) |

### Neutral Scale

| Token | Hex | Use | Source |
|-------|-----|-----|--------|
| `--color-neutral-50` | #F9F9F9 | Page background, light sections | extracted |
| `--color-neutral-100` | #F5F5F5 | Card / panel background | extracted |
| `--color-neutral-200` | #E1E1E1 | Dividers, borders, cyclorama grey | extracted |
| `--color-neutral-300` | #C9C9C9 | Disabled borders | inferred |
| `--color-neutral-400` | #A3A3A3 | Placeholder text | inferred |
| `--color-neutral-500` | #767676 | Muted / secondary text | inferred |
| `--color-neutral-600` | #545454 | Body text | inferred |
| `--color-neutral-700` | #3A3A3A | Strong body text | inferred |
| `--color-neutral-800` | #1A1A1A | Heading text, near-black panels | extracted |
| `--color-neutral-900` | #000000 | High-contrast text | extracted |

### Semantic Colors

| Token | Hex | Use | Source |
|-------|-----|-----|--------|
| `--color-success` | #16A34A | Success states | inferred |
| `--color-warning` | #D97706 | Warnings | inferred |
| `--color-error` | #E74C3C | Errors, form validation | inferred |
| `--color-error-bg` | #FFE6E6 | Error field background | extracted |
| `--color-info` | #3498DB | Informational messages | extracted |
| `--color-info-dark` | #2980B9 | Info hover / pressed | extracted |

### Surface Colors

| Token | Hex | Use |
|-------|-----|-----|
| `--color-surface` | #FFFFFF | Page background — this is a *light* site |
| `--color-surface-raised` | #F9F9F9 | Cards, panels |
| `--color-surface-muted` | #E1E1E1 | Photographic backdrop grey, dividers |
| `--color-surface-inverse` | #000000 | Inverted sections, footer |
| `--color-surface-overlay` | #1A1A1A | Fullscreen menu, modals |

### Usage Rules

- **Cyan is a line, not a field.** `#00D0D2` appears as underlines, thin highlight bars and hover
  states. Used as a large fill it reads as a tech startup, not a tattoo studio.
- Unlike the other two references this is a **light-ground** site. Black is used for inverted
  sections and type, not as the default canvas.
- `#E1E1E1` doubles as a UI divider *and* the literal grey cyclorama the crew photography is shot
  against — keep photography and interface on the same grey so they fuse.
- Never place cyan directly on black at small sizes; contrast is adequate but it vibrates.

---

## Typography

Two faces, maximum contrast in width and weight.

### Font Stack

| Role | Family | Weights / Styles | Import |
|------|--------|------------------|--------|
| Display / Headings | **Druk Cyr** | Medium, Bold, Heavy, Super — each + italic | Self-hosted (Commercial Type — licensed) |
| Body / UI | **Mona-Sans** | Light → Black + italics (variable) | Self-hosted (GitHub, SIL OFL — free) |
| Fallback sans | Inter | 400–700 | Google Fonts |
| Fallback serif | Roboto Slab | 400 | Google Fonts |

```css
/* Mona Sans — free, SIL OFL. Variable font covers Light through Black. */
@font-face {
  font-family: 'Mona-Sans';
  src: url('/fonts/Mona-Sans.woff2') format('woff2-variations');
  font-weight: 200 900;
  font-display: swap;
}

/* Druk Cyr — licensed, self-hosted. One face per weight/style. */
@font-face {
  font-family: 'Druk Cyr';
  src: url('/fonts/DrukCyr-Super.woff2') format('woff2');
  font-weight: 900;
  font-style: normal;
  font-display: swap;
}
```

**Substitution note:** Druk is a licensed Commercial Type family and the single most expensive
part of reproducing this look. Closest free stand-ins for the ultra-condensed, ultra-heavy
display character: *Anton* (single weight, very close), *Archivo Black* (wider), or
*Oswald 700* (lighter, more humanist). Mona Sans is free and can be used as-is.

### Type Scale — fluid `vw`, not fixed steps

**This is the defining technical characteristic of the design.** Sizes below are the actual
extracted `vw` values, with px equivalents computed at a 1440px viewport for reference.

| Token | vw | ≈px @1440 | Face | Use |
|-------|-----|-----------|------|-----|
| `--text-2xs` | 0.6vw | 8.6px | Mona-Sans | Legal, micro-captions |
| `--text-xs` | 0.8vw | 11.5px | Mona-Sans | Labels, meta |
| `--text-sm` | 0.93vw | 13.4px | Mona-Sans | Secondary body |
| `--text-base` | 1.04vw | 15px | Mona-Sans | Body text |
| `--text-md` | 1.2vw | 17.3px | Mona-Sans | Large body |
| `--text-lg` | 1.5vw | 21.6px | Mona-Sans | Lead paragraph |
| `--text-xl` | 1.8vw | 25.9px | Mona-Sans | H5 |
| `--text-2xl` | 2.2vw | 31.7px | Druk Cyr | H4 |
| `--text-3xl` | 2.9vw | 41.8px | Druk Cyr | H3 |
| `--text-4xl` | 3.4vw | 49px | Druk Cyr | H2 |
| `--text-5xl` | 10.3vw | 148px | Druk Cyr | Section display |
| `--text-6xl` | 14.5vw | 209px | Druk Cyr | Hero headline |
| `--text-7xl` | 16.2vw | 233px | Druk Cyr | Oversize display |
| `--text-8xl` | 27vw | 389px | Druk Cyr | **Full-bleed statement type** |

Fixed-px exceptions in the source: `16px`, `20px`, `24px`, `100px` — used for form controls and
a small number of components that must not scale.

**Implementation caution:** pure `vw` typography has no floor or ceiling. On a 2560px monitor
`27vw` = 691px; on a 360px phone `1.04vw` = 3.7px — unreadable, which is precisely why the source
ships a separate `mobile.css` below 1024px. If you adopt this approach, prefer
`clamp(min, Nvw, max)` so the type stays legible at both extremes without a second stylesheet.

---

## Spacing System

Spacing is `vw`-based like the type. Extracted literals include `gap: 1.04vw` (≈15px @1440) and
`margin-bottom: 6vw` (≈86px @1440).

| Token | Value | ≈px @1440 | Common Use |
|-------|-------|-----------|------------|
| `--space-fluid-1` | 0.5vw | 7px | Tight inline gaps |
| `--space-fluid-2` | 1.04vw | 15px | **Standard grid gap (extracted)** |
| `--space-fluid-3` | 2vw | 29px | Component padding |
| `--space-fluid-4` | 3vw | 43px | Block spacing |
| `--space-fluid-6` | 6vw | 86px | **Section margin-bottom (extracted)** |
| `--space-fluid-10` | 10vw | 144px | Major section separation |

A fixed 4px ramp is retained for form controls and anything that must not scale:

| Token | Value |
|-------|-------|
| `--space-1` | 4px |
| `--space-2` | 8px |
| `--space-3` | 12px |
| `--space-4` | 16px |
| `--space-6` | 24px |
| `--space-8` | 32px |
| `--space-12` | 48px |
| `--space-16` | 64px |
| `--space-24` | 96px |

---

## Shape

Square by default, circles for accents. Nothing in between.

| Token | Value | Use | Source |
|-------|-------|-----|--------|
| `--radius-none` | 0 | **Dominant** — cards, images, sections, buttons (7 uses + 3× `0%` + 2× `!important`) | extracted |
| `--radius-sm` | 5px | One small component | extracted |
| `--radius-md` | 10px | One medium component | extracted |
| `--radius-full` | 100% | Badges, rotating menu glyph, avatars (4 uses) | extracted |

The repeated `border-radius: 0 !important` is the theme deliberately stamping out framework
rounding — square corners are an enforced rule, not a default.

---

## Shadows (Elevation)

No shadow system in the source. Depth is created by scale, overlap and `mix-blend-mode` between
type and photography.

| Token | Value | Use |
|-------|-------|-----|
| `--shadow-none` | none | The default |
| `--shadow-sm` | 0 1px 3px 0 rgba(0,0,0,0.10), 0 1px 2px -1px rgba(0,0,0,0.10) | Subtle lift (inferred) |
| `--shadow-md` | 0 4px 6px -1px rgba(0,0,0,0.10), 0 2px 4px -2px rgba(0,0,0,0.10) | Cards (inferred) |
| `--shadow-lg` | 0 10px 15px -3px rgba(0,0,0,0.10), 0 4px 6px -4px rgba(0,0,0,0.10) | Dropdowns (inferred) |
| `--shadow-xl` | 0 20px 25px -5px rgba(0,0,0,0.10), 0 8px 10px -6px rgba(0,0,0,0.10) | Modals (inferred) |

---

## Motion

Transform-led, not colour-led. Nearly every transition animates `transform` rather than a paint
property — the reason the site feels smooth at large scale.

| Token | Value | Easing | Use |
|-------|-------|--------|-----|
| `--duration-instant` | 100ms | ease-out | Micro transform + opacity (extracted) |
| `--duration-fast` | 200ms | ease-out | Small transforms (extracted) |
| `--duration-normal` | 300ms | ease / ease-out / ease-in-out | **Signature — 8 uses** (extracted) |
| `--duration-slow` | 500ms | ease-out | **Large card / image transforms — 4 uses** (extracted) |
| `--ease-out` | cubic-bezier(0,0,0.2,1) | — | Elements entering (inferred) |
| `--ease-in` | cubic-bezier(0.4,0,1,1) | — | Elements leaving (inferred) |
| `--ease-in-out` | cubic-bezier(0.4,0,0.2,1) | — | State changes (inferred) |

Extracted literals:
`transition: transform 0.3s ease-out` · `transition: transform 0.5s ease-out` ·
`transition: transform 0.5s ease-out, background-image 0.3s` ·
`transition: opacity 0.3s ease, visibility 0.3s ease` ·
`transition: opacity 0.1s ease, transform 0.1s ease` ·
`transition: transform 0.1s ease-out` (cursor-follow / magnetic hover)

Scroll reveals are driven by **AOS 2.3.4** (`aos.css` is loaded) — fade/slide-in on enter.

---

## Layout & Breakpoints

**One breakpoint.** Everything above 1024px is handled by fluid `vw` scaling; everything below is
handled by a separate `mobile.css`.

| Token | Value | Use |
|-------|-------|-----|
| `--container-max` | 1024px | Constrained content blocks (extracted, 3 uses) |
| `--breakpoint-md` | 1024px | **The only breakpoint — desktop ↔ mobile stylesheet swap** |

Most sections are full-bleed and edge-to-edge; the 1024px max-width applies only to text blocks
and forms.

---

## Component Patterns

### Button — Primary

```css
background: #000000;
color: #FFFFFF;
border: none;
border-radius: 0;
padding: 1.04vw 2.2vw;
font-family: 'Mona-Sans', sans-serif;
font-weight: 700;
font-size: 0.93vw;
text-transform: uppercase;
letter-spacing: 0.04em;
transition: transform 0.3s ease-out, background-color 0.3s;

&:hover {
  background: #00D0D2;
  color: #000000;
  transform: translateY(-2px);
}
```

### Button — Secondary / Outline

```css
background: transparent;
color: #000000;
border: 1px solid #000000;
border-radius: 0;
padding: 1.04vw 2.2vw;
font-family: 'Mona-Sans', sans-serif;
text-transform: uppercase;
transition: transform 0.3s ease-out;
/* Hover: border-color: #00D0D2; color: #00D0D2; */
```

### Card — interactive (from `interactive-cards.css`)

```css
background: #F9F9F9;
border: none;
border-radius: 0;
box-shadow: none;
overflow: hidden;
transition: transform 0.5s ease-out, background-image 0.3s;
/* Hover: transform: scale(1.03) — the image, not the card, carries the motion */
```

### Input / Field

```css
background: #FFFFFF;
border: 1px solid #E1E1E1;
border-radius: 0;
padding: 16px;
font-family: 'Mona-Sans', sans-serif;
font-size: 16px;      /* fixed px — must not scale with vw */
transition: border-color 0.3s ease;
/* Focus: border-color: #00D0D2 */
/* Error: background: #FFE6E6; border-color: #E74C3C */
```

Forms on this site are consultation and gift-certificate requests — the booking pattern worth
copying is: name, contact, style, placement, size, budget, reference upload, preferred artist.

### Navigation

- Background: transparent over hero, solid on scroll
- Logo position: left — white abstract glyph mark
- Links: right-aligned — Main / About us / Price / Gallery / Menu
- Font: Mona-Sans, ~0.93vw, sentence case
- A rotating starburst/asterisk glyph sits beside "Menu" (`border-radius: 100%`,
  `transition: transform 0.3s`)
- Link hover: cyan underline sweep

### Hero — the signature composition

1. Full-bleed studio portrait of the artist crew against a plain `#E1E1E1` cyclorama
2. Headline "WE MAKE ART NOT JUST TATTOOS" in Druk Cyr at ~14.5vw, two lines, centred
3. The type is layered **between** figures — some artists occlude the letterforms, some sit
   behind them, with partial transparency / blend where they cross
4. A small cyan bar anchors the bottom edge as the scroll cue

That figure-ground interleaving of type and photography is the whole trick, and it is the
technique most worth adapting for Angel Heart.

---

## Dark Mode

**Not supported.** No `prefers-color-scheme` block, no `[data-theme]` selector, no `.dark` class
in the source. The site is a light-ground design with authored black inversion sections.

If implementing a real dark mode:

- `--color-surface`: `#000000`
- `--color-surface-raised`: `#1A1A1A`
- `--color-neutral-900` (text): `#F9F9F9`
- `--color-primary`: `#00D0D2` — unchanged, it already reads well on black

---

## Extraction Notes & Limitations

- All colour, radius, transition and `vw` type values were read from the compiled theme stylesheet
  `HYPE_studio/styles/styles.css` — ground truth.
- The mobile layout lives in a separate `mobile.css` that was not analysed; the `<1024px`
  behaviour is therefore **not** documented here.
- Druk Cyr is licensed and self-hosted — the single biggest cost of reproducing this identity.
  Mona Sans is free (SIL OFL).
- Shadow ramp, easing curves, mid-neutral greys and success/warning colours are inferred; the
  source defines almost none of them.
- Scroll-reveal choreography is JS-driven via AOS and only partially visible in static CSS.
- The hero's figure-ground type interleaving is achieved with layered DOM elements and blend
  modes that a static CSS fetch cannot fully reconstruct.

---

## How to Use This File

Load this file into your AI context. Reference tokens by their `--token-name` when writing CSS or
component code. For Tailwind projects use `tailwind.config.js` alongside this file; for raw CSS,
paste `tokens.css` into your project root stylesheet.

**The three things to steal:** type interleaved with crew photography, fluid `vw` scaling
(wrapped in `clamp()`), and transform-led motion instead of colour-led motion.
