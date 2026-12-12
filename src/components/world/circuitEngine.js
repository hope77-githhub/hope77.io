// The 3D "data circuit": a track drawn from data points, a car that laps it with a
// simple speed model, one timing gate per project and a few buildings for the rest
// of the portfolio. React owns the overlay; this module owns the WebGL scene and
// writes label positions and telemetry straight into the DOM nodes it is given.

import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { TRACK_POINTS, TRACK_WIDTH, LAP_METERS } from './circuitData';

const UP = new THREE.Vector3(0, 1, 0);
const N = 2000; // track samples (arc-length uniform)
const HALF_W = TRACK_WIDTH / 2;
const BG = 0x060912;
const FOG = 0.0021;

// Speed model (m/s, m/s^2)
const V_MAX = 94;
const V_MIN = 17;
const A_LAT = 12; // low on purpose: corners read clearly in the speed colours (lap about 1:22)
const BRAKE = 38;
const accelAt = (v) => Math.max(2.2, 13.5 * (1 - v / 102));
const GEAR_KMH = [0, 92, 128, 162, 196, 230, 262, 292];

const BLUE = 0x3d7bff;
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const clamp = THREE.MathUtils.clamp;

// Shared GLSL. Colours are written as sRGB constants because ShaderMaterial
// output is not colour-managed.
const GLSL_COMMON = /* glsl */ `
uniform float uTime;
uniform float uCarU;
uniform float uLen;
uniform float uFog;
uniform vec2 uHover;
uniform float uHoverOn;
uniform vec2 uSel;
uniform float uSelOn;
float inRange(float u, vec2 r) {
  if (r.x <= r.y) return step(r.x, u) * step(u, r.y);
  return max(step(r.x, u), step(u, r.y));
}
float fogKeep(float depth) { return exp(-uFog * uFog * depth * depth); }
const vec3 C_BLUE = vec3(0.24, 0.48, 1.0);
const vec3 C_AMBER = vec3(1.0, 0.71, 0.28);
`;

function formatLap(sec) {
  if (!isFinite(sec) || sec <= 0) return '-:--.---';
  const m = Math.floor(sec / 60);
  const s = sec - m * 60;
  return `${m}:${s.toFixed(3).padStart(6, '0')}`;
}

function glowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.25, 'rgba(160,190,255,0.55)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Samples the curve, then works out a speed for every sample from its curvature. */
function buildTrack() {
  const curve = new THREE.CatmullRomCurve3(
    TRACK_POINTS.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
    true,
    'centripetal'
  );
  const length = curve.getLength();
  const metersPerUnit = LAP_METERS / length;
  const pts = [];
  const tans = [];
  const sides = [];
  for (let i = 0; i <= N; i++) {
    const u = (i / N) % 1;
    const p = curve.getPointAt(u);
    const t = curve.getTangentAt(u);
    const flat = new THREE.Vector3(t.x, 0, t.z).normalize();
    pts.push(p);
    tans.push(t);
    sides.push(new THREE.Vector3(-flat.z, 0, flat.x)); // right of travel = outside of this circuit
  }

  const ds = (length / N) * metersPerUnit;
  const kappa = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const a = tans[(i - 3 + N) % N];
    const b = tans[(i + 3) % N];
    kappa[i] = Math.acos(clamp(a.dot(b), -1, 1)) / (6 * ds);
  }
  const smooth = new Float32Array(N);
  const R = 14;
  for (let i = 0; i < N; i++) {
    let sum = 0;
    for (let k = -R; k <= R; k++) sum += kappa[(i + k + N) % N];
    smooth[i] = sum / (2 * R + 1);
  }
  const v = new Float32Array(N);
  for (let i = 0; i < N; i++) v[i] = clamp(Math.sqrt(A_LAT / Math.max(smooth[i], 1e-6)), V_MIN, V_MAX);
  for (let pass = 0; pass < 2; pass++) {
    for (let i = 0; i < N; i++) {
      const p = v[(i - 1 + N) % N];
      v[i] = Math.min(v[i], Math.sqrt(p * p + 2 * accelAt(p) * ds));
    }
    for (let i = N - 1; i >= 0; i--) {
      const n = v[(i + 1) % N];
      v[i] = Math.min(v[i], Math.sqrt(n * n + 2 * BRAKE * ds));
    }
  }
  const vNorm = new Float32Array(N);
  for (let i = 0; i < N; i++) vNorm[i] = (v[i] - V_MIN) / (V_MAX - V_MIN);

  return { curve, length, metersPerUnit, pts, tans, sides, v, vNorm };
}

/** Index and blend for a lap fraction. */
function sampleAt(u) {
  const f = (((u % 1) + 1) % 1) * N;
  const i = Math.floor(f);
  return { i, j: (i + 1) % N, a: f - i };
}

