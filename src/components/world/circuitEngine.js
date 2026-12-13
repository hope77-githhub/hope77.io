// Shanghai International Circuit in 3D for the overview page.
//
// The track follows the real circuit (circuitData.js). A car laps it on a computed racing line
// with a simple speed model, each project is a bridge over a straight, and the buildings along
// the main straight open the rest of the portfolio. Three views: a broadcast (fixed track-side
// cameras, a helicopter and the onboard, cut together like race TV), the onboard alone, and a
// free map. Everything is drawn from code: no image files. React owns the overlay; this module
// owns the WebGL scene and writes label positions and telemetry straight into the DOM nodes it is given.

import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { TRACK_POINTS, TRACK_WIDTH, CORNERS, STRAIGHTS } from './circuitData';

const UP = new THREE.Vector3(0, 1, 0);
const HALF_W = TRACK_WIDTH / 2;
const APRON = 3.5; // tarmac strip outside the white lines
const VERGE = 12; // grass between the apron and the barrier where there is no run-off
const G = 9.81;
const SUN_DIR = new THREE.Vector3(-0.55, 0.6, 0.55).normalize(); // afternoon sun from the south-west
const GROUND = 6000; // detailed ground around the circuit (metres)
const TILE = 2000; // the pattern of fields and canals repeats every TILE metres
const HAZE = '#cfd6dc'; // the humid haze of the Yangtze delta
const ACCENT = '#3d7bff';
const GRAVEL_CORNERS = new Set(['Turn 3', 'Turn 6', 'Turn 9', 'Turn 14']);
const FONT = '"Pretendard Variable", Pretendard, system-ui, -apple-system, "Segoe UI", sans-serif';

// Speed model (SI units). Lateral grip and braking grow with speed (downforce).
const SPEED = {
  lat0: 1.75,
  latAero: 0.0062,
  latCap: 5.0,
  vmax: 92,
  trac: 12,
  tracAero: 0.0008,
  power: 950,
  drag: 0.00118,
  brake0: 2.2,
  brakeAero: 0.0062,
  brakeCap: 5.6
};
const accelAt = (v) => Math.max(0.3, Math.min(SPEED.trac + SPEED.tracAero * v * v, SPEED.power / Math.max(v, 1)) - SPEED.drag * v * v);
const brakeAt = (v) => Math.min(SPEED.brake0 * G + SPEED.brakeAero * v * v, SPEED.brakeCap * G);
const GEAR_KMH = [0, 95, 135, 170, 205, 240, 272, 300];

const clamp = THREE.MathUtils.clamp;
const smoothstep = THREE.MathUtils.smoothstep;
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function formatLap(sec) {
  if (!isFinite(sec) || sec <= 0) return '-:--.---';
  const m = Math.floor(sec / 60);
  const s = sec - m * 60;
  return `${m}:${s.toFixed(3).padStart(6, '0')}`;
}

/** Seeded random numbers, so the scenery is the same on every visit. */
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Smooth value noise on [0,1)² that tiles without seams. */
function periodicNoise(rand, cells) {
  const grid = Float32Array.from({ length: cells * cells }, () => rand());
  const at = (i, j) => grid[(((j % cells) + cells) % cells) * cells + (((i % cells) + cells) % cells)];
  return (x, y) => {
    const fx = x * cells;
    const fy = y * cells;
    const x0 = Math.floor(fx);
    const y0 = Math.floor(fy);
    const tx = fx - x0;
    const ty = fy - y0;
    const sx = tx * tx * (3 - 2 * tx);
    const sy = ty * ty * (3 - 2 * ty);
    const a = at(x0, y0);
    const b = at(x0 + 1, y0);
    const c = at(x0, y0 + 1);
    const d = at(x0 + 1, y0 + 1);
    return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
  };
}

function makeCanvas(w, h) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return [canvas, canvas.getContext('2d')];
}

function pixels(g, w, h, fn) {
  const img = g.createImageData(w, h);
  const d = img.data;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const o = (y * w + x) * 4;
      const [r, gg, b, a = 255] = fn(x, y);
      d[o] = r;
      d[o + 1] = gg;
      d[o + 2] = b;
      d[o + 3] = a;
    }
  }
  g.putImageData(img, 0, 0);
}

/** Centre line, racing line and speed for every 2 m of the lap. */
function buildTrack() {
  const curve = new THREE.CatmullRomCurve3(
    TRACK_POINTS.map(([x, z]) => new THREE.Vector3(x, 0, z)),
    true,
    'centripetal'
  );
  curve.arcLengthDivisions = 8000;
  const length = curve.getLength();
  const N = Math.round(length / 2);
  const ds = length / N;
  const wrap = (i) => ((i % N) + N) % N;
  const c = [];
  const t = [];
  const s = [];
  for (let i = 0; i < N; i++) {
    const p = curve.getPointAt(i / N);
    const tg = curve.getTangentAt(i / N).setY(0).normalize();
    c.push(p);
    t.push(tg);
    s.push(new THREE.Vector3(-tg.z, 0, tg.x)); // right of travel
  }

  // signed curvature of the centre line (right turns positive), smoothed
  const kc = new Float32Array(N);
  {
    const K = 10;
    const raw = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      const a = t[wrap(i - K)];
      const b = t[wrap(i + K)];
      raw[i] = Math.atan2(a.x * b.z - a.z * b.x, a.x * b.x + a.z * b.z) / (2 * K * ds);
    }
    const R = 8;
    for (let i = 0; i < N; i++) {
      let m = 0;
      for (let k = -R; k <= R; k++) m += raw[wrap(i + k)];
      kc[i] = m / (2 * R + 1);
    }
  }

  // racing line: an elastic band pulled tight inside the track edges
  const W = HALF_W - 1.7;
  const o = new Float32Array(N);
  for (const k of [60, 30, 15, 8, 4]) {
    for (let it = 0; it < 120; it++) {
      for (let i = 0; i < N; i++) {
        const a = wrap(i - k);
        const b = wrap(i + k);
        const mx = (c[a].x + s[a].x * o[a] + c[b].x + s[b].x * o[b]) / 2;
        const mz = (c[a].z + s[a].z * o[a] + c[b].z + s[b].z * o[b]) / 2;
        const want = (mx - c[i].x) * s[i].x + (mz - c[i].z) * s[i].z;
        o[i] += 0.6 * (clamp(want, -W, W) - o[i]);
      }
    }
  }
  const line = c.map((p, i) => new THREE.Vector3(p.x + s[i].x * o[i], 0, p.z + s[i].z * o[i]));
  const lineT = line.map((_, i) => new THREE.Vector3().subVectors(line[wrap(i + 1)], line[wrap(i - 1)]).normalize());
  const seg = line.map((p, i) => p.distanceTo(line[wrap(i + 1)]));

  // speed: corner limit from the racing line's curvature, then acceleration and braking passes
  const kap = new Float32Array(N);
  {
    const K = 12;
    const raw = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      const a = lineT[wrap(i - K)];
      const b = lineT[wrap(i + K)];
      raw[i] = Math.acos(clamp(a.dot(b), -1, 1)) / (2 * K * ds);
    }
    const R = 8;
    for (let i = 0; i < N; i++) {
      let m = 0;
      for (let k = -R; k <= R; k++) m += raw[wrap(i + k)];
      kap[i] = m / (2 * R + 1);
    }
  }
  const vCorner = (k) => {
    const den = k - SPEED.latAero;
    const v1 = den > 1e-6 ? Math.sqrt((SPEED.lat0 * G) / den) : Infinity;
    return Math.min(v1, Math.sqrt((SPEED.latCap * G) / Math.max(k, 1e-6)), SPEED.vmax);
  };
  const v = Float32Array.from(kap, vCorner);
  for (let pass = 0; pass < 3; pass++) {
    for (let k = 1; k < 2 * N; k++) {
      const j = k % N;
      const p = (k - 1) % N;
      v[j] = Math.min(v[j], Math.sqrt(v[p] * v[p] + 2 * accelAt(v[p]) * seg[p]));
    }
    for (let k = 2 * N - 2; k >= 0; k--) {
      const j = k % N;
      const n = (k + 1) % N;
      v[j] = Math.min(v[j], Math.sqrt(v[n] * v[n] + 2 * brakeAt(v[n]) * seg[j]));
    }
  }
  let vMin = Infinity;
  let vMax = 0;
  v.forEach((x) => {
    vMin = Math.min(vMin, x);
    vMax = Math.max(vMax, x);
  });
  return { N, ds, length, wrap, c, t, s, kc, o, line, lineT, v, vMin, vMax };
}

// ---------------------------------------------------------------------------------------------
// Sky: a gradient with the sun and drifting clouds. Also rendered once, without clouds, into the
// environment map that lights every surface.
const SKY_VERT = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vDir = position;
    vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    gl_Position = p.xyww;
  }`;
const SKY_FRAG = /* glsl */ `
  uniform vec3 uZenith; uniform vec3 uHorizon; uniform vec3 uBelow; uniform vec3 uSun; uniform vec3 uSunDir;
  uniform float uTime; uniform float uClouds;
  varying vec3 vDir;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p); vec2 f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  float fbm(vec2 p) { float a = 0.5; float s = 0.0; for (int k = 0; k < 5; k++) { s += a * noise(p); p *= 2.03; a *= 0.5; } return s; }
  void main() {
    vec3 d = normalize(vDir);
    float h = d.y;
    vec3 col = mix(uHorizon, uZenith, pow(clamp(h, 0.0, 1.0), 0.5));
    float sd = max(dot(d, uSunDir), 0.0);
    col += uSun * (pow(sd, 1600.0) * 24.0 + pow(sd, 60.0) * 0.3 + pow(sd, 6.0) * 0.1);
    if (uClouds > 0.5 && h > 0.0) {
      // cumulus: lit on the side towards the sun, grey underneath, fading into the haze low down
      vec2 p = d.xz / (h + 0.08) * 0.85 + vec2(uTime * 0.004, uTime * 0.0016);
      float n = fbm(p);
      float n2 = fbm(p + uSunDir.xz * 0.12);
      float cov = smoothstep(0.47, 0.74, n) * smoothstep(0.0, 0.16, h);
      float lit = clamp(0.55 + (n - n2) * 4.0, 0.0, 1.0);
      vec3 cloud = mix(vec3(0.58, 0.62, 0.69), vec3(1.04, 1.02, 0.98), lit);
      cloud += uSun * pow(sd, 5.0) * 0.4 * (1.0 - smoothstep(0.55, 0.8, n));
      cloud = mix(cloud, uHorizon, exp(-h * 9.0) * 0.55);
      col = mix(col, cloud, cov * 0.92);
    }
    col = mix(col, uBelow, smoothstep(0.0, -0.06, h));
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;

/** Ribbon on the track: the selected sector, and the speed-coloured racing line ("data layer"). */
const OVERLAY_VERT = /* glsl */ `
  #include <common>
  #include <fog_pars_vertex>
  attribute float aU; attribute float aSide; attribute float aSpeed; attribute float aLine;
  varying float vU; varying float vSide; varying float vSpeed; varying float vLine;
  void main() {
    vU = aU; vSide = aSide; vSpeed = aSpeed; vLine = aLine;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }`;
const OVERLAY_FRAG = /* glsl */ `
  #include <common>
  #include <fog_pars_fragment>
  uniform float uCarU; uniform float uLen; uniform float uData; uniform float uWidth;
  uniform vec2 uHover; uniform float uHoverOn; uniform vec2 uSel; uniform float uSelOn;
  uniform vec3 uAccent; uniform vec3 uSlow; uniform vec3 uMid; uniform vec3 uFast;
  varying float vU; varying float vSide; varying float vSpeed; varying float vLine;
  float inRange(float u, vec2 r) {
    if (r.x <= r.y) return step(r.x, u) * step(u, r.y);
    return max(step(r.x, u), step(u, r.y));
  }
  void main() {
    float sel = inRange(vU, uSel) * uSelOn;
    float hov = inRange(vU, uHover) * uHoverOn * (1.0 - sel);
    float edge = smoothstep(0.86, 0.97, abs(vSide));
    vec3 rgb = uAccent;
    float a = max(sel, hov * 0.55) * (0.14 + edge * 0.55);
    if (uData > 0.001) {
      float d = abs(vSide - vLine);
      float stripe = 1.0 - smoothstep(uWidth * 0.55, uWidth, d);
      vec3 sc = vSpeed < 0.5 ? mix(uSlow, uMid, vSpeed * 2.0) : mix(uMid, uFast, vSpeed * 2.0 - 1.0);
      float trail = exp(-fract(uCarU - vU) * uLen / 150.0);
      float a2 = stripe * uData * (0.78 + trail * 0.22);
      rgb = mix(rgb, mix(sc, vec3(1.0), trail * 0.55), a2 / max(a + a2 * (1.0 - a), 1e-4));
      a = a + a2 * (1.0 - a);
    }
    if (a < 0.004) discard;
    gl_FragColor = vec4(rgb, a);
    #include <colorspace_fragment>
    #include <fog_fragment>
  }`;

const FULLSCREEN_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`;

/** Blur along the camera's sweep (a panning shot), or out from the centre (onboard); the car stays sharp. */
const MOTION_BLUR = {
  uniforms: {
    tDiffuse: { value: null },
    uBlur: { value: new THREE.Vector2() },
    uRadial: { value: 0 },
    uFocus: { value: new THREE.Vector2(0.5, 0.5) },
    uCenter: { value: new THREE.Vector2(0.5, 0.5) },
    uRadius: { value: new THREE.Vector2(0.1, 0.1) }
  },
  vertexShader: FULLSCREEN_VERT,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse; uniform vec2 uBlur; uniform float uRadial; uniform vec2 uFocus;
    uniform vec2 uCenter; uniform vec2 uRadius;
    varying vec2 vUv;
    void main() {
      vec2 q = (vUv - uCenter) / max(uRadius, vec2(1e-4));
      float m = smoothstep(0.7, 1.7, length(q));
      vec2 dir = (uBlur + (vUv - uFocus) * uRadial) * m;
      if (dot(dir, dir) < 1e-8) { gl_FragColor = texture2D(tDiffuse, vUv); return; }
      vec4 acc = vec4(0.0);
      for (int k = 0; k < 14; k++) acc += texture2D(tDiffuse, vUv + dir * ((float(k) + 0.5) / 14.0 - 0.5));
      gl_FragColor = acc / 14.0;
    }`
};

