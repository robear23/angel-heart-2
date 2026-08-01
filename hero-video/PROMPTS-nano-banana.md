# Nano Banana Pro — Keyframe Prompt Pack

> **Model:** Nano Banana Pro (Gemini 3 Pro Image)
> **Job:** generate the still keyframes that Veo 3.1 will animate
> **Then:** feed the outputs to [`PROMPTS-veo3.md`](PROMPTS-veo3.md)

---

## How to use this pack

1. **Generate the House Style plate first** (§0). It becomes your reference image for everything
   else — Nano Banana Pro accepts up to **14 reference images** in a single prompt, and passing the
   plate back in is what keeps six separate generations looking like one brand.
2. Generate each keyframe at **16:9** for desktop. Re-run at **9:16** for mobile — re-generate,
   don't crop.
3. Scroll concepts (A, D) need **matched frame pairs** — the last frame of one beat must be the
   first frame of the next. Generate the pair together and state the relationship in the prompt.
4. Nano Banana Pro responds to **natural description, not keyword spam.** No "8k, masterpiece,
   trending on artstation" — it makes results worse. Every prompt below is written as prose on
   purpose.

### Reference-image workflow

```
Pass 1  →  House Style plate                     (no refs)
Pass 2  →  Keyframe + [House Style plate]        (1 ref  — locks palette and grain)
Pass 3  →  Keyframe + [plate, previous keyframe] (2 refs — locks continuity for A and D)
```

---

## §0 — House Style plate

Generate this once. Keep the file. Attach it to every subsequent prompt.

```
A single reference plate establishing a photographic house style for a tattoo studio brand
called Angel Heart. Compose it as a four-panel grid on a warm cream background: top-left, a
close macro of candlelight falling across bare skin; top-right, a corner of a warm, lived-in
tattoo studio interior with a brass task lamp and a trailing plant; bottom-left, a flat swatch
row of five colours in this exact order — deep warm near-black #0B0908, candle amber #E0913A,
deep devotional red #A8231A, gold leaf #C9A961, warm bone cream #F5EEE4; bottom-right, a macro
of black ink pooling in a small steel cap under warm light.

Shot on 35mm film with a fine, even grain. Warm colour science throughout — every neutral is
hue-rotated toward amber, and there is no cool grey or blue anywhere in the image. Deep,
generous shadow falloff with detail retained in the darks. Soft practical light sources only:
candles, filament bulbs, brass lamps. No flash, no overhead fluorescents, no colour gels.

The overall mood is warm, quiet, intimate and expensive — a sanctuary rather than a shop.
Aspect ratio 16:9.
```

---

## §B — "Ember Breath" · primary loop keyframe

**Refs:** House Style plate. **Ratio:** 16:9 (and a separate 9:16 pass).

```
An extreme macro photograph of a healed sacred-heart tattoo across a person's collarbone and
upper chest, running diagonally from lower-left to upper-right of the frame. The tattoo is fine
black linework with delicate stippled shading and a single deep red #A8231A fill in the heart
itself, wrapped in softly drawn wings and topped with a small flame. The skin is warm, real and
softly textured — visible pores, fine hairs catching the light, the very slight raised sheen of
well-healed linework.

A single candle burns just outside the frame to the left. Its light rakes across the skin at a
low angle, picking out the texture of the ink and throwing a deep, smooth falloff into near-
black #0B0908 across the right third and the entire lower third of the frame. The warm key is
roughly 2000 Kelvin. There is no fill light and no second source.

Shot on a 100mm macro lens at T2.8 — extremely shallow depth of field, with only the heart
itself in critical focus and the shoulder and neck dissolving into soft bokeh. Fine 35mm film
grain. Warm colour science with amber-rotated neutrals; absolutely no cool tones.

The mood is still, intimate and reverent. The person is at rest, not being tattooed. No tattoo
machine, no gloves, no needles, no broken or irritated skin, no blood, no clinical equipment.
No text or lettering anywhere in the image. Aspect ratio 16:9.
```

**Check before you animate:** the right third and bottom third must read as near-black — that's
where the headline goes.

---

## §C — "Ink Bloom" · loop keyframe / mobile hero

**Refs:** House Style plate. **Ratio:** 9:16 primary, 16:9 secondary.

```
A macro photograph of a single drop of dense black tattoo ink suspended in clear warm water,
caught mid-bloom. The ink has unfurled into delicate, feathered tendrils that suggest — without
literally depicting — the shape of a wing. Fine filaments trail from the main mass, and the
denser core is almost opaque while the outer edges thin to translucent smoke.

The water is backlit by a single warm amber source at roughly #E0913A, so the ink reads as a
deep silhouette against a glowing gradient that falls off to near-black #0B0908 at every edge of
the frame. There are a few tiny suspended bubbles catching the light.

Shot on a 100mm macro lens at T4, locked off, with the bloom filling the central third of the
frame and the edges resolving to smooth, clean gradient with no detail. Fine film grain. Warm
colour science throughout — no blue, no cyan, no cool tones anywhere in the water.

The mood is hypnotic, weightless and quiet. No hands, no dropper, no tank edges, no glassware in
frame, no text or lettering. Aspect ratio 9:16.
```