export function createCircuitEngine({
  container,
  sectors,
  reducedMotion = false,
  intro = true,
  callbacks = {}
}) {
  const track = buildTrack();
  const { pts, sides, tans } = track;

  // ------------------------------------------------------------------ renderer
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const renderer = new THREE.WebGLRenderer({ antialias: window.devicePixelRatio < 2, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, coarse ? 1.5 : 1.75));
  renderer.setClearColor(BG, 1);
  renderer.domElement.className = 'cw-gl';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(BG, FOG);
  const camera = new THREE.PerspectiveCamera(42, 1, 0.5, 1600);

  scene.add(new THREE.HemisphereLight(0xaac0ff, 0x0b0f1a, 1.4));
  const sun = new THREE.DirectionalLight(0xffffff, 2.2);
  sun.position.set(60, 120, 90);
  scene.add(sun);

  const shared = {
    uTime: { value: 0 },
    uCarU: { value: 0 },
    uLen: { value: track.length },
    uFog: { value: FOG },
    uHover: { value: new THREE.Vector2() },
    uHoverOn: { value: 0 },
    uSel: { value: new THREE.Vector2() },
    uSelOn: { value: 0 },
    uScale: { value: 400 }
  };

  // ------------------------------------------------------------------ track surface
  {
    const pos = [];
    const aU = [];
    const aSide = [];
    const idx = [];
    for (let i = 0; i <= N; i++) {
      const p = pts[i];
      const s = sides[i];
      for (const side of [-1, 1]) {
        pos.push(p.x + s.x * HALF_W * side, p.y, p.z + s.z * HALF_W * side);
        aU.push(i / N);
        aSide.push(side);
      }
      if (i < N) {
        const a = i * 2;
        idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('aU', new THREE.Float32BufferAttribute(aU, 1));
    geo.setAttribute('aSide', new THREE.Float32BufferAttribute(aSide, 1));
    geo.setIndex(idx);
    const mat = new THREE.ShaderMaterial({
      uniforms: shared,
      side: THREE.DoubleSide,
      vertexShader: /* glsl */ `
        attribute float aU; attribute float aSide;
        varying float vU; varying float vSide; varying float vDepth;
        void main() {
          vU = aU; vSide = aSide;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vDepth = -mv.z;
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: /* glsl */ `
        ${GLSL_COMMON}
        varying float vU; varying float vSide; varying float vDepth;
        void main() {
          vec3 col = vec3(0.03, 0.045, 0.085);
          float edge = smoothstep(0.84, 0.98, abs(vSide));
          float behind = fract(uCarU - vU) * uLen;
          float ahead = fract(vU - uCarU) * uLen;
          col += C_BLUE * edge * 0.55;
          col += vec3(0.35, 0.6, 1.0) * exp(-behind / 16.0) * 0.32;
          col += vec3(1.0) * exp(-ahead / 3.5) * 0.22;
          float rows = step(0.93, fract(vU * uLen / 2.4));
          col += vec3(0.08, 0.14, 0.3) * rows * 0.35;
          float hl = max(inRange(vU, uHover) * uHoverOn * 0.16, inRange(vU, uSel) * uSelOn * 0.22);
          col += C_BLUE * hl;
          gl_FragColor = vec4(mix(vec3(0.0235, 0.0353, 0.0706), col, fogKeep(vDepth)), 1.0);
        }`
    });
    scene.add(new THREE.Mesh(geo, mat));
  }

  // ------------------------------------------------------------------ data points on the track
  {
    const ALONG = 1100;
    const LANES = 6;
    const pos = [];
    const aU = [];
    const aSpeed = [];
    const aRand = [];
    for (let j = 0; j < ALONG; j++) {
      const u = j / ALONG;
      const i = Math.floor(u * N);
      const p = pts[i];
      const s = sides[i];
      for (let l = 0; l < LANES; l++) {
        const side = -0.82 + (l * 1.64) / (LANES - 1);
        pos.push(p.x + s.x * HALF_W * side, p.y + 0.1, p.z + s.z * HALF_W * side);
        aU.push(u);
        aSpeed.push(track.vNorm[i]);
        aRand.push(Math.random());
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('aU', new THREE.Float32BufferAttribute(aU, 1));
    geo.setAttribute('aSpeed', new THREE.Float32BufferAttribute(aSpeed, 1));
    geo.setAttribute('aRand', new THREE.Float32BufferAttribute(aRand, 1));
    const mat = new THREE.ShaderMaterial({
      uniforms: { ...shared, uSize: { value: 0.42 } },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */ `
        ${GLSL_COMMON}
        uniform float uScale; uniform float uSize;
        attribute float aU; attribute float aSpeed; attribute float aRand;
        varying vec3 vColor; varying float vAlpha;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          float trail = exp(-fract(uCarU - aU) * uLen / 22.0);
          float head = exp(-fract(aU - uCarU) * uLen / 3.0);
          float sel = max(inRange(aU, uHover) * uHoverOn, inRange(aU, uSel) * uSelOn);
          float twinkle = 0.75 + 0.25 * sin(uTime * 1.7 + aRand * 6.283);
          vec3 base = mix(C_AMBER, C_BLUE, smoothstep(0.0, 1.0, aSpeed));
          vColor = mix(base, vec3(1.0), clamp(trail * 0.6 + head * 0.8, 0.0, 1.0));
          vAlpha = (0.3 * twinkle + trail * 0.9 + head * 0.6 + sel * 0.4) * fogKeep(-mv.z);
          gl_PointSize = clamp(uSize * (1.0 + trail * 0.9 + sel * 0.4) * uScale / -mv.z, 1.0, 22.0);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: /* glsl */ `
        varying vec3 vColor; varying float vAlpha;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          gl_FragColor = vec4(vColor, vAlpha * smoothstep(0.5, 0.05, d));
        }`
    });
    scene.add(new THREE.Points(geo, mat));
  }

  // ------------------------------------------------------------------ speed fence: the speed trace drawn beside the track
  {
    const BARS = 380;
    const off = HALF_W + 1.8;
    const barPos = [];
    const barU = [];
    const barSpeed = [];
    const barTop = [];
    const tracePos = [];
    const traceU = [];
    const traceSpeed = [];
    const traceTop = [];
    for (let j = 0; j < BARS; j++) {
      const u = j / BARS;
      const i = Math.floor(u * N);
      const p = pts[i];
      const s = sides[i];
      const h = 0.8 + track.vNorm[i] * 7.5;
      const bx = p.x + s.x * off;
      const bz = p.z + s.z * off;
      barPos.push(bx, p.y, bz, bx, p.y + h, bz);
      barU.push(u, u);
      barSpeed.push(track.vNorm[i], track.vNorm[i]);
      barTop.push(0, 1);
      tracePos.push(bx, p.y + h, bz);
      traceU.push(u);
      traceSpeed.push(track.vNorm[i]);
      traceTop.push(1);
    }
    const fenceMat = new THREE.ShaderMaterial({
      uniforms: { ...shared, uBase: { value: 0.16 } },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */ `
        ${GLSL_COMMON}
        uniform float uBase;
        attribute float aU; attribute float aSpeed; attribute float aTop;
        varying vec3 vColor; varying float vAlpha;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          float trail = exp(-fract(uCarU - aU) * uLen / 30.0);
          float sel = max(inRange(aU, uHover) * uHoverOn, inRange(aU, uSel) * uSelOn);
          vColor = mix(mix(C_AMBER, C_BLUE, aSpeed), vec3(1.0), trail * 0.5);
          vAlpha = (uBase + trail * 0.75 + sel * 0.35) * mix(0.15, 1.0, aTop) * fogKeep(-mv.z);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: /* glsl */ `
        varying vec3 vColor; varying float vAlpha;
        void main() { gl_FragColor = vec4(vColor, vAlpha); }`
    });
    const barGeo = new THREE.BufferGeometry();
    barGeo.setAttribute('position', new THREE.Float32BufferAttribute(barPos, 3));
    barGeo.setAttribute('aU', new THREE.Float32BufferAttribute(barU, 1));
    barGeo.setAttribute('aSpeed', new THREE.Float32BufferAttribute(barSpeed, 1));
    barGeo.setAttribute('aTop', new THREE.Float32BufferAttribute(barTop, 1));
    scene.add(new THREE.LineSegments(barGeo, fenceMat));

    const traceGeo = new THREE.BufferGeometry();
    traceGeo.setAttribute('position', new THREE.Float32BufferAttribute(tracePos, 3));
    traceGeo.setAttribute('aU', new THREE.Float32BufferAttribute(traceU, 1));
    traceGeo.setAttribute('aSpeed', new THREE.Float32BufferAttribute(traceSpeed, 1));
    traceGeo.setAttribute('aTop', new THREE.Float32BufferAttribute(traceTop, 1));
    const traceMat = fenceMat.clone();
    traceMat.uniforms = { ...shared, uBase: { value: 0.55 } };
    scene.add(new THREE.LineLoop(traceGeo, traceMat));
  }

  // ------------------------------------------------------------------ ground: a dot grid, plus drifting particles
  {
    const pos = [];
    const STEP = 6;
    for (let x = -300; x <= 300; x += STEP) {
      for (let z = -300; z <= 300; z += STEP) pos.push(x, -0.8, z - 25);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    const mat = new THREE.ShaderMaterial({
      uniforms: shared,
      transparent: true,
      depthWrite: false,
      vertexShader: /* glsl */ `
        ${GLSL_COMMON}
        uniform float uScale;
        varying float vAlpha;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          float r = length(position.xz - vec2(0.0, -25.0));
          vAlpha = 0.5 * (1.0 - smoothstep(110.0, 290.0, r)) * fogKeep(-mv.z);
          gl_PointSize = clamp(0.45 * uScale / -mv.z, 1.0, 4.0);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: /* glsl */ `
        varying float vAlpha;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          gl_FragColor = vec4(0.3, 0.42, 0.68, vAlpha * smoothstep(0.5, 0.1, d));
        }`
    });
    scene.add(new THREE.Points(geo, mat));

    const COUNT = coarse ? 220 : 420;
    const ppos = [];
    const pspd = [];
    for (let k = 0; k < COUNT; k++) {
      ppos.push((Math.random() - 0.5) * 440, Math.random() * 70, (Math.random() - 0.5) * 360 - 25);
      pspd.push(0.6 + Math.random() * 1.8);
    }
    const pgeo = new THREE.BufferGeometry();
    pgeo.setAttribute('position', new THREE.Float32BufferAttribute(ppos, 3));
    pgeo.setAttribute('aSpeed', new THREE.Float32BufferAttribute(pspd, 1));
    const pmat = new THREE.ShaderMaterial({
      uniforms: { ...shared, uDrift: { value: reducedMotion ? 0 : 1 } },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */ `
        ${GLSL_COMMON}
        uniform float uScale; uniform float uDrift;
        attribute float aSpeed;
        varying float vAlpha;
        void main() {
          vec3 p = position;
          p.y = mod(p.y + uTime * aSpeed * uDrift, 70.0);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          vAlpha = 0.35 * sin(3.1416 * p.y / 70.0) * fogKeep(-mv.z);
          gl_PointSize = clamp(0.5 * uScale / -mv.z, 1.0, 5.0);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: /* glsl */ `
        varying float vAlpha;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          gl_FragColor = vec4(0.55, 0.7, 1.0, vAlpha * smoothstep(0.5, 0.0, d));
        }`
    });
    scene.add(new THREE.Points(pgeo, pmat));
  }

  // ------------------------------------------------------------------ helpers for gates and buildings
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
  const frameAt = (u) => {
    const { i } = sampleAt(u);
    const p = pts[i];
    const s = sides[i];
    const t = new THREE.Vector3(tans[i].x, 0, tans[i].z).normalize();
    const q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(s, UP, t));
    return { p, s, t, q };
  };
  const curtainMaterial = () =>
    new THREE.ShaderMaterial({
      uniforms: { uOn: { value: 0 }, uFlash: { value: 0 } },
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: /* glsl */ `
        uniform float uOn; uniform float uFlash; varying vec2 vUv;
        void main() {
          float a = (0.05 + uOn * 0.12 + uFlash * 0.4) * (1.0 - vUv.y * 0.75);
          float scan = 0.6 + 0.4 * step(0.5, fract(vUv.y * 18.0));
          gl_FragColor = vec4(0.45, 0.66, 1.0, a * scan);
        }`
    });

  // ------------------------------------------------------------------ project gates
  const GATE_H = 7.5;
  const gates = sectors.map((sector, k) => {
    const { p, s, t, q } = frameAt(sector.u);
    const group = new THREE.Group();
    group.position.copy(p);
    group.quaternion.copy(q);
    const mat = new THREE.MeshBasicMaterial({ color: BLUE, transparent: true, opacity: 0.95 });
    const span = HALF_W + 0.9;
    const post = new THREE.BoxGeometry(0.32, GATE_H, 0.32);
    for (const x of [-span, span]) {
      const m = new THREE.Mesh(post, mat);
      m.position.set(x, GATE_H / 2, 0);
      group.add(m);
    }
    const beam = new THREE.Mesh(new THREE.BoxGeometry(span * 2 + 0.32, 0.32, 0.32), mat);
    beam.position.set(0, GATE_H, 0);
    group.add(beam);
    const curtain = new THREE.Mesh(new THREE.PlaneGeometry(span * 2, GATE_H), curtainMaterial());
    curtain.position.set(0, GATE_H / 2, 0);
    group.add(curtain);
    addHit(group, sector.id, span * 2 + 4, GATE_H + 3, 6);
    scene.add(group);

    const next = sectors[(k + 1) % sectors.length].u;
    return {
      id: sector.id,
      u: sector.u,
      range: new THREE.Vector2(sector.u, next),
      mat,
      curtain: curtain.material,
      anchor: p.clone().addScaledVector(UP, GATE_H + 1.2),
      focus: { p: p.clone(), s: s.clone(), t: t.clone() },
      flash: 0
    };
  });

  // ------------------------------------------------------------------ start / finish gantry with five start lights
  const startLights = [];
  {
    const { p, q } = frameAt(0);
    const group = new THREE.Group();
    group.position.copy(p);
    group.quaternion.copy(q);
    const mat = new THREE.MeshBasicMaterial({ color: 0xdfe6f5 });
    const span = HALF_W + 1.4;
    const H = 9.5;
    for (const x of [-span, span]) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.45, H, 0.45), mat);
      m.position.set(x, H / 2, 0);
      group.add(m);
    }
    const beam = new THREE.Mesh(new THREE.BoxGeometry(span * 2, 1.1, 0.5), new THREE.MeshBasicMaterial({ color: 0x141b2b }));
    beam.position.set(0, H, 0);
    group.add(beam);
    const bulb = new THREE.SphereGeometry(0.32, 12, 8);
    for (let k = 0; k < 5; k++) {
      const m = new THREE.Mesh(bulb, new THREE.MeshBasicMaterial({ color: 0x2a0d10 }));
      m.position.set(-2.4 + k * 1.2, H, -0.3);
      group.add(m);
      startLights.push(m.material);
    }
    // chequered line across the track
    const checker = new THREE.ShaderMaterial({
      transparent: true,
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          float c = mod(floor(vUv.x * 12.0) + floor(vUv.y * 2.0), 2.0);
          gl_FragColor = vec4(vec3(mix(0.08, 0.85, c)), 0.9);
        }`
    });
    const line = new THREE.Mesh(new THREE.PlaneGeometry(TRACK_WIDTH, 1.3), checker);
    line.rotation.x = -Math.PI / 2;
    line.position.y = 0.06;
    group.add(line);
    scene.add(group);
  }

  // ------------------------------------------------------------------ buildings
  const stations = new Map();
  const makeStation = (id, anchor) => {
    const group = new THREE.Group();
    const edgeMat = new THREE.LineBasicMaterial({ color: BLUE, transparent: true, opacity: 0.85 });
    const fillMat = new THREE.MeshBasicMaterial({ color: 0x0d1630, transparent: true, opacity: 0.6 });
    const entry = { id, group, edgeMat, fillMat, anchor, extras: {} };
    entry.box = (w, h, d, x, y, z) => {
      const geo = new THREE.BoxGeometry(w, h, d);
      const fill = new THREE.Mesh(geo, fillMat);
      fill.position.set(x, y, z);
      const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo), edgeMat);
      edges.position.copy(fill.position);
      group.add(fill, edges);
      return fill;
    };
    stations.set(id, entry);
    scene.add(group);
    return entry;
  };

  // Pit building (career & research): garages along the main straight
  {
    const st = makeStation('career', new THREE.Vector3(-22, 10, 62));
    for (let k = 0; k < 8; k++) st.box(11.6, 5.2, 8, -42 + k * 12, 2.6, 62);
    st.box(98, 0.5, 10, 0, 5.6, 62);
    addHit(st.group, 'career', 100, 7, 11, 0, 3.5, 62);
  }

  // Pit wall (opens the console): a low wall with small screens
  {
    const st = makeStation('pitwall', new THREE.Vector3(30, 5, 52));
    st.box(80, 1.4, 0.8, 0, 0.7, 52);
    const screenGeo = new THREE.PlaneGeometry(2.6, 1.5);
    st.extras.screens = [];
    for (let k = 0; k < 7; k++) {
      const m = new THREE.Mesh(
        screenGeo,
        new THREE.MeshBasicMaterial({ color: k % 2 ? 0x2fd27f : 0x4d86ff, transparent: true, opacity: 0.8, side: THREE.DoubleSide })
      );
      m.position.set(-30 + k * 10, 2.4, 52);
      m.rotation.x = -0.35;
      st.group.add(m);
      st.extras.screens.push(m.material);
    }
    addHit(st.group, 'pitwall', 82, 5, 4, 0, 2, 52);
  }

  // Podium (certifications): three steps and four floating rings, one per certificate
  {
    const st = makeStation('certs', new THREE.Vector3(-30, 16, 14));
    st.box(6, 4.5, 5, -30, 2.25, 14);
    st.box(6, 3, 5, -36.2, 1.5, 14);
    st.box(6, 2, 5, -23.8, 1, 14);
    const ringGeo = new THREE.TorusGeometry(1.1, 0.16, 10, 36);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xffc85a });
    st.extras.rings = [];
    for (let k = 0; k < 4; k++) {
      const m = new THREE.Mesh(ringGeo, ringMat);
      m.position.set(-34.5 + k * 3, 9 + (k % 2) * 1.2, 14);
      st.group.add(m);
      st.extras.rings.push(m);
    }
    addHit(st.group, 'certs', 22, 14, 9, -30, 6, 14);
  }

  // Team radio tower (how I work): a lattice mast that sends out rings
  {
    const st = makeStation('principles', new THREE.Vector3(20, 44, -30));
    const H = 32;
    const legs = [];
    const corners = [[-2.6, -2.6], [2.6, -2.6], [2.6, 2.6], [-2.6, 2.6]];
    const at = (c, y) => [c[0] * (1 - (y / H) * 0.8) + 20, y, c[1] * (1 - (y / H) * 0.8) - 30];
    for (let k = 0; k < 4; k++) legs.push(...at(corners[k], 0), ...at(corners[k], H));
    for (let y = 0; y < H; y += 4) {
      for (let k = 0; k < 4; k++) legs.push(...at(corners[k], y), ...at(corners[(k + 1) % 4], y + 4));
    }
    legs.push(20, H, -30, 20, H + 7, -30);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(legs, 3));
    st.group.add(new THREE.LineSegments(geo, st.edgeMat));
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.55, 12, 8), new THREE.MeshBasicMaterial({ color: 0xff4d4d }));
    beacon.position.set(20, H + 7.4, -30);
    st.group.add(beacon);
    st.extras.beacon = beacon.material;
    st.extras.waves = [];
    for (let k = 0; k < 3; k++) {
      const m = new THREE.Mesh(
        new THREE.TorusGeometry(1, 0.07, 6, 48),
        new THREE.MeshBasicMaterial({ color: 0x7fa6ff, transparent: true, opacity: 0, depthWrite: false })
      );
      m.rotation.x = Math.PI / 2;
      m.position.set(20, H + 5, -30);
      st.group.add(m);
      st.extras.waves.push(m);
    }
    addHit(st.group, 'principles', 9, H + 9, 9, 20, (H + 9) / 2, -30);
  }

  // Paddock (mini game): motorhomes and a flag
  {
    const st = makeStation('paddock', new THREE.Vector3(-55, 11, -20));
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 3; c++) st.box(8.5, 3.6, 4.2, -66 + c * 11, 1.8, -25 + r * 10);
    }
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 9, 6), new THREE.MeshBasicMaterial({ color: 0x9db8ff }));
    pole.position.set(-44, 4.5, -32);
    st.group.add(pole);
    const flag = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 2),
      new THREE.MeshBasicMaterial({ color: 0x4d86ff, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
    );
    flag.position.set(-42.4, 8, -32);
    st.group.add(flag);
    st.extras.flag = flag;
    addHit(st.group, 'paddock', 36, 8, 22, -55, 4, -20);
  }

  // ------------------------------------------------------------------ the car (#77)
  const car = new THREE.Group();
  {
    const white = new THREE.MeshStandardMaterial({ color: 0xe9eefb, roughness: 0.35, metalness: 0.2 });
    const blue = new THREE.MeshStandardMaterial({ color: 0x2f6bff, roughness: 0.4, metalness: 0.25, emissive: 0x0a2a8a, emissiveIntensity: 0.6 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x121722, roughness: 0.8 });
    const add = (geo, mat, x, y, z) => {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, y, z);
      car.add(m);
      return m;
    };
    add(new THREE.BoxGeometry(0.9, 0.45, 4.6), white, 0, 0.45, 0);
    add(new THREE.BoxGeometry(0.5, 0.3, 1.2), white, 0, 0.35, 2.7);
    add(new THREE.BoxGeometry(1.9, 0.5, 1.8), blue, 0, 0.45, -0.3);
    add(new THREE.BoxGeometry(0.6, 0.6, 1.6), white, 0, 0.9, -0.9);
    add(new THREE.BoxGeometry(2.6, 0.08, 0.55), blue, 0, 0.15, 3.05);
    add(new THREE.BoxGeometry(2.0, 0.08, 0.6), blue, 0, 1.35, -2.25);
    add(new THREE.BoxGeometry(0.06, 0.6, 0.7), dark, -1.0, 1.1, -2.25);
    add(new THREE.BoxGeometry(0.06, 0.6, 0.7), dark, 1.0, 1.1, -2.25);
    const wheel = new THREE.CylinderGeometry(0.48, 0.48, 0.5, 16);
    for (const [x, z] of [[-1.15, 1.7], [1.15, 1.7], [-1.15, -1.6], [1.15, -1.6]]) {
      add(wheel, dark, x, 0.48, z).rotation.z = Math.PI / 2;
    }
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: glowTexture(), color: 0x6f9cff, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })
    );
    glow.scale.set(11, 11, 1);
    glow.position.y = 0.6;
    car.add(glow);
    addHit(car, 'driver', 6, 4, 8, 0, 1, 0);
  }
  scene.add(car);

  // light streak behind the car
  const STREAK = 90;
  const streakGeo = new THREE.BufferGeometry();
  const streakPos = new Float32Array((STREAK + 1) * 2 * 3);
  const streakFade = new Float32Array((STREAK + 1) * 2);
  const streakIdx = [];
  for (let k = 0; k <= STREAK; k++) {
    streakFade[k * 2] = streakFade[k * 2 + 1] = 1 - k / STREAK;
    if (k < STREAK) {
      const a = k * 2;
      streakIdx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  streakGeo.setAttribute('position', new THREE.BufferAttribute(streakPos, 3));
  streakGeo.setAttribute('aFade', new THREE.BufferAttribute(streakFade, 1));
  streakGeo.setIndex(streakIdx);
  const streak = new THREE.Mesh(
    streakGeo,
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */ `
        attribute float aFade; varying float vFade;
        void main() { vFade = aFade; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: /* glsl */ `
        varying float vFade;
        void main() { gl_FragColor = vec4(mix(vec3(0.3, 0.5, 1.0), vec3(0.85, 0.92, 1.0), vFade * vFade), vFade * vFade * 0.45); }`
    })
  );
  streak.frustumCulled = false;
  scene.add(streak);

  // ------------------------------------------------------------------ camera poses
  const TARGET = new THREE.Vector3(3, 0, -14);
  let viewShift = 0;

  // Points that must stay on screen in the default view: the track and the tall or wide buildings
  const fitPoints = pts.filter((_, i) => i % 25 === 0).concat(
    [[-48, 6, 66], [48, 6, 66], [20, 40, -30], [-70, 4, -12]].map(([x, y, z]) => new THREE.Vector3(x, y, z))
  );
  const fitCam = new THREE.PerspectiveCamera();
  const fitTmp = new THREE.Vector3();
  const fits = (pos, box) => {
    fitCam.copy(camera);
    fitCam.position.copy(pos);
    fitCam.lookAt(TARGET);
    fitCam.updateMatrixWorld();
    return fitPoints.every((p) => {
      fitTmp.copy(p).project(fitCam);
      return fitTmp.z < 1 && fitTmp.x > box[0] && fitTmp.x < box[1] && fitTmp.y > box[2] && fitTmp.y < box[3];
    });
  };

  /** The closest camera, at a fixed angle, that shows the whole circuit inside the area the cards leave free. */
  const defaultPose = () => {
    const portrait = camera.aspect < 0.9;
    const theta = portrait ? Math.PI / 2 + 0.12 : 0.14;
    const phi = portrait ? 0.7 : 0.98;
    // NDC box [left, right, bottom, top] not covered by the overlay
    const box = portrait ? [-0.96, 0.96, -0.42, 0.5] : [-0.9, 0.94, -0.8, 0.8];
    const dir = new THREE.Vector3().setFromSphericalCoords(1, phi, theta);
    let lo = 60;
    let hi = 900;
    for (let k = 0; k < 22; k++) {
      const mid = (lo + hi) / 2;
      if (fits(dir.clone().multiplyScalar(mid).add(TARGET), box)) hi = mid;
      else lo = mid;
    }
    return { pos: dir.multiplyScalar(hi).add(TARGET), target: TARGET.clone() };
  };

  const introPose = () => {
    const d = defaultPose();
    const off = d.pos.clone().sub(d.target);
    off.applyAxisAngle(UP, -0.9).multiplyScalar(1.55);
    off.y *= 1.25;
    return { pos: d.target.clone().add(off), target: d.target.clone().add(new THREE.Vector3(0, 0, -20)) };
  };

  const resize = () => {
    const w = container.clientWidth || 1;
    const h = container.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w / h < 0.9 ? 50 : 42;
    // move the scene into the space the cards leave free: right on wide screens, up on tall ones
    viewShift = w >= 1100 ? 0.1 : 0;
    const shiftY = w / h < 0.9 ? 0.08 : 0;
    camera.setViewOffset(w, h, -w * viewShift, h * shiftY, w, h);
    camera.updateProjectionMatrix();
    shared.uScale.value = (h * renderer.getPixelRatio()) / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2));
  };
  resize();

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.enablePan = false;
  controls.minDistance = 30;
  controls.maxDistance = 900;
  controls.minPolarAngle = 0.12;
  controls.maxPolarAngle = 1.36;
  controls.rotateSpeed = 0.55;
  controls.zoomSpeed = 0.9;

  const startPose = intro && !reducedMotion ? introPose() : defaultPose();
  camera.position.copy(startPose.pos);
  controls.target.copy(startPose.target);
  controls.update();

  let tween = null;
  let sway = null;
  const flyTo = (pose, duration = 1100, ease = easeInOut) => {
    if (reducedMotion || duration <= 0) {
      tween = null;
      camera.position.copy(pose.pos);
      controls.target.copy(pose.target);
      controls.update();
      return;
    }
    tween = {
      fromPos: camera.position.clone(),
      fromTarget: controls.target.clone(),
      pose,
      start: performance.now(),
      duration,
      ease
    };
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

  // Keep the whole circuit framed when the window changes shape, until the reader moves the camera
  const refit = () => {
    if (focused || mode !== 'orbit' || userMoved) return;
    if (tween) tween.pose = defaultPose();
    else flyTo(defaultPose(), 0);
  };

  const gatePose = (gate) => {
    const { p, s, t } = gate.focus;
    // a TV-camera view: behind the gate, a little outside and above, looking down the track through it
    const target = p.clone().addScaledVector(UP, 2.5).addScaledVector(t, 8);
    const pos = p.clone().addScaledVector(t, -36).addScaledVector(s, 15).addScaledVector(UP, 15);
    return { pos, target };
  };
  const stationPose = (st) => {
    const target = st.anchor.clone();
    target.y *= 0.45;
    const dir = defaultPose().pos.sub(TARGET).normalize();
    const dist = st.id === 'career' || st.id === 'pitwall' ? 70 : 52;
    return { pos: target.clone().addScaledVector(dir, dist), target };
  };

  // ------------------------------------------------------------------ simulation state
  let u = reducedMotion || !intro ? 0.06 : -0.012;
  let speed = reducedMotion || !intro ? track.v[sampleAt(0.06).i] : 0;
  let raceOn = reducedMotion || !intro;
  let introT = 0;
  let lap = 1;
  let lapTime = 0;
  let bestLap = Infinity;
  let lastLap = 0;
  let sectorIdx = -1;
  let throttle = 0;
  let brake = 0;
  const timeScale = reducedMotion ? 0.8 : 1.6;

  const carPos = new THREE.Vector3();
  const carTan = new THREE.Vector3();
  const tmp = new THREE.Vector3();
  const placeOnTrack = (uu, out, outTan) => {
    const { i, j, a } = sampleAt(uu);
    out.lerpVectors(pts[i], pts[j], a);
    if (outTan) outTan.lerpVectors(tans[i], tans[j], a).normalize();
    return out;
  };

  const sectorOf = (uu) => {
    const x = ((uu % 1) + 1) % 1;
    let idx = sectors.length - 1;
    for (let k = 0; k < sectors.length; k++) if (x >= sectors[k].u) idx = k;
    return idx;
  };

  // ------------------------------------------------------------------ DOM bindings
  const labels = new Map(); // id -> { el, pos }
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
  let pointerIsMouse = false;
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
    pointerIsMouse = e.pointerType === 'mouse';
    if (!pointerIsMouse) return;
    setNdc(e);
    pointerDirty = true;
  };
  const onLeave = () => setHover(null);
  const onDown = (e) => {
    down = { x: e.clientX, y: e.clientY, t: performance.now() };
  };
  const onUp = (e) => {
    if (!down) return;
    const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
    const quick = performance.now() - down.t < 700;
    down = null;
    if (moved > 6 || !quick) return;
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

  const updateIntro = (dt) => {
    if (raceOn) return;
    introT += dt;
    const lit = Math.min(5, Math.floor((introT - 0.35) / 0.25) + 1);
    startLights.forEach((m, k) => m.color.setHex(k < lit && introT < 1.95 ? 0xff2d2d : 0x2a0d10));
    if (introT >= 1.95) raceOn = true;
  };

  const updateCar = (dt) => {
    const simDt = dt * timeScale;
    const prevU = u;
    const prevSpeed = speed;
    if (raceOn) {
      const limit = track.v[sampleAt(u).i];
      speed = Math.min(speed + accelAt(speed) * simDt, limit);
      u += (speed * simDt) / track.metersPerUnit / track.length;
      lapTime += simDt;
    }
    // gate crossings flash the gate; crossing the line closes the lap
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
    const wantBrake = accel < -2 ? clamp(-accel / BRAKE, 0.25, 1) : 0;
    throttle += (wantThrottle - throttle) * Math.min(1, dt * 12);
    brake += (wantBrake - brake) * Math.min(1, dt * 12);

    placeOnTrack(u, carPos, carTan);
    car.position.copy(carPos);
    car.lookAt(tmp.copy(carPos).add(carTan));
    driverAnchor.copy(carPos).addScaledVector(UP, 4.6);
    shared.uCarU.value = ((u % 1) + 1) % 1;

    // streak
    const step = 0.0009;
    for (let k = 0; k <= STREAK; k++) {
      const { i, j, a } = sampleAt(u - k * step);
      tmp.lerpVectors(pts[i], pts[j], a);
      const s = sides[i];
      const w = 0.7 * (1 - k / STREAK) + 0.12;
      const o = k * 6;
      streakPos[o] = tmp.x + s.x * w;
      streakPos[o + 1] = tmp.y + 0.35;
      streakPos[o + 2] = tmp.z + s.z * w;
      streakPos[o + 3] = tmp.x - s.x * w;
      streakPos[o + 4] = tmp.y + 0.35;
      streakPos[o + 5] = tmp.z - s.z * w;
    }
    streakGeo.attributes.position.needsUpdate = true;
    if (!raceOn) streak.visible = false;
    else streak.visible = true;

    const idx = sectorOf(u);
    if (idx !== sectorIdx) {
      sectorIdx = idx;
      callbacks.onSectorChange?.(idx);
    }
  };

  const updateScenery = (dt, time) => {
    gates.forEach((g) => {
      g.flash = Math.max(0, g.flash - dt * 2.2);
      g.curtain.uniforms.uFlash.value = g.flash;
    });
    const certs = stations.get('certs');
    certs.extras.rings.forEach((m, k) => {
      m.rotation.y = time * (reducedMotion ? 0.2 : 0.9) + k * 0.8;
      m.position.y = 9 + (k % 2) * 1.2 + Math.sin(time * 1.3 + k) * (reducedMotion ? 0 : 0.35);
    });
    const radio = stations.get('principles');
    radio.extras.beacon.color.setHex(Math.sin(time * 4) > 0 ? 0xff4d4d : 0x5a1717);
    const period = 2.4;
    radio.extras.waves.forEach((m, k) => {
      const ph = ((time / period + k / 3) % 1 + 1) % 1;
      const s = reducedMotion ? 3 + k * 3 : 1 + ph * 14;
      m.scale.set(s, s, s);
      m.material.opacity = reducedMotion ? 0.25 : (1 - ph) * 0.7;
    });
    const pit = stations.get('pitwall');
    pit.extras.screens.forEach((mat, k) => {
      mat.opacity = 0.55 + 0.35 * (0.5 + 0.5 * Math.sin(time * 2.2 + k * 1.7));
    });
    const flag = stations.get('paddock').extras.flag;
    flag.rotation.y = reducedMotion ? 0 : Math.sin(time * 2.1) * 0.25;
  };

  const updateCamera = (dt, now) => {
    if (mode === 'onboard') {
      const desired = tmp.copy(carPos).addScaledVector(carTan, -9).addScaledVector(UP, 3.4);
      const k = 1 - Math.exp(-dt * 7);
      camera.position.lerp(desired, k);
      const look = carPos.clone().addScaledVector(carTan, 12).addScaledVector(UP, 1);
      controls.target.lerp(look, k);
      camera.lookAt(controls.target);
      return;
    }
    if (tween) {
      const t = clamp((now - tween.start) / tween.duration, 0, 1);
      const e = tween.ease(t);
      camera.position.lerpVectors(tween.fromPos, tween.pose.pos, e);
      controls.target.lerpVectors(tween.fromTarget, tween.pose.target, e);
      if (t >= 1) tween = null;
    }
    // When nobody touches it, the camera sways slowly around where it is, so the circuit stays framed
    const idle = !reducedMotion && !focused && !tween && now - lastInteraction > 6000;
    if (idle) {
      if (sway === null) sway = { base: controls.getAzimuthalAngle(), t0: now };
      const want = sway.base + 0.26 * Math.sin(((now - sway.t0) / 1000) * 0.16);
      tmp.copy(camera.position).sub(controls.target).applyAxisAngle(UP, want - controls.getAzimuthalAngle());
      camera.position.copy(controls.target).add(tmp);
    } else {
      sway = null;
    }
    controls.update(dt);
  };

  const project = new THREE.Vector3();
  const updateLabels = () => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    labels.forEach(({ el, pos }) => {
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
      el.style.zIndex = String(5000 - Math.round(d));
      el.style.setProperty('--fade', clamp(1.3 - d / 420, 0.5, 1).toFixed(2));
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
  };

  const tick = (now, dt) => {
    shared.uTime.value += dt;
    const time = shared.uTime.value;
    updateIntro(dt);
    updateCar(dt);
    updateScenery(dt, time);
    updateCamera(dt, now);
    if (pointerDirty) {
      pointerDirty = false;
      setHover(pick());
    }
    renderer.render(scene, camera);
    updateLabels();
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

  if (intro && !reducedMotion) flyTo(defaultPose(), 2300, easeOut);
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
      pts.forEach((p) => {
        minX = Math.min(minX, p.x);
        maxX = Math.max(maxX, p.x);
        minZ = Math.min(minZ, p.z);
        maxZ = Math.max(maxZ, p.z);
      });
      const sc = Math.min((width - pad * 2) / (maxX - minX), (height - pad * 2) / (maxZ - minZ));
      const ox = (width - (maxX - minX) * sc) / 2;
      const oz = (height - (maxZ - minZ) * sc) / 2;
      const proj = (x, z) => [ox + (x - minX) * sc, oz + (z - minZ) * sc];
      let d = '';
      for (let i = 0; i < N; i += 8) {
        const [x, y] = proj(pts[i].x, pts[i].z);
        d += `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)} `;
      }
      d += 'Z';
      const ticks = gates.map((g) => proj(g.focus.p.x, g.focus.p.z));
      return { d, ticks, width, height, project: proj };
    },
    setHighlight({ hover = null, selected = null } = {}) {
      gates.forEach((g) => {
        const on = g.id === hover || g.id === selected;
        g.mat.color.setHex(on ? 0xffffff : BLUE);
        g.curtain.uniforms.uOn.value = on ? 1 : 0;
      });
      stations.forEach((st) => {
        const on = st.id === hover || st.id === selected;
        st.edgeMat.color.setHex(on ? 0xffffff : BLUE);
        st.edgeMat.opacity = on ? 1 : 0.85;
        st.fillMat.color.setHex(on ? 0x1a2c5c : 0x0d1630);
      });
      const hr = sectorRange(hover);
      shared.uHoverOn.value = hr ? 1 : 0;
      if (hr) shared.uHover.value.copy(hr);
      const sr = sectorRange(selected);
      shared.uSelOn.value = sr ? 1 : 0;
      if (sr) shared.uSel.value.copy(sr);
    },
    /** Fly to a project gate or a building; null flies back to the whole circuit. */
    focus(id, { instant = false } = {}) {
      if (mode === 'onboard') return;
      focused = id;
      if (!id) userMoved = false;
      lastInteraction = performance.now();
      const gate = gates.find((g) => g.id === id);
      const st = stations.get(id);
      const pose = gate ? gatePose(gate) : st ? stationPose(st) : defaultPose();
      flyTo(pose, instant ? 0 : 1100);
    },
    setMode(next) {
      if (next === mode) return;
      mode = next;
      if (mode === 'onboard') {
        tween = null;
        controls.enabled = false;
        controls.autoRotate = false;
      } else {
        controls.enabled = true;
        focused = null;
        userMoved = false;
        flyTo(defaultPose(), 1100);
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
      raceOn = true;
      startLights.forEach((m) => m.color.setHex(0x2a0d10));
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
      renderer.dispose();
      renderer.forceContextLoss();
      dom.remove();
      labels.clear();
      hud = null;
    }
  };
}
