# Build Prompt — Angel Heart Tattoo & Piercing Studio

> Paste everything below the line into a fresh Claude Code session opened in the project folder.
> Written 2026-07-30. Hero video is deliberately deferred — see §10.

---

## ⚠️ Do this before you paste

`D:` has **3.6 MB free**. Astro's `node_modules` needs ~300 MB. The build will fail on install.

Move the project to `E:` (888 GB free) first:

```powershell
robocopy "D:\Antigravity\Website outreach\Angel Heart Tattoo" "E:\Angel Heart Tattoo" /E /MOVE
cd "E:\Angel Heart Tattoo"
```

Then open Claude Code there and paste the prompt below.

---

# ↓ PASTE FROM HERE ↓

You are building the production website for **Angel Heart Tattoo & Piercing Studio**, a real
business in Rotherham, UK. This is a live commercial site for a real client — build it to ship.

## 0. Read these first

The design research is already done and lives in this repo. **Read all of these before writing
any code.** Do not invent a visual direction; one has been specified.

| File | What it gives you |
|------|-------------------|
| `design-research/00-BRAND-DIRECTION.md` | **The brief.** Palette, type, motion, layout rules, site architecture, booking form spec |
| `design-research/01-atelier-eva/DESIGN.md` | Warmth reference — the hue-rotated neutral system and the inverting outline button |
| `design-research/02-la-tatuajeria/DESIGN.md` | Type-scale confidence, three-colour discipline, mono micro-labels |
| `design-research/03-hype-tattoo/DESIGN.md` | Transform-led motion, fluid `clamp()` type, type-over-photography |
| `design-research/*/tokens.css` | Reference token files — **do not copy these wholesale**, they are the *source sites'* tokens |
| `hero-video/IMPLEMENTATION.md` | Exact hero video markup, encoding and scroll-scrub code for §10 |
| `business-info.md` | Raw client facts |

**Important:** the three `tokens.css` / `tailwind.config.js` files are extractions *of the
reference sites*. Angel Heart gets its own palette, defined in §3 below and in
`00-BRAND-DIRECTION.md`. Use the reference files to understand technique, not to copy values.

---

## 1. Register — read this twice

`00-BRAND-DIRECTION.md` was written before the client facts arrived and its examples lean
luxury. **Correct for this:**

Angel Heart is **not** a Brooklyn atelier. It is a **35-year-old Rotherham institution on the
first floor above a Coral bookmakers, with free parking and walk-ins welcome.** The design system
in the brand doc is right — warm ground, dark frame, candle amber, Fraunces — but the *voice* must
land as **trusted, established, local and unpretentious**, never as expensive or exclusive.

Concretely:
- The hero fact is **"35 years"**, not "curated" or "atelier" or "bespoke".
- **Walk-ins get equal billing with online booking.** Two CTAs, side by side, always.
- **Free parking** is a genuine selling point in Rotherham — say it plainly, more than once.
- Copy is plain-spoken British English. No "elevate", "journey", "curated", "sanctuary" in
  client-facing copy. Warm and direct, like Dave would actually talk.
- Prices are `££` — accessible. Never imply premium pricing.

---

## 2. Stack

- **Astro 5** + **Tailwind CSS 4**, TypeScript, static output (`output: 'static'`)
- **Zero client-side JS by default.** Use Astro islands only where genuinely needed:
  gallery filtering, mobile nav, FAQ accordion, form validation. Nothing else.
- Content collections for gallery items and FAQs so the client can edit markdown, not markup
- Deploy target: **Netlify** (Netlify Forms is used in §7)
- No CSS-in-JS, no component library, no animation library. Tailwind + a small amount of
  hand-written CSS for the token layer.

```
npm create astro@latest . -- --template minimal --typescript strict
npx astro add tailwind
```

---

## 3. Design tokens — build these first

Create `src/styles/tokens.css` with the Angel Heart palette and wire it into
`tailwind.config.js`. These are the real values; take them from here.

