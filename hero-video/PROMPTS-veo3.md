# Veo 3.1 — Image-to-Video Prompt Pack

> **Model:** Veo 3.1 · 8-second clips · 720p / 1080p / 4K · native synchronised audio
> **Input:** the keyframes from [`PROMPTS-nano-banana.md`](PROMPTS-nano-banana.md)
> **Output:** raw clips → [`IMPLEMENTATION.md`](IMPLEMENTATION.md) for encoding and wiring up

---

## The three Veo 3.1 modes used here

| Mode | Input | Used for |
|------|-------|----------|
| **Frames to Video** | first image + last image | Everything. Same image in both slots = perfect loop |
| **Image to Video** | one image + prompt | Fallback if Frames-to-Video is unavailable on your tier |
| **Scene Extension** | an existing clip | Stretching Concept A's beats past 8s if needed |

### The loop trick

For every concept marked **LOOP**, pass **the identical image into both the first-frame and
last-frame slots.** Veo interpolates an eight-second journey that departs from that composition
and arrives back at it exactly. The prompt's job is to describe a motion that *naturally* wants to
return — a breath, a flicker, a bloom that dissipates. Describe a one-way motion and the return
will look forced.

### Settings for every generation

```
Duration:     8s
Resolution:   1080p   (4K only if you plan to crop or reframe later)
Aspect ratio: 16:9    (re-generate at 9:16 for mobile — do not crop)
Audio:        leave on; strip it at encode
```

---

## ⭐ B — "Ember Breath" · LOOP

**Mode:** Frames to Video · **First frame:** `B-ember-breath.png` · **Last frame:** the same file

```
The candle flame just outside the frame flickers gently, and its warm light breathes across the
tattooed skin — brightening slightly, then easing back. The subtle shifts in the light rake
across the raised texture of the healed linework, making the fine stippled shading and the deep
red of the sacred heart glow and recede.

The person breathes once: the chest rises very slowly and almost imperceptibly, holds for a
beat, and settles back to exactly where it began. A few fine hairs on the skin catch the moving
light. The shadow falloff on the right side of the frame deepens and lifts with the flicker.

The camera is completely locked off — no push, no drift, no handheld movement whatsoever. The
100mm macro depth of field stays exactly as it is; nothing racks focus. By the final frame
everything has returned precisely to its opening position: same breath state, same flame
brightness, same shadow depth.

Warm, still, reverent, intimate. Ambient audio only: the faint room tone of a quiet space and
the soft sputter of a candle wick. No music, no voices.
```

**Negative prompt**
```
camera movement, zoom, pan, dolly, handheld shake, focus pull, tattoo machine, needle, gloves,
blood, redness, irritated skin, medical equipment, text, captions, watermark, subtitles, people
talking, fast motion, colour shift to blue or cool tones, flicker of the whole frame, flashing
```

---

## ⭐ A — "The Threshold" · SCROLL · three chained beats

Generate the beats **in order**. Each beat's last frame is the next beat's first frame, so the
three clips concatenate into one continuous move.

### Beat 1 — Street approach
**Mode:** Frames to Video · **First:** `A1-street.png` · **Last:** `A2-doorway.png`

```
The camera moves steadily forward down the wet street toward the glowing studio doorway, at the
even pace of someone walking with purpose. The warm rectangle of light ahead grows larger and
brighter in frame as we approach, and its reflection stretches and shifts across the wet
pavement below.

Fine rain falls continuously through the frame, catching the warm light as it passes near the
window and staying almost invisible in the cold blue areas. A faint mist of breath-cold air
hangs in the street. The cold blue ambient light stays constant; only the warm light ahead grows.

The camera is a smooth, constant-speed forward dolly at a fixed height — no bobbing, no
handheld shake, no acceleration or deceleration. A 24mm lens, deep focus throughout. The move
ends exactly at the open doorway, one metre from the threshold.

Cold, quiet, drawn forward. Ambient audio only: light rain on pavement, distant city hum. No
music, no voices, no footsteps.
```

**Negative prompt**
```
handheld shake, camera bob, zoom, speed ramp, people, pedestrians, cars driving, traffic, text,
signage lettering, captions, watermark, lens flare, warm light in the street, colour grade shift
```

