# Angel Heart Tattoo & Piercing Studio

Production website for a real studio in Clifton, Rotherham. Astro 7 + Tailwind 4, static
output, deployed to Netlify.

**Before launch, read [`QUESTIONS-FOR-CLIENT.md`](QUESTIONS-FOR-CLIENT.md).** Several client
facts are still unconfirmed and are marked `TODO` on the live pages rather than guessed at.

---

## Quick start

```bash
npm install
npm run dev          # http://localhost:4321
```

| Command | What it does |
|---------|--------------|
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Type-check, then build static output to `dist/` |
| `npm run preview` | Serve the built `dist/` locally |

`npm run build` runs `astro check` first and **fails on any type error**. A clean build
currently reports 0 errors, 0 warnings, 0 hints — keep it that way.

> **TypeScript is pinned to 6.x on purpose.** TypeScript 7's native compiler does not yet
> expose the programmatic API `astro check` depends on. Don't bump it to 7 until
> [withastro/roadmap#1321](https://github.com/withastro/roadmap/discussions/1321) lands.

---

## Project structure

```
src/
├── config.ts                  ★ every client fact lives here — see below
├── content.config.ts            collection schemas (gallery, faq)
├── content/
│   ├── gallery/                 one .md per portfolio piece
│   └── faq/                     one .md per question
├── layouts/BaseLayout.astro     <head>, SEO, JSON-LD, nav + footer
├── components/                  one per page section
├── lib/schema.ts                LocalBusiness / TattooParlor JSON-LD builder
├── pages/
│   ├── index.astro              the single-page site
│   ├── thanks.astro             form confirmation
│   ├── aftercare.astro
│   └── privacy.astro
└── styles/
    ├── tokens.css             ★ the design system
    └── global.css               base, components, utilities

public/media/                    poster, OG image, (hero video goes here)
```

---

## Editing client details

**All of it is in [`src/config.ts`](src/config.ts).** Change it once and it updates the
footer, the Visit section, the contact links, the meta tags and the JSON-LD together.

This is deliberate: **name, address and phone must be byte-identical everywhere they
appear.** Inconsistent NAP data actively damages local search ranking, and the fastest way
to get it wrong is to retype an address in a component. Don't — import it.

```ts
BUSINESS.phoneDisplay   // "+44 1709 836009"  — what people read
BUSINESS.phoneHref      // "+441709836009"    — tel: links and schema
BUSINESS.address.full   // the canonical one-liner
```

### Placeholders

Facts the client hasn't confirmed are filled with plausible stand-ins so the page reads as
finished, and each one carries `provisional: true`. That single flag does two different
things:

| | |
|---|---|
| On the page | Renders a small "Provisional — …" marker (`src/components/Provisional.astro`) |
| In JSON-LD | **Omits the property entirely** (`src/lib/schema.ts`) |

The asymmetry is the point. Placeholder hours on the page are a caveat a visitor can read;
placeholder hours in structured data become "Open now · Closes 6pm" in Google's local panel
and send someone to a locked door. Same reasoning keeps `aggregateRating` out until the
review platform is known — invented rating schema is a manual-action risk.

Setting a flag to `false` is what promotes a value from *shown* to *published*. Find every
one of them with:

```bash
grep -rn "provisional" src/
```

The full list, with what each placeholder currently claims, is in
[`QUESTIONS-FOR-CLIENT.md`](QUESTIONS-FOR-CLIENT.md).

---

## Motion

Scroll reveal is two attributes and no library:

```html
<div data-reveal-group>          <!-- children are numbered and cascade together -->
  <p data-reveal="up">…</p>      <!-- up | left | right | scale | rule | fade -->
</div>
```

Standalone `data-reveal` elements reveal on their own as they reach the viewport. A group
cascades its direct children when the container is reached — and a *nested* group is left
to trigger separately, which is what stops a tall section (the booking form) firing all at
once the moment its top edge appears. `--reveal-i` is a custom property, so anything nested
inside a numbered child inherits its place in the cascade.

The runner lives at the bottom of `src/layouts/BaseLayout.astro`; the CSS is
`src/styles/motion.css`; timings are tokens (`--duration-reveal`, `--reveal-stagger`,
`--reveal-shift`) that individual sections override locally — the hero is slower, the trust
bar quicker.

Three rules hold everywhere:

- **Transform and opacity only.** Nothing animates a paint or layout property, so it all
  stays on the compositor.
- **JavaScript off → nothing is ever hidden.** The pre-reveal state is scoped to a `.js`
  class set by an inline script in `<head>`. No script, no class, no hidden content.
- **`prefers-reduced-motion: reduce` → users are never opted into the hidden state at
  all**, not merely given a faster animation. A broken script therefore can't strand them
  with a blank page.

---

## Adding gallery items

Create a markdown file in `src/content/gallery/`:

```markdown
---
title: Custom sleeve
category: custom          # custom | traditional | cover-ups | restoration | piercing
ratio: "3 / 4"            # CSS aspect-ratio — drives the masonry rhythm
ratioLabel: "3:4"         # shown on the placeholder
order: 10                 # lower sorts first
image: /media/work/custom-01.avif    # omit to render a placeholder
alt: Full colour custom sleeve, healed
---

Optional description.
```

Without `image`, a marked placeholder renders at the right ratio. Add `image` and `alt`
together — never one without the other.

> **The gallery must be photographs of Dave's real work.** No AI-generated tattoos. Passing
> generated work off as a portfolio misrepresents his skill to people choosing who will
> permanently mark their body. Ratios and target sizes are in
> [`IMAGE-MANIFEST.md`](IMAGE-MANIFEST.md).

**Adding an FAQ** works the same way — a file in `src/content/faq/` with `question` and
`order`. The body is the answer, in markdown.

---

## Adding the hero video

The hero is built as an empty socket. Dropping the video in causes **zero layout shift** —
the box, the scrim, the headline and the CTAs are identical in both states.

1. Encode to the budgets in [`hero-video/IMPLEMENTATION.md`](hero-video/IMPLEMENTATION.md)
   (WebM ≤ 2.5 MB, MP4 ≤ 3.5 MB, both silent, both seamless loops).
2. Put the files at:
   ```
   public/media/hero.webm
   public/media/hero.mp4
   public/media/hero-poster.avif    ← replace the generated placeholder
   ```
3. Flip one constant in [`src/config.ts`](src/config.ts):
   ```ts
   export const HAS_HERO_VIDEO = true;
   ```

That's the whole change. The component already handles deferred loading (`preload="none"`,
started on `load`), and bails out to the poster on `prefers-reduced-motion`, Save-Data, or a
2G connection.

