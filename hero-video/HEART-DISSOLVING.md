# Concept G — "Heart Dissolving" · hero loop · **prompt pack**

> **Status:** briefed, nothing generated yet.
> **You generate:** keyframe in any text-to-image tool → motion in **Veo 3**.
> **Replaces:** the "tattoo being applied" stock clip currently in `public/media/`.
> **Then:** encode with §5 and update [`SOURCE.md`](SOURCE.md).

---

## The pitch

A small votive heart hangs weightless in near-black water. Threads of tattoo black bleed off it
and unfurl outward — smoke, then feathers, then the suggestion of a half-open wing — before
drawing back in and clearing. Eight seconds. Loops on the bloom.

## Why this one

**It is the brand name, and it is not a tattoo.** `design-research/00-BRAND-DIRECTION.md` §8 draws
the line: generated *atmosphere* in the hero is legitimate, generated *tattoos* are not, because a
fake tattoo on the homepage of a one-artist studio is a claim about Dave's skill. The hero this
replaces was a literal winged sacred heart inked on a chest — on-name, wrong side of the line. An
object suspended in water makes no claim about anybody's work.

It is also the only concept in this folder that is **surreal on purpose**. Everything else here is
photographic realism; this one is a still life that could not happen.

## Shot spec

| | |
|---|---|
| Framing | Macro. Heart upper-right of centre; lower third is empty black water |
| Lens | 100mm macro, T4 — deep enough to hold the whole heart sharp |
| Camera | Locked off. 2 % push at most |
| Light | Single warm key, low from frame left, 2000K. Deep falloff to `--ink-900` right and down |
| Motion | Heart turns 3–4° on an invisible thread; ink unfurls, spreads, draws back |
| Palette | `--ink-900` water, `--gold` metal, `--sacred` in the deepest ink, `--ember` key |
| Text-safe zone | Bottom half. Copy sits bottom-left — see `Hero.astro`, `align-items: flex-end` |

---

## 1 — Keyframe prompts (text-to-image)

Three variants of the same idea. **Roll G2 first** — it is the one where the surreal premise does
the work. A heart with literal wings moulded onto it is close to tattoo flash, which is what made
the old hero feel like a portfolio claim; letting the *ink* form the wings gets Angel Heart across
without drawing one.

House rule from [`PROMPTS-nano-banana.md`](PROMPTS-nano-banana.md): **prose, not keyword spam.** No
"8k, masterpiece, trending on artstation" — it makes results worse in every current model.

Generate at **16:9**. Roll 4–6 per variant; this kind of fluid form has a low hit rate.

### G2 — "The ink makes the wings" ⭐ roll this first

```
A small votive heart of hammered gold and tarnished tin, about the size of a plum, suspended
weightless in near-black water. It is a sacred heart: a simple, slightly irregular heart form
banded by a thin crown of thorns. It has no wings. The metal is old and hand-beaten, and the
light catches along its hammer marks and worn edges. It hangs in the upper right of the frame,
turned very slightly away from the camera.

Fine threads of black ink bleed away from the heart into the water and unfurl outward and
upward, drifting into soft forms that read as feathers and the suggestion of a half-open wing
before they dissolve. The ink is smoke-like and weightless, never a solid or graphic shape, and
the wing it suggests is only ever implied — the eye should complete it.

A single warm candlelight key rakes in low from frame left at 2000K. The light falls off deeply
to the right and downward. The lower third of the frame is empty near-black water with nothing
in it.

Shot on 35mm film with a fine, even grain, 100mm macro lens at T4. Warm colour science
throughout — every neutral is hue-rotated toward amber, and there is no cool grey or blue
anywhere in the image. Deep, generous shadow falloff with detail retained in the darks.

Quiet, devotional, still. Aspect ratio 16:9.
```

### G1 — "Votive gold", wings on the object

As G2, but replace the second sentence of paragraph one with:

```
It is a sacred heart: a simple, slightly irregular heart form banded by a thin crown of thorns,
with two small folded wings at its sides, beaten from the same old metal and worn smooth at the
tips.
```

Safer read, more literal. Watch it for costume-jewellery kitsch.

### G3 — "Lit from within"

As G2, but replace the whole first paragraph with:

```
A small heart cast in dark amber glass, about the size of a plum, suspended weightless in
near-black water. A single ember burns slowly inside it, so the glass glows from within and
throws a soft warm pool into the surrounding water. Its surface is uneven and hand-formed, full
of trapped bubbles and flaws that catch the internal light. It hangs in the upper right of the
frame.
```

The most text-safe of the three — the heart is its own light source, so everything around it can
fall to black. Also the most obviously unreal, if you want to push the surreal further.

### Must not appear — in any variant

Skin · hands · a tattoo · any text or lettering · glossy plastic or costume-jewellery finish ·
cool or blue water · a clean graphic heart silhouette · a fully-resolved, solid wing · anything
recognisably religious beyond the heart itself (no cross, no halo, no rays).

If your tool takes a negative prompt, that list is the negative prompt.

### Reject a keyframe if

1. The bottom half is not dark enough to take white copy. This is the one that kills heroes.
2. The ink reads as a solid black shape rather than as smoke — it will animate like a paper cut-out.
3. The heart has drifted to the far right edge. It must survive a centre crop to 9:16 (see §4).
4. There is any blue in the water. The whole palette is warm; one cool frame breaks it.

---

## 2 — Motion prompt (image-to-video, Veo 3)

