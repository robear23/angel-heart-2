# Concept H — "The Sheet Breathes" · hero loop · **image-to-video pack**

> **Status:** keyframe exists (the traditional flash sheet, cream ground, red/amber/gold).
> **You generate:** motion in **Veo 3.1**, Frames-to-Video, identical first/last frame.
> **Source still:** the flash collage — see [`../imagery/PROMPTS-wallpaper-collage.md`](../imagery/PROMPTS-wallpaper-collage.md) §1.
> **Then:** encode with §5 below and update [`SOURCE.md`](SOURCE.md).

---

## Read this before you generate anything

**The still is not hero-ready yet, and motion will not fix it.** The sheet is bright cream
`#F5EEE4` in every corner. `Hero.astro` sets bone `#f5eee4` copy at `align-items: flex-end` —
bone on cream is roughly 1.1:1. The poster frame will be illegible before a single frame plays.

`PROMPTS-wallpaper-collage.md` already flags this: the Flash Sheet is rated **"Poor — busy
everywhere"** for text over it. Three ways out, in order of how well they work:

| | Fix | Cost |
|---|---|---|
| **A** ⭐ | Re-light the still first (§0), so the lower-left falls to warm shadow, *then* animate | One extra image gen |
| **B** | Use it as a section band background — "The Work" opener, footer — not the hero | Free; loses the hero |
| **C** | Keep it bright and push the `Hero.astro` scrim to ~0.9 alpha over the copy zone | Free, but a 90 % scrim on a cream sheet reads as mud |

Everything below assumes **A**. If you skip §0 the motion prompts still work — you'll just have a
beautiful hero nobody can read the headline on.

**This clears §8 of the brand direction.** These are *drawings on paper*, not a tattoo on skin, so
animating them makes no claim about Dave's work. Record that sentence in `SOURCE.md` when it ships
— it's what stops someone pulling it in a year for the wrong reason.

---

## 0 — Re-light pass (image edit, before any video)

Feed the existing flash sheet into any image-edit model with this. Do **not** ask it to redraw
anything — only the light changes.

```
Keep every drawing on this sheet exactly as it is — same designs, same positions, same linework,
same colours, unchanged in every detail. Change only the lighting on the paper.

Relight the sheet as though a single candle sits just outside the frame at the upper right. The
upper-right quarter of the paper stays warm and clearly lit as it is now. From there the light
falls away smoothly and continuously across the sheet, so the lower-left third sits in deep warm
shadow — the drawings there are still faintly visible in the dark, but the cream paper reads as
a deep warm brown rather than cream. The falloff is a soft, even gradient with no hard edge and
no visible light shape.

Add a gentle warm vignette at all four corners. The colour stays entirely warm — every shadow is
amber-brown, with no cool grey and no blue anywhere. Fine paper grain remains visible in the lit
areas.

No letters, words or numbers anywhere. Aspect ratio 16:9.
```

