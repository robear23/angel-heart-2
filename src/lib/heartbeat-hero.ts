/**
 * Heartbeat hero — the flash sheet, lit by the cursor, beating.
 *
 * The whole idea in one line: the pointer is a lamp held up to a wall of
 * traditional flash, and wherever the light falls the hearts start beating.
 *
 * That framing is what makes this more than a shader demo. The sheet is
 * ninety-odd sacred hearts on cream paper — far too bright to sit behind bone
 * text — so it has to be dimmed anyway. Doing the dimming *in the shader*, and
 * then letting the pointer lift it locally, turns a legibility problem into the
 * effect itself. Ember behaves like light in this palette, never like paint
 * (see tokens.css); this is that rule taken literally.
 *
 * Four things happen, all on one cardiac envelope so they read as a single body:
 *
 *   swell    the artwork bulges under the lamp on each systole
 *   ring     a pulse wave leaves the cursor and dies out with the beat
 *   flare    red texels — the hearts, the roses, nothing else — gain light
 *   split    R and B separate a hair on the thump, like a misregistered print
 *
 * The envelope is computed on the CPU and passed in as a uniform, so there is
 * exactly one definition of "when the beat is". Everything else keys off it.
 *
 * MODULE CONTRACT
 *   - Returns a teardown. Call it and every listener, observer and frame stops.
 *   - Renders nothing until the texture has decoded, then calls onReady once.
 *     The caller fades its still out on that signal; this module never touches
 *     any DOM it does not own.
 *   - Needs WebGL2. No WebGL1 path: at ~97% support, the remaining case is
 *     better served by the still it is already sitting on than by a second
 *     shader written in a dialect nobody will look at again. Returns a no-op
 *     teardown and never calls onReady.
 *   - Idles cheaply. No frames while the tab is hidden or the hero is scrolled
 *     off; a full-screen fragment shader running behind the FAQ is a battery
 *     bug, not a feature.
 *   - Never called under prefers-reduced-motion. That gate is the caller's —
 *     see Hero.astro — because the caller also owns the still that stands in.
 */

interface Options {
  /** Flash-sheet texture URL. Full colour; the shader does the dimming. */
  src: string;
  /** Intrinsic aspect (w / h) of that image, so the cover fit needs no reflow. */
  imageAspect: number;
  /** Element the pointer is tracked against — normally the hero section. */
  pointerTarget: HTMLElement;
  /**
   * The topmost element the hero's copy wash protects.
   *
   * The lamp is faded out below this element's top edge (see the floor gate in
   * the shader). Passed as an element rather than a fraction because the copy's
   * share of the viewport is not a constant: it is roughly half of a tall
   * monitor and three quarters of a short laptop, and it moves again when the
   * webfonts land. Measuring it means the light stops exactly where the shade
   * starts on every screen, with nothing to keep in sync by hand.
   */
  copyTop: HTMLElement;
  /** Fired once, after the first frame has actually painted. */
  onReady?: () => void;
}

/* -------------------------------------------------------------------------
   Tuning

   Distances are in "square UV": x has been multiplied by the canvas aspect, so
   a radius of 0.35 is 35% of the viewport *height* in every direction, and the
   lamp stays circular on an ultrawide.
   ------------------------------------------------------------------------- */

/** 58bpm. Resting, unhurried — a pulse you would not notice taking. */
const BEATS_PER_MINUTE = 58;
const BEAT_PERIOD = 60 / BEATS_PER_MINUTE;

/** Pointer smoothing: a heavily damped spring, so the lamp has weight. */
const POINTER_PULL = 0.45;
const POINTER_DAMP = 0.28;

/** How long a still pointer waits before the lamp goes wandering on its own. */
const IDLE_AFTER_MS = 2600;

/**
 * Retina is worth having on linework this fine, but a full-screen fragment
 * shader at DPR 3 on a 4K panel is 25M samples a frame for no visible gain.
 */
const MAX_PIXEL_RATIO = 2;

