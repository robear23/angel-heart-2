# Angel Heart Tattoo & Piercing Studio — Design Direction

> **Phase:** Design research (no build yet)
> **Written:** 2026-07-30
> **Synthesised from:** [Atelier Eva](01-atelier-eva/DESIGN.md) · [La Tatuajería](02-la-tatuajeria/DESIGN.md) · [HYPE Tattoo](03-hype-tattoo/DESIGN.md)

---

## 1. The brief, restated

> *"Gorgeous visuals of tattoos, but also a feeling of home — of wanting to be in that
> tattoo studio. Showcase their work. Have a booking form."*

Two things are in tension there, and resolving that tension is the whole design problem:

- **Gorgeous tattoo visuals** pull toward dark, high-contrast, gallery-cold.
- **A feeling of home** pulls toward warm, soft, lived-in, inhabited.

Most tattoo websites pick one and lose the other. The dark ones look like a nightclub; the warm
ones look like a nail salon. The answer is not to average them — it is to make **warmth the
ground and darkness the frame.**

---

## 2. What the three references actually teach

| | Atelier Eva | La Tatuajería | HYPE Tattoo |
|---|---|---|---|
| **Sells** | The room | The logotype | The crew |
| **Ground** | Warm cream `#FBF3EE` | True black `#000000` | White `#FFFFFF` |
| **Accent** | Terracotta `#B27659` | Blood red `#F70806` | Cyan `#00D0D2` |
| **Display face** | Matrix II (wedge serif) | BDO Grotesk + Great Warrior | Druk Cyr (ultra-condensed) |
| **Type strategy** | Serif elegance, tight −0.03em | Two faces colliding at 150px | Type interleaved with photography |
| **Radius** | 0 | 0, but 30px pills on buttons | 0, enforced with `!important` |
| **Motion** | 300ms full colour inversion | 300ms, animated underline sweep | 300–500ms, **transform-led** |
| **Layout** | Full-bleed colour bands | Black void + scale | Fluid `vw`, one breakpoint |
| **Emotional read** | Sanctuary | Institution | Community |

### The single lesson from each

1. **Atelier Eva — warmth is a hue rotation, not a decoration.**
   Every neutral in that palette sits between H 15° and 24°. There is no cool grey anywhere near a
   background. That one decision does all the "home" work; nothing else is required.

2. **La Tatuajería — confidence is scale plus subtraction.**
   150px display type, exactly three colours, and a navigation reduced to the single word "MENU".
   A five-person studio reads as a cultural institution because it refuses to over-explain.

3. **HYPE — warmth through people, and type that shares physical space with photography.**
   The crew portrait with headline letterforms passing in front of and behind the figures is the
   most emotionally effective device across all three sites. You want to be in that room because
   you can see who is in it.

### What none of them do well

- **Piercing is invisible.** All three are tattoo-only. Angel Heart has piercing *in its name* —
  giving it a real, equal section is a genuine differentiator, not a checkbox.
- **Booking is an afterthought.** Eva sends you to a Typeform; HYPE uses a generic WP form. A
  properly designed, reassuring, well-structured enquiry form is a competitive advantage.
- **Nobody addresses the nervous first-timer.** No "what actually happens", no aftercare visible
  before booking, no price honesty. That is exactly where "feeling of home" converts to a booking.

---

## 3. The Angel Heart concept — **"The Hearth"**

**Positioning line (internal, not necessarily copy):**
*A sanctuary, not a shop.*

The name is a gift and the design should mine it. *Angel* and *Heart* land directly on the oldest
iconography in tattooing — the sacred heart, the flaming heart, wings, halos, ex-voto devotional
flash. And *heart* leads to *hearth*: the fire in the room, the reason you come in from the cold.

So the visual system is built on one image: **a warm room lit by a flame, with beautiful work on
the walls.**

That gives us the resolution to the tension in §1:

- **Warm is the ground** — bone, linen, clay. The site's default state is candle-lit, not black.
- **Dark is the frame** — a warm near-black (never blue-black) used for full-bleed cinematic
  bands where the work needs to glow.
- **Ember amber is the flame** — the single hue that says *hearth*, used for light sources,
  highlights and the primary CTA.
- **Sacred red is the devotion** — deep, ecclesiastical, used almost never, so it lands when it does.

---

## 4. Colour system

Atelier Eva's hue-rotation trick, pushed further toward firelight.

### Core palette