**Why the edges matter:** smooth gradient at the frame edge is what makes this text-safe at any
crop.

---

## §A — "The Threshold" · scroll sequence, 4 matched keyframes

Generate these **in order**, passing each output as a reference into the next so the street, the
door and the interior stay continuous. Frames A2 and A3 are shared boundaries — A2 is the last
frame of Beat 1 *and* the first frame of Beat 2.

### A1 — Street, approach

**Refs:** House Style plate. **Ratio:** 16:9.

```
A wide photograph looking down a narrow city street at blue hour, shot from the eye level of
someone walking. The pavement is wet from recent rain and reflects the sky. The ambient light is
cold — around 6500 Kelvin — and everything in frame reads as desaturated slate blue and cold
grey: shuttered shopfronts, damp brick, a bare tree, parked cars.

Roughly forty metres ahead on the left sits one single warm rectangle of light: the glazed
frontage of a small tattoo studio, glowing amber #E0913A against all that cold. A hand-painted
sign above the door shows a sacred heart wrapped in wings. Warm light spills from the window
across the wet pavement in a long reflected streak — the only warmth in the entire frame.

Shot on a 24mm lens at T2.8. Deep focus, slight lens vignetting, fine 35mm film grain. The upper
third of the frame is dark sky and rooflines with no detail.

The mood is cold, quiet, and drawn toward that one warm light. No people in frame, no traffic,
no legible text on any sign or shopfront. Aspect ratio 16:9.
```

### A2 — The doorway (last frame of Beat 1 / first frame of Beat 2)

**Refs:** House Style plate + A1. **Ratio:** 16:9.

```
The same street and the same tattoo studio as the attached reference image, but the camera has
now moved forward until it is standing directly at the open doorway, about one metre from the
threshold. The doorframe fills the outer edges of the frame in cold silhouette.

Through the doorway we see the first warm depth of the interior: a brass task lamp, a trailing
plant on a shelf, the edge of a worn leather chair, and the soft suggestion of framed artwork
further inside. The frame is split almost exactly in half by colour temperature — cold blue
6500 Kelvin at the edges where we still stand, warm amber 2200 Kelvin through the opening.

Shot on a 24mm lens at T2.8. Fine film grain. The interior is slightly overexposed relative to
the exterior, so it glows.

The mood is the exact moment of arriving — cold behind, warm ahead. No people in frame, no
legible text or lettering. Aspect ratio 16:9.
```

### A3 — Inside, reception (last frame of Beat 2 / first frame of Beat 3)

**Refs:** House Style plate + A2. **Ratio:** 16:9.

```
Interior of the same small tattoo studio from the attached reference image, now fully inside and
about three metres past the door, looking further in. Everything in frame is warm — the cold
exterior is gone entirely.

The room is lived-in rather than clinical: warm bone-cream #F5EEE4 walls, a dark timber floor,
trailing plants on a shelf, a stack of well-thumbed art books, a worn leather waiting chair, a
brass lamp with a filament bulb, and framed flash-art design sheets hung in gold-edged frames
along the left wall. Deeper into the room, a soft pool of warm light marks an artist's station.

Shot on a 24mm lens at T2.8, deep focus, fine 35mm film grain. Warm colour science, amber-
rotated neutrals, generous shadow in the corners.

The mood is welcoming, quiet, and expensive without being cold. No people in frame, no tattoo
machines or needles visible, no legible text or lettering on any artwork or sign. Aspect ratio
16:9.
```

### A4 — The station, settle

**Refs:** House Style plate + A3. **Ratio:** 16:9.

```
The artist's station at the far end of the same tattoo studio from the attached reference image,
now filling the frame. A brass articulated task lamp with a warm filament bulb throws a soft pool
of amber light across a clean, freshly wrapped black leather tattoo chair. A small steel tray
sits beside it holding neatly arranged ink caps. Behind, the wall carries framed flash-art design
sheets and a shelf of trailing plants.

The light is entirely practical — the lamp, plus a second warm source out of frame right. Deep
falloff into warm near-black #0B0908 in the upper third and the corners.

Shot on a 24mm lens at T2.8. Fine 35mm film grain, warm amber colour science, no cool tones
anywhere in frame.

The mood is calm, prepared and inviting — a chair you would happily sit in. No people, no
needles, no tattoo machine in shot, no blood or medical waste, no legible text or lettering.
Aspect ratio 16:9.
```

---

## §D — "The Flash Wall" · scroll sequence, 2 matched keyframes

### D1 — Track start

**Refs:** House Style plate + A3 (so the room matches). **Ratio:** 16:9.