```css
:root {
  /* Brand */
  --ember:       #E0913A;  /* PRIMARY. Behaves like light, not paint. CTAs, glows, active states */
  --ember-dark:  #B36F26;  /* hover / pressed */
  --ember-glow:  #F5C88A;  /* focus rings, tinted panels */
  --sacred:      #A8231A;  /* devotional accent. Max twice per viewport. Also the error colour */
  --gold:        #C9A961;  /* hairline rules and small marks ONLY. Never a fill */

  /* Warm neutrals — the ground */
  --bone:        #F5EEE4;  /* default page background */
  --linen:       #E8DCCB;  /* raised surfaces, cards, alternating bands */
  --clay:        #C9A88C;  /* feature bands, nav bar */
  --stone:       #8A7864;  /* muted text on warm grounds */

  /* Warm ink — the frame. Note: WARM black (H≈20°), never blue-black */
  --ink-700:     #241C17;
  --ink-800:     #16120F;
  --ink-900:     #0B0908;  /* cinematic band background */

  /* Semantic */
  --success:     #4E7A4A;
  --warning:     #C08A2E;
  --error:       #A8231A;  /* reuses --sacred so the palette stays closed */
  --info:        #5A6B72;
}
```

**Non-negotiable colour rules:**
- **No cool greys anywhere.** Every neutral sits between H 18° and 32°. This single rule produces
  the "feeling of home". If you find yourself reaching for `gray-500`, you have made a mistake.
- `--ember` is light — lamps, glows, CTA fills, hover. Never a large flat field.
- `--sacred` appears at most twice per viewport. Never a button background.
- `--gold` is 1px rules and small marks only.
- Body copy on warm grounds is `--ink-800`, never `#000`.

**Type:**

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400..900&family=Archivo:wght@400..700&family=Overpass+Mono:wght@300;400&display=swap" rel="stylesheet">
```

- **Fraunces** — display/headings. Weight 600–700, `letter-spacing: -0.02em`, **sentence case
  always**. Uppercase reads as "shop"; sentence case reads as "home".
- **Archivo** — body/UI. 400, 16–18px, `line-height: 1.6`.
- **Overpass Mono** — micro-labels only, 12px, `letter-spacing: 0.1em`, uppercase. This is the
  *only* uppercase in the system. Use for: opening hours, address, price notes, section eyebrows.
- Fluid display sizing: `clamp(2.5rem, 6vw, 6.5rem)` for h1. Always `clamp()`, never raw `vw`.

**Shape & motion:**
- `border-radius: 0` is the default for everything. `9999px` only for avatars and the seal motif.
- Primary button = **2px outline that fully inverts on hover over 300ms**
  (`cubic-bezier(0.33, 1, 0.68, 1)`). This is the signature interaction — use it everywhere.
- **Animate `transform` and `opacity` only.** Never animate paint properties.
- No shadows. No bounce easing. Depth comes from colour-band contrast.
- Honour `prefers-reduced-motion: reduce` throughout.

---

## 4. Client facts — use verbatim, do not paraphrase

```
Business:  Angel Heart Tattoo & Piercing Studio
Artist:    Dave — Rotherham's longest-serving tattooist & piercer, 35+ years
Phone:     +44 1709 836009          (tel:+441709836009)
Email:     dave@angelhearttattoostudio.com
Domain:    angelheartstudio.co.uk
Address:   First floor, above Coral, 91 Middle Lane, Clifton, Rotherham, S65 3DG*
Parking:   FREE PARKING
CTAs:      "Book an Appointment Online"  +  "Walk-Ins Welcome"
Proof:     98% recommendation rate, 224 reviews, 2.2K social followers
Pricing:   ££ — accessible / fair local pricing
Services:  Custom tattooing · Traditional/flash · Cover-ups · Restoration work
           Professional body piercing · Walk-in slots · Online booking