### Beat 2 — Crossing the threshold
**Mode:** Frames to Video · **First:** `A2-doorway.png` · **Last:** `A3-reception.png`

```
The camera continues forward at exactly the same steady pace and passes through the open
doorway into the studio interior. The doorframe slides past the outer edges of frame and out of
shot.

As we cross the threshold the entire colour temperature of the image flips — the cold blue
6500 Kelvin exterior falls away behind us and the frame fills with warm amber 2200 Kelvin
interior light. This transition is the emotional centre of the shot: it should feel like warmth
arriving, a gradual wash across two or three seconds rather than an abrupt cut.

Inside, a trailing plant and the edge of a worn leather chair pass through the near foreground
with gentle parallax. The brass task lamp deeper in the room grows brighter in frame. Fine dust
drifts slowly through the warm light.

The camera remains a smooth, constant-speed forward dolly at a fixed height — no shake, no
acceleration, no rotation. 24mm lens, deep focus.

Arriving, welcomed, warm. Ambient audio only: the rain fading behind as we enter, soft interior
room tone. No music, no voices.
```

**Negative prompt**
```
handheld shake, camera bob, zoom, rotation, tilt, speed change, people, faces, doors closing,
text, lettering, captions, watermark, cool or blue interior light, hard cut, flash frame
```

### Beat 3 — Settle on the station
**Mode:** Frames to Video · **First:** `A3-reception.png` · **Last:** `A4-station.png`

```
The camera continues forward through the warm interior and slows to a gentle, natural stop as
the artist's station fills the frame. The deceleration should feel like arriving somewhere
intentionally, easing to rest over the final two seconds rather than braking.

As we move, the framed flash-art sheets on the left wall pass by with gentle parallax, and the
brass task lamp's pool of warm light spreads across the clean black leather chair. Fine dust
drifts through the lamp beam. The filament bulb glows steadily with the faintest warmth
variation.

The camera is a smooth forward dolly at a fixed height with a soft ease-out at the end — no
shake, no rotation, no zoom. 24mm lens, deep focus. The final frame comes to complete rest.

Calm, prepared, inviting. Ambient audio only: quiet interior room tone, the very faint hum of a
lamp. No music, no voices.
```

**Negative prompt**
```
handheld shake, zoom, rotation, abrupt stop, people, hands, faces, tattoo machine, needles,
blood, medical waste, text, lettering, captions, watermark, cool tones, overexposure
```

---

## C — "Ink Bloom" · LOOP

**Mode:** Frames to Video · **First frame:** `C-ink-bloom.png` · **Last frame:** the same file

```
The suspended drop of black ink continues to bloom outward in slow motion, its feathered
tendrils unfurling and spreading into the warm backlit water — then the whole form gradually
thins, disperses and draws back in on itself, returning to exactly the density, position and
silhouette it began with.

The movement is slow, weightless and continuous, like smoke underwater. A few tiny suspended
bubbles drift upward through the frame and out. The warm amber backlight stays perfectly
constant in brightness and position throughout.

The camera is completely locked off — no push, no drift, no rotation, no focus change. The
100mm macro depth of field is fixed. The edges of the frame remain smooth, clean gradient with
no detail entering at any point.

Hypnotic, weightless, quiet. Ambient audio only: soft underwater tone. No music, no voices.
```

**Negative prompt**
```
camera movement, zoom, focus pull, hands, dropper, pipette, glassware, tank edges, reflections
of a room, text, watermark, fast motion, turbulence, colour shift to blue or green, bright
flashes, particles entering frame edges
```

---

## D — "The Flash Wall" · SCROLL · single lateral track

**Mode:** Frames to Video · **First:** `D1-wall-start.png` · **Last:** `D2-wall-end.png`

```
The camera tracks smoothly and laterally to the right along the studio wall at a constant speed
and a fixed height, as if walking slowly past and looking at the framed artwork. The gold-framed
flash sheets slide steadily across frame.

Objects nearer the camera parallax faster than the wall behind them — the worn leather chair in
the near foreground drifts out of frame right early in the move, and a trailing plant enters
softly from the left toward the end. This depth separation is the most important part of the
shot.

The brass wall lamp's pool of warm light slides across the frame with the move, and a second
lamp comes into frame at the right. Fine dust drifts slowly through the light. The framed
artwork itself is completely static — nothing on the wall moves, morphs or changes.

The camera is a pure lateral dolly with no rotation, no zoom, no vertical drift and no
acceleration. 35mm lens, wall held in sharp focus throughout, foreground soft.

Warm, accumulated, unhurried. Ambient audio only: quiet studio room tone. No music, no voices.
```

