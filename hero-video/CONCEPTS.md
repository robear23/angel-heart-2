# Angel Heart — Hero Video Concepts

> **Phase:** Design research. Nothing generated yet — these are the briefs.
> **Tools:** Nano Banana Pro (Gemini 3 Pro Image) for keyframes → Veo 3.1 for motion
> **Companion files:** [`PROMPTS-nano-banana.md`](PROMPTS-nano-banana.md) ·
> [`PROMPTS-veo3.md`](PROMPTS-veo3.md) · [`IMPLEMENTATION.md`](IMPLEMENTATION.md)

---

## The two techniques

### Seamless loop
An 8-second clip that returns exactly to its opening frame, so it can play forever with no visible
cut. **Veo 3.1's "Frames to Video" makes this trivially achievable**: supply the *same* image as
both the first and the last frame and it interpolates an 8-second journey that departs from and
returns to that exact composition.

- **Best for:** atmosphere, texture, mood. The hero you scroll *past*.
- **Cost:** one Veo generation, one Nano Banana keyframe.
- **Weight:** ~1.5–3 MB delivered.
- **Risk:** low.

### Scroll-progress
The video does not play on its own — its playhead is bound to scroll position. Scroll down, the
camera moves forward. Stop, it stops. Scroll up, it reverses.

- **Best for:** narrative. A journey the visitor *drives*.
- **Cost:** one to three Veo generations plus a frame-extraction and encoding step.
- **Weight:** ~2.5–4 MB delivered (image sequence) — see [`IMPLEMENTATION.md`](IMPLEMENTATION.md).
- **Risk:** medium. Needs careful preloading or it stutters.

**Recommendation: build one of each.** A seamless loop as the top-of-page hero (fast, safe, always
works), and a scroll-progress sequence deeper down as the transition into *The Studio* section.
That gets the wow without betting the above-the-fold experience on it.

---

## ⭐ CONCEPT B — "Ember Breath" · **primary loop pick**

### The pitch
Extreme macro across a healed sacred-heart tattoo on a collarbone. A candle burns just out of
frame; its light breathes across the skin, catching the raised texture of the linework and the
gold-leaf-fine highlights in the shading. The chest rises and falls once, almost imperceptibly.
Eight seconds. Loops on the breath.

### Why it's the pick
It does three jobs in one shot. It is **gorgeous tattoo visual** — the work is the entire subject,
in loving macro. It is **home** — candlelight, skin warmth, stillness, a body at rest rather than
under the needle. And it is **the brand name made literal**: Angel Heart, a sacred heart, lit by a
flame. The whole identity in a single frame.

It's also the safest technically: no camera move to go wrong, no continuity to break, and the
subject is soft and dark enough that headline type sits over it cleanly.

### Shot spec
| | |
|---|---|
| Framing | Extreme close-up, collarbone / upper chest, diagonal across frame |
| Lens | 100mm macro, T2.8, very shallow depth of field |
| Camera | Locked off. Only a 2–3% slow push if any |
| Light | Single candle, frame left, warm 2000K. Deep falloff to `--ink-900` on the right |
| Motion | Candle flicker; one full breath cycle; faint bloom shift |
| Palette | `--ink-900` shadow, `--ember` flame light, skin, `--sacred` in the tattoo's red |
| Text-safe zone | Right third and lower third fall to near-black — put the headline there |

### Loop strategy
Nano Banana keyframe → Veo 3.1 **Frames to Video** with that same image as *both* first and last
frame. The breath cycle and flicker are what fill the eight seconds.

---

## ⭐ CONCEPT A — "The Threshold" · **primary scroll pick**

### The pitch
The film opens outside on a cold blue-hour street. Rain on the pavement, everything at 6500K,
unwelcoming. Ahead, one warm rectangle of light: the studio door. As the visitor scrolls, the
camera pushes forward — through the door, past the reception plants, into the amber interior —
and settles on an artist's station: the lamp, the clean-wrapped chair, flash art on the wall.

Scroll drives the entire journey. Stop scrolling and you're standing in the doorway.