const VERTEX_SHADER = `#version 300 es
in vec2 a_position;
out vec2 v_uv;

void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;

in vec2 v_uv;
out vec4 outColor;

uniform sampler2D u_flash;
uniform sampler2D u_noise;

uniform vec2  u_resolution;    // canvas size in device pixels
uniform float u_imageAspect;   // flash sheet w / h
uniform vec2  u_pointer;       // lamp position, 0..1, y up
uniform float u_time;          // seconds since start
uniform float u_beat;          // cardiac envelope, 0..1
uniform float u_phase;         // position within the current beat, 0..1
uniform float u_energy;        // pointer speed, 0..1
uniform float u_floor;         // v_uv.y of the top of the copy, measured

// Straight from tokens.css. Named here rather than passed in because they are
// brand constants, not state — if these change the palette has changed.
const vec3 INK    = vec3(0.043, 0.035, 0.031);  // --ink-900  #0B0908
const vec3 EMBER  = vec3(0.878, 0.569, 0.227);  // --ember    #E0913A
const vec3 SACRED = vec3(0.659, 0.137, 0.102);  // --sacred   #A8231A

const float LAMP_RADIUS  = 0.50;   // how far the light reaches
const float SWELL_RADIUS = 0.34;   // how far the beat physically moves the art
const float SWELL_AMOUNT = 0.38;
const float RING_SPAN    = 0.85;   // how far a pulse wave travels before it dies
const float RING_AMOUNT  = 0.012;
const float WARP_AMOUNT  = 0.030;

/**
 * Cover fit, done here rather than in CSS so the distortion above stays in
 * screen space — a circular bulge that does not go oval on a phone.
 */
vec2 coverFit(vec2 uv, float canvasAspect, float zoom) {
  vec2 scale = canvasAspect > u_imageAspect
    ? vec2(1.0, u_imageAspect / canvasAspect)
    : vec2(canvasAspect / u_imageAspect, 1.0);
  return (uv - 0.5) * scale / zoom + 0.5;
}

void main() {
  float canvasAspect = u_resolution.x / u_resolution.y;

  vec2  toLamp = (v_uv - u_pointer) * vec2(canvasAspect, 1.0);
  float dist   = length(toLamp);
  vec2  away   = toLamp / max(dist, 1e-4);

  // Distances above are in units of viewport *height*, which is what keeps the
  // lamp circular on an ultrawide. On a portrait phone that same unit makes it
  // enormous: a radius of 0.5 is wider than the whole screen, so the "pool of
  // light" becomes "the lights are on" and the effect disappears. Sized off the
  // short edge below 4:3, so the pool stays a pool.
  float shape = clamp(min(canvasAspect, 1.0) / 0.8, 0.5, 1.0);
  float lampRadius  = LAMP_RADIUS * shape;
  float swellRadius = SWELL_RADIUS * shape;

  vec2 uv = v_uv;

  // ---- Swell -------------------------------------------------------------
  // A bulge profile rather than a plain push: distance x gaussian is zero at
  // the centre, so there is no pinch artefact directly under the cursor.
  float sigma = swellRadius * 0.45;
  float bulge = dist * exp(-(dist * dist) / (2.0 * sigma * sigma));
  uv -= away * bulge * u_beat * SWELL_AMOUNT;

  // ---- Ring --------------------------------------------------------------
  // One wave per beat, leaving the cursor and fading as it goes.
  float ringRadius = u_phase * RING_SPAN;
  float ring = exp(-pow((dist - ringRadius) * 20.0, 2.0)) * (1.0 - u_phase);
  uv -= away * ring * RING_AMOUNT;

  // ---- Warp --------------------------------------------------------------
  // Two scrolling samples of the noise tile at different rates. One would slide;
  // two beat against each other and read as flow. Only near the lamp, and only
  // in proportion to how fast the pointer is moving — a still cursor gets a
  // still sheet.
  float near = smoothstep(swellRadius * 1.8, 0.0, dist);
  vec2 flow = texture(u_noise, v_uv * 1.3 + vec2( u_time * 0.013, u_time * -0.009)).rg
            + texture(u_noise, v_uv * 2.7 - vec2( u_time * 0.021, u_time *  0.016)).rg;
  flow = flow * 0.5 - 0.5;
  uv += flow * WARP_AMOUNT * near * (0.30 + u_energy);

  // ---- Breath ------------------------------------------------------------
  // The 28-second, 4% push the hero has always had, moved into the shader so
  // it survives the distortion above instead of fighting it as a CSS transform.
  //
  // Plus 0.4% on every systole, across the whole sheet. Far too small to see as
  // motion, and that is the point: without it only the pool of light is alive
  // and the effect reads as a torch. With it the entire wall has a pulse and
  // the light is just where you can watch it happen.
  float zoom = (1.02 + 0.02 * sin(u_time * 0.2244)) * (1.0 + 0.004 * u_beat);

  // ---- Sample ------------------------------------------------------------
  // R and B pull apart along the lamp axis on the thump. Traditional flash was
  // printed, and printing misregisters; this is that, on a heartbeat.
  //
  // Keep this tiny. A couple of pixels reads as ink laid down slightly off
  // register, which is what a real sheet looks like. Anything you can actually
  // resolve as three coloured edges reads as a broken video and nothing else.
  float split = u_beat * near * 0.0006 + ring * near * 0.0007;
  vec3 col = vec3(
    texture(u_flash, coverFit(uv + away * split, canvasAspect, zoom)).r,
    texture(u_flash, coverFit(uv,                canvasAspect, zoom)).g,
    texture(u_flash, coverFit(uv - away * split, canvasAspect, zoom)).b
  );

  // ---- Lamp --------------------------------------------------------------
  //
  // No light is allowed to follow the pointer down into the copy. This is a
  // composition rule, not a hack: the light lives in the upper frame the way a
  // shop's window light does.
  //
  // It is also the cheaper half of the contrast guarantee, and the reason the
  // wash in Hero.astro can stay in the 0.4s. Ink alone would need to reach 0.6+
  // to cover lit cream paper, and at 0.6 the flash sheet stops existing below
  // the headline — a black band across the bottom third of the hero, which is
  // exactly what it looked like. Damping the light costs a stop down there and
  // keeps the artwork. The two are tuned together; neither works alone.
  //
  // u_floor is measured from the DOM, so the fade lands on the copy's real top
  // edge rather than on a fraction that happens to be right at 1440x900.
  //
  // EVERY emitter goes through this gate. The ring in particular: it is a
  // travelling highlight that leaves the cursor and crosses the whole hero, so
  // an ungated one sweeps a bar of lit cream paper straight through the copy
  // once a second. Measured at 3.1:1 behind the eyebrow before it was gated.
  float floorGate = mix(0.08, 1.0, smoothstep(u_floor - 0.02, u_floor + 0.34, v_uv.y));
  float lamp = pow(smoothstep(lampRadius, 0.0, dist), 1.7) * floorGate;
  float wave = ring * floorGate;

  float lum = dot(col, vec3(0.299, 0.587, 0.114));

  // Unlit: the sheet by the light of the room. Kept deliberately close to the
  // pre-dimmed still in public/media, so the canvas fading in is a light coming
  // up and not the hero changing exposure.
  //
  // The channel multiplier rather than a flat scale is the colour law doing its
  // job — dimming a cream sheet evenly drifts it grey, and there are no cool
  // greys anywhere in this palette. Shadows here fall towards sepia.
  vec3 unlit = mix(INK, mix(vec3(lum), col, 0.62) * vec3(0.325, 0.285, 0.235), 0.9);

  // Under the lamp the artwork is nearly itself. It has to be: a half-blend
  // reads as fog on glass, not as light falling on paper. The beat opens the
  // last of it, and the passing pulse ring lights its own path.
  float lift = clamp(lamp * (0.80 + 0.18 * u_beat) + wave * 0.40, 0.0, 1.0);
  vec3 base = mix(unlit, col, lift);

  // ---- Flare -------------------------------------------------------------
  // Exposure pump first: the whole lit pool gains on the thump.
  base *= 1.0 + 0.07 * u_beat * lamp;

  // Then red, measured relative to the texel's own green and blue. The hearts
  // and the roses score high, the flames and banners score partly, cream paper
  // and black linework score nothing. This single term is what makes it read as
  // *hearts* beating rather than as an image wobbling.
  float redness = clamp((col.r - max(col.g, col.b)) * 2.6, 0.0, 1.0);
  base += SACRED * redness * u_beat * (0.10 + 0.75 * lamp);

  base += EMBER * lamp * u_beat * 0.06;
  base += EMBER * wave * 0.08;

  // The lit centre already sits at cream, which is near the top of the range,
  // and everything above adds to it. Without a shoulder the systole clips into
  // a flat white disc — a blown highlight, the one thing that would give the
  // whole effect away as a filter. This rolls the last stop off instead.
  vec3 over = max(base - 0.86, vec3(0.0));
  base = min(base, vec3(0.86)) + over / (1.0 + over * 3.0);

  // ---- Ground ------------------------------------------------------------
  float vignette = smoothstep(1.05, 0.30, length((v_uv - 0.5) * vec2(canvasAspect, 1.0)));
  base *= mix(0.55, 1.0, vignette);

  // Enough grain to stop the big dark field banding on an 8-bit panel.
  float grain = fract(sin(dot(gl_FragCoord.xy + u_time, vec2(12.9898, 78.233))) * 43758.5453);
  base += (grain - 0.5) * 0.018;

  outColor = vec4(base, 1.0);
}
`;