**Negative prompt**
```
rotation, pan, zoom, vertical movement, handheld shake, speed change, artwork changing or
morphing, frames moving, people, hands, faces, text, lettering, legible words in artwork,
captions, watermark, cool tones, flicker
```

---

## E — "Hands & Lamp" · LOOP

**Mode:** Frames to Video · **First frame:** `E-hands-lamp.png` · **Last frame:** the same file

```
The artist's gloved hands make a few small, confident adjustments — the fingers shift their grip
slightly on the machine, the wrist settles, and the hands return to precisely the resting
position they started in. The movements are minimal and controlled, the way a skilled person
moves when they are concentrating.

Fine dust drifts slowly through the hard beam of the brass task lamp. The filament bulb's warmth
varies almost imperceptibly. The black nitrile gloves catch moving highlights as the hands
adjust.

The camera is locked off with no movement at all. 50mm lens, shallow depth of field held fixed —
no focus pull. By the final frame the hands are back exactly where they began.

Focused, skilled, calm. Ambient audio only: quiet room tone and the soft, steady buzz of a tattoo
machine at low volume. No music, no voices.
```

**Negative prompt**
```
camera movement, zoom, focus pull, face, head, eyes, needle touching skin, puncturing, blood,
redness, wounds, irritated skin, wiping, medical waste, gore, text, watermark, captions, fast
motion, jerky movement, extra fingers, deformed hands, glove tearing
```

**Note:** hands are the hardest thing for any video model to keep continuous across a loop point.
Budget three or four generations here and pick the cleanest return.

---

## F — "The Sign" · LOOP

**Mode:** Frames to Video · **First frame:** `F-the-sign.png` · **Last frame:** the same file

```
Light rain falls steadily through the frame, catching the amber glow of the hand-painted sign
and pooling in the reflections on the wet pavement below. The reflected light ripples gently as
raindrops land.

The illuminated sign breathes with a very subtle warmth variation, as if lit by a filament bulb
rather than neon — never blinking, never cutting out. Behind the window, the soft silhouette of
one person crosses slowly from left to right, passing fully out of frame well before the clip
ends, so the final frame is empty of people exactly like the first.

The camera is completely locked off — no drift, no push, no shake. 35mm lens, focus fixed on the
shopfront. The cold blue exterior light and the warm interior spill both stay constant in
intensity throughout.

Quiet, welcoming, late-evening. Ambient audio only: steady light rain, distant city hum, the
faint muffled sound of a room behind glass. No music, no voices.
```

**Negative prompt**
```
camera movement, zoom, pan, handheld shake, neon flicker, strobing, blinking sign, person
remaining in frame at the end, people on the street, cars, text, legible lettering, captions,
watermark, lightning, heavy storm, warm exterior ambient light
```

---

## Practical notes

**Generate the loop concepts first.** B and C are the lowest-risk and get you a shippable hero
fastest. A and D are the expensive, higher-variance work — do them once the direction is signed
off.

**Check the loop point before you encode.** Drop the clip into any editor, put the last frame
next to the first, and step across the boundary. If there's a pop, regenerate rather than trying
to fix it with a crossfade — crossfades on a locked-off macro shot are visible.

**Strip the audio.** Veo 3.1 generates synchronised audio by default and it's genuinely good, but
a web hero plays muted. Removing the track at encode saves 10–15% of file size for nothing lost.
Keep the audio version for Instagram cuts.

**Re-generate for 9:16, don't crop.** A 100mm macro composed for 16:9 loses its whole composition
when cropped to portrait. Run the same prompt with the 9:16 keyframe.

**If Frames-to-Video isn't on your tier**, use plain Image-to-Video with the same prompts and then
ping-pong the result at encode (`ffmpeg` filter: play forward, then reversed). You lose natural
physics on the reverse but you get a guaranteed seamless loop. Works well for C, poorly for E.