**Reject the relight if:** the drawings have changed shape at all · the shadow has a hard edge or
reads as a cast shadow from an object · the shadowed area has gone grey or blue instead of warm
brown · the lower-left has gone so dark the linework has vanished entirely (you want it *present*
but quiet — that's the whole charm).

---

## 1 — Motion prompt ⭐ primary · LOOP

**Mode:** Frames to Video. Pass the **relit sheet into both the first-frame and last-frame slots.**
Veo interpolates an eight-second journey that departs and returns exactly — a seamless loop with
no crossfade.

The whole design problem here: a flat drawing on paper has no depth to parallax and no subject to
move. So **you animate the light and the air in front of it, never the artwork.** Thirty separate
hand-drawn designs is the highest morph risk of any image in this project — every one of them is
something Veo can grow an extra wing on. The prompt's main job is to hold them still.

```
A single sheet of tattoo flash art lies completely flat and perfectly still, filling the frame.
Nothing drawn on the sheet moves, changes, redraws or morphs at any point — every heart, wing,
swallow, rose, dagger and ribbon stays exactly as it is, frozen as ink on paper.

The only motion is light. A candle just outside the upper right of frame flickers gently, and its
warm glow breathes across the paper — brightening slowly, then easing back. As it breathes, the
shadow across the lower left deepens and lifts with it, and the gold and red fills catch the
shifting light and glow a little warmer before settling. The raking light picks out the fibre of
the paper and the faint texture of the ink where it sits on the surface.

A few fine dust motes drift slowly through the warm light in front of the sheet, catching it as
they pass and falling out of frame.

The camera is completely locked off — no push, no zoom, no drift, no handheld movement, no rack
focus. The sheet stays perfectly parallel to the sensor. By the final frame everything has
returned precisely to where it began: same light level, same shadow depth, same dust clear.

Still, warm, patient, hand-made. Ambient audio only: faint quiet room tone. No music, no voices.
```

**Negative prompt**

```
camera movement, zoom, pan, push in, dolly, handheld shake, focus pull, artwork changing,
drawings morphing, lines redrawing, hearts beating, wings flapping, ink spreading, new designs
appearing, designs disappearing, paper curling, paper lifting, pages turning, hands, fingers,
people, text, letters, words, numbers, signatures, captions, watermark, strobing, whole-frame
flicker, colour shift to blue or cool grey, fast motion
```

---

## 2 — Variant · "The Flash Wakes" · LOOP · higher risk

Same setup, but the drawn flames actually burn. Genuinely lovely when it lands and completely
worth two or three rolls — the sheet stays a still drawing except the fire, which is exactly the
kind of detail someone notices on their second visit.

It is also where Veo will most happily start redrawing hearts. Roll §1 first and bank a shippable
clip before you spend credits here.

Replace paragraph one and two of §1 with:

```
A single sheet of tattoo flash art lies completely flat and perfectly still, filling the frame.
Every design on it stays frozen as ink on paper — the hearts, wings, swallows, roses, daggers and
ribbons do not move, change or redraw at any point.

The one exception is the flames. The drawn flames rising from the flaming hearts flicker gently
in place, as though the ink itself were burning — the amber tongues wavering and licking upward a
few millimetres, still drawn in the same flat hand-inked style with the same hard black outline,
never becoming photographic fire, never casting light, never leaving the shape they occupy on the
paper. Every flame returns to its exact starting form by the final frame.

A candle just outside the upper right of frame flickers gently, and its warm glow breathes across
the paper — brightening slowly, then easing back. As it breathes, the shadow across the lower left
deepens and lifts with it, and the gold and red fills catch the shifting light.
```

Then continue with the dust, camera and mood paragraphs from §1 unchanged.

**Add to the negative prompt:** `photographic fire, realistic flame, smoke, glowing embers, light
emitted from the drawings, flames spreading, paper burning, scorch marks, flames leaving their
outlines`

---

## 3 — Veo settings

```
Duration:     8s
Resolution:   1080p        (4K only if you intend to reframe later)
Aspect ratio: 16:9         (re-generate at 9:16 for mobile — do not crop)
Audio:        leave on — it is stripped at encode
Mode:         Frames to Video, identical image in both slots
```

## Reject a clip if

1. **Any drawing has changed.** Step through at full screen and watch the small designs at the
   edges — that's where a heart quietly grows a third wing. This is the failure mode here; budget
   three or four rolls.
2. **The camera moved.** Even a 2 % push looks wrong on a flat sheet — it reads as a zoom on a
   scan, not as a camera. This is the one concept in the folder where the push is *not* optional
   to omit.
3. **The lower-left lifted out of shadow** at the brightest point of the light breath. The copy
   sits there; if the breath makes it legible-then-illegible, the headline flickers.
4. **The whole frame pulses** rather than the light raking across it. A global brightness pump
   reads as a compression artefact, not candlelight.
5. **Any lettering appeared in a ribbon.** Regenerate, don't retouch — squiggle-text reads as fake
   instantly.

---

## 4 — Aspect ratio note

Hero `<video>` is `object-fit: cover` and [`Hero.astro`](../src/components/Hero.astro) ships one
file for both breakpoints, so 16:9 gets centre-cropped hard on phones. A dense edge-to-edge sheet
survives that better than any other concept in this folder — there's no subject to lose. But the
**lit/shadowed gradient does not survive it**: a centre crop keeps the middle and throws away the
lower-left shadow the copy needs.

If this ships as the hero, re-run §0 and §1 at 9:16 with the shadow moved to the bottom third
rather than the lower-left corner, and add a second `<source>` behind a `media` query. Not built.

---

## 5 — Encode recipe

**Do not reuse the grade from [`SOURCE.md`](SOURCE.md) or [`HEART-DISSOLVING.md`](HEART-DISSOLVING.md)
§5.** Both crush blacks on already-dark footage. This clip is the opposite problem — a bright
cream sheet where the risk is the *highlights*, not the shadows.

```bash
# 1 — grade to the site palette, strip audio, lock to 24 fps
#     brightness down harder, highlights rolled off at 0.78 so the cream paper stops shouting,
#     stronger vignette (PI/3.5) to hold the corners down under the copy.
GRADE="eq=brightness=-0.10:contrast=1.04:saturation=0.94,\
colorbalance=rs=0.03:bs=-0.06:rm=0.04:bm=-0.06:rh=0.02:bh=-0.04,\
curves=all='0/0 0.3/0.22 0.65/0.55 1/0.78',\
vignette=PI/3.5"

ffmpeg -y -i veo-flash-sheet.mp4 -an -vf "fps=24,$GRADE" \
  -c:v ffv1 -pix_fmt yuv420p loop-master.mkv

# 2 — deliverables, both silent
#     NOTE: fine linework at high detail density is expensive. Expect to land above the
#     dark-footage budgets; check §6.4 before accepting these CRFs.
ffmpeg -y -i loop-master.mkv -an \
  -c:v libx264 -crf 24 -preset slow -pix_fmt yuv420p -movflags +faststart hero.mp4

ffmpeg -y -i loop-master.mkv -an \
  -c:v libvpx-vp9 -crf 33 -b:v 0 -row-mt 1 -deadline good -cpu-used 2 hero.webm

# 3 — poster from the loop's own first frame, so there is no pop when playback starts
ffmpeg -y -i loop-master.mkv -frames:v 1 -q:v 2 poster.png
ffmpeg -y -i poster.png -c:v libaom-av1 -still-picture 1 -crf 30 -cpu-used 4 \
  -pix_fmt yuv420p hero-poster.avif
ffmpeg -y -i poster.png -c:v libwebp -quality 72 hero-poster.webp
```

**Why the CRFs are lower here.** Every previous hero in this project was dark and grainy, where
25/35 hides artefacts. Dense fine black linework on flat cream is the hardest case for a video
codec: mosquito noise around the strokes shows immediately, and flat cream areas band. Start at
24/33, look at it full screen, and go lower before you go higher.

---

## 6 — Acceptance checks

1. **No drawing changed** across the eight seconds, checked at full screen — not a preview thumbnail.
2. **Loop point invisible.**
3. **Contrast** — re-run the poster contrast table in [`SOURCE.md`](SOURCE.md). Bone `#f5eee4` over
   the scrim must clear AAA (7:1) on the **worst** pixel in every band. This clip is the most
   likely in the project to fail it, and it must be checked on the frame where the candle breath
   is *brightest*, not on the poster frame.
4. **Budget** — `hero.webm` ≤ 2.5 MB, `hero.mp4` ≤ 3.5 MB, `hero-poster.avif` ≤ 80 KB. If linework
   blows the ceiling, drop the loop to 6 s before you raise the CRF.
5. **9:16 centre crop** still has a dark band under the copy — see §4.
6. **Provenance** — model, both prompts (§0 relight and §1 motion) and date recorded in `SOURCE.md`,
   replacing the Mixkit entry. Note there that this is **generated flash art on paper, not a
   tattoo**, and why that clears §8 of the brand direction.
```