**The scroll-progress sequence is deliberately not built.** If it's wanted later, follow
*Technique 2* in `hero-video/IMPLEMENTATION.md` — a canvas plus a preloaded WebP image
sequence. Do not seek a `<video>` from scroll position; it stutters in every browser.

---

## Deploying to Netlify

Static site, no server, no environment variables, no secrets.

| Setting | Value |
|---------|-------|
| Build command | `npm run build` |
| Publish directory | `dist` |
| Node version | 20 or later |

### Then set up the form notification — this is required

The booking form uses **Netlify Forms**. It is detected automatically at deploy time from
the static HTML, but **nothing is emailed to anyone until you configure it**:

> Netlify dashboard → **Forms** → `booking` → **Settings** → **Form notifications** →
> *Add notification* → **Email notification** → `dave@angelhearttattoostudio.com`

Submissions also collect in the Netlify dashboard as a backup. Test it once after the first
deploy by sending a real enquiry — a booking form that silently drops enquiries is the worst
possible failure on this site.

The form posts `multipart/form-data` so reference-image uploads work, and redirects to
`/thanks` on success.

### Before going live

- [ ] Confirm the canonical domain — the site currently assumes `angelheartstudio.co.uk`,
      but the client's email is `@angelhearttattoostudio.com`
      ([QUESTIONS-FOR-CLIENT.md](QUESTIONS-FOR-CLIENT.md) #2)
- [ ] Confirm the postcode ([#1](QUESTIONS-FOR-CLIENT.md)) — the brief's guess appears wrong
- [ ] Replace the placeholder aftercare content with Dave's own instructions
- [ ] Send a test booking and confirm it arrives

---

## The design system

Read [`src/styles/tokens.css`](src/styles/tokens.css) — it *is* the Tailwind config.
Tailwind 4 is CSS-first, so there is no `tailwind.config.js`; the `@theme` block generates
the utilities (`bg-ember`, `text-ink-800`, `font-display`) and emits every value as a CSS
custom property.

The rules that matter, from
[`design-research/00-BRAND-DIRECTION.md`](design-research/00-BRAND-DIRECTION.md):

- **No cool greys, anywhere.** Every neutral sits in a narrow warm hue band. This single
  decision is what produces the "feeling of home". If you reach for `gray-500`, `slate-*` or
  `zinc-*`, you have made a mistake.
- **`--ember` is light, not paint.** Lamps, glows, CTA fills, hover. Never a large flat field.
- **`--sacred` appears at most twice per viewport.** Never a button background.
- **`--gold` is 1px rules and small marks only.** As a fill it looks like a wedding invitation.
- **`border-radius: 0`** is the default for everything.
- **Sentence case headings.** Uppercase reads as "shop"; sentence case reads as "home". The
  only uppercase in the system is Overpass Mono micro-labels.
- **Animate `transform` and `opacity`.** The signature inverting button drives its fill from
  a pseudo-element transform, not a `background-color` transition.

### Voice

Plain-spoken British English. Warm and direct — the way Dave would actually talk. Avoid
"elevate", "journey", "curated", "sanctuary", "bespoke". Prices are accessible, never
premium. Walk-ins get equal billing with online booking, always.

---

## Accessibility

Treated as acceptance criteria, not aspirations. Verified: one `<h1>` per page, no skipped
heading levels, visible focus rings throughout, full keyboard operation of the nav overlay,
gallery filters, lightbox, FAQ accordion and booking form, with focus trapped in the modals
and restored to the trigger on close. Form errors are linked with `aria-describedby` /
`aria-invalid` and announced through a polite live region. `prefers-reduced-motion` is
honoured throughout.

Hints stay `--stone` until a submit is actually attempted — red before submission is
hostile.

---

## The research this was built from

The design direction was specified before the build and should not be re-invented:

| File | What it gives you |
|------|-------------------|
| [`design-research/00-BRAND-DIRECTION.md`](design-research/00-BRAND-DIRECTION.md) | **The brief.** Palette, type, motion, layout, architecture |
| [`design-research/01-atelier-eva/`](design-research/01-atelier-eva/) | Warm hue-rotated neutrals; the inverting outline button |
| [`design-research/02-la-tatuajeria/`](design-research/02-la-tatuajeria/) | Type-scale confidence; mono micro-labels; underline-only inputs |
| [`design-research/03-hype-tattoo/`](design-research/03-hype-tattoo/) | Transform-led motion; fluid `clamp()` type |
| [`hero-video/`](hero-video/) | Hero concepts, prompts, encoding and scroll-scrub code |

The `tokens.css` files in `design-research/` are extractions of the *reference sites* — they
are there to explain technique, not to be copied. Angel Heart's own palette is
`src/styles/tokens.css`.
