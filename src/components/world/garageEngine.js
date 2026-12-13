// The team garage for the overview page.
//
// One garage in the pit building during a night session, seen from the floodlit pit lane: car #77 on
// its wheels with the next tyre sets warming, the engineers' data wall with one screen per project, and
// the things that open the rest of the portfolio (helmet, run-plan board, trophy cabinet, radio headset,
// sim rig, and the pit wall stand across the lane). Each of them moves when it is clicked. The garage
// glows against the dark lane: its light panels bloom, and the lamps under the canopy and the floodlights
// over the track throw beams through the haze. Reflections and fill light come from a CC0 HDRI
// (Poly Haven "autoshop_01"); the epoxy floor mirrors the room and uses CC0 roughness and normal maps
// (Poly Haven "smooth_concrete_floor"). React owns the overlay; this module owns the WebGL scene and
// writes label positions and the HUD straight into the DOM nodes it is given.

import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import { HDRLoader } from 'three/examples/jsm/loaders/HDRLoader.js';
import { AXLE_Z, buildCar, warmerGeometry, warmerMaterial } from './garageCar';
import { drawTeamName, TEAM_FULL } from './garageBrand';
import { paintScreenBase, paintScreenScene } from './projectScreens';
import { TRACK_POINTS } from './shanghaiTrack';

const UP = new THREE.Vector3(0, 1, 0);
const ACCENT = '#3d7bff';
const NAVY = '#1c2646';
const RED = '#d22a33';
const YELLOW = '#f2c230';
const FONT = '"Pretendard Variable", Pretendard, system-ui, -apple-system, "Segoe UI", sans-serif';
// the floodlight pylons across the track light the pit lane from high up on the grandstand side
const FLOOD_DIR = new THREE.Vector3(-0.16, 0.72, 0.68).normalize();
const HAZE = '#0b0f17'; // night air, lit a little by the floodlights
const GW = 7.5; // half the garage's width (m)
const GD = 16; // its depth
const GH = 5.2; // its ceiling
const CAR_Z = -6.5;
const ASSET = (name) => `${import.meta.env.BASE_URL}garage/${name}`;

const clamp = THREE.MathUtils.clamp;
const smoothstep = THREE.MathUtils.smoothstep;
const damp = THREE.MathUtils.damp;
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** Seeded random numbers, so the garage looks the same on every visit. */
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

function makeCanvas(w, h, options) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return [canvas, canvas.getContext('2d', options)];
}

/** Lines of text that fit a width, at most `max` lines (the last one cut with an ellipsis). */
function wrap(g, text, width, max = 2) {
  const words = String(text).split(/\s+/);
  const lines = [];
  let line = '';
  for (const w of words) {
    const next = line ? `${line} ${w}` : w;
    if (g.measureText(next).width <= width || !line) line = next;
    else {
      lines.push(line);
      line = w;
    }
  }
  if (line) lines.push(line);
  if (lines.length > max) {
    lines.length = max;
    let last = lines[max - 1];
    while (last.length > 1 && g.measureText(`${last}…`).width > width) last = last.slice(0, -1);
    lines[max - 1] = `${last}…`;
  }
  return lines;
}

const FULLSCREEN_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`;

/** A camera lens: a touch of colour fringing at the edges, a soft vignette and fine grain. */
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
      vec2 off = d * dot(d, d) * 0.007;
      vec3 col = vec3(texture2D(tDiffuse, vUv - off).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + off).b);
      col = mix(col, col * col * (3.0 - 2.0 * col), 0.12);
      col *= 1.0 - 0.3 * smoothstep(0.35, 0.9, length(d * vec2(1.0, 0.8)));
      col += (hash(vUv * uRes + fract(uTime * 7.31) * 113.0) - 0.5) * 0.02;
      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }`
};

/** Night sky over the circuit: dark overhead, lit low down by the floodlights, clouds lit from below. */
const SKY_VERT = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vDir = position;
    vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    gl_Position = p.xyww;
  }`;
const SKY_FRAG = /* glsl */ `
  uniform vec3 uZenith; uniform vec3 uHorizon; uniform vec3 uGlow; uniform float uTime;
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
    vec3 col = mix(uHorizon, uZenith, pow(clamp(h, 0.0, 1.0), 0.4));
    // the floodlights and the city around the circuit light the haze low over the horizon
    col += uGlow * exp(-max(h, 0.0) * 9.0);
    if (h > 0.0) {
      vec2 p = d.xz / (h + 0.08) * 0.85 + vec2(uTime * 0.004, uTime * 0.0016);
      float n = fbm(p);
      float cov = smoothstep(0.5, 0.78, n) * smoothstep(0.0, 0.2, h);
      vec3 cloud = uHorizon * 1.3 + uGlow * (0.35 + 0.9 * exp(-h * 4.0)) * (0.7 + 0.6 * n);
      col = mix(col, cloud, cov * 0.75);
    }
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;

/**
 * A beam of light in hazy air: an open cone from the lamp (y = 0) to its far end (y = -1), added on top
 * of what is behind it. It is brightest where the eye looks through the most of it, fades in just below
 * the lamp and fades out before it reaches the ground, so it never shows a hard edge where it meets the floor.
 */
const BEAM_VERT = /* glsl */ `
  varying float vT;
  varying vec3 vN;
  varying vec3 vV;
  void main() {
    vT = -position.y;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vN = normalize(normalMatrix * normal);
    vV = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }`;
