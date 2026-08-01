# Hero Video — Web Implementation

> How the Veo output actually gets onto the page. Two very different techniques.
> Read alongside [`CONCEPTS.md`](CONCEPTS.md).

---

## Performance budget

The hero is the first thing that loads and it competes directly with Largest Contentful Paint.
Hold these numbers or the "gorgeous" becomes "slow", which is worse than plain.

| Asset | Target | Hard ceiling |
|-------|--------|--------------|
| Poster image (AVIF) | 40 KB | 80 KB |
| Loop video (WebM VP9) | 1.2 MB | 2.5 MB |
| Loop video (MP4 H.264 fallback) | 1.8 MB | 3.5 MB |
| Scroll sequence (WebP frames, total) | 2.5 MB | 4 MB |
| LCP | < 2.0 s | 2.5 s |

The poster is the LCP element — it must be small, and it must render before the video is touched.

---

## Technique 1 — Seamless loop

The safe one. Use for Concepts B, C, E, F.

### Markup

```html
<section class="hero">
  <video
    class="hero__video"
    autoplay muted loop playsinline
    preload="none"
    poster="/media/hero-poster.avif"
    aria-hidden="true"
    tabindex="-1">
    <source src="/media/hero.webm" type="video/webm">
    <source src="/media/hero.mp4"  type="video/mp4">
  </video>

  <div class="hero__content">
    <h1>Somewhere to sit a while.</h1>
    <p>Custom tattooing and piercing, by appointment.</p>
    <a class="btn-primary" href="#book">Book your visit</a>
  </div>
</section>
```

`muted` and `playsinline` are both **required** for autoplay on iOS. `aria-hidden` plus
`tabindex="-1"` keeps a decorative video out of the accessibility tree and the tab order.

`preload="none"` matters: it stops the browser fetching megabytes before the poster has painted.
Kick the load off yourself once the page is interactive.

### Deferred load

```js
const video = document.querySelector('.hero__video');

const startHero = () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (navigator.connection?.saveData) return;
  if (['slow-2g', '2g'].includes(navigator.connection?.effectiveType)) return;

  video.preload = 'auto';
  video.load();
  video.play().catch(() => { /* autoplay blocked — the poster stands in */ });
};

if (document.readyState === 'complete') startHero();
else window.addEventListener('load', startHero, { once: true });
```

Every early return leaves the poster visible. A still frame of Concept B is a perfectly good hero
on its own — that is by design, not a fallback apology.

### Styling

```css
.hero { position: relative; min-height: 100svh; background: var(--ink-900); overflow: hidden; }

.hero__video {
  position: absolute; inset: 0;
  width: 100%; height: 100%;
  object-fit: cover;
}

/* Scrim — keeps the headline legible over any frame of the loop */
.hero::after {
  content: '';
  position: absolute; inset: 0;
  background: linear-gradient(to top,
    rgba(11, 9, 8, 0.85) 0%,
    rgba(11, 9, 8, 0.35) 45%,
    rgba(11, 9, 8, 0.60) 100%);
}

.hero__content { position: relative; z-index: 1; }

@media (prefers-reduced-motion: reduce) {
  .hero__video { display: none; }
  .hero { background: var(--ink-900) url('/media/hero-poster.avif') center / cover; }
}
```

Use `100svh`, not `100vh` — `vh` on mobile Safari is the *large* viewport height, so a `100vh`
hero is taller than the screen and pushes your CTA below the fold on first paint.

### Encoding

```bash
# Strip audio, scale, encode H.264 (universal fallback)
ffmpeg -i veo-raw.mp4 -an \
  -vf "scale=1920:-2" \
  -c:v libx264 -crf 24 -preset slow -pix_fmt yuv420p \
  -movflags +faststart \
  hero.mp4

# VP9 — roughly 30% smaller, served first
ffmpeg -i veo-raw.mp4 -an \
  -vf "scale=1920:-2" \
  -c:v libvpx-vp9 -crf 34 -b:v 0 -row-mt 1 \
  hero.webm

# Poster from the loop's first frame
ffmpeg -i veo-raw.mp4 -vframes 1 -vf "scale=1920:-2" -q:v 2 poster.png
avifenc --min 24 --max 32 -j all poster.png hero-poster.avif
```

`-an` strips the audio. `+faststart` moves the MP4 index to the front so playback can begin
before the file finishes downloading — without it the video waits for a full download.

If you exceed budget, drop to `scale=1600:-2` before you raise the CRF. Resolution loss is far
less visible than compression artefacts on a dark, grainy, low-motion shot.

### Ping-pong loop (if you didn't use Frames-to-Video)

```bash
ffmpeg -i clip.mp4 -filter_complex \
  "[0:v]split[a][b];[b]reverse[r];[a][r]concat=n=2:v=1[out]" \
  -map "[out]" -an -c:v libx264 -crf 24 -pix_fmt yuv420p pingpong.mp4
```

Doubles the duration and guarantees a seamless join. Good for Concept C, bad for anything where
reversed motion looks wrong (E in particular — hands moving backwards read as uncanny).

---

## Technique 2 — Scroll-progress

For Concepts A and D. **Do not use a `<video>` element and set `currentTime` from scroll** — it
is the obvious approach and it stutters on every browser, because seeking is asynchronous and
inter-frame compression means most frames can't be decoded in isolation.

**Use a canvas and a preloaded image sequence.** This is the Apple product-page technique and it
is the only one that scrubs reliably.

### Preparing the frames