**Mode: Frames to Video.** Pass the **identical keyframe into both the first-frame and last-frame
slots.** Veo interpolates an eight-second journey that departs from that composition and arrives
back at it exactly — a perfect loop with no crossfade needed. The prompt's job is to describe a
motion that naturally *wants* to return, which a bloom-and-dissipate does.

If Frames-to-Video is not on your tier, use plain Image-to-Video and fold the tail back with the
`xfade` recipe in [`SOURCE.md`](SOURCE.md).

```
The heart turns three or four degrees on its axis, as though hanging on an invisible thread,
and settles back to exactly where it started. Threads of black ink unfurl outward from it
through the water, reach their fullest feathered spread at about the halfway point, then draw
slowly back in and clear completely.

Fine sediment and dust drift through the warm key light. The light itself breathes very
slightly, brightening and easing back as a candle would, and the shadow falloff on the right
side of the frame deepens and lifts with it.

The camera is completely locked off — no push, no drift, no handheld movement, no rack focus.
Nothing else in the frame moves. By the final frame everything has returned precisely to its
opening position: same heart angle, same clear water, same light level.

Slow, weightless, devotional. Ambient audio only: faint low room tone, nothing else.
```

**For G3**, add before the last line:

```
The ember inside the glass pulses once, very slowly, like a heartbeat, and returns to its
starting brightness.
```

### Veo settings

```
Duration:     8s
Resolution:   1080p        (4K only if you intend to reframe later)
Aspect ratio: 16:9
Audio:        leave on — it is stripped at encode
```

### Reject a clip if

1. The ink resolves into a **literal, symmetrical pair of wings**. It should stay ambiguous; a clean
   angel-wing shape tips the whole thing into kitsch.
2. The heart drifts, bobs or swings. It should hang almost dead still — the ink is the motion.
3. The loop point pops. With identical first/last frames it usually doesn't, but check at full
   screen, not in a preview thumbnail.
4. Anything morphs. Veo will occasionally grow a second heart out of the ink. Re-roll, don't fix.

---

## 3 — What to send me

The raw 1080p clip, unencoded, dropped anywhere in the project. I'll take it from there: encode
both codecs, cut the poster, re-run the contrast table, and update `SOURCE.md`.

If you'd rather do it yourself, §5 is the whole recipe.

---

## 4 — Aspect ratio note

The hero `<video>` is `object-fit: cover` and [`Hero.astro`](../src/components/Hero.astro) ships
**one file for both breakpoints** — so a 16:9 clip gets centre-cropped hard on phones. Keep the
heart inside the middle 56 % of frame width and it survives.

If you want a proper mobile cut later, re-generate at 9:16 rather than cropping, and the component
needs a second `<source>` behind a `media` query. Not built yet.

---

## 5 — Encode recipe

Assumes Veo returned `veo-heart.mp4` and Frames-to-Video gave a clean loop (no crossfade step).

```bash
# 1 — grade to the site palette, strip audio, lock to 24 fps
GRADE="eq=brightness=-0.04:contrast=1.06:saturation=0.92,\
colorbalance=rs=0.02:bs=-0.05:rm=0.04:bm=-0.06:rh=0.02:bh=-0.03,\
curves=all='0/0 0.25/0.17 0.6/0.52 1/0.88',\
vignette=PI/5"

ffmpeg -y -i veo-heart.mp4 -an -vf "fps=24,$GRADE" \
  -c:v ffv1 -pix_fmt yuv420p loop-master.mkv

# 2 — deliverables, both silent
ffmpeg -y -i loop-master.mkv -an \
  -c:v libx264 -crf 25 -preset slow -pix_fmt yuv420p -movflags +faststart hero.mp4

ffmpeg -y -i loop-master.mkv -an \
  -c:v libvpx-vp9 -crf 35 -b:v 0 -row-mt 1 -deadline good -cpu-used 2 hero.webm

# 3 — poster from the loop's own first frame, so there is no pop when playback starts
ffmpeg -y -i loop-master.mkv -frames:v 1 -q:v 2 poster.png
ffmpeg -y -i poster.png -c:v libaom-av1 -still-picture 1 -crf 30 -cpu-used 4 \
  -pix_fmt yuv420p hero-poster.avif
ffmpeg -y -i poster.png -c:v libwebp -quality 72 hero-poster.webp
```

The grade is lighter than the one it replaces — Veo output is already dark and warm, so this only
crushes the blacks a little further and rolls the highlights off at 0.88 so the gold stops
shouting. The `PI/5` vignette puts the eye on the heart.

Drop all four files into `public/media/`. `HAS_HERO_VIDEO` in `src/config.ts` is already `true`
and nothing in the component changes.

---

## 6 — Acceptance checks

Before this replaces anything in `public/media/`:

1. **Loop point invisible** at full-screen playback.
2. **Contrast** — re-run the poster contrast table in `SOURCE.md`. Bone `#f5eee4` over the scrim
   must clear AAA (7:1) on the worst pixel in every band. **The gold is the risk here, not the
   water** — a specular hit on the metal is the brightest pixel in the frame.
3. **9:16 centre crop** still contains the whole heart.
4. **Budget** — `hero.webm` ≤ 2.5 MB, `hero.mp4` ≤ 3.5 MB, `hero-poster.avif` ≤ 80 KB.
5. **Provenance** — model, prompt and date recorded in `SOURCE.md`, replacing the Mixkit entry.
   Note there that this is **generated atmosphere, not a tattoo**, and why that clears §8 of the
   brand direction. That sentence is what stops someone reinstating the old hero in a year.
