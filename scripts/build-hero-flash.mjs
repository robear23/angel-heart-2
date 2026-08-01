/**
 * Derives the hero flash-sheet assets from the master PNG.
 *
 * Two outputs, two different jobs:
 *
 *   hero-flash.webp        The WebGL texture. Full colour, untouched tone — the
 *                          shader does all the grading, so this must arrive as
 *                          the artwork actually is. WebP rather than AVIF: this
 *                          one is decoded straight into a GPU texture, and WebP
 *                          is the format with no surprises on that path.
 *
 *   hero-flash-still.*     The fallback still. It is what reduced-motion users
 *                          get *permanently*, and what everyone else sees for
 *                          the second before the canvas is live.
 *
 * The still is not simply a darkened copy. It reproduces what the shader draws
 * between beats, lamp and all: the same unlit grade, the same pool of light in
 * the same place the idle drift parks it, the same vignette. Two reasons, and
 * the first is the important one:
 *
 *   - A uniformly dimmed sheet is not what the effect looks like. Shipping that
 *     to anyone who asked for reduced motion hands them a black rectangle and
 *     calls it the fallback.
 *   - It makes the canvas fade a genuine cross-fade rather than a cut, because
 *     the two images already agree about where the light is.
 *
 * Every constant below is annotated with the shader line it mirrors. If one
 * moves, move the other — see src/lib/heartbeat-hero.ts.
 *
 * Run: node scripts/build-hero-flash.mjs
 */

import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.join(root, 'hero image.png');
const outDir = path.join(root, 'public', 'media');

const TEXTURE_WIDTH = 2560;
const STILL_WIDTH = 1600;

/** Shader: `mix(vec3(lum), col, 0.62)` then `* vec3(0.325, 0.285, 0.235)`,
 *  then `mix(INK, that, 0.9)`. The channel-wise multiply is what keeps the
 *  shadows sepia instead of grey — see the colour law in tokens.css. */
const UNLIT_SATURATION = 0.62;
const UNLIT_GAIN = [0.325 * 0.9, 0.285 * 0.9, 0.235 * 0.9];
const UNLIT_LIFT = [0.043 * 255 * 0.1, 0.035 * 255 * 0.1, 0.031 * 255 * 0.1];

/** Shader: `lift = lamp * 0.80` with u_beat at rest, and LAMP_RADIUS = 0.50
 *  measured in units of viewport *height*. */
const LAMP_PEAK = 0.8;
const LAMP_RADIUS_IN_HEIGHTS = 0.5;

/** Where the idle drift parks the lamp: driftX 0.5, driftY 0.68 in UV (y up). */
const LAMP_CENTRE = { x: 0.5, y: 1 - 0.68 };

/** Shader: `mix(0.55, 1.0, smoothstep(1.05, 0.30, distFromCentre))`. */
const VIGNETTE_MAX = 0.45;

/** Shader: `lamp *= mix(0.18, 1.0, smoothstep(0.16, 0.50, v_uv.y))` — the light
 *  is held out of the bottom of the frame, where the copy lives. Offsets below
 *  run top-down, which is the opposite of the shader's y. */
const floorGateStops = [
  { offset: 0, opacity: 1 },
  { offset: 0.5, opacity: 1 },
  { offset: 0.67, opacity: 0.59 },
  { offset: 0.84, opacity: 0.18 },
  { offset: 1, opacity: 0.18 },
];

/**
 * `pow(smoothstep(radius, 0.0, dist), 1.7)` sampled at five points. An SVG
 * gradient interpolates linearly between stops, so the curve has to be handed
 * over as a table rather than described.
 */
const lampStops = [0, 0.25, 0.5, 0.75, 1].map((t) => {
  const s = 1 - (3 * t * t - 2 * t * t * t);
  return { offset: t, opacity: s ** 1.7 * LAMP_PEAK };
});

const gradient = (id, cx, cy, r, stops, colour) => `
  <radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="${r}">
    ${stops
      .map(
        (s) =>
          `<stop offset="${(s.offset * 100).toFixed(2)}%" stop-color="${colour}" stop-opacity="${s.opacity.toFixed(4)}"/>`,
      )
      .join('')}
  </radialGradient>`;