```

`* postcode is a guess — see §12, must be verified before launch.`

**Address and phone must be byte-identical everywhere they appear** (footer, contact section,
schema, meta). Inconsistent NAP data actively damages local search ranking.

---

## 5. Page structure

Single-page site with anchor navigation, plus standalone `/aftercare`, `/privacy` and a
`/thanks` form-confirmation page.

| # | Section | id | Band | Job |
|---|---------|-----|------|-----|
| 1 | Hero | `#top` | dark | Video (deferred, §10) + 35 years + dual CTA |
| 2 | Trust bar | — | clay | 5 proof points, horizontal, no decoration |
| 3 | The Studio | `#studio` | warm | The room you'll sit in |
| 4 | Services | `#services` | warm | Tattooing + Piercing, equal weight |
| 5 | The Work | `#work` | dark | Filterable gallery |
| 6 | Meet Dave | `#dave` | warm | 35 years, one pair of hands |
| 7 | Piercing | `#piercing` | linen | Equal billing — it's in the business name |
| 8 | How it works | `#process` | warm | Kills first-timer fear |
| 9 | Reviews | `#reviews` | dark | 98% / 224 |
| 10 | Book | `#book` | dark | The form |
| 11 | Aftercare & FAQ | `#faq` | warm | Visible *before* booking |
| 12 | Visit | `#visit` | dark | Map, hours, parking, access, phone |

Band rhythm: dark → clay → warm → warm → dark → warm → linen → warm → dark → dark → warm → dark.
Full-bleed colour bands, content constrained to `max-width: 1280px` inside them.

### Section notes

**2 · Trust bar.** Five items in Overpass Mono, separated by `--gold` hairlines:
`35+ YEARS` · `98% RECOMMENDED` · `224 REVIEWS` · `FREE PARKING` · `WALK-INS WELCOME`.
Sticky-adjacent, immediately under the hero. This is the highest-value 60px on the page.

**5 · The Work.** Masonry-ish grid, filter chips: All / Custom / Traditional / Cover-ups /
Restoration / Piercing. Filtering is a small Astro island using CSS `display` toggling — no
library, no layout animation. Lightbox on click, keyboard-navigable, `Esc` to close.

**6 · Meet Dave.** Single-artist studio — this replaces the "crew" pattern from the HYPE
reference. Large portrait, his story in his own register, the 35-years fact, and what he
specialises in. This section carries more emotional weight here than on any reference site,
because there's one person and he's been doing it since ~1990.

**8 · How it works.** Four steps: *Get in touch or walk in* → *Chat through the idea (free)* →
*Deposit & book your slot* → *Session day & aftercare*. Say what a deposit is and that it comes
off the final price. First-timer reassurance is the conversion mechanism for this whole site.

**9 · Reviews.** Pull real review text if available; otherwise build the component with clearly
marked `TODO` placeholders. **Do not invent testimonials or attribute fake quotes to real people.**
The 98%/224 figures are client-supplied and can be stated.

**12 · Visit.** Free parking prominent. Embedded map (lazy-loaded `<iframe>`, `loading="lazy"`).
Opening hours — see §12, currently unknown. **State plainly that the studio is on the first
floor and there is stair access**, so wheelchair users aren't sent on a wasted trip. Being
honest about this is both right and better UX than silence.

---

## 6. Navigation

- Transparent over hero, solid `--ink-900` with a `--gold` hairline once scrolled past 80vh
- Left: wordmark "Angel Heart" in Fraunces
- Centre/right: Work · Services · Piercing · Dave · Visit
- Far right: phone number as a `tel:` link (visible on desktop, icon on mobile) + Book button
- Mobile: full-screen `--ink-900` overlay, one-word trigger. Trap focus, `Esc` closes, restore
  focus to the trigger on close.

---

## 7. Booking form — the most important component on the site

Full field spec is in `00-BRAND-DIRECTION.md` §7. Build it exactly.

**Delivery: Netlify Forms.**

```html
<form name="booking" method="POST" data-netlify="true" netlify-honeypot="bot-field" action="/thanks">
  <input type="hidden" name="form-name" value="booking">
  <p hidden><label>Don't fill this in: <input name="bot-field"></label></p>
  ...
</form>
```

Configure a Netlify email notification to `dave@angelhearttattoostudio.com`. No API keys, no
secrets in the repo.

**Fields, grouped:**

1. **What** — Tattoo / Piercing · New piece / Cover-up / Touch-up / Continuation
2. **The idea** — description (textarea), style, placement, approx size in cm, colour or black &
   grey, reference image upload (multi, `accept="image/*"`), any scarring or existing work in the area
3. **When & budget** — preferred days, preferred time of day, budget range,
   **"Is this your first tattoo?"** ← keep this field, it's the whole reassurance thesis
4. **You** — name, email, phone, over-18 confirmation (required), how did you hear about us