const BEAM_FRAG = /* glsl */ `
  uniform vec3 uColor; uniform float uLevel;
  varying float vT;
  varying vec3 vN;
  varying vec3 vV;
  void main() {
    float face = pow(abs(dot(normalize(vN), normalize(vV))), 1.5);
    float along = smoothstep(0.0, 0.08, vT) * pow(1.0 - clamp(vT, 0.0, 1.0), 1.7);
    gl_FragColor = vec4(uColor * (face * along * uLevel), 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;

/**
 * @param {object} opts
 * @param {HTMLElement} opts.container
 * @param {Array} opts.projects    project cards: id, rank, titleKo/En, statValue, statUnitKo/En, statusKo/En, periodKo/En
 * @param {Array} opts.career      career entries: orgKo, orgEn, period
 * @param {Array} opts.certs       certifications: nameKo, nameEn, date
 */
export function createGarageEngine({
  container,
  projects = [],
  career = [],
  certs = [],
  reducedMotion = false,
  intro = true,
  lang = 'ko',
  callbacks = {}
}) {
  const rand = rng(77);
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const lite = coarse || Math.min(window.innerWidth, window.innerHeight) < 600;
  const disposables = [];
  let language = lang;

  // ------------------------------------------------------------------ renderer and post-processing
  // phones and small screens skip the bloom, the lens and the floor's mirror reflection
  const post = !lite;
  const renderer = new THREE.WebGLRenderer({ antialias: !post && window.devicePixelRatio < 2, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, post ? 1.5 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  // filmic contrast: lights roll off into white and the dark lane stays dark
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.92;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.setClearColor(HAZE, 1);
  renderer.domElement.className = 'cw-gl';
  container.appendChild(renderer.domElement);
  const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(HAZE, 0.012);
  const camera = new THREE.PerspectiveCamera(38, 1, 0.05, 2000);
  let composer = null;
  let lensPass = null;
  let bloomPass = null;
  if (post) {
    const target = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 });
    composer = new EffectComposer(renderer, target);
    composer.addPass(new RenderPass(scene, camera));
    // Only lamps glow: lit walls stay under about 1 and the light panels, lamps and floodlights are 3 and
    // more. The glow is faint and the wide blur levels are turned down, so it hugs each lamp instead of
    // hazing the picture or dazzling.
    bloomPass = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.25, 0, 2.5);
    bloomPass.compositeMaterial.uniforms.bloomFactors.value = [1.0, 0.55, 0.2, 0.05, 0.0];
    composer.addPass(bloomPass);
    composer.addPass(new OutputPass());
    lensPass = new ShaderPass(LENS);
    composer.addPass(lensPass);
  }
  const render = () => (composer ? composer.render() : renderer.render(scene, camera));

  const toTexture = (canvas, { srgb = true, repeat = true } = {}) => {
    const tex = new THREE.CanvasTexture(canvas);
    if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
    if (repeat) tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.anisotropy = aniso;
    disposables.push(tex);
    return tex;
  };
  const ctx = { makeCanvas, toTexture, font: FONT };

  // ------------------------------------------------------------------ sky, floodlights and the garage's own lights
  const skyUniforms = {
    uZenith: { value: new THREE.Color('#020409') },
    uHorizon: { value: new THREE.Color('#0d121c') },
    uGlow: { value: new THREE.Color('#2e2c2b') },
    uTime: { value: 0 }
  };
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(900, 32, 16),
    new THREE.ShaderMaterial({ uniforms: skyUniforms, vertexShader: SKY_VERT, fragmentShader: SKY_FRAG, side: THREE.BackSide, depthWrite: false, fog: false })
  );
  sky.renderOrder = -1;
  sky.frustumCulled = false;
  scene.add(sky);

  // the floodlights over the track: cold, even light from high up, with crisp shadows on the lane
  const flood = new THREE.DirectionalLight('#dde6ff', 1.2);
  flood.castShadow = true;
  flood.shadow.mapSize.set(lite ? 1024 : 2048, lite ? 1024 : 2048);
  flood.shadow.bias = -0.0005;
  flood.shadow.normalBias = 0.03;
  flood.shadow.radius = 3;
  {
    const cam = flood.shadow.camera;
    cam.left = -24;
    cam.right = 24;
    cam.top = 24;
    cam.bottom = -24;
    cam.near = 1;
    cam.far = 120;
  }
  flood.position.copy(FLOOD_DIR).multiplyScalar(60).add(new THREE.Vector3(0, 0, 4));
  flood.target.position.set(0, 0, 4);
  scene.add(flood, flood.target);

  // the white ceiling and walls bounce the panels' light around the garage; kept low so corners and
  // the backs of things fall into shade
  const HEMI_FULL = lite ? 0.55 : 0.3;
  const hemi = new THREE.HemisphereLight('#dfe6f2', '#3c414a', HEMI_FULL);
  scene.add(hemi);

  // light panels in the white ceiling, four rows of four from the front of the garage to the back.
  // Their light comes from wide downward spots (area lights would add about 110 kB of lookup
  // tables to the download).
  const PANEL_X = [-5.2, -2.3, 2.3, 5.2];
  const PANEL_Z = [-2.8, -6.3, -9.8, -13.3];
  const rectLights = [];
  const stripLights = lite
    ? [[-3.8, -5], [3.8, -5]]
    : [[-3.8, -3.2], [3.8, -3.2], [-3.8, -8.0], [3.8, -8.0], [-2.6, -12.6], [2.6, -12.6]];
  stripLights.forEach(([x, z]) => {
    const l = new THREE.SpotLight('#f4f7ff', 0, 0, 1.25, 1, 2);
    l.position.set(x, GH - 0.15, z);
    l.target.position.set(x, 0, z);
    scene.add(l, l.target);
    rectLights.push(l);
  });
  // kept below glare: the white floor and walls stay off pure white, and the panels glow only faintly
  const RECT_FULL = lite ? 21 : 12;
  const LED_ON = 3.4; // just over the bloom threshold above
  // the light box hung low over the car: the shadow under it, and the sheen along the bodywork
  const carSpot = new THREE.SpotLight('#fff8f0', 0, 0, 1.05, 1, 2);
  carSpot.position.set(0, 2.84, CAR_Z + 0.3);
  carSpot.target.position.set(0, 0, CAR_Z);
  carSpot.castShadow = true;
  carSpot.shadow.mapSize.set(lite ? 1024 : 2048, lite ? 1024 : 2048);
  carSpot.shadow.bias = -0.0002;
  carSpot.shadow.normalBias = 0.02;
  carSpot.shadow.radius = 6;
  carSpot.shadow.camera.near = 0.5;
  carSpot.shadow.camera.far = 12;
  scene.add(carSpot, carSpot.target);
  const SPOT_FULL = 11;

  // image-based light: a real workshop, so paint and glass reflect something believable. Out in the
  // night it would light the lane and the buildings like a room, so outdoor surfaces get only a trace of it.
  let envTexture = null;
  const outdoorMats = [];
  const OUTDOOR_ENV = 0.1;
  {
    const pmrem = new THREE.PMREMGenerator(renderer);
    new HDRLoader().load(
      ASSET('autoshop_01_1k.hdr'),
      (hdr) => {
        if (disposed) {
          hdr.dispose();
          pmrem.dispose();
          return;
        }
        hdr.mapping = THREE.EquirectangularReflectionMapping;
        envTexture = pmrem.fromEquirectangular(hdr).texture;
        disposables.push(envTexture);
        scene.environment = envTexture;
        scene.environmentIntensity = 0.4;
        scene.environmentRotation.set(0, 1.2, 0);
        outdoorMats.forEach((m) => {
          m.envMap = envTexture;
          m.envMapIntensity = OUTDOOR_ENV;
          m.envMapRotation.set(0, 1.2, 0);
          m.needsUpdate = true;
        });
        hdr.dispose();
        pmrem.dispose();
        envReady = true;
      },
      undefined,
      () => {
        pmrem.dispose();
        envReady = true; // without it the garage still has its own lights
      }
    );
  }
  let envReady = false;
  let disposed = false;

  // ------------------------------------------------------------------ textures
  const noiseTex = (() => {
    const N = 256;
    const [cv, g] = makeCanvas(N, N);
    const img = g.createImageData(N, N);
    for (let k = 0; k < N * N; k++) {
      const v = 200 + rand() * 55;
      img.data[k * 4] = v;
      img.data[k * 4 + 1] = v;
      img.data[k * 4 + 2] = v;
      img.data[k * 4 + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    const tex = toTexture(cv);
    tex.repeat.set(30, 30);
    return tex;
  })();

  /** Wall of white composite panels: seams, a kick plate, a navy band with a red pinstripe. */
  const panelWall = (lenM, hM, { base = '#e7e9ec', band = true } = {}) => {
    const ppm = 64;
    const W = Math.round(lenM * ppm);
    const H = Math.round(hM * ppm);
    const [cv, g] = makeCanvas(W, H);
    g.fillStyle = base;
    g.fillRect(0, 0, W, H);
    const y = (m) => H - m * ppm;
    // a very soft gradient: brighter near the lights
    const grad = g.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, 'rgba(255,255,255,0.06)');
    grad.addColorStop(1, 'rgba(0,0,0,0.06)');
    g.fillStyle = grad;
    g.fillRect(0, 0, W, H);
    if (band) {
      g.fillStyle = NAVY;
      g.fillRect(0, y(1.15), W, 1.15 * ppm);
      g.fillStyle = RED;
      g.fillRect(0, y(1.2), W, 0.035 * ppm);
      g.fillStyle = NAVY;
      g.fillRect(0, y(4.55), W, 0.06 * ppm);
    }
    g.fillStyle = '#1b1f27';
    g.fillRect(0, y(0.16), W, 0.16 * ppm);
    for (let x = 0; x < W; x += 1.2 * ppm) {
      g.fillStyle = 'rgba(0,0,0,0.22)';
      g.fillRect(Math.round(x), 0, 2, H);
      g.fillStyle = 'rgba(255,255,255,0.25)';
      g.fillRect(Math.round(x) + 2, 0, 1, H);
    }
    g.fillStyle = 'rgba(0,0,0,0.16)';
    g.fillRect(0, y(2.4), W, 2);
    return toTexture(cv, { repeat: false });
  };

  // ------------------------------------------------------------------ materials
  const std = (color, roughness = 0.6, metalness = 0, extra = {}) =>
    new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
  const mats = {
    ceiling: std('#ffffff', 0.88),
    steel: std('#8d949c', 0.42, 0.75),
    darkSteel: std('#33383f', 0.45, 0.6),
    alu: std('#c2c7cc', 0.3, 0.85),
    black: std('#0c0d0f', 0.6),
    rubber: std('#141518', 0.9),
    cabinet: std('#2a2e35', 0.38, 0.35),
    worktop: std('#b8bdc2', 0.28, 0.8),
    red: std('#c3242c', 0.4, 0.1),
    navy: std(NAVY, 0.45, 0.15),
    yellow: std(YELLOW, 0.5),
    white: std('#eef0f3', 0.45),
    facade: std('#c8cdd2', 0.65, 0.05),
    asphalt: std('#45484c', 0.92, 0, { map: noiseTex }),
    concrete: std('#bfc2c5', 0.85, 0, { map: noiseTex }),
    line: std('#e8e8e4', 0.75),
    grass: std('#5d7045', 0.95, 0, { map: noiseTex }),
    hose: std('#1b1d21', 0.55),
    chair: std('#22252b', 0.7),
    fabric: std('#2b2f37', 0.95)
  };
  outdoorMats.push(mats.facade, mats.asphalt, mats.concrete, mats.line, mats.grass);
  const glass = new THREE.MeshPhysicalMaterial({
    color: '#dfe8ee',
    roughness: 0.04,
    metalness: 0,
    transparent: true,
    opacity: 0.16,
    depthWrite: false
  });
  const led = new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#f4f7ff', emissiveIntensity: 0 });
  const ledStatic = new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#f4f7ff', emissiveIntensity: 1.6 });
  const greenLed = std('#000', 0.3, 0, { emissive: '#4cd964', emissiveIntensity: 1.4 });
  const screenMats = []; // every lit screen, switched on after the lights during the intro

  // ------------------------------------------------------------------ static geometry, merged per material
  const buckets = new Map();
  let frame = null;
  const tmpM = new THREE.Matrix4();
  const tmpQ = new THREE.Quaternion();
  const tmpE = new THREE.Euler();
  const ONE = new THREE.Vector3(1, 1, 1);
  /** Adds a piece of fixed scenery (merged later into one mesh per material). */
  const S = (geo, mat, x = 0, y = 0, z = 0, { rx = 0, ry = 0, rz = 0, cast = true, receive = true } = {}) => {
    let g = geo.index ? geo.toNonIndexed() : geo.clone();
    tmpM.compose(tmpP.set(x, y, z), tmpQ.setFromEuler(tmpE.set(rx, ry, rz)), ONE);
    if (frame) tmpM.premultiply(frame);
    g.applyMatrix4(tmpM);
    for (const name of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(name)) g.deleteAttribute(name);
    if (!g.attributes.normal) g.computeVertexNormals();
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    g.morphAttributes = {};
    g.clearGroups();
    const key = `${mat.uuid}|${cast}|${receive}`;
    if (!buckets.has(key)) buckets.set(key, { mat, cast, receive, geos: [] });
    buckets.get(key).geos.push(g);
    geo.dispose();
  };
  const tmpP = new THREE.Vector3();
  /** Runs fn with S() placing things relative to a frame at (x, y, z) turned ry about the vertical. */
  const at = (x, y, z, ry, fn) => {
    const prev = frame;
    frame = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromAxisAngle(UP, ry), ONE);
    if (prev) frame.premultiply(prev);
    fn();
    frame = prev;
  };
  const B = (w, h, d) => new THREE.BoxGeometry(w, h, d);
  const C = (rt, rb, h, seg = 16) => new THREE.CylinderGeometry(rt, rb, h, seg);
  /** A box standing on y (bottom at y). */
  const box = (w, h, d, mat, x, y, z, opts) => S(B(w, h, d), mat, x, y + h / 2, z, opts);
  const tube = (points, r, mat, seg = 32, opts) =>
    S(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p))), seg, r, 8), mat, 0, 0, 0, opts);

  const mesh = (geo, mat, { cast = true, receive = true } = {}) => {
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = cast;
    m.receiveShadow = receive;
    return m;
  };

  // ------------------------------------------------------------------ lamps, and the beams they throw through the haze
  /** A lamp's face: a plain colour bright enough to glow. */
  const lampMat = (hex, k, extra = {}) => new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k), ...extra });
  const beamGeo = new THREE.CylinderGeometry(0.08, 1, 1, 32, 1, true).translate(0, -0.5, 0);
  disposables.push(beamGeo);
  const beamMat = (hex, level) =>
    new THREE.ShaderMaterial({
      uniforms: { uColor: { value: new THREE.Color(hex) }, uLevel: { value: level } },
      vertexShader: BEAM_VERT,
      fragmentShader: BEAM_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      fog: false
    });
  const DOWN = new THREE.Vector3(0, -1, 0);
  /** A beam from a lamp at `from` towards `to`, `radius` wide at its far end. */
  const beam = (mat, from, to, radius) => {
    const a = new THREE.Vector3(...from);
    const dir = new THREE.Vector3(...to).sub(a);
    const m = new THREE.Mesh(beamGeo, mat);
    m.position.copy(a);
    m.quaternion.setFromUnitVectors(DOWN, dir.clone().normalize());
    m.scale.set(radius, dir.length(), radius);
    m.renderOrder = 2;
    scene.add(m);
    return m;
  };

  // pick boxes: invisible, larger than the small things they stand for
  const hitMat = new THREE.MeshBasicMaterial({ visible: false });
  const hitMeshes = [];
  const addHit = (parent, id, w, h, d, x, y, z) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), hitMat);
    m.position.set(x, y, z);
    m.userData.id = id;
    parent.add(m);
    hitMeshes.push(m);
    return m;
  };

  // ------------------------------------------------------------------ hover glow on clickable things
  // A rim of the accent colour, strongest where a surface turns away from the camera
  const rimColor = new THREE.Color(ACCENT);
  const rimPatched = new WeakSet();
  const patchRim = (mat, u) => {
    if (rimPatched.has(mat) || !(mat.isMeshStandardMaterial || mat.isMeshPhysicalMaterial)) return;
    rimPatched.add(mat);
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uRim = u;
      shader.uniforms.uRimColor = { value: rimColor };
      shader.fragmentShader = `uniform float uRim;\nuniform vec3 uRimColor;\n${shader.fragmentShader}`.replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
        float rimF = pow(1.0 - abs(dot(normal, normalize(vViewPosition))), 2.5);
        totalEmissiveRadiance += uRimColor * uRim * (0.06 + rimF * 1.4);`
      );
    };
    mat.customProgramCacheKey = () => 'rim';
  };
  /** Gives every surface in a group the hover glow, copying materials shared with other things. */
  const rimGroup = (group, u) => {
    const copies = new Map();
    group.traverse((o) => {
      if (!o.isMesh || o.material === hitMat) return;
      let m = o.material;
      if (rimPatched.has(m) || Object.values(mats).includes(m) || m === glass || m === led) {
        if (!copies.has(m)) copies.set(m, m.clone());
        m = copies.get(m);
        o.material = m;
      }
      patchRim(m, u);
    });
  };

  // ------------------------------------------------------------------ the floor: epoxy that mirrors the room
  let reflector = null;
  const reflOn = { value: post ? 1 : 0 };
  {
    const loader = new THREE.TextureLoader();
    const load = (name, srgb) => {
      const tex = loader.load(ASSET(name));
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(5, 5);
      tex.anisotropy = aniso;
      if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
      disposables.push(tex);
      return tex;
    };
    // base colour: light grey paint poured for the weekend, navy borders along the walls with a red
    // pinstripe, and white lines marking the car's bay. One canvas covers the whole floor.
    const floorTex = (() => {
      const W = 2048;
      const H = Math.round((W * GD) / (GW * 2));
      const [cv, g] = makeCanvas(W, H);
      const X = (x) => ((x + GW) / (GW * 2)) * W; // metres across the garage to pixels
      const Y = (z) => (1 + z / GD) * H; // z (0 at the front, -GD at the back) to pixels
      const ppm = W / (GW * 2);
      g.fillStyle = '#9da2a9';
      g.fillRect(0, 0, W, H);
      const r2 = rng(7);
      for (let k = 0; k < 900; k++) {
        g.fillStyle = `rgba(${r2() < 0.5 ? '0,0,0' : '255,255,255'},${0.006 + r2() * 0.012})`;
        const sz = 10 + r2() * 90;
        g.beginPath();
        g.arc(r2() * W, r2() * H, sz, 0, Math.PI * 2);
        g.fill();
      }
      // navy borders along both side walls and across the back, behind the engineers' bench
      g.fillStyle = NAVY;
      g.fillRect(0, 0, X(-GW + 1.0), H);
      g.fillRect(X(GW - 1.0), 0, W - X(GW - 1.0), H);
      g.fillRect(0, 0, W, Y(-GD + 2.7));
      g.fillStyle = RED;
      g.fillRect(X(-GW + 1.04), Y(-GD + 2.74), 0.035 * ppm, H);
      g.fillRect(X(GW - 1.075), Y(-GD + 2.74), 0.035 * ppm, H);
      g.fillRect(X(-GW + 1.04), Y(-GD + 2.74), X(GW - 1.04) - X(-GW + 1.04), 0.035 * ppm);
      // the car's bay: a white outline and short marks where the wheels stop
      g.strokeStyle = 'rgba(244, 246, 248, 0.92)';
      g.lineWidth = 0.05 * ppm;
      g.strokeRect(X(-1.7), Y(CAR_Z - 3.3), X(1.7) - X(-1.7), Y(CAR_Z + 3.3) - Y(CAR_Z - 3.3));
      g.fillStyle = 'rgba(244, 246, 248, 0.92)';
      for (const s of [-1, 1]) {
        for (const wz of [AXLE_Z, -AXLE_Z]) g.fillRect(X(s * 1.2 - 0.2), Y(CAR_Z + wz) - 0.025 * ppm, 0.4 * ppm, 0.05 * ppm);
      }
      // the car number in the bay, ahead of the nose
      g.save();
      g.translate(X(0), Y(CAR_Z + 3.0));
      g.font = `italic 800 ${0.5 * ppm}px ${FONT}`;
      g.textAlign = 'center';
      g.textBaseline = 'alphabetic';
      g.fillStyle = 'rgba(24, 33, 61, 0.85)';
      g.fillText('77', 0, 0);
      g.restore();
      // a yellow and black edge where the garage meets the pit lane
      for (let x = 0; x < W; x += 0.3 * ppm) {
        g.fillStyle = (x / (0.3 * ppm)) % 2 < 1 ? '#e8b923' : '#16181c';
        g.fillRect(x, Y(-0.1), 0.3 * ppm, 0.1 * ppm);
      }
      return toTexture(cv, { repeat: false });
    })();
    const floorMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      map: floorTex,
      roughness: 0.3,
      roughnessMap: load('smooth_concrete_floor_rough_1k.jpg', false),
      normalMap: load('smooth_concrete_floor_nor_gl_1k.jpg', false),
      normalScale: new THREE.Vector2(0.22, 0.22),
      envMapIntensity: 0.35
    });
    const geo = new THREE.PlaneGeometry(GW * 2, GD);
    if (post) {
      reflector = new Reflector(geo, { textureWidth: 512, textureHeight: 512, clipBias: 0.003, multisample: 0 });
      const texMatrix = reflector.material.uniforms.textureMatrix.value;
      reflector.material.dispose();
      const reflTex = reflector.getRenderTarget().texture;
      floorMat.onBeforeCompile = (shader) => {
        shader.uniforms.uReflTex = { value: reflTex };
        shader.uniforms.uReflMatrix = { value: texMatrix };
        shader.uniforms.uReflOn = reflOn;
        shader.vertexShader = `uniform mat4 uReflMatrix;\nvarying vec4 vRefl;\n${shader.vertexShader}`.replace(
          '#include <fog_vertex>',
          '#include <fog_vertex>\n  vRefl = uReflMatrix * vec4(position, 1.0);'
        );
        shader.fragmentShader = `uniform sampler2D uReflTex;\nuniform float uReflOn;\nvarying vec4 vRefl;\n${shader.fragmentShader}`.replace(
          '#include <opaque_fragment>',
          `{
            vec3 vdir = normalize(vViewPosition);
            float ndv = clamp(dot(nonPerturbedNormal, vdir), 0.0, 1.0);
            float F = 0.04 + 0.96 * pow(1.0 - ndv, 5.0);
            vec2 ruv = vRefl.xy / vRefl.w + (normal.xy - nonPerturbedNormal.xy) * 0.05;
            float rad = roughnessFactor * roughnessFactor * 0.05 + 0.001;
            vec3 acc = texture2D(uReflTex, ruv).rgb * 0.2;
            acc += texture2D(uReflTex, ruv + vec2(0.71, 0.18) * rad).rgb * 0.1;
            acc += texture2D(uReflTex, ruv + vec2(-0.42, 0.62) * rad).rgb * 0.1;
            acc += texture2D(uReflTex, ruv + vec2(-0.66, -0.35) * rad).rgb * 0.1;
            acc += texture2D(uReflTex, ruv + vec2(0.25, -0.8) * rad).rgb * 0.1;
            acc += texture2D(uReflTex, ruv + vec2(0.95, -0.3) * rad * 1.6).rgb * 0.1;
            acc += texture2D(uReflTex, ruv + vec2(-0.2, 1.0) * rad * 1.6).rgb * 0.1;
            acc += texture2D(uReflTex, ruv + vec2(-0.9, 0.1) * rad * 1.6).rgb * 0.1;
            acc += texture2D(uReflTex, ruv + vec2(0.1, -1.0) * rad * 1.6).rgb * 0.1;
            outgoingLight = mix(outgoingLight, outgoingLight * 0.65 + acc, F * mix(1.0, 0.45, roughnessFactor) * uReflOn);
          }
          #include <opaque_fragment>`
        );
      };
      floorMat.customProgramCacheKey = () => 'garage-floor';
      reflector.material = floorMat;
      reflector.receiveShadow = true;
      reflector.rotation.x = -Math.PI / 2;
      reflector.position.set(0, 0, -GD / 2);
      scene.add(reflector);
    } else {
      const floor = mesh(geo, floorMat, { cast: false });
      floor.rotation.x = -Math.PI / 2;
      floor.position.set(0, 0, -GD / 2);
      scene.add(floor);
    }
  }

  // ------------------------------------------------------------------ the garage: walls, ceiling, lights, gantry
  let timingTex = null;
  {
    // The side walls and the ceiling stop where the front pillars and the lintel begin (FRONT_D behind the
    // opening). Running them on to the front put two faces in the same plane there, and the graphics card
    // drew one or the other from pixel to pixel: a strip that flickered as the camera moved.
    const FRONT_D = 0.45;
    const sideLen = GD - FRONT_D;
    const sideTex = panelWall(sideLen, GH);
    const sideMat = std('#ffffff', 0.42, 0, { map: sideTex });
    for (const s of [-1, 1]) {
      const wall = new THREE.Mesh(B(0.3, GH, sideLen), [sideMat, sideMat, mats.white, mats.white, mats.white, mats.white]);
      wall.position.set(s * (GW + 0.15), GH / 2, -GD + sideLen / 2);
      wall.castShadow = true;
      wall.receiveShadow = true;
      scene.add(wall);
    }
    // back wall: navy panels behind the data wall
    const backTex = (() => {
      const ppm = 64;
      const W = GW * 2 * ppm;
      const H = GH * ppm;
      const [cv, g] = makeCanvas(W, H);
      g.fillStyle = '#161d33';
      g.fillRect(0, 0, W, H);
      for (let x = 0; x < W; x += 1.5 * ppm) {
        g.fillStyle = 'rgba(0,0,0,0.35)';
        g.fillRect(x, 0, 2, H);
        g.fillStyle = 'rgba(255,255,255,0.05)';
        g.fillRect(x + 2, 0, 1, H);
      }
      g.fillStyle = RED;
      g.fillRect(0, H - 1.25 * ppm, W, 0.05 * ppm);
      g.fillStyle = '#23272e';
      g.fillRect(0, H - 0.22 * ppm, W, 0.22 * ppm);
      // the team's name at either side of the screens, the race number faint behind it
      g.font = `italic 800 ${2.6 * ppm}px ${FONT}`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = 'rgba(255,255,255,0.045)';
      g.fillText('77', W * 0.13, H * 0.36);
      g.fillText('77', W * 0.87, H * 0.36);
      for (const x of [W * 0.13, W * 0.87]) {
        drawTeamName(g, x, H * 0.45, 0.42 * ppm, RED, FONT, { sub: 'RACING', subColor: '#e9ecf2' });
      }
      return toTexture(cv, { repeat: false });
    })();
    const back = mesh(B(GW * 2 + 0.6, GH, 0.3), std('#ffffff', 0.45, 0.05, { map: backTex }));
    back.position.set(0, GH / 2, -GD - 0.15);
    scene.add(back);

    // ceiling with a grille texture
    const ceilTex = (() => {
      const [cv, g] = makeCanvas(256, 256);
      g.fillStyle = '#e9ecef';
      g.fillRect(0, 0, 256, 256);
      g.strokeStyle = '#c3c8ce';
      g.lineWidth = 2;
      for (let k = 0; k <= 256; k += 64) {
        g.beginPath();
        g.moveTo(k, 0);
        g.lineTo(k, 256);
        g.moveTo(0, k);
        g.lineTo(256, k);
        g.stroke();
      }
      const tex = toTexture(cv);
      tex.repeat.set(GW * 2 / 2.4, GD / 2.4);
      return tex;
    })();
    mats.ceiling.map = ceilTex;
    S(B(GW * 2 + 0.6, 0.3, sideLen), mats.ceiling, 0, GH + 0.15, -GD + sideLen / 2, { cast: true });

    // frames of the ceiling light panels (the diffusers themselves light up in rows during the intro)
    PANEL_X.forEach((x) => PANEL_Z.forEach((z) => box(2.7, 0.05, 1.1, mats.alu, x, GH - 0.05, z, { cast: false })));

    // front: pillars, the lintel and the rolled-up shutter (their back faces are FRONT_D behind the opening)
    for (const s of [-1, 1]) box(0.7, GH + 0.6, 0.7, mats.facade, s * (GW + 0.35), 0, 0.35 - FRONT_D);
    box(GW * 2 + 1.4, 0.8, 0.7, mats.facade, 0, GH, -0.1);
    S(C(0.26, 0.26, GW * 2, 24), mats.darkSteel, 0, GH - 0.22, -0.55, { rz: Math.PI / 2 });
    for (const s of [-1, 1]) box(0.06, 0.02, 0.06, mats.yellow, s * (GW - 0.1), 0, -0.2); // door guide stops
    // threshold strip between the garage floor and the pit lane
    box(GW * 2, 0.012, 0.18, mats.alu, 0, 0, -0.02, { cast: false });

    // the light box hung low over the car: white housing on four drop rods, navy band with a red
    // pinstripe, and coiled air lines hanging down to each wheel
    {
      const LB_Y = 2.85;
      const z0 = CAR_Z - 2.7;
      const z1 = CAR_Z + 2.9;
      box(1.6, 0.36, z1 - z0, mats.white, 0, LB_Y, (z0 + z1) / 2);
      for (const s of [-1, 1]) {
        box(0.012, 0.12, z1 - z0, mats.navy, s * 0.806, LB_Y + 0.12, (z0 + z1) / 2, { cast: false });
        box(0.012, 0.02, z1 - z0, mats.red, s * 0.806, LB_Y + 0.08, (z0 + z1) / 2, { cast: false });
        for (const z of [z0 + 0.3, z1 - 0.3]) S(C(0.018, 0.018, GH - LB_Y - 0.36, 8), mats.steel, s * 0.6, (GH + LB_Y + 0.36) / 2, z);
      }
      // the team's name on the navy band along both sides, and across the end facing the pit lane
      const sign = (w, h, draw) => {
        const [cv, g] = makeCanvas(Math.round(w * 640), Math.round(h * 640));
        draw(g, cv.width, cv.height);
        const tex = toTexture(cv, { repeat: false });
        return new THREE.MeshStandardMaterial({ map: tex, roughness: 0.55, transparent: true, depthWrite: false });
      };
      const bandName = sign(1.5, 0.1, (g, w, h) => drawTeamName(g, w / 2, h / 2, h * 0.78, '#ffffff', FONT, { text: TEAM_FULL }));
      for (const s of [-1, 1]) {
        for (const z of [CAR_Z - 1.2, CAR_Z + 1.4]) {
          const m = mesh(new THREE.PlaneGeometry(1.5, 0.1), bandName, { cast: false, receive: false });
          m.position.set(s * 0.814, LB_Y + 0.18, z);
          m.rotation.y = (s * Math.PI) / 2;
          scene.add(m);
        }
      }
      const endName = sign(1.6, 0.36, (g, w, h) => {
        g.fillStyle = NAVY;
        g.fillRect(0, 0, w, h);
        g.fillStyle = RED;
        g.fillRect(0, h * 0.72, w, h * 0.045);
        drawTeamName(g, w / 2, h * 0.4, h * 0.34, '#ffffff', FONT, { text: TEAM_FULL });
      });
      endName.transparent = false;
      endName.depthWrite = true;
      const endPlate = mesh(new THREE.PlaneGeometry(1.6, 0.36), endName, { cast: false, receive: false });
      endPlate.position.set(0, LB_Y + 0.18, z1 + 0.004);
      scene.add(endPlate);
      // coiled air lines: a helix from the box down towards each wheel, with the gun coupling at the end
      for (const [x, z] of [[-0.66, CAR_Z + AXLE_Z], [0.66, CAR_Z + AXLE_Z], [-0.66, CAR_Z - AXLE_Z], [0.66, CAR_Z - AXLE_Z]]) {
        const pts = [];
        const turns = 15;
        for (let k = 0; k <= turns * 10; k++) {
          const a = (k / 10) * Math.PI * 2;
          pts.push([x + Math.cos(a) * 0.045, LB_Y - 0.02 - (k / (turns * 10)) * 0.75, z + Math.sin(a) * 0.045]);
        }
        tube(pts, 0.007, mats.hose, turns * 14, { cast: false });
        S(C(0.012, 0.012, 0.2, 6), mats.hose, x, LB_Y - 0.88, z);
        box(0.05, 0.06, 0.05, mats.yellow, x, LB_Y - 1.04, z);
      }
    }
    // timing monitors hanging at the front of the gantry, facing the pit lane
    timingTex = (() => {
      const [cv, g] = makeCanvas(512, 288);
      g.fillStyle = '#05070b';
      g.fillRect(0, 0, 512, 288);
      g.fillStyle = '#9fb0c8';
      g.font = `600 22px ${FONT}`;
      g.fillText('LIVE TIMING · #77', 22, 40);
      g.fillStyle = '#2b3446';
      g.fillRect(22, 54, 468, 2);
      const rows = [
        ['S1', '24.812', '#b04bff'],
        ['S2', '28.193', '#4cd964'],
        ['S3', '40.336', '#f2c230'],
        ['LAP', '1:33.341', '#ffffff']
      ];
      rows.forEach(([k, v, c], i) => {
        g.fillStyle = '#6f7d93';
        g.font = `600 30px ${FONT}`;
        g.fillText(k, 22, 104 + i * 52);
        g.fillStyle = c;
        g.font = `700 34px ${FONT}`;
        g.textAlign = 'right';
        g.fillText(v, 490, 104 + i * 52);
        g.textAlign = 'left';
      });
      return toTexture(cv, { repeat: false });
    })();
    const timingMat = new THREE.MeshStandardMaterial({ color: '#000', emissive: '#ffffff', emissiveMap: timingTex, emissiveIntensity: 0, roughness: 0.2 });
    screenMats.push({ mat: timingMat, level: 0.9 });
    for (const x of [-0.75, 0.75]) {
      box(0.86, 0.5, 0.06, mats.black, x, GH - 1.65, -0.9);
      const m = mesh(new THREE.PlaneGeometry(0.8, 0.45), timingMat, { cast: false });
      m.position.set(x, GH - 1.4, -0.865);
      scene.add(m);
      S(C(0.012, 0.012, 0.5, 6), mats.steel, x, GH - 0.9, -0.9);
    }
  }

  // ceiling light panels in four rows (row 0 at the back), and the light box's underside over the car;
  // they flicker on from the back of the garage to the front during the intro
  const ledRows = [0, 1, 2, 3].map(() => led.clone());
  ledRows.forEach((m) => disposables.push(m));
  PANEL_Z.forEach((z, k) => {
    const r = 3 - k;
    PANEL_X.forEach((x) => {
      const m = mesh(B(2.6, 0.02, 1.0), ledRows[r], { cast: false, receive: false });
      m.position.set(x, GH - 0.085, z);
      scene.add(m);
    });
  });
  // the light box hangs at eye height, so its underside glows less than the panels up in the ceiling
  // (it would otherwise haze over the data wall behind it); it comes on with row 2
  const boxLed = led.clone();
  boxLed.emissive.multiplyScalar(0.55);
  disposables.push(boxLed);
  {
    const m = mesh(B(1.44, 0.02, 5.4), boxLed, { cast: false, receive: false });
    m.position.set(0, 2.845, CAR_Z + 0.1);
    scene.add(m);
  }
  // faint shafts of light under the panels: the garage air is never quite clear (they come up with the lights)
  const PANEL_BEAM = 0.008;
  const panelBeams = beamMat('#eef3ff', 0);
  disposables.push(panelBeams);
  PANEL_Z.forEach((z) => PANEL_X.forEach((x) => beam(panelBeams, [x, GH - 0.1, z], [x, 0, z], 1.5)));

  // ------------------------------------------------------------------ outside: pit lane, pit wall, main straight, grandstand
  {
    S(new THREE.PlaneGeometry(200, 16).rotateX(-Math.PI / 2), mats.asphalt, 0, -0.02, 6.5, { cast: false });
    S(new THREE.PlaneGeometry(200, 15).rotateX(-Math.PI / 2), mats.asphalt, 0, -0.03, 22.5, { cast: false });
    S(new THREE.PlaneGeometry(200, 40).rotateX(-Math.PI / 2), mats.grass, 0, -0.05, 50, { cast: false });
    // the strip between this garage and the next ones, under the canopy
    S(new THREE.PlaneGeometry(200, 1.2).rotateX(-Math.PI / 2), mats.concrete, 0, -0.015, -0.2, { cast: false });
    const line = (w, d, x, z) => S(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), mats.line, x, -0.008, z, { cast: false });
    line(200, 0.15, 0, 0.8); // garage line
    line(200, 0.15, 0, 7.2); // working lane / fast lane
    line(200, 0.2, 0, 15.6); // track edge
    line(200, 0.2, 0, 29.2);
    // this team's pit box: the outline, the four wheel marks and the jack marks
    const boxMat = std('#3b4256', 0.85);
    outdoorMats.push(boxMat);
    S(new THREE.PlaneGeometry(5.6, 5.4).rotateX(-Math.PI / 2), boxMat, 0, -0.012, 4.0, { cast: false });
    for (const [x, z] of [[-0.8, 5.8], [0.8, 5.8], [-0.77, 2.2], [0.77, 2.2]]) {
      line(0.6, 0.08, x * 1.35, z);
      line(0.08, 0.5, x * 1.35, z);
    }
    line(0.5, 0.08, 0, 7.0);
    line(0.5, 0.08, 0, 1.2);
    // pit wall with its debris fence
    box(200, 1.1, 0.5, mats.concrete, 0, 0, 14.0);
    const fenceTex = (() => {
      const [cv, g] = makeCanvas(64, 64);
      g.clearRect(0, 0, 64, 64);
      g.strokeStyle = 'rgba(70,74,80,0.9)';
      g.lineWidth = 2;
      for (let k = -64; k < 128; k += 16) {
        g.beginPath();
        g.moveTo(k, 0);
        g.lineTo(k + 64, 64);
        g.moveTo(k + 64, 0);
        g.lineTo(k, 64);
        g.stroke();
      }
      const tex = toTexture(cv);
      tex.repeat.set(120, 2);
      return tex;
    })();
    const fenceMat = new THREE.MeshStandardMaterial({ map: fenceTex, transparent: true, alphaTest: 0.3, side: THREE.DoubleSide, roughness: 0.6, metalness: 0.5 });
    outdoorMats.push(fenceMat);
    const fence = mesh(new THREE.PlaneGeometry(200, 3.2), fenceMat, { cast: true });
    fence.position.set(0, 2.7, 14.0);
    scene.add(fence);
    for (let x = -100; x <= 100; x += 3) box(0.08, 3.4, 0.08, mats.steel, x, 1.1, 14.0, { cast: false });

    // the main grandstand across the straight: tiers of coloured seats under a roof
    const seatTex = (() => {
      const [cv, g] = makeCanvas(1024, 512);
      g.fillStyle = '#5b6069';
      g.fillRect(0, 0, 1024, 512);
      const r2 = rng(19);
      const cols = ['#c9ced6', '#2f5fa8', '#f2c230', '#b23a3a', '#e7e9ec'];
      for (let row = 0; row < 64; row++) {
        const y = row * 8;
        for (let x = 0; x < 1024; x += 96) {
          g.fillStyle = cols[Math.floor(((x / 96) * 3 + Math.floor(row / 16)) % cols.length)];
          g.fillRect(x + 2, y + 2, 92, 4);
        }
        if (r2() < 0.25) {
          g.fillStyle = '#3a3f47';
          g.fillRect(Math.floor(r2() * 10) * 96, y, 4, 8);
        }
      }
      for (let x = 0; x < 1024; x += 192) {
        g.fillStyle = '#4a4f58';
        g.fillRect(x, 0, 6, 512); // aisles
      }
      const tex = toTexture(cv);
      tex.repeat.set(3, 1);
      return tex;
    })();
    // (darkened: at night the stand only gets what the floodlights spill on it)
    const standMat = std('#6a6f77', 0.9, 0, { map: seatTex });
    outdoorMats.push(standMat);
    const stand = mesh(new THREE.PlaneGeometry(240, 40), standMat, { cast: false });
    // facing the pits, rising away from them at about 35°
    stand.position.set(0, 14.5, 52);
    stand.rotation.x = -2.18;
    scene.add(stand);
    box(240, 3.2, 1.2, mats.facade, 0, 0, 36.6);
    box(240, 1.2, 26, mats.facade, 0, 30, 52);
    box(240, 2.2, 0.6, std(NAVY, 0.5), 0, 28.8, 39.2);
    for (let x = -110; x <= 110; x += 22) box(0.8, 28.8, 0.8, mats.facade, x, 0, 62);
    // a line of lights under the grandstand roof
    box(240, 0.2, 0.12, lampMat('#e9efff', 6), 0, 28.6, 38.85, { cast: false, receive: false });

    // floodlight pylons between the track and the grandstand, each a bank of lamps aimed at the lane
    const bankTex = (() => {
      const [cv, g] = makeCanvas(256, 128);
      g.fillStyle = '#000';
      g.fillRect(0, 0, 256, 128);
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 6; c++) {
          const grad = g.createRadialGradient(22 + c * 42, 22 + r * 42, 2, 22 + c * 42, 22 + r * 42, 17);
          grad.addColorStop(0, '#ffffff');
          grad.addColorStop(0.7, '#dfe6f5');
          grad.addColorStop(1, 'rgba(0,0,0,0)');
          g.fillStyle = grad;
          g.fillRect(c * 42 + 2, r * 42 + 2, 40, 40);
        }
      }
      return toTexture(cv, { repeat: false });
    })();
    const bankMat = lampMat('#ffffff', 9, { map: bankTex });
    const floodBeams = beamMat('#dfe7ff', 0.05);
    disposables.push(floodBeams);
    for (const x of [-75, -45, -15, 15, 45, 75]) {
      S(C(0.2, 0.32, 20.4, 10), mats.darkSteel, x, 10.2, 32.5);
      const head = mesh(new THREE.PlaneGeometry(4.4, 2.2), bankMat, { cast: false, receive: false });
      head.position.set(x, 21, 32.3);
      head.lookAt(x * 0.92, 0, 9);
      scene.add(head);
      const back = mesh(B(4.6, 2.4, 0.3), mats.darkSteel, { cast: false, receive: false });
      back.position.copy(head.position);
      back.quaternion.copy(head.quaternion);
      back.translateZ(-0.17);
      scene.add(back);
      beam(floodBeams, [x, 21, 32.3], [x * 0.92, 0, 9], 7);
    }
  }

  // ------------------------------------------------------------------ pit building around this garage
  {
    // upper floors with a glass band, and the canopy over the garage fronts. Behind the glass, the
    // hospitality suites are lit, some more than others, one window per 3.2 m bay.
    box(200, 7.4, 1.0, mats.facade, 0, GH + 0.8, -0.3);
    const windowTex = (() => {
      const BAYS = 20;
      const [cv, g] = makeCanvas(1024, 128);
      const r2 = rng(31);
      const bw = 1024 / BAYS;
      g.fillStyle = '#000';
      g.fillRect(0, 0, 1024, 128);
      for (let k = 0; k < BAYS; k++) {
        if (r2() < 0.3) continue; // an empty suite, lights off
        const x = k * bw;
        const tone = r2() < 0.6 ? '255, 226, 186' : '222, 232, 255';
        const level = 0.45 + r2() * 0.55;
        // a room lit from its ceiling: a bright line of lights at the top, falling off towards the floor
        const grad = g.createLinearGradient(0, 0, 0, 128);
        grad.addColorStop(0, `rgba(${tone}, ${0.55 * level})`);
        grad.addColorStop(0.5, `rgba(${tone}, ${0.22 * level})`);
        grad.addColorStop(1, `rgba(${tone}, ${0.1 * level})`);
        g.fillStyle = grad;
        g.fillRect(x + 2, 0, bw - 4, 128);
        g.fillStyle = `rgba(${tone}, ${level})`;
        g.fillRect(x + 6, 6, bw - 12, 3);
        // tables and chairs against the glass, dark against the light behind them
        g.fillStyle = 'rgba(0, 0, 0, 0.7)';
        g.fillRect(x + 4 + r2() * 10, 92, 18 + r2() * 10, 36);
        if (r2() < 0.5) g.fillRect(x + 28 + r2() * 8, 100, 10, 28);
        // blinds part-way down in some of them
        if (r2() < 0.35) {
          g.fillStyle = 'rgba(0, 0, 0, 0.6)';
          const down = 30 + r2() * 50;
          for (let y = 0; y < down; y += 5) g.fillRect(x, y, bw, 3);
        }
      }
      const tex = toTexture(cv);
      tex.repeat.set(200 / (BAYS * 3.2), 1);
      return tex;
    })();
    const windowMat = std('#0f141b', 0.08, 0.6, { emissive: '#ffffff', emissiveMap: windowTex, emissiveIntensity: 1.1 });
    outdoorMats.push(windowMat);
    S(B(200, 2.6, 0.06), windowMat, 0, GH + 3.3, 0.22, { cast: false });
    for (let x = -100; x <= 100; x += 3.2) box(0.12, 2.8, 0.14, mats.alu, x, GH + 2.0, 0.24, { cast: false });
    box(200, 0.35, 4.2, mats.facade, 0, GH + 1.35, 1.9);
    box(200, 0.45, 0.12, std(NAVY, 0.5), 0, GH + 1.25, 4.0);
    // neighbouring garages: openings with the shutters half down, and lit inside (they are working late too)
    const SPAN = GW * 2 + 1.4;
    const nBack = std('#2c3038', 0.7, 0, { emissive: '#b4bfd0', emissiveIntensity: 0.1 });
    const nSide = std('#3a3f47', 0.7, 0, { emissive: '#b4bfd0', emissiveIntensity: 0.12 });
    const nFloor = std('#4c5157', 0.35, 0, { emissive: '#cdd5e0', emissiveIntensity: 0.2 });
    const nCeil = (() => {
      const [cv, g] = makeCanvas(256, 160);
      g.fillStyle = '#000';
      g.fillRect(0, 0, 256, 160);
      g.fillStyle = '#fff';
      for (let c = 0; c < 4; c++) for (let r = 0; r < 3; r++) g.fillRect(12 + c * 62, 14 + r * 50, 46, 24);
      return std('#d8dce0', 0.85, 0, { emissive: '#f4f7ff', emissiveMap: toTexture(cv, { repeat: false }), emissiveIntensity: 5 });
    })();
    // lamps under the canopy in front of every garage, each throwing a cone of light onto the lane
    const canopyLamp = lampMat('#fff1de', 7);
    const canopyBeams = beamMat('#fff0dc', 0.05);
    disposables.push(canopyBeams);
    for (let k = -3; k <= 3; k++) {
      for (const s of [-1, 1]) {
        const x = k * SPAN + s * 3.6;
        box(1.1, 0.04, 0.32, canopyLamp, x, GH + 1.31, 2.6, { cast: false, receive: false });
        beam(canopyBeams, [x, GH + 1.3, 2.6], [x + s * 0.4, 0, 3.6], 1.7);
      }
    }
    // the canopy lamps over this team's pit box light the lane for real
    const laneLamp = new THREE.SpotLight('#fff1de', 70, 0, 1.0, 0.85, 2);
    laneLamp.position.set(0, GH + 1.25, 2.6);
    laneLamp.target.position.set(0, 0, 4.4);
    scene.add(laneLamp, laneLamp.target);
    const doorTex = (() => {
      const [cv, g] = makeCanvas(64, 64);
      g.fillStyle = '#9aa0a8';
      g.fillRect(0, 0, 64, 64);
      g.fillStyle = 'rgba(0,0,0,0.25)';
      for (let y = 0; y < 64; y += 8) g.fillRect(0, y, 64, 2);
      const tex = toTexture(cv);
      tex.repeat.set(6, 4);
      return tex;
    })();
    const nDoor = std('#ffffff', 0.5, 0.4, { map: doorTex });
    outdoorMats.push(nDoor);
    for (const k of [-3, -2, -1, 1, 2, 3]) {
      const cx = k * SPAN;
      // the pillar between two garages; next to this garage, only the half its own pillar does not cover
      // (two pillars filling the same space would flicker the same way)
      const pw = Math.abs(k) === 1 ? 0.7 : 1.4;
      const side = k < 0 ? 1 : -1;
      box(pw, GH + 0.6, 0.7, mats.facade, cx + side * (GW + 0.7) - side * (1.4 - pw) / 2, 0, -0.1);
      box(GW * 2, GH, 0.3, nBack, cx, 0, -9.5);
      for (const s of [-1, 1]) box(0.3, GH, 9.5, nSide, cx + s * GW, 0, -4.75);
      S(new THREE.PlaneGeometry(GW * 2, 9.5).rotateX(-Math.PI / 2), nFloor, cx, 0.0, -4.75, { cast: false });
      box(GW * 2, 0.2, 9.5, nCeil, cx, GH, -4.75);
      const shut = 1.8 + (((k * 7 + 30) % 4) * 0.5);
      S(B(GW * 2, GH - shut, 0.06), nDoor, cx, shut + (GH - shut) / 2, -0.45);
    }
  }

  // ------------------------------------------------------------------ fixed props inside
  {
    // front jack lying ahead of the car, rear jack behind it
    at(0, 0, -2.2, 0, () => {
      box(0.7, 0.08, 0.16, mats.red, 0, 0.05, 0);
      S(C(0.022, 0.022, 1.6, 10), mats.alu, 0, 0.16, 0.85, { rx: Math.PI / 2 - 0.1 });
      for (const s of [-1, 1]) S(C(0.07, 0.07, 0.05, 14), mats.rubber, s * 0.32, 0.07, 0.05, { rz: Math.PI / 2 });
    });
    at(0, 0, CAR_Z - 3.6, Math.PI, () => {
      box(0.5, 0.1, 0.2, mats.red, 0, 0.05, 0);
      S(C(0.022, 0.022, 1.2, 10), mats.alu, 0, 0.2, 0.62, { rx: Math.PI / 2 - 0.25 });
      for (const s of [-1, 1]) S(C(0.06, 0.06, 0.05, 14), mats.rubber, s * 0.22, 0.06, 0.05, { rz: Math.PI / 2 });
    });
    // tool cabinets along the left wall, worktops on top
    for (let k = 0; k < 4; k++) {
      at(-GW + 0.36, 0, -2.6 - k * 1.3, Math.PI / 2, () => {
        box(1.22, 0.92, 0.62, mats.cabinet, 0, 0.08, 0);
        box(1.26, 0.04, 0.66, mats.worktop, 0, 1.0, 0);
        for (let d = 0; d < 5; d++) {
          box(1.14, 0.012, 0.01, mats.black, 0, 0.22 + d * 0.16, 0.315, { cast: false });
          box(0.5, 0.025, 0.03, mats.red, 0, 0.27 + d * 0.16, 0.33, { cast: false });
        }
        for (const s of [-1, 1]) for (const f of [-1, 1]) S(C(0.04, 0.04, 0.035, 10), mats.rubber, s * 0.5, 0.04, f * 0.22, { rx: Math.PI / 2 });
      });
    }
    // laptop and a small toolbox on the cabinets
    box(0.34, 0.015, 0.24, mats.darkSteel, -GW + 0.45, 1.04, -3.4);
    box(0.34, 0.22, 0.01, mats.darkSteel, -GW + 0.33, 1.05, -3.4, { ry: Math.PI / 2 - 0.3 });
    box(0.45, 0.18, 0.25, mats.red, -GW + 0.4, 1.04, -7.3);

    // tyre sets in their warmers, stacked four high on trolleys along the right wall
    const r3 = rng(33);
    const softMat = warmerMaterial(ctx, '#e8453c');
    const medMat = warmerMaterial(ctx, YELLOW);
    const hardMat = warmerMaterial(ctx, '#f2f2f2');
    const stacks = [
      [-2.6, softMat],
      [-3.55, softMat],
      [-4.5, medMat],
      [-5.45, medMat],
      [-6.4, hardMat],
      [-8.6, medMat]
    ];
    stacks.forEach(([z, mat]) => {
      const x = GW - 0.6;
      box(0.86, 0.06, 0.86, mats.darkSteel, x, 0.06, z);
      for (const s of [-1, 1]) for (const f of [-1, 1]) S(C(0.035, 0.035, 0.03, 10), mats.rubber, x + s * 0.36, 0.035, z + f * 0.36, { rx: Math.PI / 2 });
      let yb = 0.12;
      for (let k = 0; k < 4; k++) {
        const w = k < 2 ? 0.4 : 0.3;
        const th = w + 0.026;
        const y = yb + th / 2;
        yb += th + 0.004;
        S(warmerGeometry(w, 40), mat, x, y, z, { rz: Math.PI / 2, ry: r3() * Math.PI });
        S(new THREE.CircleGeometry(0.24, 28), mats.black, x, y + th / 2 - 0.004, z, { rx: -Math.PI / 2 });
      }
    });
    // controller rack for the stacked warmers
    box(0.5, 1.4, 0.4, mats.cabinet, GW - 0.35, 0, -7.6);
    for (let k = 0; k < 6; k++) box(0.02, 0.04, 0.12, greenLed, GW - 0.6, 0.3 + k * 0.18, -7.6, { cast: false });

    // engineers' bench along the back wall, facing the data wall, with their chairs
    const benchScreen = new THREE.MeshStandardMaterial({ color: '#000', emissive: '#ffffff', emissiveMap: timingTex, emissiveIntensity: 0, roughness: 0.25 });
    screenMats.push({ mat: benchScreen, level: 0.7 });
    // monitors above the worktops on both walls, and the driver's monitor under the light box
    const monitor = (x, y, z, ry, w = 0.9, h = 0.52) =>
      at(x, y, z, ry, () => {
        box(w + 0.04, h + 0.04, 0.05, mats.black, 0, -(h + 0.04) / 2, 0);
        S(new THREE.PlaneGeometry(w, h), benchScreen, 0, 0, 0.027, { cast: false });
      });
    for (const z of [-3.25, -5.85]) monitor(-GW + 0.04, 1.85, z, Math.PI / 2);
    for (const z of [-3.1, -5.0]) monitor(GW - 0.04, 2.35, z, -Math.PI / 2);
    monitor(0, 2.55, CAR_Z + 2.86, Math.PI, 0.62, 0.36);
    S(C(0.012, 0.012, 0.12, 6), mats.steel, 0, 2.79, CAR_Z + 2.86);
    box(7.4, 0.04, 0.9, mats.worktop, 0, 0.74, -GD + 1.05);
    for (const x of [-3.6, -1.2, 1.2, 3.6]) box(0.06, 0.74, 0.8, mats.darkSteel, x, 0, -GD + 1.05);
    for (let k = 0; k < 6; k++) {
      const x = -3.0 + k * 1.2;
      box(0.56, 0.34, 0.03, mats.black, x, 0.9, -GD + 0.75, { rx: 0.08 });
      S(new THREE.PlaneGeometry(0.52, 0.3), benchScreen, x, 1.07, -GD + 0.768, { rx: 0.08, cast: false });
      box(0.1, 0.16, 0.1, mats.darkSteel, x, 0.76, -GD + 0.72);
      box(0.42, 0.015, 0.14, mats.darkSteel, x, 0.76, -GD + 1.25);
      // chair
      at(x, 0, -GD + 1.95, Math.PI + (k % 2 ? 0.12 : -0.1), () => {
        box(0.46, 0.07, 0.44, mats.chair, 0, 0.46, 0);
        box(0.44, 0.52, 0.06, mats.chair, 0, 0.56, -0.22, { rx: -0.12 });
        S(C(0.025, 0.025, 0.38, 8), mats.steel, 0, 0.27, 0);
        for (let a = 0; a < 5; a++) {
          const ang = (a / 5) * Math.PI * 2;
          S(B(0.3, 0.03, 0.04), mats.black, Math.cos(ang) * 0.15, 0.06, Math.sin(ang) * 0.15, { ry: -ang });
        }
      });
    }

    // data wall frame (the screens themselves are clickable, below)
    box(5.6, 0.06, 0.1, mats.black, 0, 1.72, -GD + 0.08);
    box(5.6, 0.06, 0.1, mats.black, 0, 3.86, -GD + 0.08);
    for (const x of [-2.8, 2.8]) box(0.08, 2.2, 0.1, mats.black, x, 1.72, -GD + 0.08);
    box(5.4, 0.02, 0.04, ledStatic, 0, 1.69, -GD + 0.14, { cast: false });

    // fire extinguisher and a wheel gun by the front pillar
    S(C(0.09, 0.09, 0.62, 16), mats.red, -GW + 0.35, 0.31, -0.75);
    S(C(0.04, 0.05, 0.1, 10), mats.black, -GW + 0.35, 0.67, -0.75);
    box(0.32, 0.16, 0.24, std('#5a1a1e', 0.5), -GW + 0.35, 0.9, -0.75);
    at(GW - 1.4, 0, -1.2, 0.6, () => {
      box(0.18, 0.14, 0.32, mats.darkSteel, 0, 0.02, 0);
      S(C(0.05, 0.05, 0.14, 12), mats.yellow, 0, 0.09, 0.22, { rx: Math.PI / 2 });
      box(0.04, 0.16, 0.05, mats.black, 0, 0.02, -0.08);
    });
    tube(
      [
        [GW - 1.45, 0.05, -1.45],
        [GW - 1.9, 0.02, -2.0],
        [GW - 1.5, 0.02, -2.8],
        [GW - 0.9, 0.02, -2.7],
        [GW - 0.4, 0.4, -2.3],
        [GW - 0.32, 1.6, -2.2]
      ],
      0.016,
      mats.hose,
      28,
      { cast: false }
    );
    // cable protectors across the floor
    box(0.32, 0.03, 4.6, mats.black, -3.4, 0, -9.8, { cast: false });
    box(5.2, 0.03, 0.3, mats.black, -2.3, 0, -12.2, { cast: false });
  }

  // ------------------------------------------------------------------ clickable things
  /** id -> { group, anchor, pose, rim, hover, sel, s, h, update } */
  const stations = new Map();
  const addStation = (id, group, { anchor, pose, update = null }) => {
    const rim = { value: 0 };
    rimGroup(group, rim);
    const st = { id, group, anchor, pose, rim, hover: false, sel: false, s: 0, h: 0, update };
    stations.set(id, st);
    return st;
  };
  const pose = (px, py, pz, tx, ty, tz) => ({ pos: new THREE.Vector3(px, py, pz), target: new THREE.Vector3(tx, ty, tz) });

  // --- car #77 on its wheels
  // the livery is painted once; again after the web font arrives only if it was not there yet
  const carFontReady = document.fonts?.check?.(`italic 800 40px ${FONT}`) ?? true;
  const { car, body: carBody, rainLight, exhaust, wheelScreen, repaint: repaintCar } = buildCar({ ...ctx, lite });
  car.position.set(0, 0, CAR_Z);
  scene.add(car);
  {
    // soft contact shadow so the car sits in the room
    const [cv, g] = makeCanvas(64, 128);
    const grad = g.createRadialGradient(32, 64, 4, 32, 64, 64);
    grad.addColorStop(0, 'rgba(0,0,0,0.55)');
    grad.addColorStop(0.6, 'rgba(0,0,0,0.25)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 64, 128);
    const blobMat = new THREE.MeshBasicMaterial({ map: toTexture(cv, { repeat: false }), transparent: true, depthWrite: false });
    blobMat.polygonOffset = true;
    blobMat.polygonOffsetFactor = -4;
    blobMat.polygonOffsetUnits = -8;
    const blob = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 6.3).rotateX(-Math.PI / 2), blobMat);
    blob.position.set(0, 0.002, CAR_Z + 0.05);
    blob.renderOrder = 1;
    scene.add(blob);
  }
  addHit(car, 'car', 2.1, 1.1, 5.8, 0, 0.55, 0.2);
  addStation('car', car, {
    anchor: new THREE.Vector3(0, 1.35, CAR_Z + 0.4),
    pose: pose(3.6, 1.35, CAR_Z + 3.2, 0, 0.5, CAR_Z)
  });

  // --- data wall: one screen per project, each playing a small animation of what the project does
  // (projectScreens.js); the wall itself is the 'projects' station, and every screen can be dived into
  const projectScreens = [];
  const SCREEN_W = 1.62;
  const SCREEN_H = 0.91;
  // Sending a screen's picture to the graphics card costs time in proportion to its pixels, so the screens
  // are only as sharp as they look from the wall. Kept in main memory ('willReadFrequently'), the browser
  // copies the picture straight up instead of first reading it back from the graphics card: half the cost.
  const SCREEN_PX = lite ? [640, 360] : [768, 432];
  const SCREEN_CANVAS = { willReadFrequently: true };
  const WALL = { z: -GD + 0.12, cy: 2.79, w: 5.8, h: 2.3 };
  const screenOpts = (e) => ({ lang: language, font: FONT, index: e.index, total: projects.length });
  {
    const group = new THREE.Group();
    scene.add(group);
    projects.forEach((p, i) => {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const x = (col - 1) * 1.78;
      const y = 3.3 - row * 1.03;
      const z = WALL.z;
      const g = new THREE.Group();
      g.position.set(x, y, z);
      group.add(g);
      const bezelMat = std('#0b0c0e', 0.35, 0.3);
      g.add(mesh(B(SCREEN_W + 0.04, SCREEN_H + 0.04, 0.05), bezelMat));
      const [cv, ctx2] = makeCanvas(SCREEN_PX[0], SCREEN_PX[1], SCREEN_CANVAS);
      const tex = toTexture(cv, { repeat: false });
      const screenMat = new THREE.MeshPhysicalMaterial({
        color: '#050608',
        roughness: 0.14,
        metalness: 0,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
        emissive: '#ffffff',
        emissiveMap: tex,
        emissiveIntensity: 0
      });
      const screen = mesh(new THREE.PlaneGeometry(SCREEN_W, SCREEN_H), screenMat, { cast: false });
      screen.position.z = 0.027;
      g.add(screen);
      addHit(g, p.id, SCREEN_W, SCREEN_H, 0.3, 0, 0, 0.1);
      const st = addStation(p.id, g, {
        anchor: new THREE.Vector3(x - SCREEN_W / 2 + 0.12, y + SCREEN_H / 2 + 0.02, z),
        pose: pose(x + 0.75, y - 0.62, z + 3.5, x, y - 0.05, z)
      });
      const entry = { p, index: i + 1, st, screenMat, tex, canvas: cv, g2d: ctx2, clock: rand() * 0.2, x, y, z: z + 0.027, sphere: new THREE.Sphere(new THREE.Vector3(x, y, z), 1) };
      paintScreenBase(ctx2, cv.width, cv.height, p, { ...screenOpts(entry), t: 3 });
      projectScreens.push(entry);
      screenMats.push({ mat: screenMat, level: 1, project: entry });
    });
    // the wall as a whole: its label takes the camera to where all six screens can be seen
    addStation('projects', new THREE.Group(), {
      anchor: new THREE.Vector3(-2.72, 4.02, WALL.z),
      pose: () => wallPose()
    });
  }

  // --- the driver's helmet, on the cabinets (opens the profile)
  let helmetGroup;
  let visor;
  {
    helmetGroup = new THREE.Group();
    helmetGroup.position.set(-GW + 0.45, 1.02, -5.0);
    helmetGroup.rotation.y = Math.PI / 2 - 0.35;
    scene.add(helmetGroup);
    const [cv, g] = makeCanvas(1024, 512);
    g.fillStyle = '#f1f2f4';
    g.fillRect(0, 0, 1024, 512);
    g.fillStyle = NAVY;
    g.fillRect(0, 300, 1024, 212);
    g.fillStyle = RED;
    g.beginPath();
    g.moveTo(0, 300);
    g.bezierCurveTo(300, 220, 700, 380, 1024, 280);
    g.lineTo(1024, 320);
    g.bezierCurveTo(700, 420, 300, 260, 0, 340);
    g.fill();
    g.fillStyle = YELLOW;
    g.fillRect(0, 120, 1024, 18);
    g.font = `italic 800 120px ${FONT}`;
    g.textAlign = 'center';
    g.fillStyle = NAVY;
    g.fillText('77', 256, 250);
    g.fillText('77', 768, 250);
    const shellMat = new THREE.MeshPhysicalMaterial({ map: toTexture(cv, { repeat: false }), roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.05 });
    const shell = mesh(new THREE.SphereGeometry(0.15, 40, 28), shellMat);
    shell.scale.set(0.95, 1.0, 1.14);
    shell.position.y = 0.17;
    helmetGroup.add(shell);
    // chin bar and the neck opening
    const chin = mesh(new THREE.SphereGeometry(0.13, 32, 16, 0, Math.PI * 2, Math.PI * 0.55, Math.PI * 0.35), shellMat);
    chin.scale.set(1.05, 1.0, 1.2);
    chin.position.set(0, 0.13, 0.03);
    helmetGroup.add(chin);
    helmetGroup.add(mesh(new THREE.CylinderGeometry(0.1, 0.11, 0.03, 24), mats.black).translateY(0.015));
    // visor on a pivot at the sides
    visor = new THREE.Group();
    visor.position.set(0, 0.19, 0.0);
    helmetGroup.add(visor);
    const visorMat = new THREE.MeshPhysicalMaterial({ color: '#0a0c12', roughness: 0.04, metalness: 0.6, clearcoat: 1, iridescence: 0.6, iridescenceIOR: 1.5 });
    const vm = mesh(new THREE.SphereGeometry(0.153, 40, 16, Math.PI / 2 - 0.95, 1.9, Math.PI * 0.4, Math.PI * 0.2), visorMat);
    vm.scale.set(0.97, 1.02, 1.16);
    vm.position.set(0, -0.02, 0);
    visor.add(vm);
    // spoiler on top
    helmetGroup.add(mesh(B(0.14, 0.02, 0.06), mats.black).translateY(0.31).translateZ(-0.12));
    addHit(helmetGroup, 'profile', 0.5, 0.5, 0.5, 0, 0.18, 0);
    let baseYaw = helmetGroup.rotation.y;
    addStation('profile', helmetGroup, {
      anchor: new THREE.Vector3(-GW + 0.45, 1.5, -5.0),
      pose: pose(-4.5, 1.55, -3.0, -GW + 0.45, 1.18, -5.0),
      update: (st, dt) => {
        // turn to face the camera and lift the visor
        const want = Math.atan2(camera.position.x - helmetGroup.position.x, camera.position.z - helmetGroup.position.z);
        let d = want - baseYaw;
        d = Math.atan2(Math.sin(d), Math.cos(d));
        helmetGroup.rotation.y = baseYaw + d * st.s;
        helmetGroup.position.y = 1.02 + 0.05 * Math.sin(st.s * Math.PI) + 0.03 * st.s;
        visor.rotation.x = -1.0 * smoothstep(st.s, 0.4, 1);
      }
    });
  }

  // --- race engineer's stand with the radio headset (opens how I work)
  let headset;
  let micLed;
  {
    const stand = new THREE.Group();
    stand.position.set(GW - 2.0, 0, -1.4);
    stand.rotation.y = -0.55;
    scene.add(stand);
    // a standing desk with a laptop
    const desk = mesh(B(0.9, 0.04, 0.6), mats.worktop);
    desk.position.y = 1.08;
    stand.add(desk);
    const leg = mesh(B(0.08, 1.06, 0.08), mats.darkSteel);
    leg.position.y = 0.53;
    stand.add(leg);
    const foot = mesh(B(0.6, 0.04, 0.5), mats.darkSteel);
    foot.position.y = 0.02;
    stand.add(foot);
    const lap = mesh(B(0.34, 0.015, 0.24), mats.darkSteel);
    lap.position.set(-0.2, 1.11, 0.02);
    stand.add(lap);
    const [cv, g] = makeCanvas(256, 160);
    g.fillStyle = '#0b1019';
    g.fillRect(0, 0, 256, 160);
    g.strokeStyle = '#4cd964';
    g.lineWidth = 3;
    g.beginPath();
    for (let k = 0; k < 64; k++) g.lineTo(k * 4, 80 + Math.sin(k * 0.6) * 30 * Math.sin(k * 0.13));
    g.stroke();
    const lapScreenMat = new THREE.MeshStandardMaterial({ color: '#000', emissive: '#fff', emissiveMap: toTexture(cv, { repeat: false }), emissiveIntensity: 0 });
    screenMats.push({ mat: lapScreenMat, level: 0.9 });
    const lid = mesh(new THREE.PlaneGeometry(0.32, 0.2), lapScreenMat, { cast: false });
    lid.position.set(-0.2, 1.22, -0.1);
    lid.rotation.x = -0.25;
    stand.add(lid);
    const lidBack = mesh(B(0.34, 0.22, 0.01), mats.darkSteel);
    lidBack.position.set(-0.2, 1.22, -0.107);
    lidBack.rotation.x = -0.25;
    stand.add(lidBack);
    // the headset: band, ear cups, mic boom
    headset = new THREE.Group();
    headset.position.set(0.2, 1.1, 0.05);
    stand.add(headset);
    const band = mesh(new THREE.TorusGeometry(0.095, 0.012, 10, 32, Math.PI), mats.black);
    band.position.y = 0.09;
    band.rotation.y = Math.PI / 2;
    band.rotation.x = Math.PI / 2;
    // the band stands up over the cups
    band.rotation.set(0, Math.PI / 2, 0);
    headset.add(band);
    for (const s of [-1, 1]) {
      const cup = mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.045, 24).rotateX(Math.PI / 2), mats.black);
      cup.position.set(0, 0.06, s * 0.095);
      headset.add(cup);
      const pad = mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.02, 20).rotateX(Math.PI / 2), mats.fabric);
      pad.position.set(0, 0.06, s * 0.07);
      headset.add(pad);
      const accent = mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.005, 20).rotateX(Math.PI / 2), mats.red);
      accent.position.set(0, 0.06, s * 0.12);
      headset.add(accent);
    }
    const boomPts = [
      [0, 0.06, 0.12],
      [0.06, 0.04, 0.13],
      [0.12, 0.02, 0.1]
    ].map((p) => new THREE.Vector3(...p));
    headset.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(boomPts), 12, 0.005, 6), mats.black));
    micLed = new THREE.MeshStandardMaterial({ color: '#0a2010', emissive: '#4cd964', emissiveIntensity: 0 });
    const mic = mesh(new THREE.SphereGeometry(0.012, 12, 8), micLed, { cast: false });
    mic.position.set(0.125, 0.02, 0.098);
    headset.add(mic);
    addHit(stand, 'principles', 0.9, 0.5, 0.7, 0, 1.25, 0);
    addStation('principles', stand, {
      anchor: new THREE.Vector3(GW - 2.0, 1.55, -1.4),
      pose: pose(GW - 3.6, 1.7, 1.3, GW - 2.0, 1.2, -1.4),
      update: (st, dt, time) => {
        const s = st.s;
        headset.position.y = 1.1 + 0.16 * smoothstep(s, 0, 0.7);
        headset.rotation.z = 0.35 * s;
        headset.rotation.y = s * Math.sin(time * 1.6) * 0.25;
        micLed.emissiveIntensity = s > 0.5 ? (Math.sin(time * 9) > 0 ? 3 : 0.4) : 0;
      }
    });
  }

  // --- rolling whiteboard: run plan on the front, career on the back (opens career)
  let boardPivot;
  let boardFront;
  let boardBack;
  const drawRunPlan = (g, W, H) => {
    g.fillStyle = '#f6f7f8';
    g.fillRect(0, 0, W, H);
    g.fillStyle = '#1e2a52';
    g.font = `800 56px ${FONT}`;
    g.fillText('RUN PLAN · FP1', 48, 96);
    g.fillStyle = RED;
    g.fillRect(48, 116, 420, 6);
    const rows = [
      ['1', 'INSTALL LAP', 'M'],
      ['2', 'AERO RAKES ×3', 'M'],
      ['3', 'BALANCE · BRAKE MAP', 'M'],
      ['4', 'QUALI SIM', 'S'],
      ['5', 'LONG RUN 12 LAPS', 'H'],
      ['6', 'PIT STOP PRACTICE', '—']
    ];
    rows.forEach(([n, txt, c], i) => {
      const y = 190 + i * 62;
      g.fillStyle = '#1e2a52';
      g.font = `700 38px ${FONT}`;
      g.fillText(n, 56, y);
      g.fillStyle = '#2b2f36';
      g.font = `600 36px ${FONT}`;
      g.fillText(txt, 110, y);
      g.fillStyle = c === 'S' ? '#e8453c' : c === 'H' ? '#9aa0a8' : c === 'M' ? '#d7a91f' : '#2b2f36';
      g.font = `800 36px ${FONT}`;
      g.fillText(c, W - 110, y);
    });
    g.fillStyle = '#6a7180';
    g.font = `500 26px ${FONT}`;
    g.fillText(language === 'en' ? 'Flip the board: career →' : '뒷면: 경력 →', 48, H - 40);
  };
  const drawCareer = (g, W, H) => {
    g.fillStyle = '#f6f7f8';
    g.fillRect(0, 0, W, H);
    g.fillStyle = '#1e2a52';
    g.font = `800 56px ${FONT}`;
    g.fillText(language === 'en' ? 'CAREER · RESEARCH' : '경력 · 연구', 48, 96);
    g.fillStyle = RED;
    g.fillRect(48, 116, 420, 6);
    const list = career.slice(0, 6);
    list.forEach((c, i) => {
      const y = 196 + i * 70;
      g.fillStyle = i === 0 ? RED : '#1e2a52';
      g.beginPath();
      g.arc(64, y - 12, 9, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#20242b';
      g.font = `700 34px ${FONT}`;
      const name = language === 'en' ? c.orgEn : c.orgKo;
      g.fillText(wrap(g, name || '', W - 520, 1)[0], 92, y);
      g.fillStyle = '#5b6372';
      g.font = `500 28px ${FONT}`;
      g.textAlign = 'right';
      const period = language === 'en' ? String(c.period || '').replace('현재', 'present').replace(/개월/g, ' mo').replace(/년/g, ' yr') : c.period;
      g.fillText(period || '', W - 48, y);
      g.textAlign = 'left';
    });
  };
  const boardCanvases = {};
  {
    const group = new THREE.Group();
    group.position.set(-GW + 2.3, 0, -1.3);
    group.rotation.y = 0.55;
    scene.add(group);
    // frame on castors
    for (const s of [-1, 1]) {
      const post2 = mesh(B(0.05, 1.9, 0.05), mats.alu);
      post2.position.set(s * 0.82, 0.99, 0);
      group.add(post2);
      const foot = mesh(B(0.06, 0.05, 0.6), mats.alu);
      foot.position.set(s * 0.82, 0.08, 0);
      group.add(foot);
      for (const f of [-1, 1]) {
        const castor = mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.03, 12).rotateZ(Math.PI / 2), mats.rubber);
        castor.position.set(s * 0.82, 0.035, f * 0.26);
        group.add(castor);
      }
    }
    boardPivot = new THREE.Group();
    boardPivot.position.set(0, 1.3, 0);
    group.add(boardPivot);
    const frameMesh = mesh(B(1.56, 1.06, 0.03), mats.alu);
    boardPivot.add(frameMesh);
    const W = 1024;
    const H = 700;
    const [cvF, gF] = makeCanvas(W, H);
    const [cvB, gB] = makeCanvas(W, H);
    drawRunPlan(gF, W, H);
    drawCareer(gB, W, H);
    boardCanvases.front = { cv: cvF, g: gF, tex: toTexture(cvF, { repeat: false }) };
    boardCanvases.back = { cv: cvB, g: gB, tex: toTexture(cvB, { repeat: false }) };
    boardFront = mesh(new THREE.PlaneGeometry(1.5, 1.0), std('#ffffff', 0.25, 0, { map: boardCanvases.front.tex }), { cast: false });
    boardFront.position.z = 0.017;
    boardPivot.add(boardFront);
    boardBack = mesh(new THREE.PlaneGeometry(1.5, 1.0).rotateX(Math.PI), std('#ffffff', 0.25, 0, { map: boardCanvases.back.tex }), { cast: false });
    boardBack.position.z = -0.017;
    boardPivot.add(boardBack);
    const tray = mesh(B(1.4, 0.03, 0.08), mats.alu);
    tray.position.set(0, -0.53, 0.04);
    boardPivot.add(tray);
    addHit(group, 'career', 1.7, 1.9, 0.5, 0, 1.0, 0);
    addStation('career', group, {
      anchor: new THREE.Vector3(-GW + 2.3, 2.0, -1.3),
      pose: pose(-3.0, 1.6, 2.3, -GW + 2.3, 1.25, -1.3),
      update: (st) => {
        boardPivot.rotation.x = Math.PI * easeInOut(st.s);
      }
    });
  }

  // --- trophy cabinet: one trophy per certification (opens certifications)
  let cabinetDoor;
  let trophies = [];
  let cabinetLight;
  const plaques = [];
  const drawPlaque = (g, c, W, H) => {
    g.fillStyle = '#121418';
    g.fillRect(0, 0, W, H);
    g.strokeStyle = '#c9a94a';
    g.lineWidth = 4;
    g.strokeRect(4, 4, W - 8, H - 8);
    g.fillStyle = '#e8d9a8';
    g.textAlign = 'center';
    g.font = `700 30px ${FONT}`;
    g.fillText(wrap(g, language === 'en' ? c.nameEn : c.nameKo, W - 24, 1)[0], W / 2, 52);
    g.fillStyle = '#9f8f62';
    g.font = `500 24px ${FONT}`;
    g.fillText(c.date || '', W / 2, 88);
    g.textAlign = 'left';
  };
  {
    const group = new THREE.Group();
    group.position.set(GW - 0.32, 0, -12.6);
    group.rotation.y = -Math.PI / 2;
    scene.add(group);
    const W = 1.7;
    const H = 2.05;
    const D = 0.5;
    const carcass = std('#16181d', 0.4, 0.3);
    const back = mesh(B(W, H, 0.03), carcass);
    back.position.set(0, H / 2, -D / 2);
    group.add(back);
    for (const s of [-1, 1]) {
      const side = mesh(B(0.04, H, D), carcass);
      side.position.set((s * W) / 2, H / 2, 0);
      group.add(side);
    }
    for (const y of [0.04, H]) {
      const slab = mesh(B(W, 0.08, D), carcass);
      slab.position.set(0, y, 0);
      group.add(slab);
    }
    const shelves = [0.55, 1.05, 1.55];
    shelves.forEach((y) => {
      const sh = mesh(B(W - 0.08, 0.015, D - 0.06), glass, { cast: false });
      sh.position.set(0, y, 0);
      group.add(sh);
    });
    cabinetLight = new THREE.MeshStandardMaterial({ color: '#fff', emissive: '#fff3dc', emissiveIntensity: 0.6 });
    const strip = mesh(B(W - 0.1, 0.015, 0.03), cabinetLight, { cast: false, receive: false });
    strip.position.set(0, H - 0.06, D / 2 - 0.08);
    group.add(strip);
    // glass door, hinged on the left
    cabinetDoor = new THREE.Group();
    cabinetDoor.position.set(-W / 2, 0, D / 2);
    group.add(cabinetDoor);
    const pane = mesh(B(W - 0.02, H - 0.1, 0.012), glass, { cast: false });
    pane.position.set(W / 2, H / 2, 0);
    cabinetDoor.add(pane);
    const handle = mesh(B(0.02, 0.3, 0.03), mats.alu);
    handle.position.set(W - 0.08, H / 2, 0.025);
    cabinetDoor.add(handle);
    // trophies: cups and a plaque each
    const gold = new THREE.MeshPhysicalMaterial({ color: '#d9b24c', roughness: 0.18, metalness: 1, clearcoat: 0.4 });
    const silver = new THREE.MeshPhysicalMaterial({ color: '#d7dbe0', roughness: 0.15, metalness: 1 });
    const cup = (scale) => {
      const pts = [
        [0, 0],
        [0.07, 0],
        [0.07, 0.03],
        [0.025, 0.045],
        [0.018, 0.12],
        [0.03, 0.15],
        [0.08, 0.19],
        [0.095, 0.26],
        [0.09, 0.27],
        [0.075, 0.2],
        [0.0, 0.17]
      ].map(([r, y]) => new THREE.Vector2(r * scale, y * scale));
      return new THREE.LatheGeometry(pts, 32);
    };
    const list = certs.length ? certs : [{ nameKo: '', nameEn: '', date: '' }];
    list.slice(0, 6).forEach((c, i) => {
      const row = Math.floor(i / 2);
      const col = i % 2;
      const y = shelves[Math.min(row, 2)] + 0.01;
      const x = (col ? 0.42 : -0.42) + (row % 2 ? 0.08 : -0.08);
      const t = new THREE.Group();
      t.position.set(x, y, -0.02);
      group.add(t);
      const base = mesh(B(0.16, 0.06, 0.16), mats.black);
      base.position.y = 0.03;
      t.add(base);
      const c3 = mesh(cup(i % 3 === 0 ? 1.4 : 1.15), i % 2 ? silver : gold);
      c3.position.y = 0.06;
      t.add(c3);
      trophies.push(t);
      // plaque standing in front of the trophy
      const [cv, g] = makeCanvas(256, 112);
      drawPlaque(g, c, 256, 112);
      const tex = toTexture(cv, { repeat: false });
      const pm = mesh(new THREE.PlaneGeometry(0.3, 0.13), std('#ffffff', 0.35, 0.2, { map: tex }), { cast: false });
      pm.position.set(x, y + 0.07, 0.15);
      pm.rotation.x = -0.25;
      group.add(pm);
      plaques.push({ c, cv, g, tex });
    });
    addHit(group, 'certs', W, H, D + 0.2, 0, H / 2, 0);
    addStation('certs', group, {
      anchor: new THREE.Vector3(GW - 0.32, H + 0.35, -12.6),
      pose: pose(3.0, 1.8, -10.2, GW - 0.4, 1.1, -12.6),
      update: (st, dt) => {
        cabinetDoor.rotation.y = -1.75 * easeInOut(st.s);
        trophies.forEach((t, k) => (t.rotation.y += dt * (0.15 + st.s * 1.4) * (k % 2 ? -1 : 1)));
        cabinetLight.emissiveIntensity = 0.6 + st.s * 2.5;
      }
    });
  }

  // --- sim rig in the back corner (opens the paddock lounge)
  let simWheel;
  let simScreenMat;
  let simCanvas;
  const drawSim = (g, W, H) => {
    g.fillStyle = '#070a10';
    g.fillRect(0, 0, W, H);
    // the Shanghai circuit from above
    let minX = Infinity;
    let maxX = -Infinity;
    let minZ = Infinity;
    let maxZ = -Infinity;
    TRACK_POINTS.forEach(([x, z]) => {
      minX = Math.min(minX, x);
      maxX = Math.max(maxX, x);
      minZ = Math.min(minZ, z);
      maxZ = Math.max(maxZ, z);
    });
    const s = Math.min((W * 0.5) / (maxX - minX), (H * 0.7) / (maxZ - minZ));
    const ox = W * 0.68 - ((minX + maxX) / 2) * s;
    const oy = H * 0.5 - ((minZ + maxZ) / 2) * s;
    g.strokeStyle = '#2d3a55';
    g.lineWidth = 16;
    g.lineJoin = 'round';
    g.beginPath();
    TRACK_POINTS.forEach(([x, z], k) => (k ? g.lineTo(ox + x * s, oy + z * s) : g.moveTo(ox + x * s, oy + z * s)));
    g.closePath();
    g.stroke();
    g.strokeStyle = '#ffffff';
    g.lineWidth = 4;
    g.stroke();
    g.fillStyle = ACCENT;
    g.beginPath();
    g.arc(ox + TRACK_POINTS[0][0] * s, oy + TRACK_POINTS[0][1] * s, 10, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#ffffff';
    g.font = `800 54px ${FONT}`;
    g.fillText(language === 'en' ? 'PADDOCK LOUNGE' : '패독 라운지', 48, 110);
    g.fillStyle = '#8ea0bb';
    g.font = `600 30px ${FONT}`;
    g.fillText('SHANGHAI INTERNATIONAL CIRCUIT', 48, 160);
    g.fillStyle = YELLOW;
    g.font = `800 36px ${FONT}`;
    g.fillText(language === 'en' ? 'PRESS START ▶' : '시작하려면 누르세요 ▶', 48, H - 70);
  };
  {
    const group = new THREE.Group();
    group.position.set(-GW + 2.1, 0, -12.2);
    group.rotation.y = 0.18;
    scene.add(group);
    // aluminium profile frame
    for (const s of [-1, 1]) {
      const rail = mesh(B(0.06, 0.06, 1.5), mats.alu);
      rail.position.set(s * 0.3, 0.05, 0);
      group.add(rail);
    }
    for (const z of [-0.7, 0.7]) {
      const cross = mesh(B(0.66, 0.06, 0.06), mats.alu);
      cross.position.set(0, 0.05, z);
      group.add(cross);
    }
    // bucket seat facing -z
    const seatMat = std('#15171b', 0.6);
    const seat = mesh(B(0.48, 0.08, 0.5), seatMat);
    seat.position.set(0, 0.32, 0.35);
    group.add(seat);
    const backrest = mesh(B(0.48, 0.7, 0.08), seatMat);
    backrest.position.set(0, 0.62, 0.62);
    backrest.rotation.x = 0.3;
    group.add(backrest);
    for (const s of [-1, 1]) {
      const bolster = mesh(B(0.06, 0.5, 0.36), seatMat);
      bolster.position.set(s * 0.25, 0.58, 0.55);
      bolster.rotation.x = 0.3;
      group.add(bolster);
    }
    const seatPost = mesh(B(0.3, 0.26, 0.4), mats.alu);
    seatPost.position.set(0, 0.17, 0.4);
    group.add(seatPost);
    // wheel column and the wheel
    const column = mesh(B(0.12, 0.55, 0.12), mats.alu);
    column.position.set(0, 0.35, -0.35);
    group.add(column);
    const base2 = mesh(B(0.22, 0.14, 0.24), mats.black);
    base2.position.set(0, 0.68, -0.32);
    group.add(base2);
    simWheel = new THREE.Group();
    simWheel.position.set(0, 0.72, -0.18);
    simWheel.rotation.x = -0.2;
    group.add(simWheel);
    simWheel.add(mesh(B(0.3, 0.14, 0.03), mats.black));
    for (const s of [-1, 1]) {
      const grip = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.15, 12), seatMat);
      grip.position.x = s * 0.16;
      simWheel.add(grip);
    }
    const pedals = mesh(B(0.3, 0.16, 0.06), mats.darkSteel);
    pedals.position.set(0, 0.15, -0.62);
    pedals.rotation.x = -0.6;
    group.add(pedals);
    // screen on its stand
    const [cv, g] = makeCanvas(1024, 576);
    drawSim(g, 1024, 576);
    simCanvas = { cv, g, tex: toTexture(cv, { repeat: false }) };
    simScreenMat = new THREE.MeshPhysicalMaterial({
      color: '#050608',
      roughness: 0.14,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
      emissive: '#ffffff',
      emissiveMap: simCanvas.tex,
      emissiveIntensity: 0.04
    });
    const bez = mesh(B(1.25, 0.72, 0.05), mats.black);
    bez.position.set(0, 1.12, -1.05);
    group.add(bez);
    const scr = mesh(new THREE.PlaneGeometry(1.2, 0.675), simScreenMat, { cast: false });
    scr.position.set(0, 1.12, -1.022);
    group.add(scr);
    const pole = mesh(B(0.06, 0.8, 0.06), mats.darkSteel);
    pole.position.set(0, 0.4, -1.1);
    group.add(pole);
    const feet = mesh(B(0.7, 0.04, 0.3), mats.darkSteel);
    feet.position.set(0, 0.02, -1.1);
    group.add(feet);
    addHit(group, 'paddock', 1.3, 1.5, 2.0, 0, 0.75, -0.2);
    addStation('paddock', group, {
      anchor: new THREE.Vector3(-GW + 2.1, 1.75, -12.6),
      pose: pose(-2.6, 1.9, -8.6, -GW + 2.1, 0.95, -12.3),
      update: (st, dt, time) => {
        simScreenMat.emissiveIntensity = 0.04 + 1.25 * smoothstep(st.s, 0.05, 0.4) * (0.94 + 0.06 * Math.sin(time * 40));
        simWheel.rotation.z = st.s * Math.sin(time * 2.4) * 0.9;
      }
    });
  }

  // --- pit wall stand across the lane (opens the Pit Wall console)
  const pitScreens = [];
  {
    const group = new THREE.Group();
    group.position.set(0, 0, 12.7);
    scene.add(group);
    const deck = mesh(B(6.6, 0.12, 1.5), mats.darkSteel);
    deck.position.set(0, 1.0, 0);
    group.add(deck);
    for (const x of [-3.1, 3.1]) {
      for (const z of [-0.6, 0.6]) {
        const leg = mesh(B(0.1, 1.0, 0.1), mats.darkSteel);
        leg.position.set(x, 0.5, z);
        group.add(leg);
      }
    }
    // steps up from the pit lane
    for (let k = 0; k < 4; k++) {
      const step = mesh(B(0.8, 0.05, 0.26), mats.darkSteel);
      step.position.set(-3.6, 0.22 + k * 0.24, -0.4 + k * 0.22);
      group.add(step);
    }
    // seats facing the track, desk in front of them
    for (let k = 0; k < 6; k++) {
      const x = -2.5 + k;
      const sb = mesh(B(0.46, 0.5, 0.08), std(NAVY, 0.55));
      sb.position.set(x, 1.55, -0.45);
      group.add(sb);
      const sq = mesh(B(0.46, 0.06, 0.44), std(NAVY, 0.55));
      sq.position.set(x, 1.4, -0.25);
      group.add(sq);
    }
    const desk = mesh(B(6.4, 0.06, 0.5), mats.worktop);
    desk.position.set(0, 1.85, 0.45);
    group.add(desk);
    const deskFront = mesh(B(6.4, 0.85, 0.04), std(NAVY, 0.5));
    deskFront.position.set(0, 1.45, 0.7);
    group.add(deskFront);
    // screens facing the engineers (and so the garage), lit
    const [cv, g] = makeCanvas(512, 288);
    g.fillStyle = '#060910';
    g.fillRect(0, 0, 512, 288);
    g.strokeStyle = '#4cd964';
    g.lineWidth = 3;
    for (let j = 0; j < 3; j++) {
      g.strokeStyle = [ACCENT, '#4cd964', YELLOW][j];
      g.beginPath();
      for (let k = 0; k < 64; k++) g.lineTo(20 + k * 7.5, 80 + j * 70 + Math.sin(k * 0.4 + j * 2) * 18);
      g.stroke();
    }
    g.fillStyle = '#9fb0c8';
    g.font = `600 22px ${FONT}`;
    g.fillText('PIT WALL · #77', 20, 34);
    const pwTex = toTexture(cv, { repeat: false });
    for (let k = 0; k < 6; k++) {
      const m = new THREE.MeshStandardMaterial({ color: '#000', emissive: '#fff', emissiveMap: pwTex, emissiveIntensity: 0, roughness: 0.2 });
      pitScreens.push(m);
      const x = -2.5 + k;
      const bez = mesh(B(0.62, 0.38, 0.04), mats.black);
      bez.position.set(x, 2.15, 0.48);
      bez.rotation.x = 0.12;
      group.add(bez);
      const scr = mesh(new THREE.PlaneGeometry(0.58, 0.33), m, { cast: false });
      scr.position.set(x, 2.15, 0.457);
      scr.rotation.set(0.12, Math.PI, 0);
      group.add(scr);
    }
    // roof canopy
    const roof = mesh(B(7.0, 0.1, 2.2), std(NAVY, 0.5));
    roof.position.set(0, 3.45, 0.1);
    group.add(roof);
    const fascia = mesh(B(7.0, 0.28, 0.06), mats.red);
    fascia.position.set(0, 3.36, -1.0);
    group.add(fascia);
    for (const x of [-3.3, 3.3]) {
      const p2 = mesh(B(0.08, 2.4, 0.08), mats.darkSteel);
      p2.position.set(x, 2.25, 0.9);
      group.add(p2);
    }
    addHit(group, 'pitwall', 7.0, 3.6, 2.2, 0, 1.8, 0);
    addStation('pitwall', group, {
      anchor: new THREE.Vector3(0, 4.0, 12.7),
      pose: pose(2.4, 2.4, 6.2, 0, 1.9, 12.7),
      update: (st, dt) => {
        pitScreens.forEach((m) => (m.emissiveIntensity = damp(m.emissiveIntensity, (introLit ? 0.8 : 0) + st.s * 0.9, 6, dt)));
      }
    });
  }

  // merge the fixed scenery: one draw per material
  buckets.forEach(({ mat, cast, receive, geos }) => {
    const merged = mergeGeometries(geos, false);
    geos.forEach((g) => g.dispose());
    if (!merged) return;
    const m = mesh(merged, mat, { cast, receive });
    m.matrixAutoUpdate = false;
    scene.add(m);
  });
  buckets.clear();

  // ------------------------------------------------------------------ camera, controls and views
  // From out on the lane. In a wide window, far enough back that every station in the room is in the
  // picture; in a tall one the stations cannot all fit anyway (the sections bar names them), so closer to the car.
  const PITLANE_WIDE = pose(4.6, 2.4, 9.8, -0.9, 0.85, -5.6);
  const PITLANE_TALL = pose(3.2, 2.0, 5.6, -0.4, 0.8, -6.6);
  const VIEWS = {
    get pitlane() {
      return camera.aspect < 0.8 ? PITLANE_TALL : PITLANE_WIDE;
    },
    inside: pose(-3.9, 2.3, -14.6, 1.2, 0.9, -2.5),
    top: pose(6.4, 4.6, -0.9, -0.6, 0.2, -8.2)
  };
  let view = 'pitlane';
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.rotateSpeed = 0.5;
  controls.zoomSpeed = 0.8;
  controls.panSpeed = 0.7;
  controls.screenSpacePanning = true;
  controls.minDistance = 0.6;
  controls.maxDistance = 20;
  controls.maxPolarAngle = Math.PI * 0.56;
  const startPose = pose(9.5, 2.6, 15.5, -0.4, 1.4, -6.5);
  const first = intro && !reducedMotion ? startPose : VIEWS.pitlane;
  camera.position.copy(first.pos);
  controls.target.copy(first.target);
  controls.update();

  let tween = null;
  /** Moves the camera to a pose over ms; then runs once it is there (also when it jumps straight there). */
  const flyTo = (p, ms = 1100, then = null) => {
    if (!p) return;
    if (ms <= 0 || reducedMotion) {
      tween = null;
      camera.position.copy(p.pos);
      controls.target.copy(p.target);
      controls.update();
      then?.();
      return;
    }
    tween = { from: camera.position.clone(), fromT: controls.target.clone(), pose: p, start: performance.now(), ms, then };
  };

  // the data wall: framed whole above the project list, or one screen filling the view
  const BOX_REAR = CAR_Z - 2.7; // the light box ends here; the camera stays behind it when it looks at the wall
  const wallPose = () => {
    const tanV = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const a = camera.aspect;
    const fitH = a < 1 ? 0.42 : 0.68;
    const d = clamp(Math.max(WALL.w / 2 / (0.92 * tanV * a), WALL.h / 2 / (fitH * tanV)), 3, BOX_REAR - 0.35 - WALL.z);
    return pose(0, WALL.cy, WALL.z + d, 0, WALL.cy, WALL.z);
  };
  const divePose = (e) => {
    const tanV = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    // as close as it can come with the whole screen still in view: the dive view takes over at this size
    const d = Math.max(SCREEN_H / 2 / tanV, SCREEN_W / 2 / (tanV * camera.aspect));
    return pose(e.x, e.y, e.z + d, e.x, e.y, e.z);
  };
  let diving = null; // the project whose screen the camera is going into, or is in

  /** Keeps the camera inside the garage, or out on the pit lane, never through a wall. */
  const keepInside = () => {
    const p = camera.position;
    const t = controls.target;
    if (p.z < -0.25) {
      p.x = clamp(p.x, -GW + 0.25, GW - 0.25);
      p.y = clamp(p.y, 0.25, GH - 0.3);
      p.z = Math.max(p.z, -GD + 0.4);
    } else {
      p.x = clamp(p.x, -22, 22);
      p.y = clamp(p.y, 0.3, 10);
      p.z = Math.min(p.z, 13.4);
    }
    t.x = clamp(t.x, -GW, GW);
    t.y = clamp(t.y, 0, GH - 0.2);
    t.z = clamp(t.z, -GD + 0.2, 13.4);
  };

  // the panel on the right covers part of the view; the picture slides left to keep the subject visible
  let inset = 0;
  let insetWant = 0;
  let lift = 0;
  let size = { w: 1, h: 1 };
  const applyInset = () => {
    if (Math.abs(inset) < 0.5 && Math.abs(lift) < 0.5) camera.clearViewOffset();
    else camera.setViewOffset(size.w, size.h, inset / 2, lift, size.w, size.h);
  };

  const resize = () => {
    const w = Math.max(1, container.clientWidth);
    const h = Math.max(1, container.clientHeight);
    size = { w, h };
    renderer.setSize(w, h, false);
    composer?.setSize(w, h);
    bloomPass?.setSize(w / 2, h / 2);
    camera.aspect = w / h;
    // narrow screens see more of the garage
    camera.fov = w / h < 0.8 ? 58 : w / h < 1.2 ? 48 : 38;
    camera.updateProjectionMatrix();
    applyInset();
    if (lensPass) lensPass.uniforms.uRes.value.set(w, h);
    if (reflector) {
      const pr = renderer.getPixelRatio();
      reflector.getRenderTarget().setSize(Math.round(w * pr * 0.5), Math.round(h * pr * 0.5));
    }
  };
  resize();
  // the pit-lane pose depends on the window's shape, which is known only now
  if (first !== startPose) flyTo(VIEWS.pitlane, 0);
  // a new window shape needs a new distance to frame the wall or fill the view with a screen, and a
  // camera resting in the pit-lane view takes the pose for the new shape
  const refit = () => {
    if (tween) return;
    if (diving) {
      const e = projectScreens.find((s2) => s2.p.id === diving);
      if (e) flyTo(divePose(e), 0);
    } else if (focused === 'projects') flyTo(wallPose(), 0);
    else if (!focused && view === 'pitlane' && introT > 50) flyTo(VIEWS.pitlane, 0);
  };
  const ro = new ResizeObserver(() => {
    resize();
    refit();
  });
  ro.observe(container);

  // ------------------------------------------------------------------ DOM bindings
  const labels = new Map(); // id -> { el, pos }
  let hud = null;

  // ------------------------------------------------------------------ picking
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  let pointerDirty = false;
  let hoverId = null;
  let down = null;
  let lastInteraction = performance.now();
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
    tween = null; // grabbing the view stops a camera move
    lastInteraction = performance.now();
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
  const onDrag = (e) => {
    if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) <= 6) return;
    lastInteraction = performance.now();
    if (view) {
      view = null;
      callbacks.onViewChange?.(null);
    }
  };
  const onWheel = () => {
    lastInteraction = performance.now();
    tween = null;
    if (view) {
      view = null;
      callbacks.onViewChange?.(null);
    }
  };
  dom.addEventListener('pointermove', onMove);
  dom.addEventListener('pointermove', onDrag);
  dom.addEventListener('pointerleave', onLeave);
  dom.addEventListener('pointerdown', onDown);
  dom.addEventListener('pointerup', onUp);
  dom.addEventListener('wheel', onWheel, { passive: true });

  // ------------------------------------------------------------------ the engine fire-up
  const FIRE_LEN = 6.2;
  let fire = -1; // seconds since the car was started, or -1
  const rpmAt = (t) => {
    if (t < 0 || t > FIRE_LEN) return 0;
    if (t < 0.5) return 220 + 180 * Math.sin(t * 70) ** 2; // the starter turning it over
    const on = smoothstep(t, 0.5, 0.85) * (1 - smoothstep(t, 5.4, 6.0));
    const blip = (c, w, a) => a * Math.exp(-(((t - c) / w) ** 2));
    return on * (4100 + 120 * Math.sin(t * 23) + blip(0.78, 0.12, 2400) + blip(1.95, 0.2, 7600) + blip(3.25, 0.24, 8700));
  };
  const fireUp = () => {
    if (fire >= 0 && fire < FIRE_LEN - 0.8) return;
    fire = 0;
  };
  const shake = new THREE.Vector3();

  // ------------------------------------------------------------------ frame loop
  let last = performance.now();
  let running = false;
  let paused = false;
  let time = 0;
  let hudClock = 0;
  let introT = intro && !reducedMotion ? 0 : 99;
  let introLit = introT > 50;
  let focused = null;
  let savedPose = null;
  let sway = null;
  const sessionStart = performance.now();
  const tyreT = [80.4, 79.8, 81.2, 80.6];

  const updateIntro = (dt) => {
    if (introT > 50) return;
    // wait for the lighting before the show starts (at most 2.5 s)
    if (!envReady && introT < 0.01 && performance.now() - sessionStart < 2500) return;
    introT += dt;
    // LED rows flicker on from the back of the garage to the front
    ledRows.forEach((m, r) => {
      const t0 = 0.35 + (3 - r) * 0.22;
      const k = introT - t0;
      m.emissiveIntensity = k < 0 ? 0 : k < 0.14 ? (Math.sin(k * 160) > 0 ? LED_ON : 0.2) : LED_ON;
    });
    boxLed.emissiveIntensity = ledRows[2].emissiveIntensity;
    const lit = smoothstep(introT, 0.4, 1.4);
    rectLights.forEach((l) => (l.intensity = RECT_FULL * lit));
    panelBeams.uniforms.uLevel.value = PANEL_BEAM * lit;
    carSpot.intensity = SPOT_FULL * smoothstep(introT, 0.9, 1.6);
    hemi.intensity = HEMI_FULL * (0.4 + 0.6 * lit);
    if (introT > 1.7 && !introLit) introLit = true;
    // camera dollies in from the pit lane
    const e = easeInOut(clamp(introT / 3.4, 0, 1));
    if (!userTouchedIntro) {
      camera.position.lerpVectors(startPose.pos, VIEWS.pitlane.pos, e);
      controls.target.lerpVectors(startPose.target, VIEWS.pitlane.target, e);
    }
    if (introT > 3.6) introT = 99;
  };
  let userTouchedIntro = false;
  const finishIntro = () => {
    introT = 99;
    introLit = true;
    ledRows.forEach((m) => (m.emissiveIntensity = LED_ON));
    boxLed.emissiveIntensity = LED_ON;
    rectLights.forEach((l) => (l.intensity = RECT_FULL));
    panelBeams.uniforms.uLevel.value = PANEL_BEAM;
    carSpot.intensity = SPOT_FULL;
    hemi.intensity = HEMI_FULL;
  };
  if (introT > 50) finishIntro();

  const frustum = new THREE.Frustum();
  const viewProj = new THREE.Matrix4();
  const screensDue = [];
  const updateScreens = (dt) => {
    const wallHover = stations.get('projects')?.hover;
    screenMats.forEach((s, k) => {
      let want = 0;
      if (introLit) {
        if (s.project) {
          const st = s.project.st;
          // the screen being dived into stays at plain brightness so it does not glare when it fills the view
          want = s.project.p.id === diving ? 1.0 : st.hover || wallHover ? 1.22 : 1.0;
        } else want = s.level;
      }
      // screens come on one after another once the lights are up
      const lag = introT < 50 ? clamp((introT - 1.6 - k * 0.07) / 0.25, 0, 1) : 1;
      s.mat.emissiveIntensity = damp(s.mat.emissiveIntensity, want * lag, 8, dt);
    });
    // the animations: smooth near the wall, a few frames a second from across the garage, only when in view
    if (reducedMotion || !introLit) return;
    const near = focused === 'projects';
    viewProj.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    frustum.setFromProjectionMatrix(viewProj);
    const due = screensDue;
    due.length = 0;
    projectScreens.forEach((e) => {
      e.clock += dt;
      const fps = e.p.id === diving ? 30 : near ? (lite ? 12 : 20) : lite ? 5 : 8;
      // how late it is: 1 = exactly on time
      e.late = e.clock * fps;
      if (e.late < 1) return;
      if (!frustum.intersectsSphere(e.sphere)) {
        e.clock = 0;
        return;
      }
      due.push(e);
    });
    if (!due.length) return;
    // A screen costs a few milliseconds to send to the graphics card: all six in one frame made that frame
    // three to four times longer, several times a second. So at most one or two a frame, the latest first
    // (the one being dived into before the rest).
    due.sort((a, b) => (b.p.id === diving) - (a.p.id === diving) || b.late - a.late);
    const now = performance.now() / 1000;
    const count = Math.min(due.length, near && !lite ? 2 : 1);
    for (let k = 0; k < count; k++) {
      const e = due[k];
      e.clock = 0;
      paintScreenScene(e.g2d, e.canvas.width, e.canvas.height, e.p, now, screenOpts(e));
      e.tex.needsUpdate = true;
    }
  };

  const updateStations = (dt) => {
    stations.forEach((st) => {
      st.s = damp(st.s, st.sel ? 1 : 0, 5, dt);
      st.h = damp(st.h, st.hover && !st.sel ? 1 : 0, 10, dt);
      st.rim.value = st.h * 0.55 + (st.sel ? 0.08 : 0);
      st.update?.(st, dt, time);
    });
  };

  const updateCar = (dt) => {
    if (fire >= 0) fire += dt;
    if (fire > FIRE_LEN) fire = -1;
    const rpm = rpmAt(fire);
    const k = rpm / 12800;
    const on = fire >= 0 && rpm > 600;
    carBody.position.y = on ? 0.0025 * Math.sin(time * 97) * (0.4 + k) : 0;
    carBody.rotation.z = on ? 0.004 * Math.sin(time * 53) * (0.3 + k) : 0;
    carBody.rotation.x = fire >= 0 && fire < 0.9 ? -0.006 * smoothstep(fire, 0.45, 0.6) * (1 - smoothstep(fire, 0.6, 0.9)) : 0;
    rainLight.emissiveIntensity = on ? ((time * 4) % 1 < 0.5 ? 7 : 0.4) : 0;
    exhaust.emissiveIntensity = on ? 0.3 + k * k * 4 : damp(exhaust.emissiveIntensity, 0, 2, dt);
    wheelScreen.emissiveIntensity = on ? 1.6 : 0.25;
    // the camera feels it when it is close
    const near = clamp(1 - camera.position.distanceTo(car.position) / 9, 0, 1);
    const amp = on ? (0.0015 + k * 0.006) * near : 0;
    shake.set(Math.sin(time * 71) * amp, Math.sin(time * 89 + 1) * amp, 0);
    return rpm;
  };

  const updateCamera = (dt, now) => {
    if (introT < 50 && (down || tween)) userTouchedIntro = true;
    if (tween) {
      const tt = clamp((now - tween.start) / tween.ms, 0, 1);
      const e = easeInOut(tt);
      camera.position.lerpVectors(tween.from, tween.pose.pos, e);
      controls.target.lerpVectors(tween.fromT, tween.pose.target, e);
      if (tt >= 1) {
        const then = tween.then;
        tween = null;
        then?.();
      }
    }
    // when nobody touches it, the camera drifts slowly around where it is
    const idle = introT > 50 && !reducedMotion && !focused && !tween && !down && now - lastInteraction > 7000;
    if (idle) {
      if (sway === null) sway = { base: controls.getAzimuthalAngle(), t0: now };
      const want = sway.base + 0.12 * Math.sin(((now - sway.t0) / 1000) * 0.1);
      const off = camera.position.clone().sub(controls.target).applyAxisAngle(UP, want - controls.getAzimuthalAngle());
      camera.position.copy(controls.target).add(off);
    } else {
      sway = null;
    }
    controls.update(dt);
    keepInside();
    inset = damp(inset, insetWant, 6, dt);
    if (Math.abs(inset - insetWant) < 0.5) inset = insetWant;
    // looking at the wall, the picture moves up to clear the project list at the bottom
    const liftWant = focused === 'projects' && !diving ? size.h * (camera.aspect < 1 ? 0.2 : 0.07) : 0;
    lift = damp(lift, liftWant, 5, dt);
    if (Math.abs(lift - liftWant) < 0.5) lift = liftWant;
    applyInset();
  };

  // labels: placed over their anchors; when two would overlap, the later one is lifted on a longer stem
  const project = new THREE.Vector3();
  const sizes = new Map();
  let measureClock = Infinity;
  const updateLabels = (dt) => {
    const w = size.w;
    const h = size.h;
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
      const visible = project.z < 1 && Math.abs(project.x) < 1.1 && Math.abs(project.y) < 1.1;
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
      el.style.zIndex = String(9000 - Math.round(d * 10));
      el.style.setProperty('--fade', clamp(1.3 - d / 26, 0.6, 1).toFixed(2));
      items.push({ id, entry, x, y });
    });
    items.sort((a, b) => b.y - a.y);
    const placed = [];
    items.forEach(({ id, entry, x, y }) => {
      const [tw, th] = sizes.get(id) || [120, 28];
      const left = x - tw / 2;
      const right = x + tw / 2;
      let want = 0;
      for (let guard = 0; guard < 8; guard++) {
        const top = y - 10 - want - th;
        const bottom = y - 10 - want;
        const hit = placed.find((r) => left < r.right + 4 && right > r.left - 4 && top < r.bottom + 3 && bottom > r.top - 3);
        if (!hit) break;
        want = y - 10 - (hit.top - 3);
      }
      want = Math.min(want, 140);
      placed.push({ left, right, top: y - 10 - want - th, bottom: y - 10 - want });
      const cur = entry.lift ?? want;
      const next = Math.abs(want - cur) < 0.5 ? want : cur + (want - cur) * Math.min(1, dt * 14);
      if (entry.lift === undefined || Math.abs(next - entry.lift) > 0.05) {
        entry.lift = next;
        entry.el.style.setProperty('--lift', `${next.toFixed(1)}px`);
      }
    });
  };

  const pad2 = (n) => String(Math.max(0, Math.floor(n))).padStart(2, '0');
  const updateHud = (dt, rpm) => {
    hudClock += dt;
    if (!hud || hudClock < 0.08) return;
    hudClock = 0;
    const kRpm = clamp(rpm / 13000, 0, 1);
    if (hud.rpm) hud.rpm.textContent = String(Math.round(rpm / 10) * 10).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    if (hud.rpmBar) hud.rpmBar.style.transform = `scaleX(${kRpm.toFixed(3)})`;
    if (hud.engine) {
      const state = fire < 0 ? 'OFF' : fire < 0.6 ? 'CRANK' : rpm > 7000 ? 'BLIP' : fire > 5.3 ? 'CUT' : 'IDLE';
      if (hud.engine.textContent !== state) hud.engine.textContent = state;
      hud.engine.dataset.on = fire >= 0 ? '1' : '0';
    }
    // blanket temperatures drift around their set point
    ['tFL', 'tFR', 'tRL', 'tRR'].forEach((key, k) => {
      tyreT[k] = clamp(tyreT[k] + (rand() - 0.5) * 0.18 + (80.5 - tyreT[k]) * 0.02, 78, 83);
      if (hud[key]) hud[key].textContent = `${tyreT[k].toFixed(1)}°`;
    });
    if (hud.clock) {
      const left = Math.max(0, 60 * 60 - (performance.now() - sessionStart) / 1000);
      hud.clock.textContent = `${pad2(left / 60)}:${pad2(left % 60)}`;
    }
  };

  // ------------------------------------------------------------------ the room in the car's paint
  // The workshop photo lights the room, but gloss paint should mirror this garage: the light panels as
  // streaks along the bodywork, the white walls, the floor. Once the photo is in (or given up on), the
  // room is photographed from where the car stands, with the car taken out and every light at full, and
  // that picture becomes the car's reflections. It is the photo's size, so no shader has to be rebuilt.
  // On screen the light panels are held down so they do not dazzle; a real panel is many times brighter
  // than the walls round it, so in the picture they are given that brightness back, and the clear coat
  // carries them as the long white streaks a gloss car shows under a garage ceiling.
  // The picture also lights the car softly from all round, so it is kept near the photo's strength there.
  let carEnv = null;
  const CAR_ENV = 0.45;
  const PANEL_IN_PAINT = 8;
  const captureCarEnv = (panel = PANEL_IN_PAINT) => {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const saved = {
      leds: ledRows.map((m) => m.emissiveIntensity),
      box: boxLed.emissiveIntensity,
      rects: rectLights.map((l) => l.intensity),
      spot: carSpot.intensity,
      hemi: hemi.intensity
    };
    ledRows.forEach((m) => (m.emissiveIntensity = LED_ON * panel));
    boxLed.emissiveIntensity = LED_ON * panel;
    rectLights.forEach((l) => (l.intensity = RECT_FULL));
    carSpot.intensity = SPOT_FULL;
    hemi.intensity = HEMI_FULL;
    car.visible = false;
    // the floor keeps the reflection it has instead of drawing the room again for each side of the cube
    const reflect = reflector?.onBeforeRender;
    if (reflector) reflector.onBeforeRender = () => {};
    carEnv = pmrem.fromScene(scene, 0, 0.05, 60, { size: 256, position: new THREE.Vector3(0, 0.75, CAR_Z) });
    if (reflector) reflector.onBeforeRender = reflect;
    car.visible = true;
    ledRows.forEach((m, i) => (m.emissiveIntensity = saved.leds[i]));
    boxLed.emissiveIntensity = saved.box;
    rectLights.forEach((l, i) => (l.intensity = saved.rects[i]));
    carSpot.intensity = saved.spot;
    hemi.intensity = saved.hemi;
    pmrem.dispose();
    disposables.push(carEnv);
    car.traverse((o) => {
      if (!o.isMesh) return;
      for (const m of Array.isArray(o.material) ? o.material : [o.material]) {
        if (!m?.isMeshStandardMaterial) continue;
        m.envMap = carEnv.texture;
        m.envMapIntensity = CAR_ENV;
      }
    });
  };

  const tick = (now, dt) => {
    time += dt;
    skyUniforms.uTime.value = time;
    if (lensPass) lensPass.uniforms.uTime.value = time;
    if (!carEnv && (envReady || performance.now() - sessionStart > 2500)) captureCarEnv();
    updateIntro(dt);
    updateStations(dt);
    updateScreens(dt);
    const rpm = updateCar(dt);
    updateCamera(dt, now);
    if (pointerDirty) {
      pointerDirty = false;
      setHover(pick());
    }
    camera.position.add(shake);
    camera.updateMatrixWorld();
    updateLabels(dt);
    render();
    camera.position.sub(shake);
    updateHud(dt, rpm);
  };

  let raf = 0;
  const loop = () => {
    raf = requestAnimationFrame(loop);
    const now = performance.now();
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    tick(now, dt);
  };
  const start = () => {
    if (running) return;
    running = true;
    last = performance.now();
    raf = requestAnimationFrame(loop);
  };
  const stop = () => {
    running = false;
    cancelAnimationFrame(raf);
  };
  const onVisibility = () => {
    if (document.hidden || paused) stop();
    else start();
  };
  document.addEventListener('visibilitychange', onVisibility);
  onVisibility();

  // canvases drawn before the web font arrived are drawn again
  const redrawAll = () => {
    projectScreens.forEach((e) => {
      paintScreenBase(e.g2d, e.canvas.width, e.canvas.height, e.p, { ...screenOpts(e), t: reducedMotion ? 3 : performance.now() / 1000 });
      e.tex.needsUpdate = true;
    });
    drawRunPlan(boardCanvases.front.g, 1024, 700);
    boardCanvases.front.tex.needsUpdate = true;
    drawCareer(boardCanvases.back.g, 1024, 700);
    boardCanvases.back.tex.needsUpdate = true;
    plaques.forEach((p) => {
      drawPlaque(p.g, p.c, 256, 112);
      p.tex.needsUpdate = true;
    });
    drawSim(simCanvas.g, 1024, 576);
    simCanvas.tex.needsUpdate = true;
  };
  document.fonts?.ready.then(() => {
    if (disposed) return;
    redrawAll();
    if (!carFontReady) repaintCar(); // the livery's numbers and name in the site's typeface
  });

  // ------------------------------------------------------------------ public API
  return {
    bindLabel(id, el) {
      if (!el) {
        labels.delete(id);
        return;
      }
      const st = stations.get(id);
      if (st) labels.set(id, { el, pos: st.anchor });
      measureClock = Infinity;
    },
    bindHud(refs) {
      hud = refs;
    },
    setHighlight({ hover = null, selected = null } = {}) {
      stations.forEach((st) => {
        st.hover = st.id === hover;
        st.sel = st.id === selected;
      });
    },
    setLanguage(next) {
      if (next === language) return;
      language = next;
      measureClock = Infinity;
      redrawAll();
    },
    /** One of the set views: 'pitlane', 'inside' or 'top'. */
    setView(name) {
      if (!VIEWS[name]) return;
      view = name;
      focused = null;
      savedPose = null;
      diving = null;
      lastInteraction = performance.now();
      if (introT < 50) finishIntro();
      flyTo(VIEWS[name], 1300);
    },
    /** Flies to a project screen or a station; null flies back to where the camera was. */
    focus(id, { instant = false } = {}) {
      if (introT < 50) finishIntro();
      lastInteraction = performance.now();
      diving = null;
      if (!id) {
        if (focused && savedPose) flyTo(savedPose, instant ? 0 : 1000);
        focused = null;
        savedPose = null;
        return;
      }
      const st = stations.get(id);
      if (!st) return;
      if (!focused) savedPose = { pos: camera.position.clone(), target: controls.target.clone() };
      focused = id;
      flyTo(typeof st.pose === 'function' ? st.pose() : st.pose, instant ? 0 : 1100);
    },
    /**
     * Flies into a project's screen until it fills the view, by way of the wall when the camera is out
     * in the garage, and calls onArrive once there. The wall stays the place to come back to.
     */
    enterScreen(id, { onArrive = null, instant = false } = {}) {
      const e = projectScreens.find((s2) => s2.p.id === id);
      if (!e) return;
      if (introT < 50) finishIntro();
      lastInteraction = performance.now();
      if (!focused) savedPose = { pos: camera.position.clone(), target: controls.target.clone() };
      focused = 'projects';
      diving = id;
      if (instant) flyTo(divePose(e), 0, onArrive);
      else if (camera.position.z > BOX_REAR + 0.5) flyTo(wallPose(), 1000, () => flyTo(divePose(e), 850, onArrive));
      else flyTo(divePose(e), 950, onArrive);
    },
    /** Pulls back out of a screen to the whole wall. */
    leaveScreen({ instant = false } = {}) {
      diving = null;
      focused = 'projects';
      lastInteraction = performance.now();
      flyTo(wallPose(), instant ? 0 : 900);
    },
    /** Starts the car's engine on its stands. */
    fireUp,
    /** Width in pixels of a panel covering the right side of the view (0 when none). */
    setInset(px) {
      insetWant = Math.max(0, px || 0);
    },
    setPaused(value) {
      paused = value;
      onVisibility();
    },
    /** Runs the scene forward without waiting for the browser (for checks in development). */
    /** Development only: puts the camera at a pose, for checking the scene from fixed angles. */
    look(px, py, pz, tx, ty, tz) {
      if (!import.meta.env.DEV) return;
      lastInteraction = performance.now() + 1e9;
      flyTo(pose(px, py, pz, tx, ty, tz), 0);
    },
    /** Development only: the renderer and the lights, for tuning the look in the browser. */
    get dbg() {
      if (!import.meta.env.DEV) return undefined;
      return { THREE, renderer, scene, camera, bloomPass, lensPass, hemi, flood, carSpot, rectLights, mats, panelBeams, car };
    },
    /** Development only: photographs the room into the car's paint again, the light panels at this brightness. */
    recaptureCarEnv(panel) {
      if (!import.meta.env.DEV) return;
      if (carEnv) carEnv.dispose();
      captureCarEnv(panel);
    },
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
      if (introT > 50) return;
      finishIntro();
      flyTo(VIEWS.pitlane, 0);
    },
    dispose() {
      disposed = true;
      stop();
      document.removeEventListener('visibilitychange', onVisibility);
      ro.disconnect();
      dom.removeEventListener('pointermove', onMove);
      dom.removeEventListener('pointermove', onDrag);
      dom.removeEventListener('pointerleave', onLeave);
      dom.removeEventListener('pointerdown', onDown);
      dom.removeEventListener('pointerup', onUp);
      dom.removeEventListener('wheel', onWheel);
      controls.dispose();
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        const list = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
        list.forEach((m) => {
          if (m.map) m.map.dispose();
          m.dispose();
        });
      });
      reflector?.dispose();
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