### Why it's the pick
This is the brief rendered as a camera move. "A feeling of home, of wanting to be in that studio"
*is* a threshold crossing, and the **colour temperature shift from 6500K blue to 2200K amber does
the emotional work without a word of copy.** The visitor physically performs the act of coming in
from the cold.

It also solves a real conversion problem: nervous first-timers want to see the room before they
commit. This shows them the room, and lets them approach it at their own pace.

### Shot spec
| | |
|---|---|
| Structure | Three 8s Veo clips, or one clip if you can get the full move in 8s |
| Beat 1 (0–33%) | Street exterior, blue hour, rain sheen, warm door light ahead |
| Beat 2 (33–66%) | Through the doorway — the temperature flip happens here |
| Beat 3 (66–100%) | Interior settle on the artist's station, lamp warm, work on walls |
| Lens | 24mm, T2.8. Wide enough to feel like walking, not zooming |
| Camera | Steady forward dolly at constant speed. No handheld shake |
| Palette | Beat 1 cold slate/blue → Beat 3 `--bone`, `--clay`, `--ember` |
| Text-safe zone | Upper third stays dark across all three beats |

### Scroll strategy
Generate three clips using Veo 3.1 **Frames to Video**, chaining them: the last frame of Beat 1 is
the first frame of Beat 2, and so on. Concatenate, extract to an image sequence, bind to scroll on
a canvas. Full method in [`IMPLEMENTATION.md`](IMPLEMENTATION.md).

---

## CONCEPT C — "Ink Bloom" · loop, abstract

### The pitch
Macro on a single drop of tattoo black entering warm, amber-lit water. It blooms, unfurls, turns
into something between smoke and a feather and a wing — then settles back to clear.

### Why it works
The most **text-safe** of all six concepts: the centre of frame is high-contrast but the edges are
smooth gradient, so a headline can sit anywhere. It is also the cheapest to iterate — no room to
dress, no anatomy to get right, no continuity. Abstract enough that nobody questions whether it's
"real", which sidesteps the honesty issue entirely.

Wing-adjacent forms in the bloom give a quiet nod to *Angel* without a literal wing anywhere.

### Shot spec
| | |
|---|---|
| Framing | Macro tank, ink entering from top of frame |
| Lens | 100mm macro, T4 for a slightly deeper field |
| Camera | Locked off |
| Light | Warm backlight, `--ember` through the water, deep falloff to black |
| Motion | Bloom out and dissipate — the natural loop |
| Palette | `--ink-900`, `--ember`, `--ember-glow` |

### Loop strategy
Same-frame Frames-to-Video. Alternatively generate a bloom and **ping-pong** it (play forward,
then reverse) — a technique that guarantees a seamless loop from any clip, at the cost of slightly
unnatural physics on the reverse.

**Best used as:** the mobile hero. Light, abstract, reads at any crop.

---

## CONCEPT D — "The Flash Wall" · scroll, lateral

### The pitch
The camera tracks sideways along the studio wall: framed flash art, hand-painted signs, a shelf of
plants, a worn leather chair passing through the foreground, a warm lamp, more frames. Scroll
drives the lateral movement — it's a gallery you walk along.

### Why it works
It is the only concept that **doubles as the work showcase**. It is also the most literal
expression of "lived-in" — a wall that has accumulated over years reads as home in a way a clean
studio never does.

### Shot spec
| | |
|---|---|
| Framing | Wall parallel to sensor, chest height |
| Lens | 35mm, T2.8 |
| Camera | Constant lateral dolly, left to right |
| Light | Practical warm lamps in shot, pools of light and shadow |
| Motion | Foreground objects parallax past — this sells the depth |
| Palette | `--linen` wall, `--clay`, `--gold` frames, `--ember` lamps |

### Scroll strategy
Lateral tracks scrub beautifully because motion is uniform. Same canvas technique as Concept A.