**Form design rules:**
- **Underline-only inputs**, no boxes. Softer, less bureaucratic.
- Focus state: `--ember` underline, 200ms.
- Never use red for hints *before* submission — use `--stone`. `--sacred` only for real errors
  after a failed submit.
- Submit = the inverting outline button.
- Every input has a real `<label>`. Errors linked with `aria-describedby`, `aria-invalid`, and
  announced via a polite live region.
- `/thanks` is a real page with a warm band, `--success`, and a genuine "here's what happens next,
  and roughly when" paragraph. Not a toast.

Beside the form, always visible: **"Prefer to just turn up? Walk-ins welcome."** plus the phone
number as a large tap target. Not everyone wants a form, and this client's business runs on
walk-ins.

---

## 8. SEO — local search is the commercial goal

Target keywords (from client): *tattoo studio Rotherham*, *body piercing Clifton*, *longest
serving tattooist Rotherham*, *walk-in tattoos South Yorkshire*, *Dave tattoo artist Rotherham*.

Work these into real headings and body copy naturally. **No keyword stuffing, no hidden text.**

Required:
- `<title>`: `Angel Heart Tattoo & Piercing Studio | Rotherham — 35 Years`
- Meta description mentioning Rotherham, Clifton, walk-ins and 35 years
- Open Graph + Twitter card, with an OG image (placeholder until real photography exists)
- `<html lang="en-GB">`
- Canonical to `https://angelheartstudio.co.uk/`
- `sitemap.xml` (`@astrojs/sitemap`) and `robots.txt`
- **`LocalBusiness` / `TattooParlor` JSON-LD** with: name, image, `@id`, url, telephone, full
  `postalAddress`, `geo`, `openingHoursSpecification`, `priceRange: "££"`, `areaServed`,
  `sameAs` for social profiles

Only include `aggregateRating` in schema if the 98%/224 figures come from a review platform the
client can point to. **Do not fabricate a rating** — invented review schema is a manual-action
risk and it is dishonest.

Semantic HTML throughout: one `<h1>`, correct heading order, `<nav>`, `<main>`, `<section>`,
`<address>` for the address block.

---

## 9. Accessibility & performance — treat as acceptance criteria, not aspirations

- WCAG 2.2 AA. **Test contrast against the brightest state**, not the average — especially any
  text over the hero.
- Full keyboard operability: nav, gallery filters, lightbox, FAQ accordion, form.
- Visible focus rings — `--ember`, 2px, `outline-offset: 2px`. Never `outline: none`.
- `prefers-reduced-motion: reduce` disables all transitions and the hero video.
- Alt text on every image. Decorative images `alt=""`.
- Lighthouse targets: **Performance ≥ 95, Accessibility 100, Best Practices ≥ 95, SEO 100**
  (measured before the hero video is added).
- LCP < 2.0s, CLS < 0.05, zero layout shift from fonts (`font-display: swap` + size-adjust).
- All images: AVIF with WebP fallback, explicit `width`/`height`, `loading="lazy"` below the fold.
- Use `100svh` for full-height sections, never `100vh`.

---

## 10. Hero video — build the socket, leave it empty

**The video does not exist yet and is being produced in parallel.** Build `Hero.astro` fully
wired so the files drop straight in with no layout change.

Contract:

```
public/media/hero-poster.avif      ← poster / reduced-motion still  (REQUIRED to look finished)
public/media/hero.webm             ← VP9 loop                        (dropped in later)
public/media/hero.mp4              ← H.264 fallback loop             (dropped in later)
```

Behaviour:
- Component takes a `hasVideo` boolean (default `false`, read from whether the files exist, or
  just a config constant in `src/config.ts`).
- `hasVideo === false` → renders the poster as a `background-image`, identical composition,
  scrim, headline and CTAs. **The page must look complete and shippable without any video.**
- `hasVideo === true` → renders the `<video autoplay muted loop playsinline preload="none">`
  exactly as specified in `hero-video/IMPLEMENTATION.md`, with deferred loading, save-data and
  reduced-motion bail-outs.
- The scrim gradient, `100svh` sizing, headline position and CTA layout are **identical in both
  states**. Flipping the flag must cause zero layout shift.

