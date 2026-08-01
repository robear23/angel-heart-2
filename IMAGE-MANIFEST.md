# Image manifest — the shot list

Every image slot on the site, at the aspect ratio it already reserves. **Photos drop in
without touching layout** — the placeholder boxes are the exact size the real image will be,
so nothing shifts when they're replaced.

Print this and hand it to whoever is shooting.

---

## How to use this file

1. Shoot to the ratio in the table. Crop to it before export — don't leave it to CSS.
2. Export to **AVIF** with a **WebP** fallback (see [Export settings](#export-settings)).
3. Drop the file at the path given.
4. Replace the `<Placeholder />` component with an `<img>` — or for gallery items, just add
   `image:` and `alt:` to the markdown file. See the README.

**Minimum dimensions** are for a 2× (retina) display. Bigger is fine; smaller will look soft.

---

## Priority 1 — the site looks unfinished without these

| # | Slot | Path | Ratio | Min size | What it needs to show |
|---|------|------|-------|----------|----------------------|
| 1 | **Dave — portrait** | `/media/dave-portrait.avif` | 4:5 | 1600 × 2000 | Dave, in the studio, looking at camera. Natural light if possible. This is the most important photo on the site — the whole "one pair of hands, 35 years" section rests on it. Not a posed corporate headshot; he should look like someone you'd sit down with. |
| 2 | **Studio interior — main room** | `/media/studio-main.avif` | 3:2 | 2400 × 1600 | The room a client actually sits in, wide enough to read as a space. Lights on, clean, tidy. This is the "feeling of home" shot — warm, lived-in, not clinical. |
| 3 | **Hero still** | `/media/hero-poster.avif` | 16:9 | 1920 × 1080 | Currently the first frame of the licensed stock hero loop — see [`hero-video/SOURCE.md`](hero-video/SOURCE.md). Replace with a real shot of Dave's studio when one exists: low light, warm lamp, shallow depth. **Must stay dark**: white headline text sits over it and has to pass contrast against the *brightest* part, and the check in SOURCE.md must be re-run. The poster has to be the video's own first frame or playback starts with a visible pop. Budget: 40 KB, hard ceiling 80 KB. |

---

## Priority 2 — sections that read thin without them

| # | Slot | Path | Ratio | Min size | What it needs to show |
|---|------|------|-------|----------|----------------------|
| 4 | **The workstation** | `/media/studio-workstation.avif` | 4:5 | 1600 × 2000 | The chair and the bench. Machines, inks, clean covering. Detail shot, portrait orientation. Should read *professional and hygienic* without looking like a hospital. |
| 5 | **Waiting area / reception** | `/media/studio-reception.avif` | 4:5 | 1600 × 2000 | Where people wait. Flash on the walls if there is any. |
| 6 | **Tattoo work in progress** | `/media/service-tattoo.avif` | 3:2 | 2400 × 1600 | Hands, machine, a piece being worked on. Close, warm, in focus. No identifiable faces unless the client has agreed. |
| 7 | **Piercing / jewellery** | `/media/service-piercing.avif` | 3:2 | 2400 × 1600 | Piercing station or jewellery laid out. Needs to make piercing look as considered as the tattooing — this section is a genuine differentiator. |
| 8 | **Jewellery display** | `/media/piercing-jewellery.avif` | 4:5 | 1600 × 2000 | The actual jewellery stocked. Titanium, gold, whatever is carried. Sharp and well-lit — people judge quality from this. |

---

## Priority 3 — the gallery

**Hard rule: these must be photographs of Dave's real work.** No AI-generated tattoos, ever.
Presenting generated work as a studio's portfolio misrepresents his skill to people choosing
who will permanently mark their body.

Each gallery item is a markdown file in [`src/content/gallery/`](src/content/gallery/). There
are currently **11 placeholder entries** — add, remove or rename freely.

| File | Path for photo | Ratio | Min size |
|------|----------------|-------|----------|
| `custom-01.md` | `/media/work/custom-01.avif` | 3:4 | 1200 × 1600 |
| `custom-02.md` | `/media/work/custom-02.avif` | 1:1 | 1400 × 1400 |
| `custom-03.md` | `/media/work/custom-03.avif` | 4:5 | 1300 × 1625 |
| `traditional-01.md` | `/media/work/traditional-01.avif` | 1:1 | 1400 × 1400 |
| `traditional-02.md` | `/media/work/traditional-02.avif` | 3:4 | 1200 × 1600 |
| `cover-ups-01.md` | `/media/work/cover-ups-01.avif` | 3:4 | 1200 × 1600 |
| `cover-ups-02.md` | `/media/work/cover-ups-02.avif` | 1:1 | 1400 × 1400 |
| `restoration-01.md` | `/media/work/restoration-01.avif` | 4:5 | 1300 × 1625 |
| `restoration-02.md` | `/media/work/restoration-02.avif` | 1:1 | 1400 × 1400 |
| `piercing-01.md` | `/media/work/piercing-01.avif` | 1:1 | 1400 × 1400 |
| `piercing-02.md` | `/media/work/piercing-02.avif` | 3:4 | 1200 × 1600 |

**Shooting the gallery:**

- Healed work photographs far better than fresh work. Fresh tattoos are red, shiny and
  swollen; healed ones show the actual line quality.
- Even, diffuse light. Direct flash flattens black-and-grey and blows out colour.
- Fill the frame with the tattoo. Crop tight.
- Cover-ups are worth a **before and after** pair — that is the most persuasive image a
  tattoo studio can have, and almost nobody publishes one.
- Get the client's permission, especially for anything identifiable.

---

## Priority 4 — social and branding

| # | Slot | Path | Size | Notes |
|---|------|------|------|-------|
| 9 | **Open Graph image** | `/media/og-image.png` | 1200 × 630 | ⚠️ Currently a generated placeholder (wordmark on the dark ground). Replace with real photography plus the wordmark once shots exist. This is what appears when the site is shared on Facebook or WhatsApp. |
| 10 | **Favicon** | `/favicon.svg` | vector | Currently a hand-drawn ember heart. Replace if there's a real logo mark. |

---

## The hero video — in place, licensed stock

Not photography, but it lives in the same folder. **Currently filled** with a licensed stock
clip (gloved hands tattooing a forearm, close-up). Provenance, licence, the contrast check and
the exact ffmpeg recipe are in [`hero-video/SOURCE.md`](hero-video/SOURCE.md) — read that
before swapping it.

| Path | Format | Actual | Budget | Ceiling |
|------|--------|--------|--------|---------|
| `/media/hero.webm` | VP9, no audio, seamless loop | 1.19 MB | 1.2 MB | 2.5 MB |
| `/media/hero.mp4` | H.264, no audio, seamless loop | 2.04 MB | 1.8 MB | 3.5 MB |

Stock is the stand-in, not the destination — footage of Dave's own hands at his own bench is
worth more than any licensed clip, and it is the one shot on this list that no stock library
can supply. Encoding technique is in
[`hero-video/IMPLEMENTATION.md`](hero-video/IMPLEMENTATION.md).

---

## Export settings

```bash
# AVIF — the file the site serves
ffmpeg -i source.jpg -c:v libaom-av1 -still-picture 1 -crf 30 -cpu-used 4 \
  -pix_fmt yuv420p output.avif

# WebP fallback for older Safari
ffmpeg -i source.jpg -c:v libwebp -quality 82 output.webp
```

**Targets:** gallery images under **120 KB** each, the big interior shots under **200 KB**,
the hero poster under **40 KB**. If a file is over budget, reduce the pixel dimensions before
raising the compression — resolution loss is far less visible than compression artefacts.

Every `<img>` needs an explicit `width` and `height` (or the aspect ratio it already has) and
`loading="lazy"` if it sits below the fold. Both prevent layout shift.