**Caution:** if the framed art is AI-generated, it must be visibly *flash* — traditional design
sheets, not photographs of tattooed skin. See the honesty note in
[`../design-research/00-BRAND-DIRECTION.md`](../design-research/00-BRAND-DIRECTION.md#8-a-note-on-imagery-honesty).

---

## CONCEPT E — "Hands & Lamp" · loop

### The pitch
Close on an artist's gloved hands at work. A warm task lamp rakes across from the left. Ink caps
sit in the immediate foreground, thrown to soft bokeh. The machine moves in small, confident
strokes. We never see a face and we never see broken skin — just craft, warmth and focus.

### Why it works
Craft is trust. This is the shot that says *the person doing this knows exactly what they're
doing*, which is the second thing a nervous client needs after "the room looks nice".

Keeping it above the work — hands, lamp, ink caps, no wound — sidesteps the squeamishness problem
that kills a lot of tattoo-site heroes.

### Shot spec
| | |
|---|---|
| Framing | Over-shoulder, hands centre-frame, ink caps foreground left |
| Lens | 50mm, T2.0, shallow |
| Camera | Locked, or a 3% drift |
| Light | Single warm task lamp, hard-ish key from frame left |
| Motion | Small hand movements, steam or dust drifting through the light beam |
| Palette | `--ink-800`, nitrile black, `--ember` lamp, skin |

### Loop strategy
Same-frame Frames-to-Video. Hand motion is the hardest thing for a video model to keep continuous
— generate several takes and pick the one that returns most cleanly.

---

## CONCEPT F — "The Sign" · loop

### The pitch
Exterior, blue hour, light rain. The Angel Heart sign — a sacred heart wrapped in wings — glows
above the door. Warm light spills from the window across wet pavement. Inside, a silhouette moves
past the glass. The rain falls, the neon breathes, someone is in there working late.

### Why it works
It is the "we're open, come in" shot. Strong sense of *place* — this is a real building on a real
street, not a stock studio. The cold-outside / warm-inside contrast is the same emotional engine
as Concept A, compressed into a single static frame.

### Shot spec
| | |
|---|---|
| Framing | Wide, shopfront centre, pavement reflection in lower third |
| Lens | 35mm, T2.0 |
| Camera | Locked off |
| Light | Sign glow + warm window spill vs cold blue ambient |
| Motion | Rain, sign flicker, one silhouette crossing the window |
| Palette | Cold blue exterior, `--ember` + `--sacred` sign, warm spill |

### Loop strategy
Same-frame Frames-to-Video. Rain and flicker loop invisibly; time the silhouette to exit frame
before the loop point.

**Best used as:** the *Visit* section band at the bottom of the page, not the top hero.

---

## Recommended combination

| Placement | Concept | Technique | Why |
|-----------|---------|-----------|-----|
| Top hero (desktop) | **B — Ember Breath** | Seamless loop | Safe, gorgeous, on-name, text-friendly |
| Top hero (mobile) | **C — Ink Bloom** | Seamless loop | Light, crops to any ratio |
| Into *The Studio* | **A — The Threshold** | Scroll-progress | The wow moment, earned not gambled |
| Into *The Work* | **D — The Flash Wall** | Scroll-progress | Doubles as showcase |
| *Visit* band | **F — The Sign** | Seamless loop | Place, warmth, "come in" |
| Held in reserve | **E — Hands & Lamp** | Seamless loop | Artist pages, About, social cuts |

Total: four generations to launch (B, C, A, D), two more to finish.

---

## Before you generate — three things to decide

1. **Real or generated?** If Angel Heart has a photogenic studio, a half-day with a camera
   operator beats every prompt in this folder for the interior concepts (A, D, E, F). Generated
   video is the right answer for B and C, and for A/D/F only if the real room isn't ready.
2. **Aspect ratios.** Generate 16:9 for desktop and re-generate — not crop — 9:16 for mobile.
   Cropping a 16:9 macro to 9:16 loses the composition every time.
3. **Audio.** Veo 3.1 generates synchronised audio by default. A web hero is muted and
   `playsinline`, so **strip the audio track at encode** — it buys you 10–15% of the file size for
   nothing lost. Keep the audio version for social cuts.
