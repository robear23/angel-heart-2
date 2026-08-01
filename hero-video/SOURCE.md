# Hero video — provenance and recipe

What is currently at `public/media/hero.{webm,mp4}` and `public/media/hero-poster.{avif,webp}`,
where it came from, and the exact command that produced it.

Keep this file current. A client site carrying footage with no licence trail is a liability
that surfaces years later, when nobody remembers where the file came from.

> **Replacement in progress.** The clip below is being replaced by Concept G, "Heart Dissolving"
> — see [`HEART-DISSOLVING.md`](HEART-DISSOLVING.md) for the prompt pack, encode recipe and
> acceptance checks. Update this file when it ships.

---

## Current — "tattoo being applied"

| | |
|---|---|
| **Source** | Mixkit — [Tattoo being applied](https://mixkit.co/free-stock-video/tattoo-being-applied-394/) (item 394) |
| **Licence** | [Mixkit Stock Video Free License](https://mixkit.co/license/) — free for commercial use, **no attribution required**. May not be redistributed or resold as stock. |
| **Original** | 1920 × 1080, 24 fps, 34 s, 10.02 MB |
| **Shot** | Close-up, shallow focus. Gloved hands working a colour piece on a forearm. No identifiable face. |

**Why this clip.** The site is a one-artist studio and the hero is the first thing a visitor
reads the business by, so the footage had to clear three bars, in this order:

1. **Nobody identifiable.** Stock footage of a *different* tattooist, face in frame, on the
   homepage of a studio whose whole pitch is "one pair of hands, 35 years" is a lie told in
   pictures. Every candidate showing a face was rejected on this alone — several were
   otherwise better lit. This clip shows hands and forearm only.
2. **Dark enough for the headline.** White copy sits over it. Verified below.
3. **Warm.** The palette has no cool greys anywhere (see `src/styles/tokens.css`). The
   source is close but not there; the grade finishes the job.

**No AI-generated footage.** Coverr's tattoo results are all AI generations and were skipped
outright. `IMAGE-MANIFEST.md` bans generated tattoos from the gallery because passing
generated work off as a portfolio misrepresents the artist's skill — a generated hero would
be the same claim in a more prominent place.

### Deliverables

| File | Size | Budget | Ceiling |
|------|------|--------|---------|
| `hero.webm` (VP9) | 1.19 MB | 1.2 MB | 2.5 MB |
| `hero.mp4` (H.264) | 2.04 MB | 1.8 MB | 3.5 MB |
| `hero-poster.avif` | 26.5 KB | 40 KB | 80 KB |
| `hero-poster.webp` | 51.5 KB | — | — |

`hero.mp4` sits a little over its target and well under its ceiling. It is the fallback leg —
anything that speaks VP9 gets the WebM — so the trade was worth it to avoid raising the CRF on
a dark, grainy shot where artefacts show first.

> `hero-poster.webp` is **not referenced by anything.** The poster is consumed in two places
> that both take a single URL — the `<video poster>` attribute and a CSS `background-image` —
> so `Hero.astro` names the AVIF and there is no `<picture>` element to carry a fallback. The
> WebP is regenerated alongside it only to keep the pair consistent with every other image in
> `public/media/`. Deleting it would save 51 KB of deploy weight and break nothing.

### Contrast check

The headline is `--color-bone` (`#f5eee4`) over the scrim in `Hero.astro`. Measured against
the **brightest single pixel** in each band of the poster, composited under the scrim's alpha
at that height:

| Height from bottom | Scrim alpha | Worst pixel (Y) | Contrast | |
|---|---|---|---|---|
| 5 % | 0.88 | 162 | 14.9 : 1 | AAA |
| 15 % | 0.80 | 182 | 12.3 : 1 | AAA |
| 25 % | 0.71 | 189 | 9.8 : 1 | AAA |
| 35 % | 0.63 | 193 | 7.8 : 1 | AAA |
| 45 % | 0.55 | 173 | 7.1 : 1 | AAA |

All bands clear AAA (7:1) on the worst pixel, so the average case has real headroom. **Re-run
this if the scrim is ever lightened or the clip is swapped** — it is the check that stops a
hero looking beautiful and reading illegibly.

---

## The recipe

The loop is 12 s taken from 1.71 s into the source, with a 1.5 s crossfade folding the tail
back onto the head.

**Why a crossfade and not a ping-pong.** `IMPLEMENTATION.md` offers a ping-pong (`reverse` +
`concat`) for a guaranteed seamless join, and explicitly warns it is wrong for hands — reversed
hand motion reads as uncanny. It is wrong here for exactly that reason.

**Why 12 s at 1.71 s.** The camera drifts continuously, so no offset returns to its own start
frame. Scanning every candidate offset at loop lengths of 6–12 s put the best natural match at
about 23 dB PSNR, at 12 s / t=1.71 s. That is not close enough to hard-cut, hence the
crossfade — but starting from the best available match is what keeps the dissolve from
ghosting, and a longer loop shows the seam less often.

```bash
GRADE="eq=brightness=-0.05:contrast=1.08:saturation=0.88,\
colorbalance=rs=0.02:bs=-0.05:rm=0.04:bm=-0.06:rh=0.02:bh=-0.03,\
curves=all='0/0 0.25/0.17 0.6/0.52 1/0.86',\
vignette=PI/5"

# 1 — grade, trim, and fold the tail back onto the head
#     O(t) = S(t)                                for t <= 10.5
#     O(t) = crossfade(S(t), S(t-12))            for t in (10.5, 12]
#     so O(12) == S(0) == O(0), and the loop point is continuous.
ffmpeg -y -ss 1.71 -i source-394.mp4 -filter_complex "\
[0:v]trim=duration=12,setpts=PTS-STARTPTS,fps=24,$GRADE,split=3[a][b][c];\
[a]trim=0:10.5,setpts=PTS-STARTPTS[body];\
[b]trim=10.5:12,setpts=PTS-STARTPTS[tail];\
[c]trim=0:1.5,setpts=PTS-STARTPTS[head];\
[tail][head]xfade=transition=fade:duration=1.5:offset=0[mix];\
[body][mix]concat=n=2:v=1[out]" \
  -map "[out]" -an -c:v ffv1 -pix_fmt yuv420p loop-master.mkv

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

The grade does three things: pulls the exposure down and crushes the blacks so white copy has
somewhere to sit, shifts red up and blue down across shadows/mids/highlights to bring the
footage inside the palette's warm hue band, and rolls the highlights off at 0.86 so the white
paper towel in frame stops shouting. A `PI/5` vignette darkens the corners, which is what puts
the eye on the needle.

---

## Previously

`hero-video/previous/` holds the hero this replaced — a candlelit winged sacred heart on a
chest, thematically on the nose for "Angel Heart" but a static subject rather than the studio
at work. It is kept because this project is not under version control; delete the folder once
the choice is settled. **Its source and licence were never recorded** — establish those before
putting it back.