```
A photograph of a studio wall shot square-on at chest height, in a warm, lived-in tattoo studio.
The wall is warm bone cream #F5EEE4 and is densely hung with framed traditional flash-art design
sheets in thin gold-leaf #C9A961 frames — hearts, wings, roses, daggers, swallows, banners and
ornamental linework, drawn in black ink with flat red and amber fills on aged cream paper. The
frames are hung slightly irregularly, the way a wall accumulates over years rather than being
arranged in one go.

A brass wall lamp with a warm filament bulb sits in the upper left, throwing a soft pool of light
that falls off into shadow toward the right of the frame. A trailing plant hangs from a shelf on
the left. In the immediate foreground, slightly out of focus, the corner of a worn dark leather
chair enters the bottom-right of frame.

Shot on a 35mm lens at T2.8, with the wall in sharp focus and the foreground chair thrown soft.
Fine 35mm film grain, warm amber colour science, no cool tones.

The mood is warm, accumulated, personal — someone's life's work on a wall. The flash sheets are
drawings on paper, not photographs of tattooed skin. No people in frame, no legible words or
lettering in any of the artwork. Aspect ratio 16:9.
```

### D2 — Track end

**Refs:** House Style plate + D1. **Ratio:** 16:9.

```
The same wall, same studio and same lighting style as the attached reference image, but the
camera has tracked laterally to the right by about two metres, revealing a new stretch of the
same wall.

This section carries fewer, larger framed flash sheets with more space between them, a small
open shelf holding a stack of well-thumbed art books and a ceramic mug, and a second brass wall
lamp at the right edge just coming into frame. The foreground leather chair has passed out of
shot; instead, the soft out-of-focus edge of a trailing plant enters from the bottom left.

Shot on a 35mm lens at T2.8, matching the previous frame exactly in height, distance and
exposure. Fine 35mm film grain, warm amber colour science, no cool tones.

The mood and lighting must feel like the same continuous room, one moment later. No people in
frame, no legible words or lettering in any artwork. Aspect ratio 16:9.
```

---

## §E — "Hands & Lamp" · loop keyframe

**Refs:** House Style plate. **Ratio:** 16:9.

```
A close over-the-shoulder photograph of a tattoo artist's hands at work, wearing matte black
nitrile gloves. The hands are centred in frame, holding a tattoo machine in a relaxed, confident
grip, poised just above a stretched area of skin that is deliberately soft and unresolved at the
very bottom edge of the frame.

In the immediate foreground, thrown to heavy bokeh, sits a row of small steel ink caps filled
with black ink, catching warm highlights. A brass articulated task lamp with a warm filament bulb
rakes in hard from frame left at roughly 2200 Kelvin, modelling the gloves and the machine
against a deep warm near-black #0B0908 background. Fine dust drifts through the beam of light.

Shot on a 50mm lens at T2.0 — shallow depth of field, with only the hands and the machine head in
critical focus. Fine 35mm film grain, warm amber colour science, no cool tones.

The mood is focused, skilled and calm — craft, not clinic. Do not show a face, an open wound,
blood, redness, irritated skin, or any medical waste. Do not show the needle contacting skin. No
text or lettering in frame. Aspect ratio 16:9.
```

---

## §F — "The Sign" · loop keyframe

**Refs:** House Style plate + A1. **Ratio:** 16:9.

```
A wide exterior photograph of a small tattoo studio shopfront at blue hour, in light rain, shot
square-on from across a narrow street. Above the door hangs a hand-painted sign showing a sacred
heart wrapped in wings, lit from within so it glows deep amber #E0913A with the heart itself in
deep red #A8231A.

Warm light spills from the studio's large window across the wet pavement in the lower third of
the frame, reflecting in long vertical streaks. Behind the glass, warm and slightly out of focus,
we can see the interior — a brass lamp, plants, framed artwork — and the soft silhouette of one
person moving past the window.

The surrounding street is cold, around 6500 Kelvin: damp brick, dark shutters, a bare tree,
rain falling visibly through the glow of the sign. The contrast between the cold blue exterior
and the warm interior is the entire subject of the photograph.

Shot on a 35mm lens at T2.0, locked off, with the shopfront in sharp focus and the rain and
interior softened. Fine 35mm film grain.

The mood is "someone is in there, working late, and you would be welcome." No legible text or
lettering on the sign or anywhere in frame — the sign carries only the heart-and-wings symbol.
Aspect ratio 16:9.
```

---

## Prompting notes specific to this brand

**Say "warm colour science, no cool tones" every time.** It is the single most load-bearing
instruction in the pack — it is what produces "home" and it is the first thing the model drifts
away from across a long session.

**Always exclude text.** Every prompt ends with a no-lettering instruction. Real signage and
headlines go on in the browser as live HTML — sharper, translatable, accessible, and editable
without a re-render.

**Keep the squeamish stuff out.** Concepts B and E explicitly rule out needles contacting skin,
blood, redness and medical waste. A hero video that makes people flinch does not convert.

**Ask for what you want, not what you don't** — with the exception of those two categories above,
where the negative instruction genuinely helps.

**Generate three or four variants of every keyframe.** Keyframes are cheap; Veo generations are
not. Pick the strongest still *before* you spend a video credit on it.