For now, generate a temporary poster: a `--ink-900` field with a subtle `--ember` radial glow
bottom-left, so the hero reads as intentional rather than broken. Mark it `TODO: replace`.

Do **not** build the scroll-progress sequence yet. Leave a commented stub in `Hero.astro`
pointing at `hero-video/IMPLEMENTATION.md` §"Technique 2".

**Hero copy:**

```
h1        Rotherham's longest-serving tattoo studio.
sub       Custom tattooing and professional piercing by Dave — 35 years, one pair of hands.
CTA 1     Book an appointment          (primary, inverting outline → #book)
CTA 2     Walk-ins welcome              (secondary, ghost → #visit)
micro     Free parking · First floor above Coral, Middle Lane, Clifton
```

---

## 11. Imagery — placeholders only

There is no photography yet. Build every image slot as a clearly-marked placeholder at the
correct aspect ratio, so real photos drop in without touching layout.

- Placeholder style: `--linen` field, centred Overpass Mono label naming what belongs there and
  the target ratio — e.g. `STUDIO INTERIOR · 3:2`, `DAVE — PORTRAIT · 4:5`, `WORK · 1:1`.
- Keep an `IMAGE-MANIFEST.md` at the repo root listing every slot: path, ratio, min dimensions,
  and what it should show. This is the client's shot list.

**Hard rule — do not generate or use AI-generated tattoo photographs for the gallery.** The work
gallery must be Dave's real work. Presenting generated tattoos as a studio's portfolio
misrepresents his skill to people choosing who will permanently mark their body. Placeholders
until real photos exist. Atmospheric generated imagery is fine for the hero and interior mood
only, and is being handled separately.

---

## 12. Missing information — surface, don't invent

These are genuinely unknown. Build the components, use obvious `TODO` placeholders, and list
every one in a `QUESTIONS-FOR-CLIENT.md` at the repo root. **Do not fill these with plausible
guesses** — wrong opening hours or a wrong postcode actively harms a local business.

1. **Opening hours** — needed for the Visit section *and* `openingHoursSpecification` schema
2. **Postcode** — `S65 3DG` above is inferred from the Clifton/Middle Lane area, not confirmed
3. **Domain mismatch** — website is `angelheartstudio.co.uk` but email is
   `@angelhearttattoostudio.com`. Confirm which is canonical before setting `canonical` and OG URLs
4. **Deposit amount / policy** and whether it comes off the final price
5. **Minimum age** for tattoos and for piercings, and ID/parental-consent policy
6. **Piercing price list** and jewellery material options (titanium? surgical steel?)
7. **Social profile URLs** — needed for `sameAs` schema (2.2K followers, platform unconfirmed)
8. **Where the 98% / 224 reviews live** — Facebook? Google? Determines whether rating schema is legitimate
9. **Other artists?** — brief implies Dave only; confirm before the site says "one pair of hands"
10. **Aftercare content** — Dave's actual instructions, not generic internet advice

---

## 13. Deliverables & definition of done

- [ ] `npm run build` produces a clean static site with no warnings
- [ ] Every section in §5 built, populated, and responsive at 360 / 768 / 1024 / 1440
- [ ] Zero cool greys anywhere — audit the compiled CSS for `#8`–`#a` neutrals with H outside 18–32°
- [ ] Hero looks finished and shippable with `hasVideo = false`
- [ ] Flipping `hasVideo` to `true` causes zero layout shift
- [ ] Booking form validates client-side, submits to Netlify, redirects to `/thanks`
- [ ] Phone and address byte-identical in footer, Visit section, and JSON-LD
- [ ] JSON-LD validates in Google's Rich Results Test
- [ ] Lighthouse: Perf ≥ 95, A11y 100, Best Practices ≥ 95, SEO 100
- [ ] Full keyboard pass with no mouse — nav, filters, lightbox, accordion, form
- [ ] `QUESTIONS-FOR-CLIENT.md` and `IMAGE-MANIFEST.md` written
- [ ] `README.md` covering local dev, deploy, how to add the hero video, and how to add gallery items

Work section by section. After each one, show me what you built and wait for a look before moving
on — do not build all twelve and present a finished site.

# ↑ PASTE TO HERE ↑