/**
 * The cardiac envelope: lub, then a smaller, tighter dub, then nothing.
 *
 * Two gaussians rather than a sine, because a sine is a wobble and a heart is
 * a strike followed by silence. The silence is most of the cycle, and it is
 * what sells it.
 */
function cardiac(seconds: number): { beat: number; phase: number } {
  const phase = (seconds % BEAT_PERIOD) / BEAT_PERIOD;
  const lub = Math.exp(-(((phase - 0.08) * 17) ** 2));
  const dub = Math.exp(-(((phase - 0.3) * 21) ** 2)) * 0.5;
  return { beat: Math.min(lub + dub, 1), phase };
}

/**
 * A 256px tileable noise tile, built from integer-frequency sine terms so the
 * edges match and the texture can be scrolled forever with REPEAT.
 *
 * R and G carry different terms on purpose. Driving both axes from one channel
 * — which is what the usual grayscale displacement map does — locks every
 * offset to 45 degrees and the flow comes out visibly diagonal.
 */
function noisePixels(size: number): Uint8Array {
  const waves = [
    // [freqX, freqY, phase, amplitude]
    [1, 2, 0.0, 0.44],
    [3, 1, 1.7, 0.26],
    [2, 5, 3.1, 0.18],
    [6, 4, 5.2, 0.12],
  ] as const;
  const offset = [0, 2.4, 4.1, 0.9] as const;

  const data = new Uint8Array(size * size * 4);
  const tau = Math.PI * 2;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let r = 0;
      let g = 0;
      for (let w = 0; w < waves.length; w++) {
        const [fx, fy, phase, amp] = waves[w]!;
        const u = (fx * x) / size;
        const v = (fy * y) / size;
        r += Math.sin(tau * (u + v) + phase) * amp;
        // Swapped axes and a phase kick: correlated with R, never parallel.
        g += Math.sin(tau * (v * 1.0 - u * 0.7) + phase + offset[w]!) * amp;
      }

      const i = (y * size + x) * 4;
      data[i] = Math.round(Math.min(Math.max(r * 0.5 + 0.5, 0), 1) * 255);
      data[i + 1] = Math.round(Math.min(Math.max(g * 0.5 + 0.5, 0), 1) * 255);
      data[i + 2] = 128;
      data[i + 3] = 255;
    }
  }

  return data;
}