const verticalGradient = (id, height, stops) => `
  <linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="${height}">
    ${stops
      .map(
        (s) =>
          `<stop offset="${(s.offset * 100).toFixed(2)}%" stop-color="#ffffff" stop-opacity="${s.opacity.toFixed(4)}"/>`,
      )
      .join('')}
  </linearGradient>`;

const overlay = (width, height, id, body) =>
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
       <defs>${body}</defs>
       <rect width="100%" height="100%" fill="url(#${id})"/>
     </svg>`,
  );

await mkdir(outDir, { recursive: true });

const meta = await sharp(source).metadata();
console.log(`source: ${meta.width}x${meta.height}`);

/* ---- Texture ------------------------------------------------------------ */

const texture = await sharp(source)
  .resize({ width: TEXTURE_WIDTH, withoutEnlargement: true })
  .webp({ quality: 82, effort: 6 })
  .toFile(path.join(outDir, 'hero-flash.webp'));

/* ---- Still -------------------------------------------------------------- */

const stillHeight = Math.round((STILL_WIDTH * meta.height) / meta.width);
const scaled = sharp(source).resize({ width: STILL_WIDTH, withoutEnlargement: true });

const unlit = await scaled
  .clone()
  .modulate({ saturation: UNLIT_SATURATION })
  .linear(UNLIT_GAIN, UNLIT_LIFT)
  .toBuffer();

// The lit copy, masked down to the lamp's falloff, then laid over the unlit one.
// `dest-in` keeps the artwork only where the mask has alpha, which is what turns
// a full-brightness copy into a pool of light. Two of them in sequence multiply,
// so the floor gate composes with the lamp exactly as `lamp *= gate` does.
const lampRadius = LAMP_RADIUS_IN_HEIGHTS * stillHeight;
const litPool = await sharp(await scaled.clone().toBuffer())
  .ensureAlpha()
  .composite([
    {
      input: overlay(
        STILL_WIDTH,
        stillHeight,
        'lamp',
        gradient(
          'lamp',
          LAMP_CENTRE.x * STILL_WIDTH,
          LAMP_CENTRE.y * stillHeight,
          lampRadius,
          lampStops,
          '#ffffff',
        ),
      ),
      blend: 'dest-in',
    },
    {
      input: overlay(
        STILL_WIDTH,
        stillHeight,
        'floor',
        verticalGradient('floor', stillHeight, floorGateStops),
      ),
      blend: 'dest-in',
    },
  ])
  .png()
  .toBuffer();

// Vignette runs from the frame centre outward, in the same height units.
const vignette = overlay(
  STILL_WIDTH,
  stillHeight,
  'vig',
  gradient(
    'vig',
    STILL_WIDTH / 2,
    stillHeight / 2,
    1.05 * stillHeight,
    [
      { offset: 0.286, opacity: 0 }, // smoothstep's near edge, 0.30 of 1.05
      { offset: 0.62, opacity: VIGNETTE_MAX * 0.35 },
      { offset: 1, opacity: VIGNETTE_MAX },
    ],
    '#0b0908',
  ),
);

const still = sharp(unlit).composite([
  { input: litPool, blend: 'over' },
  { input: vignette, blend: 'over' },
]);

const stillAvif = await still
  .clone()
  .avif({ quality: 55, effort: 6 })
  .toFile(path.join(outDir, 'hero-flash-still.avif'));

const stillWebp = await still
  .clone()
  .webp({ quality: 76, effort: 6 })
  .toFile(path.join(outDir, 'hero-flash-still.webp'));

const kb = (n) => `${(n / 1024).toFixed(1)} KB`;
console.log(`hero-flash.webp        ${texture.width}x${texture.height}  ${kb(texture.size)}`);
console.log(`hero-flash-still.avif  ${stillAvif.width}x${stillAvif.height}  ${kb(stillAvif.size)}`);
console.log(`hero-flash-still.webp  ${stillWebp.width}x${stillWebp.height}  ${kb(stillWebp.size)}`);