| Token | Hex | Role | Notes |
|-------|-----|------|-------|
| `--ember` | `#E0913A` | **Primary.** CTAs, active states, light sources | Candle amber — the flame |
| `--ember-dark` | `#B36F26` | Hover / pressed | |
| `--ember-glow` | `#F5C88A` | Focus rings, tinted panels, glow bloom | |
| `--sacred` | `#A8231A` | Devotional accent — headings' first letter, seals, small marks | Deliberately deeper and less shrill than La Tatuajería's `#F70806` |
| `--gold` | `#C9A961` | Hairline rules, dividers, halo details, framing | Gold leaf, not yellow |

### Warm neutrals — the ground

| Token | Hex | Role |
|-------|-----|------|
| `--bone` | `#F5EEE4` | **Default page background.** Warm cream |
| `--linen` | `#E8DCCB` | Raised surfaces, cards, alternating bands |
| `--clay` | `#C9A88C` | Feature bands, the nav bar (Eva's move) |
| `--stone` | `#8A7864` | Muted text on warm grounds |

### Warm ink — the frame

Note the hue: these are **warm** blacks (H ≈ 20°), not the blue-black `#0D1821` of La Tatuajería.
Placed next to bone they read as *shadow*, not as *void*.

| Token | Hex | Role |
|-------|-----|------|
| `--ink-700` | `#241C17` | Raised surfaces on dark bands |
| `--ink-800` | `#16120F` | Cards / panels on dark |
| `--ink-900` | `#0B0908` | **Cinematic band background.** Hero, gallery, footer |

### Semantic

| Token | Hex | Role |
|-------|-----|------|
| `--success` | `#4E7A4A` | Booking confirmed — a muted sage, not a bright green |
| `--warning` | `#C08A2E` | Caution |
| `--error` | `#A8231A` | Errors — reuses `--sacred` so the palette stays closed |
| `--info` | `#5A6B72` | Neutral info — desaturated slate |

### Usage rules

- **No cool greys anywhere.** Every neutral sits between H 18° and 32°. This is the single
  non-negotiable rule of the system — it is what produces "home".
- **Ember is light, not paint.** It belongs on lamps, glows, CTA fills and hover states. It should
  never be a large flat field.
- **Sacred red appears at most twice per viewport.** A drop cap, a seal, a form error. Never a
  button, never a background.
- **Gold is hairline only** — 1px rules, small marks, frame edges. The moment it becomes a fill,
  the site looks like a wedding invitation.
- Body copy on warm grounds uses `--ink-800`, never pure `#000000`.
- Dark bands exist to make photography glow. If a dark band contains no imagery, it is probably
  the wrong choice.

---

## 5. Typography

All three references depend on a **licensed** display face (Matrix II, BDO Grotesk, Druk). Angel
Heart can get the same effect entirely from free faces — worth doing, because it removes a
recurring cost and a deployment headache.

| Role | Family | Weights | Source |
|------|--------|---------|--------|
| **Display** | **Fraunces** | 400–900, `SOFT` and `WONK` axes | Google Fonts (free, variable) |
| **Body / UI** | **Archivo** | 400, 500, 600, 700 | Google Fonts (free, variable) |
| **Micro-labels / meta** | **Overpass Mono** | 300, 400 | Google Fonts (free) |

**Why Fraunces.** It is an old-style, high-contrast serif with genuine warmth and a slight
ecclesiastical bend when set tight and dark — which is exactly the Angel Heart register. Its
variable `WONK` axis lets headlines get characterful without a second font file. It does the job
Matrix II does for Atelier Eva at zero licensing cost.

**Why Overpass Mono.** Straight from La Tatuajería — an archival, document-like counterweight that
keeps the serif from tipping into "spa". Addresses, opening hours, artist specialisms, prices.

```css
@import url("https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400..900&family=Archivo:wght@400..700&family=Overpass+Mono:wght@300;400&display=swap");
```

### Type rules

- Display: Fraunces, weight 600–700, letter-spacing **−0.02em**, sentence case. Never uppercase —
  uppercase reads as "shop", sentence case reads as "home".
- The **only** uppercase in the system is Overpass Mono micro-labels at 12px / +0.1em tracking.
- Body: Archivo 400, 16–18px, line-height 1.6. Generous.
- Fluid display sizing via `clamp()` — take HYPE's fluid idea but keep the floor and ceiling:
  `clamp(2.5rem, 6vw, 6.5rem)` for H1.

---

## 6. Shape, motion, layout

**Shape** — all three references agree, so this is settled:

- `--radius-none: 0` is the default for cards, images, sections, buttons.
- `--radius-full: 9999px` for the rotating seal motif and avatars only.
- `--border-button: 2px` on outline buttons (Atelier Eva's move).

**Motion** — take Eva's timing and HYPE's technique:

- `--duration-normal: 300ms`, `--ease-out: cubic-bezier(0.33, 1, 0.68, 1)`.
- **Animate `transform` and `opacity`, not paint properties.** This is why HYPE stays smooth at
  huge type scale.
- The signature interaction is Atelier Eva's **full inversion** on the primary button — bone→ink
  over 300ms. No lifts, no shadows, no bounce anywhere in the system.
- Respect `prefers-reduced-motion`: kill the hero video's motion, hold a still frame.

**Layout**

- Full-bleed colour bands (Eva), content constrained to `--container-max: 1280px` inside them.
- Real breakpoints at 640 / 768 / 1024 / 1280 — do **not** copy HYPE's single-breakpoint raw-`vw`
  approach; it only works because they ship a whole second stylesheet.
- The page reads as a sequence of rooms: warm, warm, dark, warm, dark, warm.

---

## 7. Site architecture

Ordered by what a nervous first-time client actually needs, not by what studios usually list.

| # | Section | Job | Band |
|---|---------|-----|------|
| 1 | **Hero** | Feeling. Video. One line of copy, one CTA | Dark |
| 2 | **The Studio** | "This is the room you'll sit in" — interior photography, warm | Warm |
| 3 | **The Work** | Filterable gallery: by artist, by style, by placement | Dark |
| 4 | **The Artists** | Crew portraits + specialisms + individual booking links | Warm |
| 5 | **Piercing** | Equal billing. Jewellery quality, healing times, age policy | Warm |
| 6 | **How It Works** | Consultation → deposit → session → aftercare. Kills the fear | Warm |
| 7 | **Book** | The form. Generous, reassuring, well-structured | Dark |
| 8 | **Aftercare & FAQ** | Visible *before* booking, not buried post-purchase | Warm |
| 9 | **Visit** | Map, hours, parking, accessibility, contact | Dark |

### The booking form

The most under-designed element on every reference site. Specify it properly:

**Step 1 — What**
Tattoo / Piercing · New piece / Cover-up / Touch-up / Continuation

**Step 2 — The idea**
Description (textarea) · Style · Placement · Approximate size in cm · Colour or black & grey ·
Reference images (multi-file upload) · Any scarring or existing work in the area

**Step 3 — Who and when**
Preferred artist (with "no preference — match me") · Preferred days · Preferred time of day ·
Budget range · Is this your first tattoo? *(this field is the whole "feeling of home" thesis —
it lets the studio respond differently)*

**Step 4 — You**
Name · Email · Phone · Over-18 confirmation · How did you hear about us

**Design rules for the form**
- One question group per screen on mobile; a single warm-ground column on desktop.
- Underline-only inputs, no boxes (La Tatuajería's move) — softer, less bureaucratic.
- Focus state: `--ember` underline, 200ms.
- Never use red for validation hints before submission — use `--stone`.
- The submit button is the inverting outline button.
- Confirmation state is a warm band with `--success`, plus a real "what happens next, and when"
  paragraph. Not a toast.

---

## 8. A note on imagery honesty

The AI hero video in [`hero-video/`](../hero-video/CONCEPTS.md) is **atmosphere** — a room, a
flame, hands, light. That is a legitimate use of generated imagery.

**The gallery must be real client work, credited to the real artist who made it.** Presenting
AI-generated tattoos as a studio's portfolio would misrepresent the artists' skill to people
choosing who will permanently mark their body. Keep the boundary hard: generated imagery for mood,
photographed work for the portfolio. Worth agreeing with the client before the build starts.

Same applies to the crew: HYPE's power comes from real portraits of real artists. Budget for a
photographer.

---

## 9. What to take from where — summary

| Take | From | For |
|------|------|-----|
| Hue-rotated warm neutral system | Atelier Eva | The entire "home" feeling |
| Full-inversion 300ms outline button | Atelier Eva | The signature interaction |
| Alternating full-bleed colour bands | Atelier Eva | Page rhythm |
| Display type at institutional scale | La Tatuajería | Confidence |
| Exactly-three-colour discipline | La Tatuajería | Restraint |
| Overpass Mono archival micro-labels | La Tatuajería | Grounding the serif |
| Type interleaved with crew photography | HYPE | Warmth through people |
| Transform-led motion | HYPE | Smoothness at scale |
| `clamp()` fluid display sizing | HYPE (fixed) | Responsive display type |
| **Nothing** | all three | Piercing, booking UX, first-timer reassurance — build these fresh |

---

## Next

1. Review and sign off this direction.
2. Pick a hero concept from [`hero-video/CONCEPTS.md`](../hero-video/CONCEPTS.md).
3. Generate keyframes with [`PROMPTS-nano-banana.md`](../hero-video/PROMPTS-nano-banana.md).
4. Animate with [`PROMPTS-veo3.md`](../hero-video/PROMPTS-veo3.md).
5. Then — and only then — start the build.