function compile(gl: WebGL2RenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;

  gl.shaderSource(shader, source);
  gl.compileShader(shader);

  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error('heartbeat-hero: shader failed to compile\n', gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }

  return shader;
}

function link(gl: WebGL2RenderingContext): WebGLProgram | null {
  const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
  if (!vertex || !fragment) return null;

  const program = gl.createProgram();
  if (!program) return null;

  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);

  // Attached shaders are reference-counted; the program keeps them alive.
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error('heartbeat-hero: program failed to link\n', gl.getProgramInfoLog(program));
    gl.deleteProgram(program);
    return null;
  }

  return program;
}

const NOOP = () => {};

export function initHeartbeatHero(canvas: HTMLCanvasElement, options: Options): () => void {
  const { src, imageAspect, pointerTarget, copyTop, onReady } = options;

  const gl = canvas.getContext('webgl2', {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: 'low-power',
  });
  if (!gl) return NOOP;

  const program = link(gl);
  if (!program) return NOOP;

  // One full-screen triangle pair. No index buffer, no attributes beyond
  // position — the vertex shader derives UV from clip space.
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  const quad = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );
  const positionLocation = gl.getAttribLocation(program, 'a_position');
  gl.enableVertexAttribArray(positionLocation);
  gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const uniforms = {
    flash: uniform('u_flash'),
    noise: uniform('u_noise'),
    resolution: uniform('u_resolution'),
    imageAspect: uniform('u_imageAspect'),
    pointer: uniform('u_pointer'),
    time: uniform('u_time'),
    beat: uniform('u_beat'),
    phase: uniform('u_phase'),
    energy: uniform('u_energy'),
    floor: uniform('u_floor'),
  };

  // ---- Textures ----------------------------------------------------------

  const NOISE_SIZE = 256;
  const noiseTexture = gl.createTexture();
  gl.activeTexture(gl.TEXTURE1);
  gl.bindTexture(gl.TEXTURE_2D, noiseTexture);
  gl.texImage2D(
    gl.TEXTURE_2D,
    0,
    gl.RGBA,
    NOISE_SIZE,
    NOISE_SIZE,
    0,
    gl.RGBA,
    gl.UNSIGNED_BYTE,
    noisePixels(NOISE_SIZE),
  );
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

  const flashTexture = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, flashTexture);
  // A single dark texel, so the very first frame is the unlit ground rather
  // than the black-and-white checkerboard an incomplete texture would give.
  gl.texImage2D(
    gl.TEXTURE_2D,
    0,
    gl.RGBA,
    1,
    1,
    0,
    gl.RGBA,
    gl.UNSIGNED_BYTE,
    new Uint8Array([11, 9, 8, 255]),
  );
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  // Mipmapped once the real texture lands (below). The sheet is 2560px wide and
  // a 1x laptop shows it at ~1400 — without mip levels that downsample crawls
  // with aliasing on every piece of linework, which is most of the artwork.
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

  gl.useProgram(program);
  gl.uniform1i(uniforms.flash, 0);
  gl.uniform1i(uniforms.noise, 1);
  gl.uniform1f(uniforms.imageAspect, imageAspect);

  // ---- Sizing ------------------------------------------------------------

  let width = 0;
  let height = 0;

  /**
   * Where the copy starts, as a v_uv.y (0 at the bottom of the hero, 1 at the
   * top). Read from layout rather than assumed — see the `copyTop` option.
   */
  const measureFloor = () => {
    const hero = pointerTarget.getBoundingClientRect();
    if (hero.height === 0) return;
    const top = copyTop.getBoundingClientRect().top - hero.top;
    gl.uniform1f(uniforms.floor, 1 - Math.min(Math.max(top / hero.height, 0), 1));
  };

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
    const w = Math.max(1, Math.round(canvas.clientWidth * ratio));
    const h = Math.max(1, Math.round(canvas.clientHeight * ratio));
    if (w === width && h === height) return;

    width = w;
    height = h;
    canvas.width = w;
    canvas.height = h;
    gl.viewport(0, 0, w, h);
    gl.uniform2f(uniforms.resolution, w, h);
    measureFloor();
  };

  // The hero can keep its size while the copy inside it reflows — a webfont
  // landing is the common case, and it moves the eyebrow by a good 20px.
  const copyObserver = new ResizeObserver(measureFloor);
  copyObserver.observe(copyTop);

  // ---- Pointer -----------------------------------------------------------

  const target = { x: 0.5, y: 0.55 };
  const current = { x: 0.5, y: 0.55 };
  const velocity = { x: 0, y: 0 };
  let energy = 0;
  let lastPointerAt = -Infinity;
  let idle = 1;

  const onPointerMove = (event: PointerEvent) => {
    const rect = pointerTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    target.x = (event.clientX - rect.left) / rect.width;
    target.y = 1 - (event.clientY - rect.top) / rect.height;
    lastPointerAt = performance.now();
  };

  pointerTarget.addEventListener('pointermove', onPointerMove, { passive: true });

  // ---- Loop --------------------------------------------------------------

  let frame = 0;
  let running = false;
  let visible = true;
  let ready = false;
  let elapsed = 0;
  let lastFrameAt = 0;

  const render = (now: number) => {
    frame = requestAnimationFrame(render);

    // Wall-clock deltas, accumulated. Using `now - startedAt` would make the
    // beat jump forward by however long the hero spent scrolled out of view.
    const delta = Math.min((now - lastFrameAt) / 1000, 0.1);
    lastFrameAt = now;
    elapsed += delta;

    resize();

    // With no pointer for a while — or on a touch screen, where there is no
    // pointer at all — the lamp goes wandering. A hero that only lives for
    // people with a mouse is a hero that is dead on half the traffic.
    const wantIdle = now - lastPointerAt > IDLE_AFTER_MS ? 1 : 0;
    idle += (wantIdle - idle) * 0.02;

    // Biased into the upper band on purpose. That is the only part of the hero
    // the copy's shade leaves open (see Hero.astro), so a lamp resting anywhere
    // lower would be a lamp nobody can see — which on a touch screen, where
    // there is never a pointer to move it, would be the whole effect.
    const driftX = 0.5 + 0.28 * Math.sin(elapsed * 0.21) * Math.cos(elapsed * 0.13);
    const driftY = 0.68 + 0.09 * Math.sin(elapsed * 0.17 + 1.3);
    const wantX = target.x + (driftX - target.x) * idle;
    const wantY = target.y + (driftY - target.y) * idle;

    velocity.x = (velocity.x + (wantX - current.x) * POINTER_PULL) * POINTER_DAMP;
    velocity.y = (velocity.y + (wantY - current.y) * POINTER_PULL) * POINTER_DAMP;
    current.x += velocity.x;
    current.y += velocity.y;

    const speed = Math.min(Math.hypot(velocity.x, velocity.y) * 26, 1);
    energy += (speed - energy) * 0.06;

    const { beat, phase } = cardiac(elapsed);

    gl.uniform2f(uniforms.pointer, current.x, current.y);
    gl.uniform1f(uniforms.time, elapsed);
    gl.uniform1f(uniforms.beat, beat);
    gl.uniform1f(uniforms.phase, phase);
    gl.uniform1f(uniforms.energy, energy);

    gl.drawArrays(gl.TRIANGLES, 0, 3);

    if (!ready) {
      ready = true;
      onReady?.();
    }
  };

  const start = () => {
    if (running || !visible || document.hidden) return;
    running = true;
    lastFrameAt = performance.now();
    frame = requestAnimationFrame(render);
  };

  const stop = () => {
    if (!running) return;
    running = false;
    cancelAnimationFrame(frame);
  };

  // Only run while the hero is actually on screen and the tab is in front.
  const observer = new IntersectionObserver(
    ([entry]) => {
      visible = entry?.isIntersecting ?? true;
      if (visible) start();
      else stop();
    },
    { threshold: 0 },
  );
  observer.observe(canvas);

  const onVisibility = () => (document.hidden ? stop() : start());
  document.addEventListener('visibilitychange', onVisibility);

  // ---- Texture load ------------------------------------------------------
  // Everything above is already looping against the placeholder texel, so the
  // canvas is live from the first frame and this only ever swaps the picture in.

  let disposed = false;
  const image = new Image();
  image.decoding = 'async';
  image.src = src;

  image
    .decode()
    .then(() => {
      if (disposed) return;
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, flashTexture);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      start();
    })
    .catch(() => {
      // The still is already behind the canvas and onReady was never called,
      // so it is still opaque. Nothing to do but leave it standing.
      disposed = true;
      stop();
    });

  return () => {
    disposed = true;
    stop();
    observer.disconnect();
    copyObserver.disconnect();
    document.removeEventListener('visibilitychange', onVisibility);
    pointerTarget.removeEventListener('pointermove', onPointerMove);
    gl.deleteTexture(flashTexture);
    gl.deleteTexture(noiseTexture);
    gl.deleteBuffer(quad);
    gl.deleteVertexArray(vao);
    gl.deleteProgram(program);
  };
}