/** A broadcast camera's lens: slight colour fringing at the edges, a soft vignette and grain. */
const LENS = {
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uRes: { value: new THREE.Vector2(1, 1) }
  },
  vertexShader: FULLSCREEN_VERT,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse; uniform float uTime; uniform vec2 uRes;
    varying vec2 vUv;
    float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main() {
      vec2 d = vUv - 0.5;
      vec2 off = d * dot(d, d) * 0.012;
      vec3 col = vec3(texture2D(tDiffuse, vUv - off).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + off).b);
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(l), col, 1.05);
      col = mix(col, col * col * (3.0 - 2.0 * col), 0.15);
      col *= 1.0 - 0.3 * smoothstep(0.3, 0.85, length(d * vec2(1.0, 0.8)));
      col += (hash(vUv * uRes + fract(uTime * 7.31) * 113.0) - 0.5) * 0.026;
      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }`
};

export function createCircuitEngine({
  container,
  sectors,
  reducedMotion = false,
  intro = true,
  lang = 'ko',
  callbacks = {}
}) {
  const track = buildTrack();
  const { N, ds, length, wrap, c, kc, line, lineT } = track;
  const tans = track.t;
  const sides = track.s;
  const vLimit = track.v;
  const rand = rng(77);
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const lite = coarse || Math.min(window.innerWidth, window.innerHeight) < 600;
  const disposables = [];

  // ------------------------------------------------------------------ renderer, sky, light
  // phones and small screens skip the post-processing (panning blur, bloom, lens)
  const post = !lite;
  const renderer = new THREE.WebGLRenderer({ antialias: !post && window.devicePixelRatio < 2, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, post ? 1.5 : coarse ? 1.5 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.AgXToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.setClearColor(HAZE, 1);
  renderer.domElement.className = 'cw-gl';
  container.appendChild(renderer.domElement);
  const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());

  const scene = new THREE.Scene();
  const fog = new THREE.FogExp2(HAZE, 0.0002);
  scene.fog = fog;
  const camera = new THREE.PerspectiveCamera(40, 1, 1, 26000);
  let composer = null;
  let blurPass = null;
  let lensPass = null;
  if (post) {
    const target = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 });
    composer = new EffectComposer(renderer, target);
    composer.addPass(new RenderPass(scene, camera));
    blurPass = new ShaderPass(MOTION_BLUR);
    composer.addPass(blurPass);
    composer.addPass(new UnrealBloomPass(new THREE.Vector2(256, 256), 0.22, 0.5, 1.1));
    composer.addPass(new OutputPass());
    lensPass = new ShaderPass(LENS);
    composer.addPass(lensPass);
  }
  const render = () => (composer ? composer.render() : renderer.render(scene, camera));
  // camera state shared by the views (declared early: resize() runs during setup)
  let view = reducedMotion ? 'map' : 'tv'; // 'tv' broadcast, 'onboard', or 'map'
  let driving = false; // true while the broadcast or onboard camera sets the field of view
  let baseFov = 40;
  let shot = null;
  let blurReset = true;

  const toTexture = (canvas, { srgb = true, repeat = true } = {}) => {
    const tex = new THREE.CanvasTexture(canvas);
    if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
    if (repeat) tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.anisotropy = aniso;
    disposables.push(tex);
    return tex;
  };

  const skyUniforms = {
    uZenith: { value: new THREE.Color('#5a85bb') },
    uHorizon: { value: new THREE.Color(HAZE) },
    uBelow: { value: new THREE.Color(HAZE) },
    uSun: { value: new THREE.Color('#fff2da') },
    uSunDir: { value: SUN_DIR },
    uTime: { value: 0 },
    uClouds: { value: 1 }
  };
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(12000, 32, 16),
    new THREE.ShaderMaterial({ uniforms: skyUniforms, vertexShader: SKY_VERT, fragmentShader: SKY_FRAG, side: THREE.BackSide, depthWrite: false })
  );
  sky.renderOrder = -1;
  sky.frustumCulled = false;
  scene.add(sky);
  {
    const envScene = new THREE.Scene();
    const envMat = sky.material.clone();
    envMat.uniforms.uClouds.value = 0;
    envMat.uniforms.uBelow.value = new THREE.Color('#4f5c3a'); // light bounced off grass
    const envSky = new THREE.Mesh(new THREE.SphereGeometry(100, 32, 16), envMat);
    envScene.add(envSky);
    const pmrem = new THREE.PMREMGenerator(renderer);
    const rt = pmrem.fromScene(envScene, 0.02);
    disposables.push(rt);
    scene.environment = rt.texture;
    scene.environmentIntensity = 0.8;
    pmrem.dispose();
    envSky.geometry.dispose();
    envMat.dispose();
  }

  const sun = new THREE.DirectionalLight('#fff1dc', 2.45);
  sun.castShadow = true;
  sun.shadow.mapSize.set(lite ? 1024 : 2048, lite ? 1024 : 2048);
  sun.shadow.bias = -0.0004;
  sun.shadow.camera.near = 10;
  sun.shadow.camera.far = 7000;
  scene.add(sun, sun.target);

  // ------------------------------------------------------------------ lookups along the track
  const CELL = 40;
  const cellKey = (ix, iz) => ix * 100003 + iz;
  const trackGrid = new Map();
  for (let i = 0; i < N; i++) {
    const key = cellKey(Math.floor(c[i].x / CELL), Math.floor(c[i].z / CELL));
    if (!trackGrid.has(key)) trackGrid.set(key, []);
    trackGrid.get(key).push(i);
  }
  /** Distance to the nearest centre-line sample within `radius`, optionally skipping samples near `skipI`. */
  const nearestTrack = (x, z, radius, skipI = -1, skipN = 0) => {
    const r = Math.ceil(radius / CELL);
    const ix = Math.floor(x / CELL);
    const iz = Math.floor(z / CELL);
    let best = Infinity;
    for (let dx = -r; dx <= r; dx++) {
      for (let dz = -r; dz <= r; dz++) {
        const list = trackGrid.get(cellKey(ix + dx, iz + dz));
        if (!list) continue;
        for (const j of list) {
          if (skipI >= 0) {
            const d = Math.abs(j - skipI);
            if (Math.min(d, N - d) <= skipN) continue;
          }
          const d2 = (c[j].x - x) ** 2 + (c[j].z - z) ** 2;
          if (d2 < best) best = d2;
        }
      }
    }
    return Math.sqrt(best);
  };
  const smoothArr = (a, R) => {
    const out = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      let m = 0;
      for (let k = -R; k <= R; k++) m += a[wrap(i + k)];
      out[i] = m / (2 * R + 1);
    }
    return out;
  };
  const minFilter = (a, R) => {
    const out = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      let m = Infinity;
      for (let k = -R; k <= R; k++) m = Math.min(m, a[wrap(i + k)]);
      out[i] = m;
    }
    return out;
  };
  const lapDist = (a, b) => {
    const d = Math.abs(a - b) % 1;
    return Math.min(d, 1 - d);
  };
  const cornerAt = new Array(N);
  for (let i = 0; i < N; i++) {
    let best = null;
    let bd = Infinity;
    CORNERS.forEach(([name, f]) => {
      const d = lapDist(i / N, f);
      if (d < bd) {
        bd = d;
        best = name;
      }
    });
    cornerAt[i] = best;
  }
  const sOf = (i) => (i <= N / 2 ? i : i - N) * ds; // signed distance from the start line
  const iOf = (s) => wrap(Math.round(s / ds));

  // run-off on the outside of corners, spread towards the exit; barriers behind it
  const rawL = new Float32Array(N);
  const rawR = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const sev = Math.abs(kc[i]) > 1 / 650 ? clamp(10 + vLimit[i] * 0.33, 12, 40) : 0;
    if (kc[i] > 0) rawL[i] = sev;
    else rawR[i] = sev;
  }
  const spread = (raw) => {
    const out = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      let m = 0;
      for (let k = -12; k <= 45; k++) m = Math.max(m, raw[wrap(i - k)]);
      out[i] = m;
    }
    return smoothArr(out, 10);
  };
  const runL = spread(rawL);
  const runR = spread(rawR);
  const barrierFor = (run, side) => {
    const out = new Float32Array(N);
    const minB = HALF_W + APRON + 2;
    for (let i = 0; i < N; i++) {
      let b = HALF_W + APRON + Math.max(VERGE, run[i]) + 1;
      while (b > minB) {
        const x = c[i].x + sides[i].x * b * side;
        const z = c[i].z + sides[i].z * b * side;
        if (nearestTrack(x, z, HALF_W + APRON + 8, i, 40) >= HALF_W + APRON + 8) break;
        b -= 2;
      }
      out[i] = b;
    }
    return smoothArr(minFilter(out, 8), 5);
  };
  const barL = barrierFor(runL, -1);
  const barR = barrierFor(runR, 1);
  for (let i = 0; i < N; i++) {
    runL[i] = Math.max(0, Math.min(runL[i], barL[i] - HALF_W - APRON - 1.2));
    runR[i] = Math.max(0, Math.min(runR[i], barR[i] - HALF_W - APRON - 1.2));
  }
  const gravelW = smoothArr(Float32Array.from(cornerAt, (n) => (GRAVEL_CORNERS.has(n) ? 1 : 0)), 15);
  const inPitStraight = (i) => {
    const s = sOf(i);
    return s > -230 && s < 275;
  };

  // ------------------------------------------------------------------ textures
  const asphaltCanvas = (lines) => {
    const W = 128;
    const H = 512;
    const [cv, g] = makeCanvas(W, H);
    const n1 = periodicNoise(rand, 6);
    const n2 = periodicNoise(rand, 24);
    pixels(g, W, H, (x, y) => {
      const u = x / W;
      const v = y / H;
      let l = 92 + (n1(u, v) - 0.5) * 16 + (n2(u, v) - 0.5) * 10 + (rand() - 0.5) * 30;
      l -= 7 * Math.exp(-((u - 0.5) ** 2) / 0.03);
      if (lines && ((u > 0.012 && u < 0.034) || (u > 0.966 && u < 0.988))) l = 226 + (rand() - 0.5) * 18;
      return [l, l, l + 3];
    });
    return toTexture(cv);
  };
  const asphaltTex = asphaltCanvas(true);
  const apronTex = asphaltCanvas(false);

  const kerbTex = (() => {
    const [cv, g] = makeCanvas(16, 64);
    pixels(g, 16, 64, (x, y) => {
      const red = y < 32;
      const n = (rand() - 0.5) * 14;
      if (y === 31 || y === 63) return [70, 70, 70];
      return red ? [200 + n, 30 + n, 36 + n] : [238 + n, 238 + n, 236 + n];
    });
    return toTexture(cv);
  })();

  const grassDetail = (() => {
    const [cv, g] = makeCanvas(256, 256);
    const n1 = periodicNoise(rand, 8);
    const n2 = periodicNoise(rand, 32);
    pixels(g, 256, 256, (x, y) => {
      const u = x / 256;
      const v = y / 256;
      const l = 128 + (n1(u, v) - 0.5) * 46 + (n2(u, v) - 0.5) * 30 + (rand() - 0.5) * 34;
      return [l, l, l];
    });
    const tex = toTexture(cv, { srgb: false });
    tex.repeat.set(GROUND / 7, GROUND / 7);
    return tex;
  })();

  const noiseTex = (() => {
    const [cv, g] = makeCanvas(128, 128);
    const n1 = periodicNoise(rand, 16);
    pixels(g, 128, 128, (x, y) => {
      const l = 215 + (n1(x / 128, y / 128) - 0.5) * 40 + (rand() - 0.5) * 50;
      return [l, l, l];
    });
    return toTexture(cv);
  })();

  // farmland around the circuit: fields of uneven size with crop rows and hedgerows, tiling every TILE metres
  const fieldsCanvas = (() => {
    const S = 512;
    const [cv, g] = makeCanvas(S, S);
    const CELLS = 6;
    const cell = S / CELLS;
    const jx = Array.from({ length: CELLS * CELLS }, () => (rand() - 0.5) * cell * 0.55);
    const jy = Array.from({ length: CELLS * CELLS }, () => (rand() - 0.5) * cell * 0.55);
    const corner = (i, j) => {
      const k = (((j % CELLS) + CELLS) % CELLS) * CELLS + (((i % CELLS) + CELLS) % CELLS);
      return [i * cell + jx[k], j * cell + jy[k]];
    };
    const palette = ['#7a9258', '#84975f', '#6f8a52', '#8f9e68', '#a3a274', '#9c9a7c', '#868a66', '#768e56', '#929f70', '#6d8550'];
    // each cell is one field, or two fields split across it
    const fields = [];
    for (let j = 0; j < CELLS; j++) {
      for (let i = 0; i < CELLS; i++) {
        const q = [corner(i, j), corner(i + 1, j), corner(i + 1, j + 1), corner(i, j + 1)];
        if (rand() < 0.45) {
          const t = 0.35 + rand() * 0.3;
          const mix = (a, b) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
          if (rand() < 0.5) {
            const m1 = mix(q[0], q[1]);
            const m2 = mix(q[3], q[2]);
            fields.push([q[0], m1, m2, q[3]], [m1, q[1], q[2], m2]);
          } else {
            const m1 = mix(q[0], q[3]);
            const m2 = mix(q[1], q[2]);
            fields.push([q[0], q[1], m2, m1], [m1, m2, q[2], q[3]]);
          }
        } else fields.push(q);
      }
    }
    g.fillStyle = '#7c9852';
    g.fillRect(0, 0, S, S);
    const outline = (quad) => {
      g.beginPath();
      quad.forEach(([x, y], k) => (k ? g.lineTo(x, y) : g.moveTo(x, y)));
      g.closePath();
    };
    fields.forEach((base) => {
      const col = palette[Math.floor(rand() * palette.length)];
      const angle = rand() * Math.PI;
      const rows = rand() < 0.6;
      for (const ox of [-S, 0, S]) {
        for (const oy of [-S, 0, S]) {
          const quad = base.map(([x, y]) => [x + ox, y + oy]);
          if (quad.every(([x]) => x < -2) || quad.every(([x]) => x > S + 2)) continue;
          if (quad.every(([, y]) => y < -2) || quad.every(([, y]) => y > S + 2)) continue;
          g.save();
          outline(quad);
          g.fillStyle = col;
          g.fill();
          g.clip();
          const cx = (quad[0][0] + quad[2][0]) / 2;
          const cy = (quad[0][1] + quad[2][1]) / 2;
          const shade = g.createRadialGradient(cx, cy, 0, cx, cy, cell);
          shade.addColorStop(0, 'rgba(255, 255, 240, 0.06)');
          shade.addColorStop(1, 'rgba(40, 50, 20, 0.08)');
          g.fillStyle = shade;
          g.fillRect(cx - cell * 1.5, cy - cell * 1.5, cell * 3, cell * 3);
          if (rows) {
            g.translate(cx, cy);
            g.rotate(angle);
            g.strokeStyle = 'rgba(50, 60, 25, 0.07)';
            g.lineWidth = 1;
            for (let k = -cell * 1.5; k < cell * 1.5; k += 2) {
              g.beginPath();
              g.moveTo(-cell * 1.5, k);
              g.lineTo(cell * 1.5, k);
              g.stroke();
            }
          }
          g.restore();
          outline(quad);
          g.strokeStyle = 'rgba(62, 84, 44, 0.5)';
          g.lineWidth = 1.3;
          g.stroke();
        }
      }
    });
    // the canals that drain the delta (they run across tiles)
    g.strokeStyle = '#5f7781';
    g.lineWidth = 3;
    for (const x of [S * 0.27, S * 0.71]) {
      g.beginPath();
      g.moveTo(x, 0);
      g.lineTo(x, S);
      g.stroke();
    }
    g.beginPath();
    g.moveTo(0, S * 0.46);
    g.lineTo(S, S * 0.46);
    g.stroke();
    return cv;
  })();

  // woods: patches of trees in the farmland (drawn into the ground and planted below)
  const woods = [];
  for (let k = 0; k < 60 && woods.length < 9; k++) {
    const a = rand() * Math.PI * 2;
    const r = 700 + rand() * 1900;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r * 1.2;
    if (Math.abs(x) > GROUND / 2 - 200 || Math.abs(z) > GROUND / 2 - 200) continue;
    if (nearestTrack(x, z, 260) < 260) continue;
    const blobs = [];
    const count = 4 + Math.floor(rand() * 6);
    for (let b = 0; b < count; b++) {
      blobs.push({ x: x + (rand() - 0.5) * 260, z: z + (rand() - 0.5) * 260, r: 45 + rand() * 90 });
    }
    woods.push(blobs);
  }

  const macroTex = (() => {
    const S = 2048;
    const mpp = GROUND / S;
    const px = (x) => (x + GROUND / 2) / mpp;
    const [cv, g] = makeCanvas(S, S);
    const tile = TILE / mpp;
    const start = (-GROUND / 2 - (Math.floor(-GROUND / 2 / TILE) * TILE)) / mpp;
    for (let y = -start; y < S; y += tile) {
      for (let x = -start; x < S; x += tile) g.drawImage(fieldsCanvas, x, y, tile, tile);
    }
    woods.forEach((blobs) =>
      blobs.forEach((b) => {
        const grad = g.createRadialGradient(px(b.x), px(b.z), 0, px(b.x), px(b.z), b.r / mpp);
        grad.addColorStop(0, 'rgba(52, 78, 36, 1)');
        grad.addColorStop(0.8, 'rgba(56, 84, 38, 0.95)');
        grad.addColorStop(1, 'rgba(60, 88, 40, 0)');
        g.fillStyle = grad;
        g.beginPath();
        g.arc(px(b.x), px(b.z), b.r / mpp, 0, Math.PI * 2);
        g.fill();
      })
    );
    // the circuit grounds: mown grass with stripes inside the loop and in a band around it
    const [lc, lg] = makeCanvas(S, S);
    const path = () => {
      lg.beginPath();
      for (let i = 0; i < N; i += 3) {
        const x = px(c[i].x);
        const y = px(c[i].z);
        if (i === 0) lg.moveTo(x, y);
        else lg.lineTo(x, y);
      }
      lg.closePath();
    };
    lg.fillStyle = '#fff';
    lg.strokeStyle = '#fff';
    lg.lineJoin = 'round';
    lg.lineWidth = 340 / mpp;
    path();
    lg.fill();
    lg.stroke();
    lg.globalCompositeOperation = 'source-atop';
    lg.fillStyle = '#668f42';
    lg.fillRect(0, 0, S, S);
    lg.save();
    lg.translate(S / 2, S / 2);
    lg.rotate(0.62);
    lg.fillStyle = '#6e9848';
    const band = 12 / mpp;
    for (let k = -S; k < S; k += band * 2) lg.fillRect(-S, k, S * 2, band);
    lg.restore();
    g.drawImage(lc, 0, 0);
    {
      const [nc, ng] = makeCanvas(128, 128);
      const n = periodicNoise(rand, 6);
      pixels(ng, 128, 128, (x, y) => {
        const l = 128 + (n(x / 128, y / 128) - 0.5) * 120;
        return [l, l, l];
      });
      g.globalCompositeOperation = 'soft-light';
      g.globalAlpha = 0.35;
      g.drawImage(nc, 0, 0, S, S);
      g.globalCompositeOperation = 'source-over';
      g.globalAlpha = 1;
    }
    const tex = toTexture(cv, { repeat: false });
    return tex;
  })();

  const fieldsTex = toTexture(fieldsCanvas);
  fieldsTex.repeat.set(20, 20);

  const barrierTex = (() => {
    const [cv, g] = makeCanvas(64, 32);
    g.fillStyle = '#e9ecef';
    g.fillRect(0, 0, 64, 32);
    g.fillStyle = '#2a58b8';
    g.fillRect(0, 9, 32, 17);
    g.fillStyle = '#e9ecef';
    g.fillRect(32, 9, 32, 17);
    g.fillStyle = '#c9ced4';
    g.fillRect(0, 0, 64, 4);
    g.fillStyle = '#5b6168';
    g.fillRect(0, 28, 64, 4);
    return toTexture(cv);
  })();

  const fenceTex = (() => {
    const [cv, g] = makeCanvas(128, 64);
    g.clearRect(0, 0, 128, 64);
    g.fillStyle = 'rgba(150, 160, 170, 0.22)';
    g.fillRect(0, 0, 128, 64);
    g.fillStyle = 'rgba(110, 118, 126, 0.95)';
    g.fillRect(0, 0, 3, 64);
    g.fillRect(0, 0, 128, 2);
    return toTexture(cv);
  })();

  const crowdTex = (() => {
    const W = 512;
    const H = 128;
    const [cv, g] = makeCanvas(W, H);
    const rows = 16;
    const rh = H / rows;
    const shirts = ['#f4f4f4', '#d23a3a', '#2c5fd6', '#f0b429', '#ff7a1a', '#1d1d1f', '#3aa35b', '#8fb2ff', '#e95f9c'];
    for (let r = 0; r < rows; r++) {
      g.fillStyle = r % 2 ? '#284a8c' : '#2d519a';
      g.fillRect(0, r * rh, W, rh);
      g.fillStyle = '#6e7480';
      g.fillRect(0, r * rh + rh - 1, W, 1);
      for (let x = 0; x < W; x += 4) {
        if (rand() < 0.62) {
          g.fillStyle = shirts[Math.floor(rand() * shirts.length)];
          g.fillRect(x, r * rh + 2, 3, rh - 3);
        }
      }
    }
    return toTexture(cv);
  })();

  const facadeTex = (() => {
    const W = 512;
    const H = 256;
    const [cv, g] = makeCanvas(W, H);
    const m = H / 16; // px per metre
    g.fillStyle = '#eceef1';
    g.fillRect(0, 0, W, H);
    // glazing on the two upper levels
    const glass = g.createLinearGradient(0, 0, 0, H);
    glass.addColorStop(0, '#9ab6cb');
    glass.addColorStop(1, '#5f7f99');
    g.fillStyle = glass;
    g.fillRect(0, H - 14 * m, W, 4 * m);
    g.fillRect(0, H - 9.4 * m, W, 3.8 * m);
    g.fillStyle = 'rgba(255,255,255,0.75)';
    for (let x = 0; x < W; x += 1.5 * m * 1.6) g.fillRect(x, H - 14 * m, 1.5, 8.4 * m);
    // garages
    const teams = ['#1d3f8f', '#c8102e', '#ff8000'];
    for (let k = 0; k < 3; k++) {
      const x0 = (k * W) / 3 + 6;
      const w = W / 3 - 12;
      g.fillStyle = '#16191e';
      g.fillRect(x0, H - 4.6 * m, w, 4.6 * m);
      g.fillStyle = teams[k];
      g.fillRect(x0, H - 5.4 * m, w, 0.8 * m);
      g.fillStyle = 'rgba(255,255,255,0.08)';
      g.fillRect(x0 + 8, H - 3.6 * m, w - 16, 3.6 * m);
    }
    return toTexture(cv);
  })();

  // ------------------------------------------------------------------ materials
  const offset = (mat, n) => {
    mat.polygonOffset = true;
    mat.polygonOffsetFactor = -n;
    mat.polygonOffsetUnits = -n * 2;
    return mat;
  };
  const concrete = new THREE.MeshStandardMaterial({ color: '#c3c6ca', roughness: 0.85, map: noiseTex });
  const white = new THREE.MeshStandardMaterial({ color: '#eef0f3', roughness: 0.5 });
  const darkGlass = new THREE.MeshStandardMaterial({ color: '#2c3742', roughness: 0.15, metalness: 0.6 });
  const steel = new THREE.MeshStandardMaterial({ color: '#8d949c', roughness: 0.5, metalness: 0.6 });
  const highlightMat = () =>
    new THREE.MeshStandardMaterial({ color: '#10151f', emissive: ACCENT, emissiveIntensity: 0, roughness: 0.4 });

  // ------------------------------------------------------------------ geometry helpers
  /** A flat strip along the track between two side offsets (metres, + = right of travel; a < b). */
  const strip = (from, count, offA, offB, y, uvLen, colors = null) => {
    const pos = [];
    const uv = [];
    const nor = [];
    const col = [];
    const idx = [];
    for (let k = 0; k <= count; k++) {
      const i = wrap(from + k);
      const a = typeof offA === 'function' ? offA(i) : offA;
      const b = typeof offB === 'function' ? offB(i) : offB;
      const p = c[i];
      const sv = sides[i];
      pos.push(p.x + sv.x * a, y, p.z + sv.z * a, p.x + sv.x * b, y, p.z + sv.z * b);
      const along = (k * ds) / uvLen;
      uv.push(0, along, 1, along);
      nor.push(0, 1, 0, 0, 1, 0);
      if (colors) {
        const cc = colors(i);
        col.push(cc.r, cc.g, cc.b, cc.r, cc.g, cc.b);
      }
      if (k < count) {
        const q = k * 2;
        idx.push(q, q + 1, q + 2, q + 1, q + 3, q + 2);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    if (colors) geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    geo.setIndex(idx);
    return geo;
  };
  /** A vertical strip at a side offset, from y0 to y1, only where `keep(i)` is true. */
  const wall = (off, y0, y1, uvLen, keep) => {
    const pos = [];
    const uv = [];
    const nor = [];
    const idx = [];
    let run = -1;
    for (let k = 0; k <= N; k++) {
      const i = wrap(k);
      if (!keep(i)) {
        run = -1;
        continue;
      }
      const w = off(i);
      const p = c[i];
      const sv = sides[i];
      const base = pos.length / 3;
      pos.push(p.x + sv.x * w, y0, p.z + sv.z * w, p.x + sv.x * w, y1, p.z + sv.z * w);
      const along = (k * ds) / uvLen;
      uv.push(along, 0, along, 1);
      const sg = Math.sign(w) || 1;
      nor.push(-sv.x * sg, 0, -sv.z * sg, -sv.x * sg, 0, -sv.z * sg);
      if (run >= 0) idx.push(run, run + 1, base, run + 1, base + 1, base);
      run = base;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geo.setIndex(idx);
    return geo;
  };
  const mesh = (geo, mat, { cast = false, receive = true } = {}) => {
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = cast;
    m.receiveShadow = receive;
    return m;
  };
  const box = (w, h, d, mat, x, y, z, opts = { cast: true }) => {
    const m = mesh(new THREE.BoxGeometry(w, h, d), mat, opts);
    m.position.set(x, y, z);
    return m;
  };
  const basis = (x, z) => new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, UP, z));
  /** A group whose local x runs along the track at sample i, y up and z to the right. */
  const frameGroup = (i, at = c[i]) => {
    const g = new THREE.Group();
    g.position.copy(at);
    g.quaternion.copy(basis(tans[i], sides[i]));
    return g;
  };

  // ------------------------------------------------------------------ ground
  {
    const outer = mesh(
      new THREE.PlaneGeometry(40000, 40000),
      new THREE.MeshStandardMaterial({ map: fieldsTex, roughness: 1 })
    );
    outer.rotation.x = -Math.PI / 2;
    outer.position.y = -0.4;
    scene.add(outer);

    const mat = offset(new THREE.MeshStandardMaterial({ map: grassDetail, roughness: 1 }), 1);
    mat.onBeforeCompile = (sh) => {
      sh.uniforms.uMacro = { value: macroTex };
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec2 vMacroUv;')
        .replace('#include <uv_vertex>', '#include <uv_vertex>\nvMacroUv = uv;');
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', '#include <common>\nuniform sampler2D uMacro;\nvarying vec2 vMacroUv;')
        .replace('#include <map_fragment>', 'diffuseColor.rgb *= texture2D(uMacro, vMacroUv).rgb * (texture2D(map, vMapUv).r * 2.0);');
    };
    const ground = mesh(new THREE.PlaneGeometry(GROUND, GROUND), mat);
    ground.rotation.x = -Math.PI / 2;
    scene.add(ground);
  }

  // ------------------------------------------------------------------ the track
  {
    const asphalt = offset(new THREE.MeshStandardMaterial({ map: asphaltTex, roughness: 0.92 }), 3);
    scene.add(mesh(strip(0, N, -HALF_W, HALF_W, 0.02, 60), asphalt));

    const apron = offset(new THREE.MeshStandardMaterial({ map: apronTex, color: '#c4c8cc', roughness: 0.95 }), 2);
    scene.add(mesh(strip(0, N, -HALF_W - APRON, -HALF_W, 0.01, 60), apron));
    scene.add(mesh(strip(0, N, HALF_W, HALF_W + APRON, 0.01, 60), apron));

    // run-off: gravel or tarmac, chosen by corner
    const gravel = new THREE.Color('#cbb68f');
    const tarmac = new THREE.Color('#70767c');
    const tmpC = new THREE.Color();
    const runMat = offset(new THREE.MeshStandardMaterial({ vertexColors: true, map: noiseTex, roughness: 1 }), 2);
    const colorAt = (i) => tmpC.copy(tarmac).lerp(gravel, gravelW[i]);
    scene.add(mesh(strip(0, N, (i) => -HALF_W - APRON - runL[i], -HALF_W - APRON, 0.008, 12, colorAt), runMat));
    scene.add(mesh(strip(0, N, HALF_W + APRON, (i) => HALF_W + APRON + runR[i], 0.008, 12, colorAt), runMat));

    // kerbs where the track bends
    const kerbMat = offset(new THREE.MeshStandardMaterial({ map: kerbTex, roughness: 0.7 }), 5);
    const mask = new Uint8Array(N);
    for (let i = 0; i < N; i++) if (Math.abs(kc[i]) > 1 / 330) for (let k = -14; k <= 14; k++) mask[wrap(i + k)] = 1;
    const kerbGeos = [];
    let i0 = 0;
    while (i0 < N && mask[i0]) i0++;
    for (let k = 0; k < N; k++) {
      const i = wrap(i0 + k);
      if (!mask[i] || (k > 0 && mask[wrap(i - 1)])) continue;
      let len = 0;
      while (mask[wrap(i + len)] && len < N) len++;
      kerbGeos.push(strip(i, len, -HALF_W - 1.5, -HALF_W + 0.25, 0.04, 3));
      kerbGeos.push(strip(i, len, HALF_W - 0.25, HALF_W + 1.5, 0.04, 3));
    }
    if (kerbGeos.length) scene.add(mesh(mergeGeometries(kerbGeos), kerbMat));
    kerbGeos.forEach((g) => g.dispose());

    // barriers and catch fencing (the pit wall takes the right side of the main straight)
    const barrierMat = new THREE.MeshStandardMaterial({ map: barrierTex, roughness: 0.6, side: THREE.DoubleSide });
    const fenceMat = new THREE.MeshStandardMaterial({
      map: fenceTex,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      roughness: 0.8
    });
    const everywhere = () => true;
    const offPit = (i) => !inPitStraight(i);
    scene.add(mesh(wall((i) => -barL[i], 0, 1.1, 4, everywhere), barrierMat));
    scene.add(mesh(wall((i) => barR[i], 0, 1.1, 4, offPit), barrierMat));
    scene.add(mesh(wall((i) => -barL[i], 1.1, 4.2, 8, everywhere), fenceMat, { receive: false }));
    scene.add(mesh(wall((i) => barR[i], 1.1, 4.2, 8, offPit), fenceMat, { receive: false }));
  }

  // ------------------------------------------------------------------ main straight: grid, pit lane, buildings
  // Local frame of the straight: x = along the track from the start line, y = up, z = right (towards the pits)
  const straight = frameGroup(0);
  scene.add(straight);
  const sfPoint = (x, y, z) => straight.localToWorld(new THREE.Vector3(x, y, z));
  straight.updateMatrixWorld();

  const startLights = [];
  {
    // start line, chequered band and grid slots
    const paint = offset(new THREE.MeshStandardMaterial({ color: '#f2f2f0', roughness: 0.8 }), 6);
    const flat = (w, d, x, z) => new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2).translate(x, 0.05, z);
    const marks = [flat(0.6, TRACK_WIDTH, 0.3, 0)];
    for (let k = 0; k < 20; k++) {
      const x = -10 - k * 8;
      const z = (k % 2 ? 1 : -1) * 3.1;
      marks.push(flat(0.25, 3.4, x, z), flat(1.6, 0.25, x - 0.8, z - 1.6), flat(1.6, 0.25, x - 0.8, z + 1.6));
    }
    straight.add(mesh(mergeGeometries(marks), paint));
    marks.forEach((g) => g.dispose());
    const [cv, g] = makeCanvas(256, 32);
    for (let y = 0; y < 2; y++) for (let x = 0; x < 16; x++) {
      g.fillStyle = (x + y) % 2 ? '#111' : '#f4f4f4';
      g.fillRect(x * 16, y * 16, 16, 16);
    }
    const checker = mesh(
      new THREE.PlaneGeometry(TRACK_WIDTH, 1.6),
      offset(new THREE.MeshStandardMaterial({ map: toTexture(cv, { repeat: false }), roughness: 0.8 }), 6)
    );
    checker.rotation.set(-Math.PI / 2, 0, Math.PI / 2);
    checker.position.set(2.2, 0.05, 0);
    straight.add(checker);

    // start gantry with five pairs of red lights facing the grid
    const left = -barL[0] - 1.5;
    const right = HALF_W + 4.6;
    straight.add(box(0.8, 8.4, 0.8, steel, 1, 4.2, left));
    straight.add(box(0.8, 8.4, 0.8, steel, 1, 4.2, right));
    straight.add(box(1.0, 1.0, right - left + 0.8, steel, 1, 8.2, (left + right) / 2));
    straight.add(box(0.7, 1.7, 6.6, new THREE.MeshStandardMaterial({ color: '#15181d', roughness: 0.6 }), 0.6, 7.0, 0));
    const bulb = new THREE.CircleGeometry(0.22, 16).rotateY(-Math.PI / 2);
    for (let k = 0; k < 5; k++) {
      const mat = new THREE.MeshStandardMaterial({ color: '#2a0a0c', emissive: '#ff1f1f', emissiveIntensity: 0, roughness: 0.3 });
      for (const y of [6.6, 7.3]) {
        const m = new THREE.Mesh(bulb, mat);
        m.position.set(0.24, y, -2.4 + k * 1.2);
        straight.add(m);
      }
      startLights.push(mat);
    }

    // pit lane (follows the track samples), pit wall, team stands
    const PIT_X = 24;
    const pitCentre = (i) => {
      const sv = sOf(i);
      const k = Math.min(smoothstep(sv, -215, -150), 1 - smoothstep(sv, 205, 268));
      return HALF_W + 0.5 + (PIT_X - HALF_W - 0.5) * k;
    };
    const pitFrom = iOf(-215);
    const pitCount = Math.round((268 + 215) / ds);
    const lane = offset(new THREE.MeshStandardMaterial({ map: asphaltTex, roughness: 0.92, color: '#d9dbde' }), 4);
    scene.add(mesh(strip(pitFrom, pitCount, (i) => Math.max(HALF_W - 0.5, pitCentre(i) - 6), (i) => pitCentre(i) + 6, 0.02, 60), lane));
  }

  const stations = new Map();
  const hitMeshes = [];
  const hitMat = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false });
  const addHit = (parent, id, w, h, d, x = 0, y = h / 2, z = 0) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), hitMat);
    m.position.set(x, y, z);
    m.userData.id = id;
    parent.add(m);
    hitMeshes.push(m);
    return m;
  };
  const station = (id, anchor, view) => {
    const st = { id, anchor, view, hl: [] };
    stations.set(id, st);
    return st;
  };

  // Pit wall (opens the console): wall, fence and the teams' stands
  {
    const st = station('pitwall', sfPoint(55, 6, 13), 150);
    straight.add(box(300, 1.3, 0.8, concrete, 45, 0.65, 12.4));
    const fence = mesh(
      new THREE.PlaneGeometry(300, 3.2),
      new THREE.MeshStandardMaterial({ map: fenceTex, transparent: true, depthWrite: false, side: THREE.DoubleSide }),
      { receive: false }
    );
    fence.material.map = fenceTex.clone();
    fence.material.map.repeat.set(300 / 8, 1);
    fence.material.map.needsUpdate = true;
    disposables.push(fence.material.map);
    fence.position.set(45, 2.9, 12.4);
    straight.add(fence);
    const screens = highlightMat();
    st.hl.push(screens);
    const standBase = new THREE.MeshStandardMaterial({ color: '#2a2f36', roughness: 0.6 });
    for (let k = 0; k < 10; k++) {
      const x = -70 + k * 26;
      straight.add(box(7, 1.1, 2.2, standBase, x, 0.55, 14.6));
      straight.add(box(6.4, 0.9, 0.14, screens, x, 1.6, 13.7));
      straight.add(box(7.6, 0.15, 3, white, x, 3.4, 14.6));
      straight.add(box(0.14, 2.2, 0.14, steel, x - 3.4, 2.3, 15.6));
      straight.add(box(0.14, 2.2, 0.14, steel, x + 3.4, 2.3, 15.6));
    }
    addHit(straight, 'pitwall', 300, 6, 8, 45, 3, 14);
  }

  // Pit building (career & research): a long glass building with a wing-shaped roof
  {
    const st = station('career', sfPoint(-20, 24, 44), 330);
    const facadeFront = new THREE.MeshStandardMaterial({ map: facadeTex.clone(), roughness: 0.45, metalness: 0.1 });
    facadeFront.map.repeat.set(310 / 40, 1);
    facadeFront.map.needsUpdate = true;
    disposables.push(facadeFront.map);
    const block = mesh(new THREE.BoxGeometry(310, 14, 25), [white, white, white, white, facadeFront, facadeFront], { cast: true });
    block.position.set(35, 7, 43.5);
    straight.add(block);
    straight.add(box(320, 0.7, 36, white, 35, 17.6, 44));
    for (let k = 0; k < 14; k++) straight.add(box(0.5, 3.6, 22, white, -115 + k * 23, 15.8, 46));
    const strip_ = highlightMat();
    st.hl.push(strip_);
    straight.add(box(320, 0.4, 0.4, strip_, 35, 17.1, 26.2, {}));
    addHit(straight, 'career', 312, 20, 36, 35, 9, 44);
  }

  // Podium (certifications): a balcony over the pit lane with steps and four trophies
  {
    const st = station('certs', sfPoint(122, 15, 27), 120);
    straight.add(box(26, 0.6, 7, white, 120, 8.6, 27.5));
    straight.add(box(3, 1.3, 3, white, 120, 9.55, 27.4));
    straight.add(box(3, 0.9, 3, white, 116.6, 9.35, 27.4));
    straight.add(box(3, 0.6, 3, white, 123.4, 9.2, 27.4));
    const board = highlightMat();
    board.color.set('#1b2a4a');
    st.hl.push(board);
    straight.add(box(24, 5, 0.3, board, 120, 11.4, 30.8));
    const gold = new THREE.MeshStandardMaterial({ color: '#e3b341', metalness: 1, roughness: 0.25 });
    const cup = new THREE.LatheGeometry(
      [[0.0, 0], [0.16, 0], [0.16, 0.06], [0.05, 0.12], [0.05, 0.34], [0.22, 0.5], [0.24, 0.72]].map(([x, y]) => new THREE.Vector2(x, y)),
      16
    );
    straight.add(box(4.2, 1, 1.2, white, 129, 9.4, 27.4));
    for (let k = 0; k < 4; k++) {
      const m = mesh(cup, gold, { cast: true });
      m.position.set(127.4 + k * 1.05, 9.9, 27.4);
      straight.add(m);
    }
    addHit(straight, 'certs', 30, 9, 9, 121, 11, 27.5);
  }

  // Paddock (mini game): hospitality units behind the pit building, and a flag
  let flag = null;
  {
    const st = station('paddock', sfPoint(40, 13, 92), 230);
    // the team buildings stand on stilts in a lake behind the pits
    const pave = mesh(new THREE.PlaneGeometry(380, 12), offset(new THREE.MeshStandardMaterial({ color: '#a7aaae', map: noiseTex, roughness: 0.95 }), 2));
    pave.rotation.x = -Math.PI / 2;
    pave.position.set(40, 0.03, 61);
    straight.add(pave);
    const water = mesh(
      new THREE.PlaneGeometry(380, 86),
      offset(new THREE.MeshStandardMaterial({ color: '#3f5965', roughness: 0.06, metalness: 0.1, envMapIntensity: 1.3 }), 2),
      { receive: false }
    );
    water.rotation.x = -Math.PI / 2;
    water.position.set(40, 0.05, 110);
    straight.add(water);
    const teamColors = ['#e8e8ea', '#1d3f8f', '#c8102e', '#ff8000', '#0b5e55', '#2b2b2b', '#5b8bd6', '#f2c230', '#0090d0', '#6a3fa0'];
    const awning = highlightMat();
    awning.color.set('#e9ecf2');
    st.hl.push(awning);
    for (const z of [72, 106]) {
      for (let k = 0; k < 9; k++) {
        const x = -100 + k * 30;
        const team = new THREE.MeshStandardMaterial({ color: teamColors[(k + (z > 80 ? 4 : 0)) % teamColors.length], roughness: 0.35, metalness: 0.2 });
        straight.add(box(22, 5.5, 14, team, x, 4.35, z + 14));
        straight.add(box(21, 3, 13, darkGlass, x, 8.6, z + 14));
        straight.add(box(23, 0.3, 15, white, x, 10.25, z + 14));
        straight.add(box(22, 0.2, 4, awning, x, 6.9, z + 5, {}));
        for (const dx of [-9, 9]) for (const dz of [-5, 5]) straight.add(box(0.5, 1.6, 0.5, concrete, x + dx, 0.8, z + 14 + dz, {}));
      }
    }
    straight.add(box(0.3, 14, 0.3, steel, 40, 7, 66));
    const cloth = new THREE.PlaneGeometry(5, 3, 12, 6);
    cloth.translate(2.5, 0, 0);
    flag = mesh(cloth, new THREE.MeshStandardMaterial({ color: ACCENT, side: THREE.DoubleSide, roughness: 0.7 }), { cast: true });
    flag.position.set(40, 12.4, 66);
    flag.userData.base = cloth.attributes.position.array.slice();
    straight.add(flag);
    addHit(straight, 'paddock', 300, 12, 70, 35, 6, 102);
  }

  // Broadcast tower (how I work): a lattice mast with dishes in the infield
  let beacon = null;
  {
    const base = new THREE.Vector3(-170, 0, 200); // in the infield, north of the paddock
    const H = 62;
    const st = station('principles', base.clone().add(new THREE.Vector3(0, H + 8, 0)), 220);
    const group = new THREE.Group();
    group.position.copy(base);
    const at = (cx, cz, y) => {
      const k = 1 - (y / H) * 0.7;
      return new THREE.Vector3(cx * 4 * k, y, cz * 4 * k);
    };
    const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    const legs = [];
    corners.forEach(([cx, cz]) => {
      const a = at(cx, cz, 0);
      const b = at(cx, cz, H);
      const dir = new THREE.Vector3().subVectors(b, a);
      const len = dir.length();
      const geo = new THREE.CylinderGeometry(0.22, 0.3, len, 6).translate(0, len / 2, 0);
      geo.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(UP, dir.normalize()));
      legs.push(geo.translate(a.x, a.y, a.z));
    });
    const legMesh = mesh(mergeGeometries(legs), steel, { cast: true });
    legs.forEach((g) => g.dispose());
    group.add(legMesh);
    const brace = [];
    for (let y = 0; y < H; y += 5) {
      for (let k = 0; k < 4; k++) {
        const [ax, az] = corners[k];
        const [bx, bz] = corners[(k + 1) % 4];
        brace.push(at(ax, az, y), at(bx, bz, y + 5), at(bx, bz, y), at(ax, az, y + 5));
      }
    }
    group.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(brace), new THREE.LineBasicMaterial({ color: '#7d858d' })));
    group.add(box(6, 0.4, 6, steel, 0, 30, 0));
    group.add(box(4.6, 0.4, 4.6, steel, 0, 46, 0));
    const dish = new THREE.CylinderGeometry(1.7, 0.4, 0.7, 20).rotateZ(Math.PI / 2);
    [[0, 0.3], [1.6, 2.2], [3.3, -1.9]].forEach(([a, dy]) => {
      const m = mesh(dish, white, { cast: true });
      m.position.set(Math.cos(a) * 3.2, 46 + dy * 0.6 + 2, Math.sin(a) * 3.2);
      m.rotation.y = -a;
      group.add(m);
    });
    group.add(box(0.3, 9, 0.3, steel, 0, H + 4.5, 0));
    const ring = highlightMat();
    st.hl.push(ring);
    group.add(box(5.2, 1.0, 5.2, ring, 0, 47, 0, {}));
    beacon = new THREE.MeshStandardMaterial({ color: '#330606', emissive: '#ff2020', emissiveIntensity: 2 });
    const light = new THREE.Mesh(new THREE.SphereGeometry(0.5, 12, 8), beacon);
    light.position.set(0, H + 9.2, 0);
    group.add(light);
    for (let k = 0; k < 3; k++) group.add(box(8, 3, 3.6, white, 14 + k * 9.5, 1.5, 10));
    const pad = mesh(new THREE.PlaneGeometry(60, 34), offset(new THREE.MeshStandardMaterial({ color: '#a7aaae', map: noiseTex, roughness: 0.95 }), 2));
    pad.rotation.x = -Math.PI / 2;
    pad.position.set(16, 0.03, 4);
    group.add(pad);
    addHit(group, 'principles', 12, H + 10, 12, 0, (H + 10) / 2, 0);
    scene.add(group);
  }

  // ------------------------------------------------------------------ project bridges
  const boardFor = () => {
    const [cv, g] = makeCanvas(1024, 128);
    const tex = toTexture(cv, { repeat: false });
    return { cv, g, tex };
  };
  const drawBoard = (gate) => {
    const { g, tex } = gate.board;
    const W = 1024;
    const H = 128;
    g.fillStyle = '#0a0e16';
    g.fillRect(0, 0, W, H);
    g.fillStyle = ACCENT;
    g.fillRect(0, 0, 132, H);
    g.fillStyle = '#ffffff';
    g.textBaseline = 'middle';
    g.textAlign = 'center';
    g.font = `800 84px ${FONT}`;
    g.fillText(String(gate.rank), 66, 70);
    g.textAlign = 'left';
    const title = gate.label?.[lang] || gate.label?.ko || '';
    let size = 60;
    g.font = `700 ${size}px ${FONT}`;
    while (g.measureText(title).width > 640 && size > 30) {
      size -= 2;
      g.font = `700 ${size}px ${FONT}`;
    }
    g.fillText(title, 166, 68);
    g.textAlign = 'right';
    g.font = '600 30px "JetBrains Mono", ui-monospace, monospace';
    g.fillStyle = '#8fb0ff';
    g.fillText(`SECTOR ${gate.rank}`, W - 30, 68);
    tex.needsUpdate = true;
  };

  const gates = sectors.map((sector, k) => {
    const i = wrap(Math.round(sector.u * N));
    const group = frameGroup(i);
    const bl = barL[i] + 3;
    const br = barR[i] + 3;
    group.add(box(1.8, 9.4, 1.8, concrete, 0, 4.7, -bl));
    group.add(box(1.8, 9.4, 1.8, concrete, 0, 4.7, br));
    group.add(box(3.4, 1.3, bl + br + 1.8, concrete, 0, 8.6, (br - bl) / 2));
    group.add(box(0.12, 1.1, bl + br + 1.8, steel, 1.6, 9.8, (br - bl) / 2, {}));
    group.add(box(0.12, 1.1, bl + br + 1.8, steel, -1.6, 9.8, (br - bl) / 2, {}));
    const board = boardFor();
    const boardMat = new THREE.MeshBasicMaterial({ map: board.tex, toneMapped: false, color: new THREE.Color(0.82, 0.82, 0.82) });
    const boardW = TRACK_WIDTH + 6;
    for (const side of [-1, 1]) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(boardW, 2.6), boardMat);
      m.rotation.y = side * Math.PI / 2;
      m.position.set(side * 1.72, 8.6, 0);
      group.add(m);
    }
    const frame = highlightMat();
    for (const side of [-1, 1]) {
      for (const y of [7.2, 10.0]) group.add(box(0.14, 0.18, boardW, frame, side * 1.76, y, 0, {}));
    }
    addHit(group, sector.id, 8, 12, bl + br + 6, 0, 6, (br - bl) / 2);
    scene.add(group);
    const next = sectors[(k + 1) % sectors.length].u;
    const gate = {
      id: sector.id,
      rank: sector.rank ?? k + 1,
      label: sector.label,
      u: sector.u,
      i,
      range: new THREE.Vector2(sector.u, next),
      board,
      boardMat,
      frame,
      anchor: c[i].clone().add(new THREE.Vector3(0, 12, 0)),
      flash: 0,
      on: false
    };
    drawBoard(gate);
    return gate;
  });
  if (document.fonts?.ready) document.fonts.ready.then(() => gates.forEach(drawBoard)).catch(() => {});

  // ------------------------------------------------------------------ grandstands
  const occupied = []; // circles that trees must avoid
  {
    const wingCentre = sfPoint(35, 0, 80);
    occupied.push({ x: wingCentre.x, z: wingCentre.z, r: 220 });
    occupied.push({ x: -170, z: 200, r: 60 });
    gates.forEach((g) => occupied.push({ x: c[g.i].x, z: c[g.i].z, r: 40 }));
  }
  const makeStand = (front, dir, len, depth, h) => {
    const group = new THREE.Group();
    group.position.copy(front);
    group.quaternion.copy(basis(new THREE.Vector3().crossVectors(UP, dir), dir));
    const crowd = new THREE.MeshStandardMaterial({ map: crowdTex.clone(), roughness: 0.9 });
    crowd.map.repeat.set(len / 30, 1);
    crowd.map.needsUpdate = true;
    disposables.push(crowd.map);
    const rise = h - 1.2;
    const slope = Math.hypot(depth, rise);
    const seats = mesh(new THREE.PlaneGeometry(len, slope), crowd, { cast: true });
    seats.rotation.x = Math.atan2(-depth, rise);
    seats.position.set(0, (1.2 + h) / 2, -depth / 2);
    group.add(seats);
    group.add(box(len, h, 0.6, concrete, 0, h / 2, -depth - 0.3));
    group.add(box(len, 1.2, 0.4, concrete, 0, 0.6, 0.2));
    const side = new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(0, 1.2), new THREE.Vector2(-depth, h), new THREE.Vector2(-depth, 0)]);
    const sideGeo = new THREE.ExtrudeGeometry(side, { depth: 0.5, bevelEnabled: false }).rotateY(-Math.PI / 2);
    for (const x of [-len / 2, len / 2 + 0.5]) {
      const m = mesh(sideGeo, concrete, { cast: true });
      m.position.x = x;
      group.add(m);
    }
    group.add(box(len + 2, 0.35, depth * 0.85, white, 0, h + 4.2, -depth * 0.55));
    for (let x = -len / 2; x <= len / 2; x += 15) group.add(box(0.35, 4.2, 0.35, steel, x, h + 2.1, -depth + 0.4));
    scene.add(group);
    const centre = front.clone().addScaledVector(dir, -depth / 2);
    occupied.push({ x: centre.x, z: centre.z, r: len / 2 + 25 });
  };
  {
    // a long stand facing the pits, then one on the outside of the big corners
    const left = sides[0].clone().negate();
    const front = sfPoint(30, 0, -(barL[0] + 5));
    makeStand(front, left.clone().negate(), 400, 34, 28);
    const plan = [
      ['Turn 14', 220, 30, 22],
      ['Turn 1', 170, 26, 19],
      ['Turn 13', 150, 22, 16],
      ['Turn 6', 130, 20, 15],
      ['Turn 2', 120, 20, 15],
      ['Turn 16', 120, 18, 13],
      ['Turn 11', 110, 18, 13],
      ['Turn 9', 90, 14, 11]
    ];
    plan.forEach(([name, len, depth, h]) => {
      const f = CORNERS.find(([n]) => n === name)?.[1];
      if (f === undefined) return;
      const i = wrap(Math.round(f * N));
      const side = kc[i] > 0 ? -1 : 1; // outside of the corner
      const bar = side < 0 ? barL[i] : barR[i];
      const toTrack = sides[i].clone().multiplyScalar(-side);
      const along = tans[i];
      for (let tries = 0; tries < 4; tries++) {
        const frontPt = c[i].clone().addScaledVector(sides[i], side * (bar + 6 + tries * 14));
        const probes = [];
        for (const a of [-0.5, 0, 0.5]) {
          for (const b of [0, 1]) probes.push(frontPt.clone().addScaledVector(along, a * len).addScaledVector(toTrack, -b * depth));
        }
        const clearTrack = probes.every((p) => nearestTrack(p.x, p.z, HALF_W + APRON + 10) >= HALF_W + APRON + 10);
        const clearOthers = probes.every((p) => occupied.every((o) => (p.x - o.x) ** 2 + (p.z - o.z) ** 2 > (o.r - 20) ** 2));
        if (clearTrack && clearOthers) {
          makeStand(frontPt, toTrack, len, depth, h);
          break;
        }
      }
    });
  }

  // Hospitality bridge over the start straight: a glass deck between the grandstand and the pits,
  // with a roof that rises at each end like a pair of wings
  {
    const X = 222;
    const zL = -(barL[0] + 5) - 32;
    const zR = 60;
    const span = zR - zL;
    const midZ = (zL + zR) / 2;
    const glass = new THREE.MeshStandardMaterial({ color: '#5d7d95', roughness: 0.12, metalness: 0.7 });
    const deck = mesh(new THREE.BoxGeometry(24, 8, span), [white, white, white, white, glass, glass], { cast: true });
    deck.position.set(X, 26, midZ);
    straight.add(deck);
    straight.add(box(27, 1, span + 3, white, X, 21.5, midZ));
    straight.add(box(27, 1, span + 3, white, X, 30.5, midZ));
    for (const z of [zL - 5, zR + 5]) {
      straight.add(box(16, 31, 11, concrete, X, 15.5, z));
      straight.add(box(16.4, 18, 11.4, glass, X, 13, z));
    }
    const wingMat = new THREE.MeshStandardMaterial({ color: '#eef1f4', roughness: 0.35, metalness: 0.25, side: THREE.DoubleSide });
    const U = 18;
    const V = 6;
    for (const side of [-1, 1]) {
      const pos = [];
      const idx = [];
      for (let i = 0; i <= U; i++) {
        const u = i / U;
        const chord = 34 * (1 - u) + 7 * u;
        for (let j = 0; j <= V; j++) {
          const v = j / V - 0.5;
          const camber = (0.25 - v * v) * 4 * (1 - u * 0.6);
          pos.push(X + v * chord - u * 16, 31.2 + 34 * u ** 1.7 + camber, midZ + side * (span / 2 - 4 + u * 64));
        }
      }
      for (let i = 0; i < U; i++) {
        for (let j = 0; j < V; j++) {
          const a = i * (V + 1) + j;
          idx.push(a, a + V + 1, a + 1, a + 1, a + V + 1, a + V + 2);
        }
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      geo.setIndex(idx);
      geo.computeVertexNormals();
      straight.add(mesh(geo, wingMat, { cast: true }));
    }
    const mid = sfPoint(X, 0, midZ);
    occupied.push({ x: mid.x, z: mid.z, r: 120 });
  }

  // ------------------------------------------------------------------ the city around the circuit
  // Housing estates and offices of Jiading stand in the haze: rows of tall slab blocks
  {
    const [cv, g] = makeCanvas(64, 256);
    g.fillStyle = '#a2aab1';
    g.fillRect(0, 0, 64, 256);
    for (let y = 3; y < 256; y += 8) {
      for (let x = 3; x < 64; x += 8) {
        g.fillStyle = rand() < 0.3 ? '#6c7a86' : '#46525c';
        g.fillRect(x, y, 5, 4);
      }
    }
    const blocks = [];
    while (blocks.length < (lite ? 150 : 300)) {
      const a = rand() * Math.PI * 2;
      const r = 1250 + rand() * 3400;
      const cx = Math.cos(a) * r;
      const cz = Math.sin(a) * r;
      const rot = rand() * Math.PI;
      const h = 45 + rand() * 90;
      const w = 16 + rand() * 12;
      const d = 10 + rand() * 5;
      const rows = 2 + Math.floor(rand() * 3);
      const cols = 2 + Math.floor(rand() * 4);
      for (let rr = 0; rr < rows; rr++) {
        for (let cc = 0; cc < cols; cc++) {
          const lx = (cc - (cols - 1) / 2) * (w + 22);
          const lz = (rr - (rows - 1) / 2) * (d + 34);
          blocks.push([cx + lx * Math.cos(rot) - lz * Math.sin(rot), cz + lx * Math.sin(rot) + lz * Math.cos(rot), rot, w, h * (0.92 + rand() * 0.16), d]);
        }
      }
    }
    const towers = new THREE.InstancedMesh(
      new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0),
      new THREE.MeshStandardMaterial({ map: toTexture(cv), roughness: 0.85 }),
      blocks.length
    );
    const m4 = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    blocks.forEach(([x, z, rot, w, h, d], k) => {
      q.setFromAxisAngle(UP, rot);
      m4.compose(new THREE.Vector3(x, -0.4, z), q, new THREE.Vector3(w, h, d));
      towers.setMatrixAt(k, m4);
    });
    scene.add(towers);
  }

  // ------------------------------------------------------------------ trees
  {
    const max = lite ? 1100 : 2200;
    const spots = [];
    const free = (x, z, d) =>
      Math.abs(x) < 2900 && Math.abs(z) < 2900 && nearestTrack(x, z, d) >= d && occupied.every((o) => (x - o.x) ** 2 + (z - o.z) ** 2 > o.r * o.r);
    woods.forEach((blobs) =>
      blobs.forEach((b) => {
        const n = Math.round((b.r * b.r) / 650);
        for (let k = 0; k < n; k++) {
          const a = rand() * Math.PI * 2;
          const r = Math.sqrt(rand()) * b.r * 0.92;
          spots.push([b.x + Math.cos(a) * r, b.z + Math.sin(a) * r, 1]);
        }
      })
    );
    for (let i = 0; i < N; i += 14) {
      for (const side of [-1, 1]) {
        if (rand() > 0.38) continue;
        const d = (side < 0 ? barL[i] : barR[i]) + 30 + rand() * 70;
        const p = c[i].clone().addScaledVector(sides[i], side * d);
        const n = 1 + Math.floor(rand() * 4);
        for (let k = 0; k < n; k++) spots.push([p.x + (rand() - 0.5) * 24, p.z + (rand() - 0.5) * 24, 0.9]);
      }
    }
    for (let k = 0; k < 420; k++) spots.push([(rand() - 0.5) * 5600, (rand() - 0.5) * 5600, 1.1]);
    for (let k = spots.length - 1; k > 0; k--) {
      const j = Math.floor(rand() * (k + 1));
      [spots[k], spots[j]] = [spots[j], spots[k]];
    }
    const placed = spots.filter(([x, z]) => free(x, z, 55)).slice(0, max);
    const ico = new THREE.IcosahedronGeometry(1, 3);
    ico.deleteAttribute('normal');
    ico.deleteAttribute('uv');
    const canopyGeo = mergeVertices(ico);
    ico.dispose();
    {
      const p = canopyGeo.attributes.position;
      const n = periodicNoise(rand, 4);
      const n2 = periodicNoise(rand, 9);
      for (let k = 0; k < p.count; k++) {
        const x = p.getX(k);
        const y = p.getY(k);
        const z = p.getZ(k);
        const uu = (Math.atan2(z, x) / Math.PI + 1) / 2;
        const vv = (y + 1) / 2;
        const f = 0.78 + n(uu, vv) * 0.32 + n2(uu, vv) * 0.16;
        p.setXYZ(k, x * f, y * f * (y < -0.3 ? 0.8 : 1), z * f);
      }
      canopyGeo.computeVertexNormals();
    }
    const trunkGeo = new THREE.CylinderGeometry(0.18, 0.28, 1, 6).translate(0, 0.5, 0);
    const canopyMat = new THREE.MeshStandardMaterial({ roughness: 0.95 });
    // clumps of leaves and a darker underside
    canopyMat.onBeforeCompile = (sh) => {
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vLocal;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvLocal = position;');
      sh.fragmentShader = sh.fragmentShader
        .replace(
          '#include <common>',
          '#include <common>\nvarying vec3 vLocal;\nfloat leafHash(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }'
        )
        .replace(
          '#include <color_fragment>',
          '#include <color_fragment>\ndiffuseColor.rgb *= (0.8 + leafHash(floor(vLocal * 9.0)) * 0.35) * mix(0.5, 1.08, smoothstep(-0.9, 0.7, vLocal.y));'
        );
    };
    const canopy = new THREE.InstancedMesh(canopyGeo, canopyMat, placed.length);
    const trunk = new THREE.InstancedMesh(trunkGeo, new THREE.MeshStandardMaterial({ color: '#4a3b2c', roughness: 1 }), placed.length);
    const greens = ['#3f6a2c', '#4b7631', '#577f36', '#355c28', '#62863a', '#46702f'].map((h) => new THREE.Color(h));
    const m4 = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const col = new THREE.Color();
    placed.forEach(([x, z, sc], k) => {
      const h = (7 + rand() * 9) * sc;
      const w = h * (0.32 + rand() * 0.16);
      const trunkH = h * 0.35;
      q.setFromAxisAngle(UP, rand() * Math.PI * 2);
      m4.compose(new THREE.Vector3(x, trunkH + h * 0.42 - 0.5, z), q, new THREE.Vector3(w, h * 0.5, w));
      canopy.setMatrixAt(k, m4);
      col.copy(greens[Math.floor(rand() * greens.length)]).multiplyScalar(0.85 + rand() * 0.3);
      canopy.setColorAt(k, col);
      m4.compose(new THREE.Vector3(x, 0, z), q, new THREE.Vector3(1, trunkH, 1));
      trunk.setMatrixAt(k, m4);
    });
    canopy.castShadow = true;
    canopy.receiveShadow = true;
    trunk.castShadow = true;
    canopy.computeBoundingSphere();
    trunk.computeBoundingSphere();
    scene.add(canopy, trunk);
  }

  // ------------------------------------------------------------------ TV cameras
  // Fixed cameras around the lap, as in a race broadcast. Each knows the stretch of track it can
  // see with nothing built in the way; the director cuts between them as the car goes by.
  const tvCams = [];
  {
    scene.updateMatrixWorld(true);
    const occluders = [];
    scene.traverse((o) => {
      if (!o.isMesh || o.isInstancedMesh || !o.castShadow) return;
      if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere();
      if (o.geometry.boundingSphere.radius > 600) return; // the long track-side strips
      occluders.push(o);
    });
    const ray = new THREE.Raycaster();
    const DOWN = new THREE.Vector3(0, -1, 0);
    const from = new THREE.Vector3();
    const dir = new THREE.Vector3();
    const target = new THREE.Vector3();
    const underCover = (p) => {
      ray.set(from.copy(p).setY(90), DOWN);
      ray.far = 90 - p.y;
      return ray.intersectObjects(occluders, false).length > 0;
    };
    const sees = (p, q) => {
      dir.subVectors(q, p);
      const d = dir.length();
      ray.set(p, dir.divideScalar(d));
      ray.far = d - 1.5;
      return ray.intersectObjects(occluders, false).length === 0;
    };
    const STEP = 5; // samples, 10 m
    const MAXD = 430;
    // the 4.2 m debris fence on the barrier: where the sight line crosses it, it must pass above
    const overFence = (pos, j) => {
      const lat = (pos.x - c[j].x) * sides[j].x + (pos.z - c[j].z) * sides[j].z;
      const bar = lat < 0 ? barL[j] : barR[j];
      if (Math.abs(lat) <= bar) return true;
      const t = (Math.abs(lat) - bar) / Math.max(1, Math.abs(lat - track.o[j]));
      return pos.y + (0.8 - pos.y) * t > 4.8;
    };
    const reach = (pos, i0, way) => {
      let last = 0;
      let miss = 0;
      for (let k = STEP; k < 260; k += STEP) {
        const j = wrap(i0 + way * k);
        target.copy(line[j]).setY(0.8);
        if (target.distanceTo(pos) > MAXD) break;
        if (overFence(pos, j) && sees(pos, target)) {
          last = k;
          miss = 0;
        } else if (++miss > 2) break;
      }
      return last;
    };
    const place = (i, side, off, h, kind) => {
      const bar = side < 0 ? barL[i] : barR[i];
      const pos = c[i].clone().addScaledVector(sides[i], side * (bar + off)).setY(h);
      if (underCover(pos)) return null;
      if (nearestTrack(pos.x, pos.z, bar + off) < bar + off - 2) return null; // closer to another part of the track
      const back = -reach(pos, i, -1);
      const fwd = reach(pos, i, 1);
      if (fwd - back < 30) return null;
      const cam = { pos, i0: i, back, fwd, kind };
      tvCams.push(cam);
      return cam;
    };
    // Camera towers stand just behind the 4.2 m debris fence, high enough to look over it.
    // the outside of every corner (the inside when a stand is in the way)
    CORNERS.forEach(([, f]) => {
      const i = wrap(Math.round(f * N));
      const outside = kc[i] > 0 ? -1 : 1;
      for (const side of [outside, -outside]) {
        if ([0, -20, 20, -40].some((shift) => place(wrap(i + shift), side, 6, 13 + rand() * 4, 'corner'))) break;
      }
    });
    // after each bridge, looking back through it at the car coming
    gates.forEach((g) => {
      const i = wrap(g.i + Math.round(115 / ds));
      const side = barR[i] > barL[i] ? 1 : -1;
      if (!place(i, side, 5, 12, 'bridge')) place(i, -side, 5, 12, 'bridge');
    });
    // fill the gaps on the straights
    const offsetFrom = (cm, i) => ((((i - cm.i0) % N) + N + N / 2) % N) - N / 2;
    const covered = (i) => tvCams.some((cm) => {
      const d = offsetFrom(cm, i);
      return d >= cm.back + 20 && d <= cm.fwd - 20;
    });
    let alt = 1;
    for (let i = 0; i < N; i += 20) {
      if (covered(i)) continue;
      const j = wrap(i + 60);
      if (!place(j, alt, 6, 12 + rand() * 3, 'straight')) place(j, -alt, 6, 12, 'straight');
      alt = -alt;
    }
  }

  // ------------------------------------------------------------------ the car (#77)
  // A current-shape single-seater: long and low, a narrow nose, downwash sidepods, an airbox above
  // the driver and covered wheels. Matte navy with red and yellow accents; no logos. Local axes:
  // +z forward, +y up (+x is the car's left).
  const car = new THREE.Group();
  const wheels = [];
  const steer = [];
  const bandSlow = [];
  const bandFast = [];
  {
    const NAVY = '#1c2646';
    const RED = '#d22a33';
    const YELLOW = '#f2c230';
    const matte = (color) =>
      new THREE.MeshPhysicalMaterial({ color, roughness: 0.5, metalness: 0.05, clearcoat: 0.3, clearcoatRoughness: 0.5 });
    const navy = matte(NAVY);
    const red = matte(RED);
    const yellow = matte(YELLOW);
    const carbonTex = (() => {
      const [cv, g] = makeCanvas(64, 64);
      g.fillStyle = '#121418';
      g.fillRect(0, 0, 64, 64);
      for (let y = 0; y < 64; y += 8) {
        for (let x = 0; x < 64; x += 8) {
          const flip = ((x + y) / 8) % 2;
          g.fillStyle = flip ? '#1d2026' : '#0d0f12';
          g.fillRect(x, y, flip ? 8 : 4, flip ? 4 : 8);
        }
      }
      const tex = toTexture(cv);
      tex.repeat.set(6, 6);
      return tex;
    })();
    const carbon = new THREE.MeshPhysicalMaterial({
      color: '#ffffff',
      map: carbonTex,
      roughness: 0.4,
      metalness: 0.2,
      clearcoat: 0.8,
      clearcoatRoughness: 0.25
    });
    const rubber = new THREE.MeshStandardMaterial({ color: '#1a1b1d', roughness: 0.93 });
    const black = new THREE.MeshStandardMaterial({ color: '#07080a', roughness: 0.75 });
    const add = (geo, mat, x = 0, y = 0, z = 0, parent = car) => {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, y, z);
      m.castShadow = true;
      m.receiveShadow = true;
      parent.add(m);
      return m;
    };
    const rod = (a, b, r, mat = carbon) => {
      const A = new THREE.Vector3(...a);
      const B = new THREE.Vector3(...b);
      const geo = new THREE.CylinderGeometry(r, r, A.distanceTo(B), 6);
      geo.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(UP, B.clone().sub(A).normalize()));
      const m = add(geo, mat);
      m.position.copy(A).add(B).multiplyScalar(0.5);
      return m;
    };
    const catmull = (a, b, cc, d, t) =>
      0.5 * (2 * b + (-a + cc) * t + (2 * a - 5 * b + 4 * cc - d) * t * t + (-a + 3 * b - 3 * cc + d) * t * t * t);
    /** Smooth body through rounded cross-sections [z, half width, bottom, top], front to back, with a livery texture. */
    const loft = (sections, { x = 0, e = 0.55, M = 28, livery = null } = {}) => {
      const rows = [];
      for (let s = 0; s < sections.length - 1; s++) {
        const p0 = sections[Math.max(0, s - 1)];
        const p1 = sections[s];
        const p2 = sections[s + 1];
        const p3 = sections[Math.min(sections.length - 1, s + 2)];
        for (let k = 0; k < 3; k++) rows.push(p1.map((_, j) => catmull(p0[j], p1[j], p2[j], p3[j], k / 3)));
      }
      rows.push(sections[sections.length - 1]);
      const zf = rows[0][0];
      const zb = rows[rows.length - 1][0];
      const pos = [];
      const uv = [];
      const idx = [];
      rows.forEach(([z, w, b, t]) => {
        const mid = (b + t) / 2;
        const hh = Math.max(0.005, (t - b) / 2);
        for (let k = 0; k <= M; k++) {
          // the seam is underneath (angle -90°), where nobody looks
          const a = -Math.PI / 2 + (k / M) * Math.PI * 2;
          const cx = Math.cos(a);
          const cy = Math.sin(a);
          pos.push(x + Math.sign(cx) * Math.abs(cx) ** e * Math.max(0.005, w), mid + Math.sign(cy) * Math.abs(cy) ** e * hh, z);
          uv.push((z - zb) / (zf - zb), k / M);
        }
      });
      const R = M + 1;
      for (let r = 0; r < rows.length - 1; r++) {
        for (let k = 0; k < M; k++) {
          const a = r * R + k;
          const b = a + 1;
          idx.push(a, a + R, b, b, a + R, b + R);
        }
      }
      const capA = pos.length / 3;
      const r0 = rows[0];
      pos.push(x, (r0[2] + r0[3]) / 2, r0[0]);
      uv.push(1, 0.5);
      const capB = capA + 1;
      const rl = rows[rows.length - 1];
      pos.push(x, (rl[2] + rl[3]) / 2, rl[0]);
      uv.push(0, 0.5);
      const last = (rows.length - 1) * R;
      for (let k = 0; k < M; k++) {
        idx.push(capA, k, k + 1);
        idx.push(capB, last + k + 1, last + k);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      geo.setIndex(idx);
      geo.computeVertexNormals();
      if (!livery) return [geo, navy];
      // livery canvas: x = along the part (0 back, 1 front), y = around it (0 bottom, .25 left, .5 top, .75 right)
      const [cv, g] = makeCanvas(512, 256);
      g.fillStyle = NAVY;
      g.fillRect(0, 0, 512, 256);
      livery(g, 512, 256);
      const mat = matte('#ffffff');
      mat.map = toTexture(cv, { repeat: false });
      return [geo, mat];
    };
    const body = (sections, opts) => {
      const [geo, mat] = loft(sections, opts);
      return add(geo, mat);
    };

    // monocoque, nose and engine cover
    body(
      [
        [2.92, 0.05, 0.19, 0.25],
        [2.7, 0.09, 0.16, 0.31],
        [2.3, 0.14, 0.14, 0.39],
        [1.85, 0.2, 0.13, 0.47],
        [1.35, 0.26, 0.12, 0.56],
        [0.85, 0.31, 0.1, 0.63],
        [0.35, 0.35, 0.09, 0.66],
        [-0.1, 0.36, 0.09, 0.66],
        [-0.55, 0.33, 0.09, 0.67],
        [-1.05, 0.27, 0.1, 0.61],
        [-1.6, 0.19, 0.12, 0.5],
        [-2.05, 0.12, 0.16, 0.4],
        [-2.4, 0.07, 0.22, 0.33]
      ],
      {
        livery: (g, W, H) => {
          // yellow nose tip, then a red flash down each side of the cockpit and engine cover
          g.fillStyle = YELLOW;
          g.fillRect(W * 0.955, 0, W * 0.05, H);
          g.fillStyle = RED;
          for (const v of [0.25, 0.75]) {
            g.beginPath();
            g.moveTo(W * 0.15, H * (v - 0.015));
            g.lineTo(W * 0.62, H * (v - 0.09));
            g.lineTo(W * 0.66, H * (v - 0.04));
            g.lineTo(W * 0.62, H * (v + 0.07));
            g.lineTo(W * 0.15, H * (v + 0.03));
            g.closePath();
            g.fill();
          }
          g.fillStyle = YELLOW;
          for (const v of [0.25, 0.75]) g.fillRect(W * 0.6, H * (v - 0.01), W * 0.08, H * 0.02);
        }
      }
    );
    // airbox above the driver's head, and its intake
    body([
      [-0.18, 0.12, 0.6, 0.93],
      [-0.42, 0.15, 0.58, 0.99],
      [-0.8, 0.14, 0.56, 0.9],
      [-1.3, 0.1, 0.5, 0.72],
      [-1.8, 0.05, 0.44, 0.52]
    ]);
    add(new THREE.CircleGeometry(1, 20).scale(0.075, 0.06, 1), black, 0, 0.86, -0.17);
    add(new THREE.BoxGeometry(0.07, 0.045, 0.15), black, 0, 1.015, -0.44); // camera pod on top

    // downwash sidepods with dark inlets
    for (const x of [-0.56, 0.56]) {
      body(
        [
          [0.8, 0.12, 0.27, 0.52],
          [0.55, 0.24, 0.13, 0.6],
          [0.05, 0.27, 0.11, 0.58],
          [-0.55, 0.22, 0.1, 0.47],
          [-1.05, 0.13, 0.1, 0.3],
          [-1.35, 0.06, 0.1, 0.16]
        ],
        {
          x,
          livery: (g, W, H) => {
            const grad = g.createLinearGradient(W * 0.25, 0, W, 0);
            grad.addColorStop(0, 'rgba(210, 42, 51, 0)');
            grad.addColorStop(0.45, RED);
            grad.addColorStop(1, RED);
            g.fillStyle = grad;
            g.fillRect(0, H * 0.33, W, H * 0.34);
            g.fillStyle = YELLOW;
            g.fillRect(W * 0.9, H * 0.33, W * 0.1, H * 0.34);
          }
        }
      );
      add(new THREE.CircleGeometry(1, 20).scale(0.11, 0.12, 1), black, x, 0.39, 0.812);
    }

    // shark fin with the race number on both sides
    {
      const fin = new THREE.Shape([
        new THREE.Vector2(1.0, 0.9),
        new THREE.Vector2(2.25, 0.88),
        new THREE.Vector2(2.25, 0.55),
        new THREE.Vector2(1.2, 0.6)
      ]);
      // shape x is minus the car's z; turning it a quarter about y lays it along the car
      const geo = new THREE.ExtrudeGeometry(fin, { depth: 0.01, bevelEnabled: false }).rotateY(Math.PI / 2);
      add(geo, navy, -0.005, 0, 0);
      const [cv, g] = makeCanvas(256, 128);
      g.font = `italic 800 104px ${FONT}`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.lineWidth = 8;
      g.strokeStyle = RED;
      g.strokeText('77', 128, 70);
      g.fillStyle = '#ffffff';
      g.fillText('77', 128, 70);
      const numMat = new THREE.MeshStandardMaterial({ map: toTexture(cv, { repeat: false }), transparent: true, roughness: 0.5 });
      for (const side of [-1, 1]) {
        const num = add(new THREE.PlaneGeometry(0.42, 0.21), numMat, side * 0.011, 0.75, -1.65);
        num.rotation.y = side * Math.PI / 2;
        num.castShadow = false;
      }
      // and on the nose
      const nose = add(new THREE.PlaneGeometry(0.26, 0.13), numMat, 0, 0.4, 2.2);
      nose.rotation.set(-Math.PI / 2 + 0.2, 0, Math.PI);
      nose.castShadow = false;
    }

    // floor, plank and diffuser
    {
      const shape = new THREE.Shape(
        [
          [0.45, 1.35],
          [0.98, 0.8],
          [0.98, -1.3],
          [0.56, -1.42],
          [0.5, -2.0],
          [-0.5, -2.0],
          [-0.56, -1.42],
          [-0.98, -1.3],
          [-0.98, 0.8],
          [-0.45, 1.35]
        ].map(([x, z]) => new THREE.Vector2(x, z))
      );
      const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.03, bevelEnabled: false }).rotateX(Math.PI / 2);
      add(geo, carbon, 0, 0.075, 0);
      for (const x of [-0.97, 0.97]) add(new THREE.BoxGeometry(0.02, 0.07, 2.1), carbon, x, 0.1, -0.25);
      add(new THREE.BoxGeometry(1.0, 0.02, 0.5), carbon, 0, 0.13, -2.15).rotation.x = -0.35;
    }

    // front wing: main plane, three flaps and endplates
    add(new THREE.BoxGeometry(2.0, 0.025, 0.34), navy, 0, 0.085, 2.78);
    [
      [0.13, 2.6, 0.16, navy],
      [0.18, 2.5, 0.14, navy],
      [0.23, 2.42, 0.12, red]
    ].forEach(([y, z, chord, mat], k) => {
      for (const x of [-0.6, 0.6]) add(new THREE.BoxGeometry(0.78, 0.018, chord), mat, x, y, z).rotation.x = 0.35 + k * 0.15;
    });
    for (const x of [-1.0, 1.0]) {
      add(new THREE.BoxGeometry(0.02, 0.24, 0.62), navy, x, 0.17, 2.66);
      add(new THREE.BoxGeometry(0.022, 0.05, 0.3), yellow, x, 0.3, 2.62);
    }

    // rear wing, beam wing, rain light
    {
      const plate = new THREE.Shape();
      plate.moveTo(2.05, 0.42);
      plate.lineTo(2.62, 0.42);
      plate.lineTo(2.62, 1.0);
      plate.lineTo(2.38, 1.0);
      plate.quadraticCurveTo(2.12, 0.98, 2.05, 0.74);
      plate.closePath();
      const geo = new THREE.ExtrudeGeometry(plate, { depth: 0.02, bevelEnabled: false }).rotateY(Math.PI / 2);
      for (const x of [-0.54, 0.52]) add(geo, red, x, 0, 0);
      add(new THREE.BoxGeometry(1.06, 0.03, 0.3), navy, 0, 0.86, -2.42).rotation.x = -0.08;
      add(new THREE.BoxGeometry(1.06, 0.02, 0.18), navy, 0, 0.95, -2.5).rotation.x = 0.5;
      add(new THREE.BoxGeometry(1.06, 0.012, 0.03), yellow, 0, 0.995, -2.56);
      add(new THREE.BoxGeometry(0.9, 0.02, 0.14), carbon, 0, 0.42, -2.45).rotation.x = 0.2;
      add(new THREE.BoxGeometry(0.03, 0.45, 0.12), carbon, 0, 0.62, -2.4);
      const light = add(
        new THREE.BoxGeometry(0.12, 0.05, 0.02),
        new THREE.MeshStandardMaterial({ color: '#300', emissive: '#ff2a2a', emissiveIntensity: 2.5 }),
        0,
        0.33,
        -2.42
      );
      light.castShadow = false;
    }

    // halo over the cockpit, painted
    {
      const loop = new THREE.CatmullRomCurve3(
        [
          [0.33, 0.67, -0.32],
          [0.32, 0.8, -0.2],
          [0.25, 0.85, 0.05],
          [0, 0.865, 0.2],
          [-0.25, 0.85, 0.05],
          [-0.32, 0.8, -0.2],
          [-0.33, 0.67, -0.32]
        ].map((p) => new THREE.Vector3(...p))
      );
      add(new THREE.TubeGeometry(loop, 40, 0.028, 8), navy);
      const pillar = new THREE.CatmullRomCurve3([[0, 0.865, 0.2], [0, 0.76, 0.33], [0, 0.63, 0.46]].map((p) => new THREE.Vector3(...p)));
      add(new THREE.TubeGeometry(pillar, 12, 0.03, 8), navy);
    }

    // cockpit opening, driver, mirrors
    add(new THREE.CircleGeometry(1, 24).scale(0.24, 0.34, 1).rotateX(-Math.PI / 2), black, 0, 0.664, 0.08);
    add(new THREE.SphereGeometry(0.12, 20, 14), new THREE.MeshPhysicalMaterial({ color: '#eef0f4', roughness: 0.25, clearcoat: 1 }), 0, 0.74, -0.02);
    add(
      new THREE.SphereGeometry(0.122, 20, 8, Math.PI / 2 - 0.85, 1.7, 1.15, 0.42),
      new THREE.MeshPhysicalMaterial({ color: '#0d0f14', roughness: 0.08, metalness: 0.5, clearcoat: 1 }),
      0,
      0.74,
      -0.02
    );
    for (const x of [-1, 1]) {
      add(new THREE.BoxGeometry(0.12, 0.018, 0.02), carbon, x * 0.36, 0.69, 0.5);
      add(new THREE.BoxGeometry(0.11, 0.055, 0.035), navy, x * 0.44, 0.71, 0.5);
    }

    // wheels: rounded tyres, a yellow sidewall band (broken up when slow, a ring when fast), covers
    const tyreProfile = (w) =>
      [
        [0.215, -w / 2],
        [0.33, -w / 2],
        [0.352, -w / 2 + 0.018],
        [0.36, -w / 2 + 0.05],
        [0.36, w / 2 - 0.05],
        [0.352, w / 2 - 0.018],
        [0.33, w / 2],
        [0.215, w / 2]
      ].map(([r, y]) => new THREE.Vector2(r, y));
    const bandMat = new THREE.MeshStandardMaterial({ color: YELLOW, roughness: 0.6, side: THREE.DoubleSide });
    const coverMat = new THREE.MeshPhysicalMaterial({ color: '#15171c', roughness: 0.35, metalness: 0.3, clearcoat: 0.6 });
    const wheelAt = (x, z, w, front) => {
      const pivot = new THREE.Group();
      pivot.position.set(x, 0.36, z);
      const spin = new THREE.Group();
      const tyre = add(new THREE.LatheGeometry(tyreProfile(w), 40).rotateZ(Math.PI / 2), rubber, 0, 0, 0, spin);
      tyre.castShadow = true;
      const out = Math.sign(x);
      for (const face of [-1, 1]) {
        const fx = (face * w) / 2 + face * 0.002;
        const slow = new THREE.Group();
        for (let k = 0; k < 4; k++) {
          const arc = new THREE.Mesh(new THREE.RingGeometry(0.29, 0.316, 12, 1, k * (Math.PI / 2) + 0.18, Math.PI / 2 - 0.36), bandMat);
          slow.add(arc);
        }
        slow.rotation.y = (face * Math.PI) / 2;
        slow.position.x = fx;
        const fast = new THREE.Mesh(new THREE.RingGeometry(0.29, 0.316, 48), bandMat);
        fast.rotation.y = (face * Math.PI) / 2;
        fast.position.x = fx;
        fast.visible = false;
        spin.add(slow, fast);
        bandSlow.push(slow);
        bandFast.push(fast);
      }
      const cover = add(new THREE.CircleGeometry(0.215, 28), coverMat, (out * w) / 2 - out * 0.01, 0, 0, spin);
      cover.rotation.y = (out * Math.PI) / 2;
      const back = add(new THREE.CircleGeometry(0.215, 20), black, (-out * w) / 2 + out * 0.01, 0, 0, spin);
      back.rotation.y = (-out * Math.PI) / 2;
      add(new THREE.CylinderGeometry(0.035, 0.035, 0.04, 10).rotateZ(Math.PI / 2), yellow, (out * w) / 2, 0, 0, spin);
      pivot.add(spin);
      car.add(pivot);
      wheels.push(spin);
      if (front) steer.push(pivot);
      // wishbones and push rod to the body
      const hx = x - out * (w / 2 + 0.02);
      const inner = front ? 0.2 : 0.14;
      const zf = front ? 0.2 : 0.18;
      rod([hx, 0.47, z], [out * inner, 0.5, z - zf], 0.014);
      rod([hx, 0.47, z], [out * inner, 0.5, z + zf], 0.014);
      rod([hx, 0.25, z], [out * inner, 0.22, z - zf - 0.05], 0.014);
      rod([hx, 0.25, z], [out * inner, 0.22, z + zf + 0.05], 0.014);
      rod([hx, 0.3, z + 0.04], [out * inner, 0.58, z + 0.02], 0.012);
    };
    wheelAt(0.8, 1.78, 0.3, true);
    wheelAt(-0.8, 1.78, 0.3, true);
    wheelAt(0.77, -1.8, 0.4, false);
    wheelAt(-0.77, -1.8, 0.4, false);

    // soft contact shadow, so the car sits on the track
    {
      const [cv, g] = makeCanvas(64, 128);
      const grad = g.createRadialGradient(32, 64, 4, 32, 64, 64);
      grad.addColorStop(0, 'rgba(0,0,0,0.75)');
      grad.addColorStop(0.55, 'rgba(0,0,0,0.4)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = grad;
      g.fillRect(0, 0, 64, 128);
      const blob = new THREE.Mesh(
        new THREE.PlaneGeometry(2.6, 6.4).rotateX(-Math.PI / 2),
        offset(new THREE.MeshBasicMaterial({ map: toTexture(cv, { repeat: false }), transparent: true, depthWrite: false }), 7)
      );
      blob.position.set(0, 0.03, 0.05);
      blob.renderOrder = 1;
      car.add(blob);
    }
    addHit(car, 'driver', 5, 4, 8, 0, 1, 0);
  }
  scene.add(car);

  // ------------------------------------------------------------------ track overlay: selected sector and data layer
  const overlayUniforms = THREE.UniformsUtils.merge([
    THREE.UniformsLib.fog,
    {
      uCarU: { value: 0 },
      uLen: { value: length },
      uData: { value: 0 },
      uWidth: { value: 0.13 },
      uHover: { value: new THREE.Vector2() },
      uHoverOn: { value: 0 },
      uSel: { value: new THREE.Vector2() },
      uSelOn: { value: 0 },
      uAccent: { value: new THREE.Color(ACCENT) },
      uSlow: { value: new THREE.Color('#ff5a3c') },
      uMid: { value: new THREE.Color('#ffc247') },
      uFast: { value: new THREE.Color('#38e08b') }
    }
  ]);
  {
    const geo = strip(0, N, -HALF_W, HALF_W, 0.06, 1);
    const aU = [];
    const aSide = [];
    const aSpeed = [];
    const aLine = [];
    for (let k = 0; k <= N; k++) {
      const i = wrap(k);
      const sp = (vLimit[i] - track.vMin) / (track.vMax - track.vMin);
      for (const side of [-1, 1]) {
        aU.push(k / N);
        aSide.push(side);
        aSpeed.push(sp);
        aLine.push(track.o[i] / HALF_W);
      }
    }
    geo.setAttribute('aU', new THREE.Float32BufferAttribute(aU, 1));
    geo.setAttribute('aSide', new THREE.Float32BufferAttribute(aSide, 1));
    geo.setAttribute('aSpeed', new THREE.Float32BufferAttribute(aSpeed, 1));
    geo.setAttribute('aLine', new THREE.Float32BufferAttribute(aLine, 1));
    const mat = offset(
      new THREE.ShaderMaterial({
        uniforms: overlayUniforms,
        vertexShader: OVERLAY_VERT,
        fragmentShader: OVERLAY_FRAG,
        transparent: true,
        depthWrite: false,
        fog: true
      }),
      8
    );
    const overlay = new THREE.Mesh(geo, mat);
    overlay.renderOrder = 2;
    scene.add(overlay);
  }
  let dataTarget = 0;

  // ------------------------------------------------------------------ camera poses
  const centre = new THREE.Vector3();
  {
    const box3 = new THREE.Box3().setFromPoints(c);
    box3.getCenter(centre);
    centre.y = 0;
  }
  const fitPoints = c.filter((_, i) => i % 24 === 0).concat([
    sfPoint(-120, 18, 62),
    sfPoint(190, 18, 62),
    sfPoint(40, 8, 125),
    stations.get('principles').anchor.clone()
  ]);
  const fitCam = new THREE.PerspectiveCamera();
  const fitTmp = new THREE.Vector3();
  const fits = (pos, box) => {
    fitCam.copy(camera);
    fitCam.position.copy(pos);
    fitCam.lookAt(centre);
    fitCam.updateMatrixWorld();
    return fitPoints.every((p) => {
      fitTmp.copy(p).project(fitCam);
      return fitTmp.z < 1 && fitTmp.x > box[0] && fitTmp.x < box[1] && fitTmp.y > box[2] && fitTmp.y < box[3];
    });
  };
  let fadeRef = 2000;
  /** The closest camera, at a fixed tilt, that shows the whole circuit inside the area the cards leave free. */
  const defaultPose = () => {
    const portrait = camera.aspect < 0.9;
    const phi = portrait ? 0.72 : 0.9;
    const thetas = portrait ? [0.1] : [-Math.PI / 2 + 0.12];
    const box = portrait ? [-0.96, 0.96, -0.42, 0.5] : [-0.9, 0.94, -0.8, 0.82];
    let best = null;
    thetas.forEach((theta) => {
      const dir = new THREE.Vector3().setFromSphericalCoords(1, phi, theta);
      let lo = 200;
      let hi = 8000;
      for (let k = 0; k < 24; k++) {
        const mid = (lo + hi) / 2;
        if (fits(dir.clone().multiplyScalar(mid).add(centre), box)) hi = mid;
        else lo = mid;
      }
      if (!best || hi < best.r) best = { r: hi, dir };
    });
    fadeRef = best.r;
    return { pos: best.dir.clone().multiplyScalar(best.r).add(centre), target: centre.clone() };
  };
  const gridPose = () => ({
    pos: sfPoint(-48, 6.5, -9),
    target: sfPoint(2, 5.2, 0.5)
  });

  const resize = () => {
    const w = container.clientWidth || 1;
    const h = container.clientHeight || 1;
    renderer.setSize(w, h, false);
    if (composer) {
      const pr = renderer.getPixelRatio();
      composer.setPixelRatio(pr);
      composer.setSize(w, h);
      lensPass.uniforms.uRes.value.set(w * pr, h * pr);
    }
    camera.aspect = w / h;
    baseFov = w / h < 0.9 ? 50 : 40;
    if (!driving) camera.fov = baseFov;
    // move the scene into the space the cards leave free: right on wide screens, up on tall ones
    const shiftX = w >= 1100 ? 0.1 : 0;
    const shiftY = w / h < 0.9 ? 0.08 : 0;
    camera.setViewOffset(w, h, -w * shiftX, h * shiftY, w, h);
    camera.updateProjectionMatrix();
  };
  resize();

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.enablePan = true;
  controls.screenSpacePanning = false;
  controls.minDistance = 12;
  controls.maxDistance = 6000;
  controls.minPolarAngle = 0.1;
  controls.maxPolarAngle = 1.45;
  controls.rotateSpeed = 0.55;
  controls.zoomSpeed = 1.1;
  controls.panSpeed = 0.9;
  controls.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN };

  const introOn = intro && !reducedMotion;
  const startPose = introOn ? gridPose() : defaultPose();
  camera.position.copy(startPose.pos);
  controls.target.copy(startPose.target);
  controls.update();

  let tween = null;
  let sway = null;
  const flyTo = (pose, duration = 1200, ease = easeInOut) => {
    if (reducedMotion || duration <= 0) {
      tween = null;
      camera.position.copy(pose.pos);
      controls.target.copy(pose.target);
      controls.update();
      return;
    }
    tween = { fromPos: camera.position.clone(), fromTarget: controls.target.clone(), pose, start: performance.now(), duration, ease };
  };

  let focused = null;
  let userMoved = false;
  let lastInteraction = performance.now();
  controls.addEventListener('start', () => {
    tween = null;
    userMoved = true;
    lastInteraction = performance.now();
  });
  const LIMIT = 1400;
  controls.addEventListener('change', () => {
    const tg = controls.target;
    tg.y = 0;
    tg.x = clamp(tg.x, centre.x - LIMIT, centre.x + LIMIT);
    tg.z = clamp(tg.z, centre.z - LIMIT, centre.z + LIMIT);
  });

  // Keep the whole circuit framed when the window changes shape, until the reader moves the camera
  const refit = () => {
    if (focused || view !== 'map' || userMoved || !raceOn) return;
    if (tween) tween.pose = defaultPose();
    else flyTo(defaultPose(), 0);
  };

  const gatePose = (gate) => {
    const i = gate.i;
    const p = c[i];
    const t = tans[i];
    const s = sides[i];
    const side = barR[i] > barL[i] ? 1 : -1;
    // a TV-camera view from behind the bridge, a little outside and above, looking down the track
    const target = p.clone().addScaledVector(UP, 5).addScaledVector(t, 18);
    const pos = p.clone().addScaledVector(t, -95).addScaledVector(s, side * 32).addScaledVector(UP, 24);
    return { pos, target };
  };
  const stationPose = (st) => {
    const target = st.anchor.clone();
    target.y *= 0.35;
    const dir = defaultPose().pos.sub(centre).normalize();
    return { pos: target.clone().addScaledVector(dir, st.view), target };
  };

  // ------------------------------------------------------------------ simulation state
  const sampleAt = (uu) => {
    const f = (((uu % 1) + 1) % 1) * N;
    const i = Math.floor(f);
    return { i, j: (i + 1) % N, a: f - i };
  };
  const gridU = -12.6 / length;
  const GRID_SLOT = -3.1; // pole position: the left half of the grid
  let launch = introOn ? 0 : 1; // 0 = on the grid slot, 1 = on the racing line
  let u = introOn ? gridU : 0.02;
  let speed = introOn ? 0 : vLimit[sampleAt(0.02).i];
  let raceOn = !introOn;
  let introT = 0;
  let lap = 1;
  let lapTime = 0;
  let bestLap = Infinity;
  let lastLap = 0;
  let sectorIdx = -1;
  let throttle = 0;
  let brake = 0;
  let wheelSpin = 0;
  const timeScale = reducedMotion ? 0.8 : 1;

  const carPos = new THREE.Vector3();
  const carTan = new THREE.Vector3();
  const tmp = new THREE.Vector3();
  const placeOnLine = (uu, out, outTan) => {
    const { i, j, a } = sampleAt(uu);
    out.lerpVectors(line[i], line[j], a);
    if (outTan) outTan.lerpVectors(lineT[i], lineT[j], a).normalize();
    return out;
  };
  const sectorOf = (uu) => {
    const x = ((uu % 1) + 1) % 1;
    let idx = sectors.length - 1;
    for (let k = 0; k < sectors.length; k++) if (x >= sectors[k].u) idx = k;
    return idx;
  };
  const locationOf = (uu) => {
    const x = ((uu % 1) + 1) % 1;
    for (const [name, f] of CORNERS) if (lapDist(x, f) * length < 70) return name;
    for (const [name, a, b] of STRAIGHTS) if (x >= a && x <= b) return name;
    let next = null;
    let nd = Infinity;
    for (const [name, f] of CORNERS) {
      const d = (((f - x) % 1) + 1) % 1;
      if (d < nd) {
        nd = d;
        next = name;
      }
    }
    return next ? `→ ${next}` : '';
  };

  // ------------------------------------------------------------------ broadcast director and onboard camera
  const relIdx = (cm, x) => ((((x - cm.i0) % N) + N + N / 2) % N) - N / 2;
  const lapX = () => (((u % 1) + 1) % 1) * N;
  const aim = new THREE.Vector3();
  const aimVel = new THREE.Vector3();
  const aimWant = new THREE.Vector3();
  const carVel = new THREE.Vector3();
  const heliWant = new THREE.Vector3();
  const look = new THREE.Vector3();
  let shotCount = 0;
  const straightAhead = (seconds) => {
    const steps = Math.round((speed * seconds) / ds);
    for (let k = 0; k < steps; k += 10) if (Math.abs(kc[sampleAt(u + k / N).i]) > 1 / 500) return false;
    return true;
  };
  const nextShot = () => {
    shotCount += 1;
    if (shotCount % 6 === 0 && straightAhead(5)) return { kind: 'heli', side: Math.random() < 0.5 ? -1 : 1, t: 0, max: 6.5 };
    if (shotCount % 6 === 3) return { kind: 'onboard', t: 0, max: 5.5 };
    const x = lapX();
    const needAhead = (speed * 2.5) / ds + 10;
    const options = [];
    tvCams.forEach((cm) => {
      if (cm === shot?.cam) return;
      const d = relIdx(cm, x);
      if (d < cm.back || cm.fwd - d < needAhead) return;
      if (cm.pos.distanceTo(carPos) < 55) return; // too close to follow
      const score = Math.min(cm.fwd - d, (speed * 7) / ds) + (d < 0 ? 25 : 0) + (cm.kind === 'bridge' ? 20 : 0) + Math.random() * 25;
      options.push({ cm, score });
    });
    if (!options.length) return { kind: 'heli', side: 1, t: 0, max: 6 };
    options.sort((a, b) => b.score - a.score);
    return { kind: 'track', cam: options[0].cm, t: 0, max: 9, frac: 0.24 + Math.random() * 0.14 };
  };
  /** Vertical field of view that shows the car at `frac` of the screen width from `d` metres. */
  const fovFor = (d, frac) => {
    const share = camera.aspect < 0.9 ? Math.min(0.75, frac * 2.2) : frac;
    const half = Math.atan(5.6 / share / 2 / Math.max(d, 1));
    return clamp(THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(half) / camera.aspect)), 1.2, 45);
  };
  const aimFor = (out) => out.copy(carPos).addScaledVector(carTan, speed * (shot?.kind === 'heli' ? 0.35 : 0.05)).setY(0.55);
  const heliFrame = (out) => {
    const { i } = sampleAt(u);
    return out.copy(carPos).addScaledVector(sides[i], shot.side * 150).addScaledVector(carTan, -45).setY(115);
  };
  const cutTo = (next) => {
    shot = next;
    blurReset = true;
    if (shot.kind === 'onboard') return;
    if (shot.kind === 'heli') camera.position.copy(heliFrame(heliWant));
    else camera.position.copy(shot.cam.pos);
    aimFor(aim);
    aimVel.copy(carTan).multiplyScalar(speed);
    if (!shot.fixedFov) camera.fov = fovFor(camera.position.distanceTo(carPos), shot.kind === 'heli' ? 0.06 : shot.frac);
    camera.updateProjectionMatrix();
  };

  const tcam = new THREE.Vector3();
  const tlook = new THREE.Vector3();
  const onboardCamera = (dt) => {
    // the camera on top of the airbox, looking over the halo
    car.localToWorld(tcam.set(0, 1.12, -0.42));
    car.localToWorld(tlook.set(0, 0.92, 14));
    camera.position.copy(tcam);
    camera.lookAt(tlook);
    if (!reducedMotion) {
      const { i } = sampleAt(u);
      const kerb = Math.abs(kc[i]) > 1 / 330 ? smoothstep(Math.abs(track.o[i]), HALF_W - 2.4, HALF_W - 1.7) : 0;
      const amp = (speed / 90) * (0.0011 + kerb * 0.005);
      camera.rotateX((Math.sin(time * 47) + Math.sin(time * 71.3)) * amp);
      camera.rotateZ((Math.sin(time * 39.7) + Math.sin(time * 63.1)) * amp * 0.6);
    }
    const want = camera.aspect < 0.9 ? 80 : 60;
    camera.fov += (want - camera.fov) * Math.min(1, dt * 8);
    camera.updateProjectionMatrix();
    controls.target.copy(tlook);
  };

  const tvCamera = (dt) => {
    if (!shot) cutTo(nextShot());
    shot.t += dt;
    if (shot.kind === 'track') {
      const d = relIdx(shot.cam, lapX());
      // cut before the car passes right by the camera: no operator can pan that fast
      const close = shot.t > 0.8 && shot.cam.kind !== 'grid' && camera.position.distanceTo(carPos) < 38;
      if (close || d > shot.cam.fwd - 4 || d < shot.cam.back - 20 || shot.t > shot.max) cutTo(nextShot());
    } else if (shot.t > shot.max) cutTo(nextShot());
    if (shot.kind === 'onboard') {
      onboardCamera(dt);
      return;
    }
    // the operator follows the car: a spring on the aim point that also matches the car's speed
    aimFor(aimWant);
    carVel.copy(carTan).multiplyScalar(speed);
    const w = shot.kind === 'heli' ? 2.5 : 7;
    tmp.subVectors(aimWant, aim).multiplyScalar(w * w);
    tmp.addScaledVector(carVel.sub(aimVel), 2 * w);
    aimVel.addScaledVector(tmp, dt);
    aim.addScaledVector(aimVel, dt);
    if (shot.kind === 'heli') camera.position.lerp(heliFrame(heliWant), 1 - Math.exp(-dt * 1.2));
    else camera.position.copy(shot.cam.pos);
    const dist = camera.position.distanceTo(aim);
    const n = reducedMotion ? 0 : shot.kind === 'heli' ? 0.0016 : 0.00045;
    look.copy(aim);
    look.x += (Math.sin(time * 1.7) + Math.sin(time * 2.9 + 1)) * dist * n;
    look.y += (Math.sin(time * 2.3 + 2) + Math.sin(time * 3.7)) * dist * n * 0.6;
    camera.lookAt(look);
    controls.target.copy(aim);
    if (!shot.fixedFov) {
      const want = fovFor(camera.position.distanceTo(carPos), shot.kind === 'heli' ? 0.06 : shot.frac);
      camera.fov = Math.exp(Math.log(camera.fov) + (Math.log(want) - Math.log(camera.fov)) * Math.min(1, dt * 4));
      camera.updateProjectionMatrix();
    }
  };

  // sparks from the plank on fast straights
  const SPARKS = 140;
  const sparkPos = new Float32Array(SPARKS * 6).fill(-100);
  const sparkGeo = new THREE.BufferGeometry();
  sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3).setUsage(THREE.DynamicDrawUsage));
  const sparkLines = new THREE.LineSegments(
    sparkGeo,
    new THREE.LineBasicMaterial({ color: new THREE.Color(6, 2.8, 0.9), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  sparkLines.frustumCulled = false;
  scene.add(sparkLines);
  const sparks = Array.from({ length: SPARKS }, () => ({ p: new THREE.Vector3(), v: new THREE.Vector3(), life: 0 }));
  let sparkNext = 0;
  const updateSparks = (dt) => {
    const { i } = sampleAt(u);
    if (raceOn && !reducedMotion && speed > 70 && Math.abs(kc[i]) < 1 / 700 && Math.random() < dt * 3) {
      const n = 5 + Math.floor(Math.random() * 10);
      for (let k = 0; k < n; k++) {
        const s = sparks[sparkNext];
        sparkNext = (sparkNext + 1) % SPARKS;
        car.localToWorld(s.p.set((Math.random() - 0.5) * 0.4, 0.04, -0.4 - Math.random() * 0.9));
        s.v.copy(carTan).multiplyScalar(speed * (0.55 + Math.random() * 0.25));
        s.v.addScaledVector(sides[i], (Math.random() - 0.5) * 6);
        s.v.y = 0.6 + Math.random() * 2.8;
        s.life = 0.12 + Math.random() * 0.22;
      }
    }
    for (let k = 0; k < SPARKS; k++) {
      const s = sparks[k];
      const o = k * 6;
      if (s.life <= 0) {
        if (sparkPos[o + 1] !== -100) sparkPos.fill(-100, o, o + 6);
        continue;
      }
      s.life -= dt;
      s.v.y -= 9.8 * dt;
      s.v.multiplyScalar(Math.exp(-dt * 1.8));
      s.p.addScaledVector(s.v, dt);
      if (s.p.y < 0.02) {
        s.p.y = 0.02;
        s.v.y = Math.abs(s.v.y) * 0.35;
      }
      sparkPos[o] = s.p.x;
      sparkPos[o + 1] = s.p.y;
      sparkPos[o + 2] = s.p.z;
      sparkPos[o + 3] = s.p.x - s.v.x * 0.014;
      sparkPos[o + 4] = s.p.y - s.v.y * 0.014;
      sparkPos[o + 5] = s.p.z - s.v.z * 0.014;
    }
    sparkGeo.attributes.position.needsUpdate = true;
  };

  // per-frame settings for the panning blur (the car stays sharp) and the lens
  const fwdNow = new THREE.Vector3();
  const fwdPrev = new THREE.Vector3(0, 0, -1);
  const p0 = new THREE.Vector3();
  const p1 = new THREE.Vector3();
  const updatePost = (dt) => {
    if (!composer) return;
    camera.getWorldDirection(fwdNow);
    const bu = blurPass.uniforms;
    bu.uBlur.value.set(0, 0);
    bu.uRadial.value = 0;
    const carView = !focused && raceOn && view !== 'map' && !reducedMotion;
    if (carView && !blurReset && dt > 0) {
      if (view === 'onboard' || shot?.kind === 'onboard') {
        p0.copy(camera.position).addScaledVector(fwdNow, 1000).project(camera);
        bu.uFocus.value.set(p0.x * 0.5 + 0.5, p0.y * 0.5 + 0.5);
        bu.uCenter.value.copy(bu.uFocus.value);
        bu.uRadius.value.set(0.2, 0.2);
        bu.uRadial.value = clamp(speed / 90, 0, 1) * 0.045;
      } else {
        // a far point that sat where the camera pointed last frame: how far the view swept
        p0.copy(camera.position).addScaledVector(fwdNow, 1000).project(camera);
        p1.copy(camera.position).addScaledVector(fwdPrev, 1000).project(camera);
        const mx = (p1.x - p0.x) * 0.5;
        const my = (p1.y - p0.y) * 0.5;
        if (Math.hypot(mx, my) < 0.15) {
          const k = 1 / 125 / dt; // shutter 1/125 s
          const len = Math.hypot(mx, my) * k;
          const s = len > 0.035 ? 0.035 / len : 1;
          bu.uBlur.value.set(mx * k * s, my * k * s);
        }
        p0.copy(carPos).setY(0.5).project(camera);
        const d = Math.max(1, camera.position.distanceTo(carPos));
        const tanH = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2);
        bu.uCenter.value.set(p0.x * 0.5 + 0.5, p0.y * 0.5 + 0.5);
        if (p0.z < 1) bu.uRadius.value.set(3.6 / (2 * d * tanH * camera.aspect), 1.8 / (2 * d * tanH));
        else bu.uRadius.value.set(0, 0);
      }
    }
    fwdPrev.copy(fwdNow);
    blurReset = false;
    lensPass.uniforms.uTime.value = time;
  };

  // ------------------------------------------------------------------ DOM bindings
  const labels = new Map();
  const anchors = new Map();
  gates.forEach((g) => anchors.set(g.id, g.anchor));
  stations.forEach((st) => anchors.set(st.id, st.anchor));
  const driverAnchor = new THREE.Vector3();
  anchors.set('driver', driverAnchor);
  let hud = null;

  // ------------------------------------------------------------------ picking
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  let pointerDirty = false;
  let hoverId = null;
  let down = null;
  const dom = renderer.domElement;
  const setNdc = (e) => {
    const r = dom.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  };
  const pick = () => {
    raycaster.setFromCamera(ndc, camera);
    const hit = raycaster.intersectObjects(hitMeshes, false)[0];
    return hit ? hit.object.userData.id : null;
  };
  const setHover = (id) => {
    if (id === hoverId) return;
    hoverId = id;
    dom.style.cursor = id ? 'pointer' : '';
    callbacks.onHover?.(id);
  };
  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    setNdc(e);
    pointerDirty = true;
  };
  const onLeave = () => setHover(null);
  const onDown = (e) => {
    down = { x: e.clientX, y: e.clientY, t: performance.now(), button: e.button };
  };
  const onUp = (e) => {
    if (!down) return;
    const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
    const quick = performance.now() - down.t < 700;
    const primary = down.button === 0;
    down = null;
    if (moved > 6 || !quick || !primary) return;
    setNdc(e);
    callbacks.onSelect?.(pick());
  };
  const takeover = () => {
    if (view !== 'tv' || focused || !raceOn) return;
    view = 'map';
    shot = null;
    userMoved = true;
    blurReset = true;
    lastInteraction = performance.now();
    callbacks.onViewChange?.('map');
  };
  const onDrag = (e) => {
    if (down && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6) takeover();
  };
  dom.addEventListener('pointermove', onDrag);
  dom.addEventListener('wheel', takeover, { passive: true });
  dom.addEventListener('pointermove', onMove);
  dom.addEventListener('pointerleave', onLeave);
  dom.addEventListener('pointerdown', onDown);
  dom.addEventListener('pointerup', onUp);

  // ------------------------------------------------------------------ frame loop
  let last = performance.now();
  let hudClock = 0;
  let running = false;
  let time = 0;

  const LIGHT_STEP = 0.45;
  const LIGHTS_OUT = 0.5 + LIGHT_STEP * 4 + 0.6;
  const updateIntro = (dt) => {
    if (raceOn) return;
    introT += dt;
    const lit = Math.min(5, Math.floor((introT - 0.5) / LIGHT_STEP) + 1);
    startLights.forEach((m, k) => {
      m.emissiveIntensity = k < lit && introT < LIGHTS_OUT ? 5 : 0;
    });
    if (introT >= LIGHTS_OUT) {
      raceOn = true;
      if (!userMoved && !focused && view === 'map') flyTo(defaultPose(), 3400, easeInOut);
      else if (!focused && view === 'tv') {
        // the first shot: the camera behind the grid follows the start, then the director takes over
        shot = { kind: 'track', cam: { pos: camera.position.clone(), i0: sampleAt(u).i, back: -40, fwd: 160, kind: 'grid' }, t: 0, max: 3.4, frac: 0.3, fixedFov: true };
        aimFor(aim);
        aimVel.set(0, 0, 0);
      }
    }
  };

  const updateCar = (dt) => {
    const simDt = dt * timeScale;
    const prevU = u;
    const prevSpeed = speed;
    if (raceOn) {
      const limit = vLimit[sampleAt(u).i];
      speed = Math.min(speed + accelAt(speed) * simDt, limit);
      u += (speed * simDt) / length;
      lapTime += simDt;
      if (launch < 1) launch = Math.min(1, launch + (speed * simDt) / 260);
    }
    gates.forEach((g) => {
      if (prevU < g.u && u >= g.u) g.flash = 1;
    });
    if (u >= 1) {
      u -= 1;
      if (lapTime > 0) {
        lastLap = lapTime;
        bestLap = Math.min(bestLap, lapTime);
      }
      lapTime = 0;
      lap += 1;
    }
    const accel = simDt > 0 ? (speed - prevSpeed) / simDt : 0;
    const wantThrottle = !raceOn ? 0 : accel > 0.5 ? 1 : accel < -2 ? 0 : 0.45;
    const wantBrake = accel < -2 ? clamp(-accel / (SPEED.brakeCap * G), 0.25, 1) : 0;
    throttle += (wantThrottle - throttle) * Math.min(1, dt * 12);
    brake += (wantBrake - brake) * Math.min(1, dt * 12);

    placeOnLine(u, carPos, carTan);
    if (launch < 1) {
      const { i } = sampleAt(u);
      carPos.addScaledVector(sides[i], (GRID_SLOT - track.o[i]) * (1 - smoothstep(launch, 0, 1)));
    }
    car.position.copy(carPos);
    car.lookAt(tmp.copy(carPos).add(carTan));
    car.rotateZ(clamp(-kc[sampleAt(u).i] * speed * speed * 0.00006, -0.025, 0.025));
    car.rotateX(clamp(-accel * 0.0006, -0.012, 0.012));
    wheelSpin += (speed * simDt) / 0.36;
    wheels.forEach((w) => (w.rotation.x = wheelSpin));
    const steerAngle = clamp(Math.atan(3.6 * kc[sampleAt(u + 4 / length).i]) * 2.2, -0.4, 0.4);
    steer.forEach((p) => (p.rotation.y = -steerAngle));
    car.updateMatrixWorld();
    const blurred = speed > 14;
    if (bandFast[0] && bandFast[0].visible !== blurred) {
      bandFast.forEach((m) => (m.visible = blurred));
      bandSlow.forEach((m) => (m.visible = !blurred));
    }
    driverAnchor.copy(carPos).addScaledVector(UP, 3.2);
    overlayUniforms.uCarU.value = ((u % 1) + 1) % 1;

    const idx = sectorOf(u);
    if (idx !== sectorIdx) {
      sectorIdx = idx;
      callbacks.onSectorChange?.(idx);
    }
  };

  const updateScenery = (dt) => {
    gates.forEach((g) => {
      g.flash = Math.max(0, g.flash - dt * 1.6);
      const base = g.on ? 1 : 0.8;
      g.boardMat.color.setScalar(Math.min(1, base + g.flash * 0.25));
      g.frame.emissiveIntensity = (g.on ? 2.2 : 0) + g.flash * 2.5;
    });
    if (beacon) beacon.emissiveIntensity = Math.sin(time * 3) > 0.2 ? 4 : 0.2;
    if (flag && !reducedMotion) {
      const p = flag.geometry.attributes.position;
      const b = flag.userData.base;
      for (let k = 0; k < p.count; k++) {
        const x = b[k * 3];
        p.setZ(k, Math.sin(x * 1.3 - time * 5) * 0.12 * x);
      }
      p.needsUpdate = true;
    }
    const d = dataTarget - overlayUniforms.uData.value;
    overlayUniforms.uData.value += reducedMotion ? d : d * Math.min(1, dt * 6);
    skyUniforms.uTime.value = time;
  };

  const focusPoint = new THREE.Vector3();
  const lightRight = new THREE.Vector3();
  const lightUp = new THREE.Vector3();
  let shadowExtent = 0;
  const updateShadow = (dist) => {
    const carView = !focused && view !== 'map';
    focusPoint.copy(carView ? carPos : controls.target);
    let want = clamp(dist * 0.9, 50, 1700);
    if (carView) {
      const onboard = view === 'onboard' || shot?.kind === 'onboard';
      const d = camera.position.distanceTo(carPos);
      const halfW = d * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) * camera.aspect;
      want = onboard ? 260 : clamp(halfW * 3 + 60, 60, 900);
    }
    const extent = Math.pow(1.25, Math.ceil(Math.log(want) / Math.log(1.25)));
    if (extent !== shadowExtent) {
      shadowExtent = extent;
      const cam = sun.shadow.camera;
      cam.left = -extent;
      cam.right = extent;
      cam.top = extent;
      cam.bottom = -extent;
      cam.updateProjectionMatrix();
      sun.shadow.normalBias = (extent / sun.shadow.mapSize.x) * 1.5;
    }
    // snap to whole shadow-map texels so edges do not shimmer as the camera moves
    const texel = (2 * shadowExtent) / sun.shadow.mapSize.x;
    lightRight.crossVectors(UP, SUN_DIR).normalize();
    lightUp.crossVectors(SUN_DIR, lightRight).normalize();
    const r = Math.round(focusPoint.dot(lightRight) / texel) * texel - focusPoint.dot(lightRight);
    const v = Math.round(focusPoint.dot(lightUp) / texel) * texel - focusPoint.dot(lightUp);
    focusPoint.addScaledVector(lightRight, r).addScaledVector(lightUp, v);
    sun.target.position.copy(focusPoint);
    sun.position.copy(focusPoint).addScaledVector(SUN_DIR, 3000);
    sun.target.updateMatrixWorld();
  };

  const orbitCamera = (dt, now) => {
    if (tween) {
      const tt = clamp((now - tween.start) / tween.duration, 0, 1);
      const e = tween.ease(tt);
      camera.position.lerpVectors(tween.fromPos, tween.pose.pos, e);
      controls.target.lerpVectors(tween.fromTarget, tween.pose.target, e);
      if (tt >= 1) tween = null;
    }
    // back from a telephoto or onboard view: widen to the normal lens, moving in so the subject keeps its size
    if (Math.abs(camera.fov - baseFov) > 0.05) {
      const f1 = camera.fov + (baseFov - camera.fov) * Math.min(1, dt * 5);
      if (!tween) {
        const ratio = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) / Math.tan(THREE.MathUtils.degToRad(f1) / 2);
        tmp.copy(camera.position).sub(controls.target).multiplyScalar(ratio);
        if (tmp.length() > controls.minDistance) camera.position.copy(controls.target).add(tmp);
      }
      camera.fov = f1;
      camera.updateProjectionMatrix();
    }
    // When nobody touches it, the camera sways slowly around where it is, so the circuit stays framed
    const idle = raceOn && !reducedMotion && !focused && !tween && now - lastInteraction > 6000;
    if (idle) {
      if (sway === null) sway = { base: controls.getAzimuthalAngle(), t0: now };
      const want = sway.base + 0.2 * Math.sin(((now - sway.t0) / 1000) * 0.12);
      tmp.copy(camera.position).sub(controls.target).applyAxisAngle(UP, want - controls.getAzimuthalAngle());
      camera.position.copy(controls.target).add(tmp);
    } else {
      sway = null;
    }
    controls.update(dt);
  };

  const updateCamera = (dt, now) => {
    const onboardNow = !focused && view === 'onboard';
    const tvNow = !focused && view === 'tv' && raceOn;
    driving = onboardNow || tvNow;
    if (onboardNow) onboardCamera(dt);
    else if (tvNow) tvCamera(dt);
    else orbitCamera(dt, now);
    const inCar = onboardNow || (tvNow && shot?.kind === 'onboard');
    const dist = camera.position.distanceTo(controls.target);
    const near = inCar ? 0.05 : clamp(dist * 0.012, 0.15, 30);
    if (Math.abs(near - camera.near) / camera.near > 0.2) {
      camera.near = near;
      camera.updateProjectionMatrix();
    }
    fog.density = 1 / (2.8 * Math.max(dist, 900));
    sky.position.copy(camera.position);
    // the racing line is a 2 m stripe up close; from far away it widens until it colours the whole track
    overlayUniforms.uWidth.value = inCar ? 0.12 : clamp(0.08 + dist / 1800, 0.12, 0.95);
    updateShadow(dist);
  };

  // Labels: placed over their anchors; when two would overlap, the later one is lifted on a longer stem
  const project = new THREE.Vector3();
  const sizes = new Map();
  let measureClock = Infinity;
  const updateLabels = (dt) => {
    if (view !== 'map' && !focused) return; // hidden during the broadcast and onboard views
    const w = container.clientWidth;
    const h = container.clientHeight;
    measureClock += dt;
    if (measureClock > 0.5) {
      measureClock = 0;
      labels.forEach(({ el }, id) => {
        const tag = el.firstElementChild;
        if (tag && tag.offsetWidth) sizes.set(id, [tag.offsetWidth, tag.offsetHeight]);
      });
    }
    const items = [];
    labels.forEach((entry, id) => {
      const { el, pos } = entry;
      project.copy(pos).project(camera);
      const visible = project.z < 1 && Math.abs(project.x) < 1.3 && Math.abs(project.y) < 1.3;
      if (!visible) {
        if (el.dataset.off !== '1') {
          el.dataset.off = '1';
          el.style.visibility = 'hidden';
        }
        return;
      }
      if (el.dataset.off !== '0') {
        el.dataset.off = '0';
        el.style.visibility = 'visible';
      }
      const x = (project.x * 0.5 + 0.5) * w;
      const y = (-project.y * 0.5 + 0.5) * h;
      const d = camera.position.distanceTo(pos);
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      el.style.zIndex = String(9000 - Math.round(d / 2));
      el.style.setProperty('--fade', clamp(1.35 - d / (fadeRef * 1.7), 0.55, 1).toFixed(2));
      items.push({ id, entry, x, y, prio: gates.some((g) => g.id === id) ? 0 : 1 });
    });
    items.sort((a, b) => a.prio - b.prio || b.y - a.y);
    const placed = [];
    items.forEach(({ id, entry, x, y }) => {
      let want = 0;
      if (id !== 'driver') {
        const [tw, th] = sizes.get(id) || [120, 28];
        const left = x - tw / 2;
        const right = x + tw / 2;
        for (let guard = 0; guard < 8; guard++) {
          const top = y - 10 - want - th;
          const bottom = y - 10 - want;
          const hit = placed.find((r) => left < r.right + 4 && right > r.left - 4 && top < r.bottom + 3 && bottom > r.top - 3);
          if (!hit) break;
          want = y - 10 - (hit.top - 3);
        }
        want = Math.min(want, 160);
        placed.push({ left, right, top: y - 10 - want - th, bottom: y - 10 - want });
      }
      const cur = entry.lift ?? want;
      const next = Math.abs(want - cur) < 0.5 ? want : cur + (want - cur) * Math.min(1, dt * 14);
      if (entry.lift === undefined || Math.abs(next - entry.lift) > 0.05) {
        entry.lift = next;
        entry.el.style.setProperty('--lift', `${next.toFixed(1)}px`);
      }
    });
  };

  const updateHud = (dt) => {
    if (!hud) return;
    const kmh = speed * 3.6;
    if (hud.throttle) hud.throttle.style.transform = `scaleX(${throttle.toFixed(3)})`;
    if (hud.brake) hud.brake.style.transform = `scaleX(${brake.toFixed(3)})`;
    if (hud.mapCar && hud.map) {
      const m = hud.map.project(carPos.x, carPos.z);
      hud.mapCar.setAttribute('cx', m[0].toFixed(1));
      hud.mapCar.setAttribute('cy', m[1].toFixed(1));
    }
    hudClock += dt;
    if (hudClock < 0.066) return;
    hudClock = 0;
    let gear = 0;
    for (let k = 0; k < GEAR_KMH.length; k++) if (kmh >= GEAR_KMH[k]) gear = k + 1;
    if (!raceOn) gear = 'N';
    if (hud.speed) hud.speed.textContent = String(Math.round(kmh));
    if (hud.gear) hud.gear.textContent = String(gear);
    if (hud.lap) hud.lap.textContent = String(lap);
    if (hud.lapTime) hud.lapTime.textContent = formatLap(lapTime);
    if (hud.best) hud.best.textContent = formatLap(isFinite(bestLap) ? bestLap : lastLap);
    if (hud.corner) {
      const where = locationOf(u);
      if (hud.corner.textContent !== where) hud.corner.textContent = where;
    }
  };

  const tick = (now, dt) => {
    time += dt;
    updateIntro(dt);
    updateCar(dt);
    updateSparks(dt);
    updateScenery(dt);
    updateCamera(dt, now);
    updatePost(dt);
    if (pointerDirty) {
      pointerDirty = false;
      setHover(pick());
    }
    render();
    updateLabels(dt);
    updateHud(dt);
  };

  const frame = () => {
    const now = performance.now();
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    tick(now, dt);
  };

  const start = () => {
    if (running) return;
    running = true;
    last = performance.now();
    renderer.setAnimationLoop(frame);
  };
  const stop = () => {
    running = false;
    renderer.setAnimationLoop(null);
  };
  let paused = false;
  const onVisibility = () => (document.hidden || paused ? stop() : start());
  document.addEventListener('visibilitychange', onVisibility);
  const ro = new ResizeObserver(() => {
    resize();
    refit();
    if (!running) render();
  });
  ro.observe(container);

  placeOnLine(u, carPos, carTan);
  start();

  // ------------------------------------------------------------------ public API
  const sectorRange = (id) => gates.find((g) => g.id === id)?.range;

  return {
    bindLabel(id, el) {
      if (!el) {
        labels.delete(id);
        return;
      }
      const pos = anchors.get(id);
      if (pos) labels.set(id, { el, pos });
      measureClock = Infinity;
    },
    bindHud(refs) {
      hud = refs;
    },
    /** SVG path of the track seen from above, plus a projector for the car dot. */
    getMap(width = 120, height = 76, pad = 6) {
      let minX = Infinity;
      let maxX = -Infinity;
      let minZ = Infinity;
      let maxZ = -Infinity;
      c.forEach((p) => {
        minX = Math.min(minX, p.x);
        maxX = Math.max(maxX, p.x);
        minZ = Math.min(minZ, p.z);
        maxZ = Math.max(maxZ, p.z);
      });
      // the map is drawn with north to the left, like the default view on a wide screen
      const rotate = width > height;
      const spanX = rotate ? maxZ - minZ : maxX - minX;
      const spanY = rotate ? maxX - minX : maxZ - minZ;
      const sc = Math.min((width - pad * 2) / spanX, (height - pad * 2) / spanY);
      const ox = (width - spanX * sc) / 2;
      const oy = (height - spanY * sc) / 2;
      const proj = rotate
        ? (x, z) => [ox + (z - minZ) * sc, oy + (maxX - x) * sc]
        : (x, z) => [ox + (x - minX) * sc, oy + (z - minZ) * sc];
      let d = '';
      for (let i = 0; i < N; i += 6) {
        const [x, y] = proj(c[i].x, c[i].z);
        d += `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)} `;
      }
      d += 'Z';
      const ticks = gates.map((g) => proj(c[g.i].x, c[g.i].z));
      return { d, ticks, width, height, project: proj };
    },
    setHighlight({ hover = null, selected = null } = {}) {
      gates.forEach((g) => {
        g.on = g.id === hover || g.id === selected;
      });
      stations.forEach((st) => {
        const on = st.id === hover || st.id === selected;
        st.hl.forEach((m) => (m.emissiveIntensity = on ? 1.6 : 0));
      });
      const hr = sectorRange(hover);
      overlayUniforms.uHoverOn.value = hr ? 1 : 0;
      if (hr) overlayUniforms.uHover.value.copy(hr);
      const sr = sectorRange(selected);
      overlayUniforms.uSelOn.value = sr ? 1 : 0;
      if (sr) overlayUniforms.uSel.value.copy(sr);
    },
    setLanguage(next) {
      measureClock = Infinity;
      if (next === lang) return;
      lang = next;
      gates.forEach(drawBoard);
    },
    setDataLayer(on) {
      dataTarget = on ? 1 : 0;
    },
    /** Fly to a project bridge or a building; null flies back to the whole circuit. */
    focus(id, { instant = false } = {}) {
      focused = id;
      lastInteraction = performance.now();
      controls.enabled = !(view === 'onboard' && !focused);
      blurReset = true;
      if (!id) {
        userMoved = false;
        if (view === 'map') flyTo(defaultPose(), instant ? 0 : 1300);
        else {
          tween = null;
          shot = null; // back to the broadcast or the onboard at once, like a cut
        }
        return;
      }
      const gate = gates.find((g) => g.id === id);
      const st = stations.get(id);
      const pose = gate ? gatePose(gate) : st ? stationPose(st) : defaultPose();
      flyTo(pose, instant ? 0 : 1300);
    },
    /** 'tv' (broadcast), 'onboard' or 'map'. */
    setMode(next) {
      if (next === view) return;
      view = next;
      focused = null;
      shot = null;
      tween = null;
      userMoved = false;
      blurReset = true;
      controls.enabled = view !== 'onboard';
      if (view === 'map') flyTo(defaultPose(), 1300);
    },
    /** Stops drawing while something covers the whole circuit (the Pit Wall console). */
    setPaused(value) {
      paused = value;
      onVisibility();
    },
    /** Runs the scene forward without waiting for the browser (for checks in development). */
    advance(seconds = 1) {
      let now = performance.now();
      for (let k = 0; k < Math.round(seconds * 60); k++) {
        now += 1000 / 60;
        tick(now, 1 / 60);
      }
      last = performance.now();
    },
    /** Lets the intro finish at once (used when coming back from a project page). */
    skipIntro() {
      if (raceOn) return;
      raceOn = true;
      launch = 1;
      u = 0.02;
      speed = vLimit[sampleAt(u).i];
      startLights.forEach((m) => (m.emissiveIntensity = 0));
      shot = null;
      if (view === 'map') flyTo(defaultPose(), 0);
    },
    dispose() {
      stop();
      document.removeEventListener('visibilitychange', onVisibility);
      ro.disconnect();
      dom.removeEventListener('pointermove', onMove);
      dom.removeEventListener('pointermove', onDrag);
      dom.removeEventListener('wheel', takeover);
      dom.removeEventListener('pointerleave', onLeave);
      dom.removeEventListener('pointerdown', onDown);
      dom.removeEventListener('pointerup', onUp);
      controls.dispose();
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
        mats.forEach((m) => {
          if (m.map) m.map.dispose();
          m.dispose();
        });
      });
      disposables.forEach((d) => d.dispose());
      hitMat.dispose();
      composer?.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      dom.remove();
      labels.clear();
      hud = null;
    }
  };
}