```bash
# 1 — concatenate the three beats of Concept A into one continuous move
printf "file 'beat1.mp4'\nfile 'beat2.mp4'\nfile 'beat3.mp4'\n" > list.txt
ffmpeg -f concat -safe 0 -i list.txt -c copy threshold-full.mp4

# 2 — extract a fixed number of frames (24s → 150 frames ≈ 6.25 fps)
mkdir -p frames
ffmpeg -i threshold-full.mp4 \
  -vf "fps=6.25,scale=1440:-2" \
  -q:v 80 frames/frame_%04d.webp

# 3 — check the count and the total weight
ls frames | wc -l
du -sh frames
```

**150 frames at 1440px wide, WebP q80 lands around 2.5–3 MB.** That is the whole budget, so:

- Don't go above 180 frames. Scroll scrubbing tolerates a low frame rate far better than video
  playback does, because the user controls the pace.
- Drop to `scale=1280:-2` if you're over budget.
- Frame count only needs to feel smooth relative to *scroll distance*, not to time.

### Markup

```html
<section class="scrollseq" data-frames="150" data-path="/media/threshold/frame_">
  <div class="scrollseq__sticky">
    <canvas class="scrollseq__canvas" width="1440" height="810" aria-hidden="true"></canvas>
    <div class="scrollseq__caption">
      <p>Come in out of the cold.</p>
    </div>
  </div>
</section>
```

```css
.scrollseq { height: 300vh; position: relative; }         /* scroll distance */
.scrollseq__sticky {
  position: sticky; top: 0;
  height: 100svh;
  display: grid; place-items: center;
  background: var(--ink-900);
  overflow: hidden;
}
.scrollseq__canvas { width: 100%; height: 100%; object-fit: cover; }
.scrollseq__caption { position: absolute; bottom: var(--space-16); z-index: 1; }

@media (prefers-reduced-motion: reduce) {
  .scrollseq { height: auto; }
  .scrollseq__sticky { position: static; height: auto; }
}
```

The tall parent (`300vh`) provides the scroll distance; the sticky child pins the canvas while
you scroll through it. Three viewport heights is a good starting point — shorter feels rushed,
much longer feels like the page is broken.

### The scrubber

```js
function initScrollSequence(root) {
  const canvas   = root.querySelector('.scrollseq__canvas');
  const ctx      = canvas.getContext('2d', { alpha: false });
  const total    = Number(root.dataset.frames);
  const basePath = root.dataset.path;
  const images   = new Array(total);

  let currentFrame = -1;
  let ticking      = false;

  const frameSrc = i => `${basePath}${String(i + 1).padStart(4, '0')}.webp`;

  const draw = index => {
    const img = images[index];
    if (!img?.complete) return;
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    currentFrame = index;
  };

  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const rect     = root.getBoundingClientRect();
      const distance = root.offsetHeight - window.innerHeight;
      const progress = Math.min(Math.max(-rect.top / distance, 0), 1);
      const index    = Math.min(total - 1, Math.floor(progress * total));
      if (index !== currentFrame) draw(index);
      ticking = false;
    });
  };

  // Preload: first frame immediately, then the rest in the background
  const preload = () => new Promise(resolve => {
    let loaded = 0;
    for (let i = 0; i < total; i++) {
      const img = new Image();
      img.decoding = 'async';
      img.src = frameSrc(i);
      img.onload = img.onerror = () => {
        if (++loaded === 1) draw(0);
        if (loaded === total) resolve();
      };
      images[i] = img;
    }
  });

  const observer = new IntersectionObserver(([entry], obs) => {
    if (!entry.isIntersecting) return;
    obs.disconnect();
    preload().then(() => {
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
      onScroll();
    });
  }, { rootMargin: '200% 0px' });

  observer.observe(root);
}

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const narrow  = window.matchMedia('(max-width: 767px)').matches;

if (!reduced && !narrow) {
  document.querySelectorAll('.scrollseq').forEach(initScrollSequence);
}
```

Four things that make this work and are easy to get wrong:

- **`rootMargin: '200% 0px'`** starts the preload two viewports early, so frames are in memory
  before the section is reachable.
- **`{ passive: true }`** on the scroll listener — without it you block the compositor and the
  whole page janks.
- **The `ticking` flag** collapses many scroll events into one `requestAnimationFrame` draw.
  Drawing per scroll event will drop frames.
- **`{ alpha: false }`** on the context is a real speedup for opaque photographic frames.

### Mobile and reduced motion

Both are excluded above, deliberately. On a phone, a 3 MB frame sequence over a cellular
connection is an actively hostile experience for a marginal effect. Serve the seamless loop
(Concept C) or a single still instead.

---

## Testing checklist

- [ ] Loop point steps cleanly — no pop between last and first frame
- [ ] Autoplay works on real iOS Safari, not just the simulator
- [ ] `prefers-reduced-motion: reduce` shows the poster and never fetches the video
- [ ] Poster paints before any video byte is requested (check the network waterfall)
- [ ] LCP under 2.5 s on a throttled Fast 3G profile
- [ ] Headline passes 4.5:1 contrast against the **brightest** frame of the loop, not the average
- [ ] Scroll sequence scrubs both directions without stutter
- [ ] Nothing in the hero is required to understand or use the page
- [ ] `100svh` used, not `100vh` — CTA visible on first paint on mobile

That contrast check is the one people skip. Step through the loop, find the brightest frame, and
test the headline against *that*. Concepts B and C are dark by design specifically so this passes.
