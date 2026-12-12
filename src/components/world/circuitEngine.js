// Silverstone in 3D for the overview page.
//
// The track follows the real circuit (circuitData.js). A car laps it on a computed racing line
// with a simple speed model, each project is a bridge over a straight, and the buildings along
// the Hamilton Straight open the rest of the portfolio. Everything is drawn from code: no image
// files. React owns the overlay; this module owns the WebGL scene and writes label positions
// and telemetry straight into the DOM nodes it is given.

import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { TRACK_POINTS, TRACK_WIDTH, CORNERS, STRAIGHTS } from './circuitData';

const UP = new THREE.Vector3(0, 1, 0);
const HALF_W = TRACK_WIDTH / 2;
const APRON = 3.5; // tarmac strip outside the white lines
const VERGE = 12; // grass between the apron and the barrier where there is no run-off
const G = 9.81;
const SUN_DIR = new THREE.Vector3(-0.5, 0.62, 0.6).normalize(); // afternoon sun from the south-west
const GROUND = 6000; // detailed ground around the circuit (metres)
const TILE = 2000; // the farmland pattern repeats every TILE metres
const HAZE = '#c9d7e2';
const ACCENT = '#3d7bff';
const GRAVEL_CORNERS = new Set(['Stowe', 'Club', 'Luffield', 'Village', 'Becketts', 'Brooklands', 'Vale']);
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
      vec2 p = d.xz / (h + 0.1) * 1.1 + vec2(uTime * 0.0025, uTime * 0.0012);
      float n = fbm(p);
      float cov = smoothstep(0.5, 0.78, n) * smoothstep(0.0, 0.2, h);
      vec3 cloud = mix(vec3(0.74, 0.77, 0.82), vec3(1.0), smoothstep(0.55, 0.9, n)) + uSun * pow(sd, 8.0) * 0.25;
      col = mix(col, cloud, cov * 0.85);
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
  const renderer = new THREE.WebGLRenderer({ antialias: window.devicePixelRatio < 2, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, coarse ? 1.5 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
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

  const toTexture = (canvas, { srgb = true, repeat = true } = {}) => {
    const tex = new THREE.CanvasTexture(canvas);
    if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
    if (repeat) tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.anisotropy = aniso;
    disposables.push(tex);
    return tex;
  };

  const skyUniforms = {
    uZenith: { value: new THREE.Color('#3d73c0') },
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

  const sun = new THREE.DirectionalLight('#fff3df', 2.7);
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
    const palette = ['#7d9a55', '#86a05c', '#71904d', '#93a764', '#a9a96e', '#b7ad78', '#8f8a63', '#7a9452', '#9aa96a', '#6f8a4b'];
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
    return cv;
  })();

  // woods: patches of trees in the farmland (drawn into the ground and planted below)
  const woods = [];
  for (let k = 0; k < 60 && woods.length < 18; k++) {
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

    // barriers and catch fencing (the pit wall takes the right side of the Hamilton Straight)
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

  // ------------------------------------------------------------------ Hamilton Straight: grid, pit lane, buildings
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
    const pave = mesh(new THREE.PlaneGeometry(380, 112), offset(new THREE.MeshStandardMaterial({ color: '#a7aaae', map: noiseTex, roughness: 0.95 }), 2));
    pave.rotation.x = -Math.PI / 2;
    pave.position.set(40, 0.03, 86);
    straight.add(pave);
    const teamColors = ['#e8e8ea', '#1d3f8f', '#c8102e', '#ff8000', '#0b5e55', '#2b2b2b', '#5b8bd6', '#f2c230', '#0090d0', '#6a3fa0'];
    const awning = highlightMat();
    awning.color.set('#e9ecf2');
    st.hl.push(awning);
    for (const z of [72, 106]) {
      for (let k = 0; k < 9; k++) {
        const x = -100 + k * 30;
        const team = new THREE.MeshStandardMaterial({ color: teamColors[(k + (z > 80 ? 4 : 0)) % teamColors.length], roughness: 0.35, metalness: 0.2 });
        straight.add(box(22, 5.5, 14, team, x, 2.75, z));
        straight.add(box(21, 3, 13, darkGlass, x, 7, z));
        straight.add(box(22, 0.2, 4, awning, x, 5.3, z - 9, {}));
      }
    }
    straight.add(box(0.3, 14, 0.3, steel, 40, 7, 89));
    const cloth = new THREE.PlaneGeometry(5, 3, 12, 6);
    cloth.translate(2.5, 0, 0);
    flag = mesh(cloth, new THREE.MeshStandardMaterial({ color: ACCENT, side: THREE.DoubleSide, roughness: 0.7 }), { cast: true });
    flag.position.set(40, 12.4, 89);
    flag.userData.base = cloth.attributes.position.array.slice();
    straight.add(flag);
    addHit(straight, 'paddock', 300, 12, 62, 35, 6, 89);
  }

  // Broadcast tower (how I work): a lattice mast with dishes in the infield
  let beacon = null;
  {
    const base = new THREE.Vector3(-20, 0, 330);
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
    occupied.push({ x: -20, z: 330, r: 60 });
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
    const front = sfPoint(35, 0, -(barL[0] + 5));
    makeStand(front, left.clone().negate(), 270, 22, 16);
    const plan = [
      ['Copse', 130, 18, 13],
      ['Becketts', 110, 16, 12],
      ['Stowe', 150, 18, 13],
      ['Club', 120, 16, 12],
      ['Luffield', 130, 18, 13],
      ['Village', 100, 14, 11],
      ['Brooklands', 90, 14, 11],
      ['Woodcote', 110, 16, 12],
      ['Abbey', 90, 14, 11]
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
    const canopyGeo = new THREE.IcosahedronGeometry(1, 2);
    {
      const p = canopyGeo.attributes.position;
      const n = periodicNoise(rand, 4);
      for (let k = 0; k < p.count; k++) {
        const x = p.getX(k);
        const y = p.getY(k);
        const z = p.getZ(k);
        const f = 0.82 + n((Math.atan2(z, x) / Math.PI + 1) / 2, (y + 1) / 2) * 0.36;
        p.setXYZ(k, x * f, y * f, z * f);
      }
      canopyGeo.computeVertexNormals();
    }
    const trunkGeo = new THREE.CylinderGeometry(0.18, 0.28, 1, 6).translate(0, 0.5, 0);
    const canopy = new THREE.InstancedMesh(canopyGeo, new THREE.MeshStandardMaterial({ roughness: 0.95 }), placed.length);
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

  // ------------------------------------------------------------------ the car (#77)
  const car = new THREE.Group();
  const wheels = [];
  const steer = [];
  {
    const paint = new THREE.MeshPhysicalMaterial({ color: '#f1f3f7', roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.08 });
    const blue = new THREE.MeshPhysicalMaterial({ color: '#2f6bff', roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.08 });
    const carbon = new THREE.MeshStandardMaterial({ color: '#17191d', roughness: 0.45, metalness: 0.3 });
    const rubber = new THREE.MeshStandardMaterial({ color: '#1b1b1d', roughness: 0.9 });
    const rim = new THREE.MeshStandardMaterial({ color: '#3a3f46', roughness: 0.35, metalness: 0.8 });
    const add = (geo, mat, x = 0, y = 0, z = 0) => {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, y, z);
      m.castShadow = true;
      car.add(m);
      return m;
    };
    /** A smooth body through rounded cross-sections: [z, half width, bottom, top]. */
    const loft = (sections, x = 0) => {
      const M = 20;
      const pos = [];
      const idx = [];
      sections.forEach(([z, w, b, t]) => {
        const mid = (b + t) / 2;
        const hh = (t - b) / 2;
        for (let k = 0; k < M; k++) {
          const a = (k / M) * Math.PI * 2;
          const cx = Math.cos(a);
          const cy = Math.sin(a);
          const e = 0.55;
          pos.push(x + Math.sign(cx) * Math.abs(cx) ** e * w, mid + Math.sign(cy) * Math.abs(cy) ** e * hh, z);
        }
      });
      for (let r = 0; r < sections.length - 1; r++) {
        for (let k = 0; k < M; k++) {
          const a = r * M + k;
          const b = r * M + ((k + 1) % M);
          idx.push(a, a + M, b, b, a + M, b + M);
        }
      }
      const capA = pos.length / 3;
      const s0 = sections[0];
      pos.push(x, (s0[2] + s0[3]) / 2, s0[0]);
      const capB = capA + 1;
      const sl = sections[sections.length - 1];
      pos.push(x, (sl[2] + sl[3]) / 2, sl[0]);
      const last = (sections.length - 1) * M;
      for (let k = 0; k < M; k++) {
        idx.push(capA, k, (k + 1) % M);
        idx.push(capB, last + ((k + 1) % M), last + k);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      geo.setIndex(idx);
      geo.computeVertexNormals();
      return geo;
    };
    add(
      loft([
        [2.86, 0.08, 0.12, 0.2],
        [2.4, 0.15, 0.11, 0.3],
        [1.7, 0.23, 0.12, 0.43],
        [1.0, 0.33, 0.12, 0.55],
        [0.55, 0.41, 0.1, 0.61],
        [0.0, 0.44, 0.1, 0.6],
        [-0.45, 0.41, 0.1, 0.95],
        [-0.9, 0.35, 0.1, 0.86],
        [-1.5, 0.26, 0.12, 0.62],
        [-2.05, 0.18, 0.15, 0.45],
        [-2.36, 0.11, 0.2, 0.37]
      ]),
      paint
    );
    for (const x of [-0.6, 0.6]) {
      add(
        loft(
          [
            [0.6, 0.2, 0.14, 0.46],
            [0.3, 0.33, 0.1, 0.55],
            [-0.4, 0.31, 0.1, 0.5],
            [-1.1, 0.19, 0.12, 0.37],
            [-1.65, 0.08, 0.14, 0.26]
          ],
          x
        ),
        blue
      );
    }
    add(new THREE.BoxGeometry(1.75, 0.04, 3.6), carbon, 0, 0.07, -0.25);
    add(new THREE.BoxGeometry(1.95, 0.03, 0.42), carbon, 0, 0.1, 2.62);
    add(new THREE.BoxGeometry(1.9, 0.02, 0.22), blue, 0, 0.17, 2.5).rotation.x = -0.35;
    for (const x of [-0.975, 0.975]) add(new THREE.BoxGeometry(0.02, 0.24, 0.55), carbon, x, 0.17, 2.6);
    add(new THREE.BoxGeometry(1.0, 0.03, 0.32), carbon, 0, 0.86, -2.42).rotation.x = 0.1;
    add(new THREE.BoxGeometry(1.0, 0.02, 0.2), blue, 0, 0.98, -2.52).rotation.x = -0.4;
    for (const x of [-0.5, 0.5]) add(new THREE.BoxGeometry(0.02, 0.62, 0.66), blue, x, 0.82, -2.44);
    add(new THREE.BoxGeometry(0.9, 0.02, 0.18), carbon, 0, 0.45, -2.45);
    add(new THREE.BoxGeometry(0.04, 0.4, 0.2), carbon, 0, 0.65, -2.3);
    const halo = add(new THREE.TorusGeometry(0.36, 0.028, 8, 24, Math.PI), carbon, 0, 0.84, -0.12);
    halo.rotation.x = Math.PI / 2;
    add(new THREE.BoxGeometry(0.05, 0.3, 0.05), carbon, 0, 0.72, 0.3).rotation.x = 0.5;
    add(new THREE.SphereGeometry(0.13, 16, 12), new THREE.MeshStandardMaterial({ color: '#f5c400', roughness: 0.3 }), 0, 0.73, -0.1);
    add(new THREE.CircleGeometry(0.24, 20).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#0b0c0e', roughness: 0.8 }), 0, 0.612, 0.05);
    for (const x of [-0.47, 0.47]) add(new THREE.BoxGeometry(0.12, 0.06, 0.08), carbon, x, 0.68, 0.36);
    {
      const [cv, g] = makeCanvas(128, 64);
      g.font = `800 52px ${FONT}`;
      g.fillStyle = '#2f6bff';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText('77', 64, 34);
      const num = add(
        new THREE.PlaneGeometry(0.36, 0.18),
        new THREE.MeshStandardMaterial({ map: toTexture(cv, { repeat: false }), transparent: true, roughness: 0.4 }),
        0,
        0.37,
        1.95
      );
      num.rotation.x = -Math.PI / 2 + 0.17;
      num.rotation.z = Math.PI;
      num.castShadow = false;
    }
    const wheelAt = (x, z, w, front) => {
      const pivot = new THREE.Group();
      pivot.position.set(x, 0.36, z);
      const spin = new THREE.Group();
      const tyre = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, w, 28).rotateZ(Math.PI / 2), rubber);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, w + 0.02, 20).rotateZ(Math.PI / 2), rim);
      tyre.castShadow = true;
      spin.add(tyre, hub);
      pivot.add(spin);
      car.add(pivot);
      wheels.push(spin);
      if (front) steer.push(pivot);
      const arm = new THREE.BoxGeometry(Math.abs(x) - 0.3, 0.03, 0.06);
      add(arm, carbon, x / 2 + Math.sign(x) * 0.12, 0.42, z + 0.08);
      add(arm, carbon, x / 2 + Math.sign(x) * 0.12, 0.28, z - 0.08);
    };
    wheelAt(-0.82, 1.72, 0.37, true);
    wheelAt(0.82, 1.72, 0.37, true);
    wheelAt(-0.8, -1.82, 0.44, false);
    wheelAt(0.8, -1.82, 0.44, false);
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
    camera.aspect = w / h;
    camera.fov = w / h < 0.9 ? 50 : 40;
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

  let mode = 'orbit';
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
    if (focused || mode !== 'orbit' || userMoved || !raceOn) return;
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
      if (!userMoved && !focused && mode === 'orbit') flyTo(defaultPose(), 3400, easeInOut);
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
    focusPoint.copy(mode === 'onboard' ? carPos : controls.target);
    const want = clamp(dist * 0.9, 50, 1700);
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

  const updateCamera = (dt, now) => {
    if (mode === 'onboard') {
      const desired = tmp.copy(carPos).addScaledVector(carTan, -8.5).addScaledVector(UP, 2.6);
      const k = 1 - Math.exp(-dt * 8);
      camera.position.lerp(desired, k);
      const look = carPos.clone().addScaledVector(carTan, 14).addScaledVector(UP, 0.9);
      controls.target.lerp(look, k);
      camera.lookAt(controls.target);
    } else {
      if (tween) {
        const tt = clamp((now - tween.start) / tween.duration, 0, 1);
        const e = tween.ease(tt);
        camera.position.lerpVectors(tween.fromPos, tween.pose.pos, e);
        controls.target.lerpVectors(tween.fromTarget, tween.pose.target, e);
        if (tt >= 1) tween = null;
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
    }
    const dist = camera.position.distanceTo(controls.target);
    const near = clamp(dist * 0.012, 0.15, 30);
    if (Math.abs(near - camera.near) / camera.near > 0.2) {
      camera.near = near;
      camera.updateProjectionMatrix();
    }
    fog.density = 1 / (2.8 * Math.max(dist, 900));
    sky.position.copy(camera.position);
    // the racing line is a 2 m stripe up close; from far away it widens until it colours the whole track
    overlayUniforms.uWidth.value = mode === 'onboard' ? 0.12 : clamp(0.08 + dist / 1800, 0.12, 0.95);
    updateShadow(dist);
  };

  // Labels: placed over their anchors; when two would overlap, the later one is lifted on a longer stem
  const project = new THREE.Vector3();
  const sizes = new Map();
  let measureClock = Infinity;
  const updateLabels = (dt) => {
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
    updateScenery(dt);
    updateCamera(dt, now);
    if (pointerDirty) {
      pointerDirty = false;
      setHover(pick());
    }
    renderer.render(scene, camera);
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
    if (!running) renderer.render(scene, camera);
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
      if (mode === 'onboard') return;
      focused = id;
      if (!id) userMoved = false;
      lastInteraction = performance.now();
      const gate = gates.find((g) => g.id === id);
      const st = stations.get(id);
      const pose = gate ? gatePose(gate) : st ? stationPose(st) : defaultPose();
      flyTo(pose, instant ? 0 : 1300);
    },
    setMode(next) {
      if (next === mode) return;
      mode = next;
      if (mode === 'onboard') {
        tween = null;
        controls.enabled = false;
      } else {
        controls.enabled = true;
        focused = null;
        userMoved = false;
        flyTo(defaultPose(), 1300);
      }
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
      flyTo(defaultPose(), 0);
    },
    dispose() {
      stop();
      document.removeEventListener('visibilitychange', onVisibility);
      ro.disconnect();
      dom.removeEventListener('pointermove', onMove);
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
      renderer.dispose();
      renderer.forceContextLoss();
      dom.remove();
      labels.clear();
      hud = null;
    }
  };
}
