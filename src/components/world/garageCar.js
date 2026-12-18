// Car #77 for the garage: a single-seater standing on its wheels, nobody in it.
// Proportions follow the 2026 cars: 3.4 m wheelbase, 1.9 m wide, 18-inch wheels on narrower tyres,
// a long low nose on a four-element front wing, downwash sidepods over a deep undercut, a narrow
// engine cover and a spoon rear wing whose tips roll down into the endplates (no beam wing, as in 2026).
// Painted after the team's 2026 car (RB22): gloss cobalt blue that deepens where the bodywork turns
// under, a nose that runs from yellow through orange to a red tip, a yellow-and-orange airbox, red
// front-wing flaps, black rear wing and halo, and the number in a white roundel on the nose. The team's
// name goes on the engine cover, nose and endplates (a fan's homage, in the site's typeface; see
// garageBrand.js) and HOPE77 where the title sponsor would be; the team's logo artwork and the
// sponsors' names are left off. Bare carbon is a 2x2 twill; the tyres carry their compound's name and
// the bodywork the high-voltage sign every car has beside the cockpit. The paint's reflections are the
// garage itself, photographed into it by garageEngine.js. Local axes: +z forward, +y up, the ground at y = 0.

import * as THREE from 'three/webgpu';
import { drawTeamName } from './garageBrand';

const BLUE = '#192670'; // gloss cobalt, the car's main colour
const BLUE_DEEP = '#0a1033'; // where the bodywork turns under, out of the light
const BLUE_LIGHT = '#22389a'; // upper surfaces facing the sky
const RED = '#d22a33';
const YELLOW = '#f5c22b';
const ORANGE = '#ee7a1e';
const GLOSS_BLACK = '#0c0d10';
const UP = new THREE.Vector3(0, 1, 0);
/** Front and rear axles stand this far ahead of and behind the car's middle (half the wheelbase). */
export const AXLE_Z = 1.7;
// The bodywork is drawn to the earlier, larger cars and drawn in to the 2026 size as a whole
const SHRINK_X = 0.95;
const SHRINK_Z = 0.944;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, v) => {
  const t = clamp((v - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

/** A tyre in its warmer, axle along x: a quilted blanket over the tread and both sidewalls. */
export function warmerGeometry(w, segments = 48) {
  const profile = [
    [0.235, -w / 2 - 0.014],
    [0.33, -w / 2 - 0.018],
    [0.362, -w / 2 - 0.01],
    [0.377, -w / 2 + 0.014],
    [0.381, 0],
    [0.377, w / 2 - 0.014],
    [0.362, w / 2 + 0.01],
    [0.33, w / 2 + 0.018],
    [0.235, w / 2 + 0.014]
  ].map(([r, y]) => new THREE.Vector2(r, y));
  return new THREE.LatheGeometry(profile, segments).rotateZ(Math.PI / 2);
}

/** Tyre-warmer fabric: dark quilting, the compound's colour band and a small label patch with the car number. */
export function warmerMaterial({ makeCanvas, toTexture, font }, band) {
  const [cv, g] = makeCanvas(512, 128);
  g.fillStyle = '#1c1e22';
  g.fillRect(0, 0, 512, 128);
  g.lineWidth = 2;
  for (let x = 0; x < 512; x += 32) {
    g.strokeStyle = 'rgba(0,0,0,0.55)';
    g.beginPath();
    g.moveTo(x, 0);
    g.lineTo(x, 128);
    g.stroke();
    g.strokeStyle = 'rgba(255,255,255,0.06)';
    g.beginPath();
    g.moveTo(x + 2, 0);
    g.lineTo(x + 2, 128);
    g.stroke();
  }
  g.fillStyle = band;
  g.fillRect(0, 18, 512, 6);
  g.fillRect(0, 104, 512, 6);
  g.fillStyle = '#d8dbe0';
  g.fillRect(230, 46, 52, 36);
  g.fillStyle = '#1c1e22';
  g.font = `700 18px ${font}`;
  g.textAlign = 'center';
  g.fillText('77', 256, 71);
  return new THREE.MeshStandardMaterial({ color: '#ffffff', map: toTexture(cv), roughness: 0.95 });
}

/** Monotone cubic through (xs, ys), xs ascending: smooth, and it never overshoots a step. */
function monotone(xs, ys) {
  const n = xs.length;
  const d = [];
  const m = new Array(n);
  for (let i = 0; i < n - 1; i++) d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
  m[0] = d[0];
  m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
  for (let i = 0; i < n - 1; i++) {
    if (d[i] === 0) {
      m[i] = 0;
      m[i + 1] = 0;
      continue;
    }
    const a = m[i] / d[i];
    const b = m[i + 1] / d[i];
    const s = a * a + b * b;
    if (s > 9) {
      const k = 3 / Math.sqrt(s);
      m[i] = k * a * d[i];
      m[i + 1] = k * b * d[i];
    }
  }
  return (x) => {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[n - 1]) return ys[n - 1];
    let i = 0;
    while (x > xs[i + 1]) i++;
    const h = xs[i + 1] - xs[i];
    const t = (x - xs[i]) / h;
    const t2 = t * t;
    const t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * ys[i] + (t3 - 2 * t2 + t) * h * m[i] + (-2 * t3 + 3 * t2) * ys[i + 1] + (t3 - t2) * h * m[i + 1];
  };
}

// Bodywork: one surface from the nose tip to the gearbox, sidepods included. Each row is the
// cross-section at z: m tub half width, b bottom, u bottom half width (the undercut), lo and hi the
// sidepod's lower lip and upper shoulder, p sidepod half width, s tub side top, top the spine,
// ck 1 where the cockpit is open.
const BODY = [
  // z      m      b      u      lo     hi     p      s      top    ck
  [2.935, 0.022, 0.105, 0.02, 0.12, 0.14, 0.022, 0.15, 0.16, 0],
  [2.88, 0.055, 0.095, 0.05, 0.115, 0.16, 0.055, 0.18, 0.205, 0],
  [2.72, 0.088, 0.105, 0.078, 0.13, 0.205, 0.088, 0.235, 0.265, 0],
  [2.4, 0.13, 0.125, 0.112, 0.16, 0.27, 0.13, 0.305, 0.35, 0],
  [2.0, 0.178, 0.13, 0.155, 0.19, 0.34, 0.178, 0.385, 0.44, 0],
  [1.6, 0.222, 0.125, 0.195, 0.21, 0.41, 0.222, 0.46, 0.525, 0],
  [1.2, 0.272, 0.11, 0.238, 0.22, 0.47, 0.272, 0.528, 0.596, 0],
  [0.86, 0.312, 0.08, 0.268, 0.23, 0.515, 0.318, 0.572, 0.638, 0],
  [0.8, 0.322, 0.07, 0.278, 0.33, 0.548, 0.328, 0.582, 0.648, 0],
  [0.74, 0.332, 0.065, 0.28, 0.362, 0.565, 0.68, 0.588, 0.654, 0],
  [0.62, 0.346, 0.06, 0.28, 0.348, 0.574, 0.76, 0.596, 0.66, 0],
  [0.5, 0.356, 0.06, 0.28, 0.336, 0.575, 0.786, 0.6, 0.66, 1],
  [0.2, 0.37, 0.06, 0.285, 0.31, 0.56, 0.8, 0.613, 0.665, 1],
  [-0.1, 0.376, 0.06, 0.3, 0.285, 0.52, 0.786, 0.634, 0.69, 1],
  [-0.3, 0.374, 0.06, 0.31, 0.27, 0.48, 0.746, 0.66, 0.725, 1],
  [-0.42, 0.368, 0.06, 0.315, 0.262, 0.455, 0.716, 0.672, 0.745, 0],
  [-0.6, 0.348, 0.06, 0.32, 0.245, 0.42, 0.67, 0.675, 0.745, 0],
  [-0.9, 0.29, 0.06, 0.31, 0.215, 0.35, 0.566, 0.645, 0.72, 0],
  [-1.3, 0.2, 0.06, 0.27, 0.175, 0.27, 0.39, 0.555, 0.625, 0],
  [-1.7, 0.135, 0.06, 0.2, 0.145, 0.22, 0.25, 0.45, 0.505, 0],
  [-2.05, 0.1, 0.09, 0.12, 0.15, 0.2, 0.15, 0.36, 0.405, 0],
  [-2.32, 0.07, 0.14, 0.06, 0.17, 0.22, 0.085, 0.29, 0.325, 0]
];
const Z_FRONT = BODY[0][0];
const Z_BACK = BODY[BODY.length - 1][0];
const BODY_KEYS = ['m', 'b', 'u', 'lo', 'hi', 'p', 's', 'top', 'ck'];
const bodyParams = (() => {
  const rows = [...BODY].reverse();
  const xs = rows.map((r) => r[0]);
  const fns = BODY_KEYS.map((_, k) => monotone(xs, rows.map((r) => r[k + 1])));
  return (z) => {
    const o = {};
    BODY_KEYS.forEach((key, k) => (o[key] = fns[k](z)));
    return o;
  };
})();

/** The 13 control points of the right half of the section at z, from the bottom centre round to the top centre. */
function sectionAt(z) {
  const q = bodyParams(z);
  const { m, b, lo, hi, s, top } = q;
  const p = Math.max(q.p, m);
  const u = Math.min(q.u, p);
  const ck = clamp(q.ck, 0, 1);
  const pod = clamp((p - m) / 0.12, 0, 1);
  return [
    [0, b],
    [u * 0.55, b],
    [u, b + 0.008],
    [u + (p - u) * 0.55, lo - (lo - b) * 0.38],
    [p - 0.016 * pod, lo],
    [p, lo + (hi - lo) * 0.5],
    [p - 0.022 * pod, hi],
    [p - (p - m) * 0.42, hi + (s - hi) * 0.38],
    [m, s - 0.012],
    [lerp(m * 0.86, 0.268, ck), lerp(s + (top - s) * 0.42, s + 0.006, ck)],
    [lerp(m * 0.55, 0.245, ck), lerp(s + (top - s) * 0.76, s - 0.004, ck)],
    [lerp(m * 0.25, 0.232, ck), lerp(top - 0.004, 0.36, ck)],
    [0, lerp(top, 0.36, ck)]
  ];
}

// Catmull-Rom weights and their derivative, for a point between control points i and i + 1
const crw = (f) => {
  const f2 = f * f;
  const f3 = f2 * f;
  return [(-f3 + 2 * f2 - f) / 2, (3 * f3 - 5 * f2 + 2) / 2, (-3 * f3 + 4 * f2 + f) / 2, (f3 - f2) / 2];
};
const crd = (f) => {
  const f2 = f * f;
  return [(-3 * f2 + 4 * f - 1) / 2, (9 * f2 - 10 * f) / 2, (-9 * f2 + 8 * f + 1) / 2, (3 * f2 - 2 * f) / 2];
};
/** Control point k of a section, mirrored past either end so the centre line stays smooth. */
const ctrl = (sec, k) => {
  if (k < 0) return [-sec[-k][0], sec[-k][1]];
  if (k > 12) return [-sec[24 - k][0], sec[24 - k][1]];
  return sec[k];
};
/** Weights for profile position t (0 bottom centre .. 12 top centre). */
const profileWeights = (t) => {
  const i = Math.min(11, Math.floor(t));
  const f = t - i;
  return { i, w: crw(f), d: crd(f) };
};
const profilePoint = (sec, pw, out) => {
  let x = 0;
  let y = 0;
  let tx = 0;
  let ty = 0;
  for (let j = 0; j < 4; j++) {
    const c = ctrl(sec, pw.i - 1 + j);
    x += pw.w[j] * c[0];
    y += pw.w[j] * c[1];
    tx += pw.d[j] * c[0];
    ty += pw.d[j] * c[1];
  }
  const l = Math.hypot(tx, ty) || 1;
  out[0] = x;
  out[1] = y;
  out[2] = ty / l; // outward normal of the right half: the tangent turned a quarter clockwise
  out[3] = -tx / l;
  return out;
};

/**
 * @returns {{ car: THREE.Group, body: THREE.Group, wheels: THREE.Group[], rainLight: THREE.Material,
 *   exhaust: THREE.Material, wheel: THREE.Group, wheelScreen: THREE.Material, repaint: () => void,
 *   frontWing: THREE.Mesh[] }}
 */
export function buildCar({ makeCanvas, toTexture, font, lite = false }) {
  const car = new THREE.Group();
  const body = new THREE.Group(); // everything that rocks on the suspension when the engine runs
  car.add(body);
  const wheels = [];

  // gloss paint under a hard clear coat: the sharp reflections are the clear coat's, the colour coat
  // beneath it only softly sheened
  const paint = (color, roughness = 0.42) =>
    new THREE.MeshPhysicalMaterial({ color, roughness, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.05 });
  const blue = paint(BLUE);
  const glossBlack = paint(GLOSS_BLACK, 0.38);
  // carbon fibre: a 2x2 twill of flat tows, each a little brighter along its middle, the tows running
  // across a shade lighter than those running along, as bare carbon looks under its resin. (Telling the
  // light the fibres' direction instead turns some of the thin parts' shading to nonsense, which the bloom
  // then spreads over the whole picture.)
  const TOW = 16;
  const WEAVE = 256;
  const across = (i, j) => ((i + j) & 3) < 2;
  const carbonTex = (() => {
    const [cv, g] = makeCanvas(WEAVE, WEAVE);
    g.lineWidth = 1;
    for (let j = 0; j < WEAVE / TOW; j++) {
      for (let i = 0; i < WEAVE / TOW; i++) {
        const x = i * TOW;
        const y = j * TOW;
        const a = across(i, j);
        const grad = a ? g.createLinearGradient(x, y, x, y + TOW) : g.createLinearGradient(x, y, x + TOW, y);
        grad.addColorStop(0, '#07080a');
        grad.addColorStop(0.5, a ? '#22252b' : '#1b1e23');
        grad.addColorStop(1, '#07080a');
        g.fillStyle = grad;
        g.fillRect(x, y, TOW, TOW);
        g.strokeStyle = 'rgba(255, 255, 255, 0.035)';
        for (let k = 3; k < TOW; k += 4) {
          g.beginPath();
          if (a) {
            g.moveTo(x, y + k + 0.5);
            g.lineTo(x + TOW, y + k + 0.5);
          } else {
            g.moveTo(x + k + 0.5, y);
            g.lineTo(x + k + 0.5, y + TOW);
          }
          g.stroke();
        }
      }
    }
    const tex = toTexture(cv);
    tex.repeat.set(12, 12);
    return tex;
  })();
  const carbon = new THREE.MeshPhysicalMaterial({
    color: '#ffffff',
    map: carbonTex,
    roughness: 0.36,
    metalness: 0.15,
    clearcoat: 1,
    clearcoatRoughness: 0.08
  });
  const black = new THREE.MeshStandardMaterial({ color: '#07080a', roughness: 0.7 });
  const metal = new THREE.MeshStandardMaterial({ color: '#9aa1a8', roughness: 0.25, metalness: 0.95 });
  const add = (geo, mat, x = 0, y = 0, z = 0, parent = body) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };
  /** A suspension arm between two points: a flattened, aerofoil-like section, wide along the car. */
  const susp = new THREE.Group(); // the wishbones and rods, drawn in with the bodywork
  car.add(susp);
  const arm = (a, b, w = 0.024, h = 0.008, mat = carbon, parent = susp) => {
    const A = new THREE.Vector3(...a);
    const B = new THREE.Vector3(...b);
    const geo = new THREE.CylinderGeometry(1, 1, 1, 10).scale(h, A.distanceTo(B), w);
    geo.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(UP, B.clone().sub(A).normalize()));
    const m = add(geo, mat, 0, 0, 0, parent);
    m.position.copy(A).add(B).multiplyScalar(0.5);
    return m;
  };

  /**
   * Rounded-box loft through sections [z, half width, bottom, top], front to back (airbox, mirrors,
   * crash box). With colorAt(y, z) the paint is laid on per vertex (the material needs vertexColors).
   */
  const pod = (sections, mat, { x = 0, e = 0.55, segs = lite ? 20 : 32, colorAt = null } = {}) => {
    const rows = [];
    for (let s = 0; s < sections.length - 1; s++) {
      const p0 = sections[Math.max(0, s - 1)];
      const p1 = sections[s];
      const p2 = sections[s + 1];
      const p3 = sections[Math.min(sections.length - 1, s + 2)];
      for (let k = 0; k < 4; k++) {
        const w = crw(k / 4);
        rows.push(p1.map((_, j) => w[0] * p0[j] + w[1] * p1[j] + w[2] * p2[j] + w[3] * p3[j]));
      }
    }
    rows.push(sections[sections.length - 1]);
    const pos = [];
    const idx = [];
    rows.forEach(([z, w, b, t]) => {
      const mid = (b + t) / 2;
      const hh = Math.max(0.003, (t - b) / 2);
      for (let k = 0; k <= segs; k++) {
        const a = -Math.PI / 2 + (k / segs) * Math.PI * 2;
        const cx = Math.cos(a);
        const cy = Math.sin(a);
        pos.push(x + Math.sign(cx) * Math.abs(cx) ** e * Math.max(0.003, w), mid + Math.sign(cy) * Math.abs(cy) ** e * hh, z);
      }
    });
    const R = segs + 1;
    for (let r = 0; r < rows.length - 1; r++) {
      for (let k = 0; k < segs; k++) {
        const a = r * R + k;
        idx.push(a, a + R, a + 1, a + 1, a + R, a + R + 1);
      }
    }
    // end caps
    for (const [row, flip] of [[0, false], [rows.length - 1, true]]) {
      const [z, , b, t] = rows[row];
      const c = pos.length / 3;
      pos.push(x, (b + t) / 2, z);
      for (let k = 0; k < segs; k++) idx.push(...(flip ? [c, row * R + k + 1, row * R + k] : [c, row * R + k, row * R + k + 1]));
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    // no weave on these panels: a carbon one takes the texture's one colour, as it always has
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array((pos.length / 3) * 2), 2));
    if (colorAt) {
      const col = [];
      const c = new THREE.Color();
      for (let k = 0; k < pos.length; k += 3) {
        c.set(colorAt(pos[k + 1], pos[k + 2]));
        col.push(c.r, c.g, c.b);
      }
      geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    }
    geo.setIndex(idx);
    geo.computeVertexNormals();
    return add(geo, mat);
  };

  // ---------------------------------------------------------------- the bodywork and its livery
  const TW = lite ? 1024 : 1536;
  const TH = lite ? 512 : 768;
  const [liveryCanvas, lg] = makeCanvas(TW, TH);
  const liveryTex = toTexture(liveryCanvas, { repeat: false });
  liveryTex.anisotropy = 8;

  /** Text drawn once and read back as pixels, for projecting onto the bodywork. */
  const decal = (text, w, h, { size, italic = true, stroke = null }) => {
    const [cv, g] = makeCanvas(w, h);
    g.font = `${italic ? 'italic ' : ''}800 ${size}px ${font}`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    if (stroke) {
      g.lineJoin = 'round';
      g.lineWidth = size * 0.12;
      g.strokeStyle = stroke;
      g.strokeText(text, w / 2, h / 2 + size * 0.04);
    }
    g.fillStyle = '#ffffff';
    g.fillText(text, w / 2, h / 2 + size * 0.04);
    return { w, h, data: g.getImageData(0, 0, w, h).data };
  };
  /** Any drawing, read back as pixels. */
  const decalOf = (w, h, draw) => {
    const [cv, g] = makeCanvas(w, h);
    draw(g, w, h);
    return { w, h, data: g.getImageData(0, 0, w, h).data };
  };
  /** Index of the decal pixel at (u, v), or -1 outside it or where it is clear. */
  const sampleDecal = (d, u, v) => {
    if (u < 0 || u >= 1 || v < 0 || v >= 1) return -1;
    const i = (Math.floor(v * d.h) * d.w + Math.floor(u * d.w)) * 4;
    return d.data[i + 3] ? i : -1;
  };
  const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const C_BLUE = hex(BLUE);
  const C_DEEP = hex(BLUE_DEEP);
  const C_LIGHT = hex(BLUE_LIGHT);
  const C_RED = hex(RED);
  const C_YELLOW = hex(YELLOW);
  const C_ORANGE = hex(ORANGE);
  const C_CARBON = [20, 22, 26];
  const C_INLET = [6, 7, 9];
  const C_PAD = [28, 30, 34];
  const mixC = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];

  /** Paints the livery texture: every texel is a point on the body, coloured by where it is. */
  const repaint = () => {
    const num = decal('77', 256, 160, { size: 136, stroke: RED });
    const word = decal('HOPE77', 640, 112, { size: 92, italic: false });
    const logo = decalOf(512, 192, (g, w, h) => drawTeamName(g, w / 2, h / 2, 92, RED, font, { sub: 'RACING', subColor: '#ffffff', outline: '#ffffff' }));
    const noseWord = decalOf(512, 112, (g, w, h) => drawTeamName(g, w / 2, h / 2, 74, RED, font, { outline: '#ffffff' }));
    // the race number in a white roundel with a red rim, on top of the nose
    const roundel = decalOf(256, 256, (g, w, h) => {
      g.fillStyle = RED;
      g.beginPath();
      g.arc(w / 2, h / 2, w / 2 - 2, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.arc(w / 2, h / 2, w / 2 - 16, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = BLUE_DEEP;
      g.font = `italic 800 ${w * 0.5}px ${font}`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText('77', w / 2 - 4, h / 2 + w * 0.03);
    });
    // the high-voltage warning every car carries beside the cockpit: a black bolt in a yellow triangle
    const hazard = decalOf(128, 112, (g, w, h) => {
      const tri = (inset) => {
        g.beginPath();
        g.moveTo(w / 2, 4 + inset * 1.6);
        g.lineTo(w - 4 - inset * 1.4, h - 4 - inset * 0.7);
        g.lineTo(4 + inset * 1.4, h - 4 - inset * 0.7);
        g.closePath();
        g.fill();
      };
      g.lineJoin = 'round';
      g.fillStyle = '#111215';
      tri(0);
      g.fillStyle = YELLOW;
      tri(8);
      g.fillStyle = '#111215';
      g.beginPath();
      [[68, 36], [52, 66], [63, 66], [56, 92], [78, 58], [66, 58], [74, 36]].forEach(([x, y], k) => (k ? g.lineTo(x, y) : g.moveTo(x, y)));
      g.closePath();
      g.fill();
    });
    const img = lg.createImageData(TW, TH);
    const data = img.data;
    const rows = [];
    for (let r = 0; r < TH; r++) {
      const v = 1 - (r + 0.5) / TH;
      const side = v < 0.5 ? 1 : -1;
      const t = side > 0 ? v * 24 : (1 - v) * 24;
      rows.push({ side, t, pw: profileWeights(t) });
    }
    const pt = [0, 0, 0, 0];
    let seed = 7;
    for (let c = 0; c < TW; c++) {
      const z = Z_FRONT - ((c + 0.5) / TW) * (Z_FRONT - Z_BACK);
      const sec = sectionAt(z);
      const ck = clamp(bodyParams(z).ck, 0, 1);
      for (let r = 0; r < TH; r++) {
        const { side, t, pw } = rows[r];
        profilePoint(sec, pw, pt);
        const y = pt[1];
        const nx = pt[2];
        const ny = pt[3];
        // gloss cobalt, deepening to near black-blue as the surface turns away from the sky
        let col = mixC(C_DEEP, C_BLUE, smooth(-0.55, 0.2, ny));
        col = mixC(col, C_LIGHT, smooth(0.45, 0.95, ny) * 0.8);
        // the nose: yellow on top behind the tip, running through orange to a red tip
        if (t > 2.6 && z > 2.16) {
          const topK = smooth(0.05, 0.45, ny) * smooth(2.16, 2.3, z);
          const sun = z > 2.84 ? C_RED : z > 2.5 ? mixC(C_ORANGE, C_RED, smooth(2.7, 2.84, z)) : mixC(C_YELLOW, C_ORANGE, smooth(2.32, 2.6, z));
          col = mixC(col, sun, z > 2.86 ? 1 : topK);
        }
        if (t < 2.4) col = C_CARBON; // underside and the floor of the undercut: bare carbon
        // sidepod inlet: the forward face of each pod is open
        if (z < 0.803 && z > 0.742 && t > 3.6 && t < 7.4) col = C_INLET;
        // cockpit: dark inside, a padded rim
        if (ck > 0.5) {
          if (t > 10.55) col = C_INLET;
          else if (t > 9.9) col = C_PAD;
        }
        let rr = col[0];
        let gg = col[1];
        let bb = col[2];
        // decals: the number in its roundel on the nose and at the back of the engine cover, the
        // team's name on the engine cover and the nose, HOPE77 large across the sidepods
        let di = -1;
        let dc = null;
        if (ny > 0.5 && z < 2.1 && z > 1.92) {
          dc = roundel;
          // reads from in front of the car: +x to the right, the tops of the digits toward the cockpit
          di = sampleDecal(roundel, (0.09 + side * pt[0]) / 0.18, (z - 1.92) / 0.18);
        } else if (nx > 0.3 && z < -0.62 && z > -1.34 && t > 6.3) {
          dc = logo;
          di = sampleDecal(logo, side > 0 ? (-0.62 - z) / 0.72 : (z + 1.34) / 0.72, (0.65 - y) / 0.27);
        } else if (nx > 0.3 && z < -1.46 && z > -1.76 && t > 6.0) {
          dc = num;
          di = sampleDecal(num, side > 0 ? (-1.46 - z) / 0.3 : (z + 1.76) / 0.3, (0.45 - y) / 0.13);
        } else if (nx > 0.5 && z < 2.62 && z > 2.22 && t > 3) {
          dc = noseWord;
          di = sampleDecal(noseWord, side > 0 ? (2.62 - z) / 0.4 : (z - 2.22) / 0.4, (0.27 - y) / 0.09);
        } else if (nx > 0.55 && z < 0.68 && z > 0.56 && y > 0.42 && y < 0.53) {
          dc = hazard;
          di = sampleDecal(hazard, side > 0 ? (0.68 - z) / 0.12 : (z - 0.56) / 0.12, (0.53 - y) / 0.11);
        } else if (nx > 0.55 && z < 0.5 && z > -0.5) {
          dc = word;
          di = sampleDecal(word, side > 0 ? (0.5 - z) / 1.0 : (z + 0.5) / 1.0, (0.525 - y) / 0.175);
        }
        if (di >= 0) {
          const k = dc.data[di + 3] / 255;
          rr += (dc.data[di] - rr) * k;
          gg += (dc.data[di + 1] - gg) * k;
          bb += (dc.data[di + 2] - bb) * k;
        }
        // shut lines between the panels
        if (Math.abs(z - 1.0) < 0.003 || (Math.abs(z + 0.64) < 0.003 && t > 6) || (Math.abs(z + 1.52) < 0.003 && t > 5)) {
          rr *= 0.55;
          gg *= 0.55;
          bb *= 0.55;
        }
        // the faintest grain, so large panels are not perfectly flat under the clear coat
        seed = (seed * 16807) % 2147483647;
        const n = 1 + ((seed / 2147483647) - 0.5) * 0.015;
        const o = (r * TW + c) * 4;
        data[o] = clamp(rr * n, 0, 255);
        data[o + 1] = clamp(gg * n, 0, 255);
        data[o + 2] = clamp(bb * n, 0, 255);
        data[o + 3] = 255;
      }
    }
    lg.putImageData(img, 0, 0);
    liveryTex.needsUpdate = true;
  };
  repaint();

  {
    const step = lite ? 0.07 : 0.035;
    const zset = new Set(BODY.map((r) => r[0]));
    for (let z = Z_FRONT; z > Z_BACK; z -= step) zset.add(Math.round(z * 10000) / 10000);
    const zs = [...zset].sort((a, b) => b - a);
    const SUB = lite ? 3 : 4;
    const ring = [];
    for (let k = 0; k <= 12 * SUB; k++) ring.push([1, k / SUB]);
    for (let k = 12 * SUB - 1; k >= 0; k--) ring.push([-1, k / SUB]);
    const ringW = ring.map(([, t]) => profileWeights(t));
    const pos = [];
    const uv = [];
    const idx = [];
    const pt = [0, 0, 0, 0];
    zs.forEach((z) => {
      const sec = sectionAt(z);
      ring.forEach(([side, t], k) => {
        profilePoint(sec, ringW[k], pt);
        pos.push(side * pt[0], pt[1], z);
        uv.push((Z_FRONT - z) / (Z_FRONT - Z_BACK), side > 0 ? t / 24 : 1 - t / 24);
      });
    });
    const R = ring.length;
    for (let r = 0; r < zs.length - 1; r++) {
      for (let k = 0; k < R - 1; k++) {
        const a = r * R + k;
        const b = a + R;
        idx.push(a, b, a + 1, a + 1, b, b + 1);
      }
    }
    // end caps on their own vertices, so the shading round the rim stays smooth
    for (const [row, front] of [[0, true], [zs.length - 1, false]]) {
      const base = pos.length / 3;
      let cx = 0;
      let cy = 0;
      for (let k = 0; k < R; k++) {
        const o = (row * R + k) * 3;
        pos.push(pos[o], pos[o + 1], pos[o + 2]);
        uv.push(uv[(row * R + k) * 2], 0.25);
        cx += pos[o];
        cy += pos[o + 1];
      }
      const c = pos.length / 3;
      pos.push(cx / R, cy / R, zs[row]);
      uv.push(front ? 0 : 1, 0.25);
      for (let k = 0; k < R - 1; k++) idx.push(...(front ? [c, base + k + 1, base + k] : [c, base + k, base + k + 1]));
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    const mat = paint('#ffffff');
    mat.map = liveryTex;
    add(geo, mat);
  }

  // airbox over the driver's head, its intake and the camera pod on top. Its crown is yellow, ringed in
  // orange, fading into the blue down its flanks and along the engine cover
  {
    const airMat = paint('#ffffff');
    airMat.vertexColors = true;
    const cBlue = new THREE.Color(BLUE);
    const cOrange = new THREE.Color(ORANGE);
    const cYellow = new THREE.Color(YELLOW);
    const out = new THREE.Color();
    const airColor = (y, z) => {
      const back = smooth(-1.2, -0.8, z);
      out.copy(cBlue).lerp(cOrange, smooth(0.74, 0.8, y) * back);
      return out.lerp(cYellow, smooth(0.8, 0.88, y) * back);
    };
    pod(
      [
        [-0.31, 0.105, 0.66, 0.92],
        [-0.42, 0.13, 0.66, 0.965],
        [-0.62, 0.125, 0.66, 0.95],
        [-0.95, 0.1, 0.64, 0.86],
        [-1.35, 0.06, 0.58, 0.7],
        [-1.75, 0.025, 0.47, 0.52]
      ],
      airMat,
      { colorAt: airColor }
    );
    add(new THREE.CircleGeometry(1, 28).scale(0.072, 0.1, 1), black, 0, 0.805, -0.306);
    add(new THREE.BoxGeometry(0.075, 0.04, 0.16), black, 0, 0.99, -0.47);
  }

  // engine-cover fin
  {
    const fin = new THREE.Shape([
      new THREE.Vector2(0.95, 0.85),
      new THREE.Vector2(2.12, 0.6),
      new THREE.Vector2(2.12, 0.38),
      new THREE.Vector2(1.1, 0.66)
    ]);
    // shape x is minus the car's z; turning it a quarter about y lays it along the car
    const geo = new THREE.ExtrudeGeometry(fin, { depth: 0.008, bevelEnabled: false }).rotateY(Math.PI / 2);
    add(geo, blue, -0.004, 0, 0);
  }

  // gearbox crash structure, the rain light at its tip and the exhaust above it
  let rainLight;
  let exhaust;
  {
    pod([[-2.22, 0.08, 0.17, 0.33], [-2.42, 0.066, 0.19, 0.315], [-2.6, 0.052, 0.215, 0.3]], carbon);
    rainLight = new THREE.MeshStandardMaterial({ color: '#2a0606', emissive: '#ff2020', emissiveIntensity: 0 });
    add(new THREE.BoxGeometry(0.085, 0.045, 0.012), rainLight, 0, 0.258, -2.605).castShadow = false;
    exhaust = new THREE.MeshStandardMaterial({ color: '#2b2622', roughness: 0.35, metalness: 0.8, emissive: '#ff6a1a', emissiveIntensity: 0 });
    exhaust.side = THREE.DoubleSide;
    add(new THREE.CylinderGeometry(0.05, 0.056, 0.2, 24, 1, true).rotateX(Math.PI / 2), exhaust, 0, 0.375, -2.36);
    add(new THREE.CircleGeometry(0.048, 20), black, 0, 0.375, -2.3).rotation.y = Math.PI;
  }

  // ---------------------------------------------------------------- floor
  {
    const half = [
      [0.12, 1.38],
      [0.5, 1.36],
      [0.74, 1.18],
      [0.86, 0.9],
      [0.92, 0.6],
      [0.92, -1.26],
      [0.8, -1.36],
      [0.58, -1.46],
      [0.54, -2.05]
    ];
    const outline = [...half, ...[...half].reverse().map(([x, z]) => [-x, z])];
    const shape = new THREE.Shape(outline.map(([x, z]) => new THREE.Vector2(x, z)));
    const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.025, bevelEnabled: false, curveSegments: 1 }).rotateX(Math.PI / 2);
    // the front of the floor lifts towards the tunnel inlets
    const p = geo.attributes.position;
    for (let k = 0; k < p.count; k++) {
      const z = p.getZ(k);
      if (z > 0.7) p.setY(k, p.getY(k) + smooth(0.7, 1.38, z) * 0.085);
    }
    geo.computeVertexNormals();
    const floorMat = new THREE.MeshPhysicalMaterial({
      color: '#ffffff',
      map: carbonTex,
      roughness: 0.55,
      metalness: 0.1,
      clearcoat: 0.25,
      clearcoatRoughness: 0.5
    });
    floorMat.color.setScalar(0.55);
    add(geo, floorMat, 0, 0.06, 0);
    // edge wing curling up along each side of the floor
    for (const s of [-1, 1]) {
      add(new THREE.BoxGeometry(0.05, 0.005, 1.7), floorMat, s * 0.9, 0.08, -0.33).rotation.z = s * 0.45;
      add(new THREE.BoxGeometry(0.005, 0.03, 1.86), floorMat, s * 0.922, 0.05, -0.33);
    }
    // diffuser ramp and its strakes
    add(new THREE.BoxGeometry(1.0, 0.012, 0.56), carbon, 0, 0.15, -1.86).rotation.x = -0.42;
    for (const x of [-0.42, -0.21, 0, 0.21, 0.42]) add(new THREE.BoxGeometry(0.006, 0.2, 0.5), carbon, x, 0.14, -1.86).rotation.x = -0.42;
  }

  // ---------------------------------------------------------------- wings
  /** The wordmark printed on a flat panel, facing outward from the car's side s at (x, y, z). */
  const wordTex = (() => {
    const [cv, g] = makeCanvas(512, 112);
    drawTeamName(g, 256, 58, 80, '#ffffff', font);
    return toTexture(cv, { repeat: false });
  })();
  const wordMat = new THREE.MeshStandardMaterial({ map: wordTex, transparent: true, roughness: 0.5, depthWrite: false });
  const printWord = (s, x, y, z, w) => {
    const m = add(new THREE.PlaneGeometry(w, w * (112 / 512)), wordMat, s * x, y, z);
    m.rotation.y = (s * Math.PI) / 2;
    m.castShadow = false;
    return m;
  };
  // a thin cambered aerofoil, trailing edge (upper) round the leading edge to the trailing edge (lower)
  const AIRFOIL = [
    [1, 0.003], [0.75, 0.024], [0.5, 0.044], [0.27, 0.058], [0.11, 0.052], [0.035, 0.034], [0, 0.008],
    [0.02, -0.014], [0.1, -0.024], [0.3, -0.028], [0.6, -0.02], [1, -0.003]
  ];
  /**
   * One wing element through span stations: fn(s) for s in 0..1 gives the leading edge {x, y, z},
   * chord, pitch (trailing edge up), roll (about the chord, to turn a tip down into an endplate) and colour.
   */
  const wing = (count, fn) => {
    const n = AIRFOIL.length;
    const pos = [];
    const col = [];
    const idx = [];
    const c = new THREE.Color();
    const ends = [];
    for (let i = 0; i <= count; i++) {
      const st = fn(i / count);
      const cp = Math.cos(st.pitch);
      const sp = Math.sin(st.pitch);
      const cr = Math.cos(st.roll || 0);
      const sr = Math.sin(st.roll || 0);
      const nx = sr;
      const ny = cp * cr;
      const nz = sp * cr;
      c.set(st.color);
      let cx = 0;
      let cy = 0;
      let cz = 0;
      for (const [ax, ay] of AIRFOIL) {
        const px = st.x + nx * ay * st.chord;
        const py = st.y + sp * ax * st.chord + ny * ay * st.chord;
        const pz = st.z - cp * ax * st.chord + nz * ay * st.chord;
        pos.push(px, py, pz);
        col.push(c.r, c.g, c.b);
        cx += px;
        cy += py;
        cz += pz;
      }
      if (i === 0 || i === count) ends.push([i, cx / n, cy / n, cz / n, c.r, c.g, c.b]);
    }
    for (let i = 0; i < count; i++) {
      for (let k = 0; k < n; k++) {
        const a = i * n + k;
        const b = i * n + ((k + 1) % n);
        const a2 = a + n;
        const b2 = b + n;
        idx.push(a, a2, b, b, a2, b2);
      }
    }
    for (const [i, x, y, z, r, g, b] of ends) {
      const ci = pos.length / 3;
      pos.push(x, y, z);
      col.push(r, g, b);
      for (let k = 0; k < n; k++) idx.push(ci, i * n + k, i * n + ((k + 1) % n));
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    return add(geo, wingMat);
  };
  const wingMat = new THREE.MeshPhysicalMaterial({
    color: '#ffffff',
    vertexColors: true,
    roughness: 0.42,
    metalness: 0,
    clearcoat: 1,
    clearcoatRoughness: 0.06,
    side: THREE.DoubleSide
  });

  // front wing: main plane across the full width, three flaps each side that rise into the endplates.
  // Blue main plane and first flap, the upper two flaps red, blue again where they meet the endplates.
  // Its pieces are handed back too, so the garage can stand a spare one on a trolley.
  const wingFrom = body.children.length;
  {
    const main = (ax) => ({
      z: 2.99 - 0.05 * (ax / 0.985) ** 2,
      y: 0.07 + 0.014 * smooth(0.3, 0.985, ax),
      chord: 0.3 - 0.04 * (ax / 0.985),
      pitch: 0.06 + 0.1 * smooth(0.25, 0.985, ax)
    });
    wing(lite ? 32 : 56, (s) => {
      const x = -0.985 + 1.97 * s;
      return { x, ...main(Math.abs(x)), color: BLUE };
    });
    const CH = [0.16, 0.13, 0.11];
    const PI = [0.22, 0.38, 0.52];
    for (const side of [-1, 1]) {
      for (let k = 0; k < 3; k++) {
        wing(lite ? 20 : 36, (s) => {
          const ax = 0.085 + (0.975 - 0.085) * s;
          let el = main(ax);
          for (let j = 0; j <= k; j++) {
            const pitch = PI[j] + 0.08 * smooth(0.5, 0.97, ax);
            el = {
              z: el.z - el.chord * Math.cos(el.pitch) * 0.86,
              y: el.y + el.chord * Math.sin(el.pitch) * 0.86 + 0.016,
              chord: CH[j] * (1 - 0.12 * smooth(0.6, 0.97, ax)),
              pitch
            };
          }
          const rise = smooth(0.45, 0.97, ax) ** 1.5 * (0.02 + 0.012 * k);
          const color = k === 0 || ax > 0.9 ? BLUE : RED;
          return { x: side * ax, ...el, y: el.y + rise, color };
        });
      }
      // endplate, curved at the front and lower at the back
      const plate = new THREE.Shape();
      plate.moveTo(-2.98, 0.05);
      plate.lineTo(-2.42, 0.05);
      plate.quadraticCurveTo(-2.38, 0.2, -2.46, 0.3);
      plate.quadraticCurveTo(-2.72, 0.34, -2.88, 0.27);
      plate.quadraticCurveTo(-3.0, 0.2, -2.98, 0.05);
      const pg = new THREE.ExtrudeGeometry(plate, { depth: 0.008, bevelEnabled: false, curveSegments: 12 }).rotateY(Math.PI / 2);
      // shape x is minus z, so after the quarter turn the plate lies along the car at x = 0..0.012
      add(pg, blue, side * 0.985 - 0.004, 0, 0);
      printWord(side, 0.985 + 0.006, 0.17, 2.7, 0.3);
    }
  }

  const frontWing = body.children.slice(wingFrom);

  // rear wing: spoon main plane and the flap above it, both rolling down into the endplates (the 2026
  // rules dropped the beam wing below them). Gloss black elements, blue where they roll into the
  // blue endplates.
  {
    const rolled = (q, flat, R, y0, curve) => {
      // q in -1..1 across the span: the middle 80% is flat, the ends roll down through a quarter turn
      const aq = Math.abs(q);
      const sg = Math.sign(q) || 1;
      if (aq <= 0.8) {
        const x = (q / 0.8) * flat;
        return { x, y: y0 + curve * (x / flat) ** 2, roll: 0 };
      }
      const th = ((aq - 0.8) / 0.2) * (Math.PI / 2);
      return { x: sg * (flat + R * Math.sin(th)), y: y0 + curve - R * (1 - Math.cos(th)), roll: sg * th };
    };
    wing(lite ? 32 : 56, (s) => {
      const q = -1 + 2 * s;
      const r = rolled(q, 0.43, 0.09, 0.8, 0.035);
      return { ...r, z: -2.24, chord: 0.3, pitch: 0.22, color: Math.abs(q) > 0.82 ? BLUE : GLOSS_BLACK };
    });
    wing(lite ? 32 : 56, (s) => {
      const q = -1 + 2 * s;
      const r = rolled(q, 0.45, 0.07, 0.875, 0.03);
      return { ...r, z: -2.5, chord: 0.2, pitch: 0.78, color: Math.abs(q) > 0.86 ? BLUE : GLOSS_BLACK };
    });
    // endplates below the rolled tips: blue, with a red strip under the tip
    const plate = new THREE.Shape();
    plate.moveTo(2.26, 0.4);
    plate.lineTo(2.25, 0.75);
    plate.quadraticCurveTo(2.45, 0.78, 2.68, 0.82);
    plate.lineTo(2.68, 0.6);
    plate.quadraticCurveTo(2.62, 0.44, 2.44, 0.38);
    const geo = new THREE.ExtrudeGeometry(plate, { depth: 0.008, bevelEnabled: false, curveSegments: 10 }).rotateY(Math.PI / 2);
    const strip = new THREE.Shape();
    strip.moveTo(2.25, 0.69);
    strip.lineTo(2.25, 0.75);
    strip.quadraticCurveTo(2.45, 0.78, 2.68, 0.82);
    strip.lineTo(2.68, 0.76);
    strip.quadraticCurveTo(2.45, 0.72, 2.25, 0.69);
    const sgeo = new THREE.ExtrudeGeometry(strip, { depth: 0.01, bevelEnabled: false, curveSegments: 10 }).rotateY(Math.PI / 2);
    const red = paint(RED, 0.5);
    for (const s of [-1, 1]) {
      add(geo, blue, s * 0.52 - 0.004, 0, 0);
      add(sgeo, red, s * 0.52 - 0.005, 0, 0);
      printWord(s, 0.52 + 0.007, 0.57, -2.47, 0.36);
    }
    // the single pylon down to the exhaust, and the DRS actuator pod
    add(new THREE.BoxGeometry(0.014, 0.4, 0.16), carbon, 0, 0.62, -2.4);
    add(new THREE.BoxGeometry(0.05, 0.06, 0.1), black, 0, 0.93, -2.47);
  }

  // ---------------------------------------------------------------- halo, cockpit, mirrors
  {
    const loop = new THREE.CatmullRomCurve3(
      [
        [0.3, 0.665, -0.31],
        [0.31, 0.8, -0.19],
        [0.25, 0.868, 0.04],
        [0, 0.885, 0.22],
        [-0.25, 0.868, 0.04],
        [-0.31, 0.8, -0.19],
        [-0.3, 0.665, -0.31]
      ].map((p) => new THREE.Vector3(...p))
    );
    // the halo is gloss black
    add(new THREE.TubeGeometry(loop, 64, 0.03, 12), glossBlack);
    const pillar = new THREE.CatmullRomCurve3([[0, 0.885, 0.22], [0, 0.79, 0.38], [0, 0.66, 0.56]].map((p) => new THREE.Vector3(...p)));
    add(new THREE.TubeGeometry(pillar, 16, 0.03, 12), glossBlack);
  }

  let wheel;
  let wheelScreen;
  {
    const seat = new THREE.MeshStandardMaterial({ color: '#15171c', roughness: 0.9 });
    add(new THREE.BoxGeometry(0.34, 0.05, 0.5), seat, 0, 0.39, -0.08);
    add(new THREE.BoxGeometry(0.34, 0.3, 0.05), seat, 0, 0.52, -0.3).rotation.x = -0.25;
    for (const x of [-0.2, 0.2]) add(new THREE.BoxGeometry(0.07, 0.1, 0.26), seat, x, 0.66, -0.2);
    wheel = new THREE.Group();
    wheel.position.set(0, 0.6, 0.38);
    wheel.rotation.x = -0.35;
    body.add(wheel);
    add(new THREE.BoxGeometry(0.27, 0.12, 0.03), carbon, 0, 0, 0, wheel);
    for (const x of [-0.145, 0.145]) add(new THREE.CylinderGeometry(0.026, 0.026, 0.12, 10), seat, x, 0, 0, wheel);
    wheelScreen = new THREE.MeshStandardMaterial({ color: '#050608', emissive: '#4cc2ff', emissiveIntensity: 0.25 });
    add(new THREE.PlaneGeometry(0.075, 0.042), wheelScreen, 0, 0.015, 0.017, wheel).castShadow = false;
    for (const x of [-0.08, 0.08]) add(new THREE.CylinderGeometry(0.008, 0.008, 0.01, 10).rotateX(Math.PI / 2), paint(x > 0 ? RED : YELLOW), x, -0.035, 0.018, wheel);
  }

  // mirrors on stalks over the sidepods
  {
    const glassMat = new THREE.MeshStandardMaterial({ color: '#8f989f', roughness: 0.05, metalness: 1 });
    for (const s of [-1, 1]) {
      const x = s * 0.56;
      pod([[0.63, 0.015, 0.695, 0.712], [0.61, 0.072, 0.668, 0.738], [0.565, 0.078, 0.662, 0.742], [0.54, 0.074, 0.664, 0.738]], blue, { x, segs: 20 });
      add(new THREE.PlaneGeometry(0.135, 0.066), glassMat, x, 0.702, 0.537).rotation.y = Math.PI;
      add(new THREE.BoxGeometry(0.01, 0.09, 0.05), carbon, x, 0.62, 0.575);
    }
  }

  // ---------------------------------------------------------------- wheels and suspension
  {
    // tyre sidewall: dark rubber with the compound's yellow band, broken where the lettering would be
    const PROFILE = (w) => {
      const h = w / 2;
      return [
        [0.2286, -h + 0.03], [0.236, -h + 0.008], [0.262, -h - 0.002], [0.287, -h - 0.006], [0.302, -h - 0.006],
        [0.33, -h - 0.002], [0.349, -h + 0.012], [0.358, -h + 0.03], [0.36, -h + 0.06], [0.36, h - 0.06],
        [0.358, h - 0.03], [0.349, h - 0.012], [0.33, h + 0.002], [0.302, h + 0.006], [0.287, h + 0.006],
        [0.262, h + 0.002], [0.236, h - 0.008], [0.2286, h - 0.03]
      ].map(([r, y]) => new THREE.Vector2(r, y));
    };
    const tyreMat = (() => {
      const W = 1024;
      const H = 17 * 8;
      const [cv, g] = makeCanvas(W, H);
      g.fillStyle = '#17181b';
      g.fillRect(0, 0, W, H);
      // A tyre that has run: the rubber is never one flat black. The sidewalls carry a fine grain, and
      // the tread is scrubbed in streaks round the tyre, with a few dark crumbs of picked-up rubber near
      // its shoulders. (A fixed sequence, so every load looks the same.)
      let seed = 4077;
      const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
      const img = g.getImageData(0, 0, W, H);
      for (let y = 0; y < H; y++) {
        const tread = y >= H - 9 * 8 && y < H - 8 * 8;
        let streak = 0;
        for (let x = 0; x < W; x++) {
          if (tread && x % 6 === 0) streak = rnd();
          const v = tread ? 27 + streak * 10 + rnd() * 3 : 21 + rnd() * 5;
          const k = (y * W + x) * 4;
          img.data[k] = v;
          img.data[k + 1] = v + 1;
          img.data[k + 2] = v + 3;
        }
      }
      g.putImageData(img, 0, 0);
      for (let k = 0; k < 90; k++) {
        g.fillStyle = `rgba(8,8,9,${0.5 + rnd() * 0.4})`;
        const y = H - 9 * 8 + (rnd() < 0.5 ? rnd() * 1.5 : 6.5 + rnd() * 1.5);
        g.fillRect(rnd() * W, y, 2 + rnd() * 5, 1);
      }
      // moulded size markings, a shade lighter than the rubber, round the middle of each sidewall
      g.font = `700 7px ${font}`;
      g.textBaseline = 'middle';
      g.fillStyle = '#2b2d32';
      for (const y of [H - 6 * 8 + 4, 5 * 8 + 4]) {
        for (const u of [0.08, 0.42, 0.58, 0.92]) {
          g.save();
          g.translate(u * W, y);
          if (y < H / 2) g.rotate(Math.PI);
          g.scale(1.8, 1);
          g.textAlign = 'center';
          g.fillText('18" · RACING · RADIAL', 0, 0);
          g.restore();
        }
      }
      for (const j of [3, 13]) {
        const y0 = H - (j + 1) * 8;
        g.fillStyle = YELLOW;
        for (const [a, b] of [[0.02, 0.14], [0.32, 0.64], [0.82, 0.98]]) g.fillRect(a * W, y0 + 1, (b - a) * W, 6);
      }
      // the compound's name in the gaps, on both sidewalls. Seen from outside, the +x wall reads along the
      // texture as drawn; the -x wall runs the other way round and upside down, so its word is turned half
      // round. Widened, as a texel spans more of the sidewall across than up.
      g.font = `800 17px ${font}`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = YELLOW;
      for (const u of [0.23, 0.73]) {
        for (const [y, turn] of [[H - 18, 0], [18, Math.PI]]) {
          g.save();
          g.translate(u * W, y);
          g.rotate(turn);
          g.scale(1.6, 1);
          g.fillText('MEDIUM', 0, 1);
          g.restore();
        }
      }
      const tex = toTexture(cv, { repeat: false });
      return new THREE.MeshStandardMaterial({ color: '#ffffff', map: tex, roughness: 0.82 });
    })();
    const coverMat = new THREE.MeshPhysicalMaterial({ color: '#111317', roughness: 0.35, metalness: 0.3, clearcoat: 0.7, clearcoatRoughness: 0.25 });
    const rimMat = new THREE.MeshStandardMaterial({ color: '#8a9099', roughness: 0.24, metalness: 1 });
    // Profiles turned round the axle (radius, depth), shared by every wheel. The cover is dished a little
    // towards the nut, so the light runs across it rather than sitting on it flat; the rim's machined lip
    // stands just proud of the cover's edge, between it and the tyre's bead.
    // The carbon's weave lies flat across the cover, as it is laid up: its texture is mapped straight
    // across the wheel's face rather than round it.
    const turned = (points, segments) => {
      const geo = new THREE.LatheGeometry(points.map(([r, y]) => new THREE.Vector2(r, y)), segments);
      const pos = geo.attributes.position;
      const uv = geo.attributes.uv;
      for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) * 6 + 0.5, pos.getZ(i) * 6 + 0.5);
      return [geo.clone().rotateZ(Math.PI / 2), geo.rotateZ(-Math.PI / 2)];
    };
    const [coverOut, coverIn] = turned([[0.05, 0.016], [0.09, 0.0145], [0.14, 0.0105], [0.18, 0.0062], [0.205, 0.0025], [0.218, 0.0004], [0.222, 0]], lite ? 32 : 64);
    const [lipOut, lipIn] = turned([[0.221, -0.001], [0.224, -0.0045], [0.2285, -0.0055], [0.2315, -0.003], [0.2325, 0.003]], lite ? 32 : 64);
    const retainer = new THREE.CylinderGeometry(0.052, 0.056, 0.014, lite ? 16 : 32).rotateZ(Math.PI / 2);
    const nutMat = paint(RED, 0.35);
    const wheelAt = (x, z, w, front) => {
      const out = Math.sign(x);
      const pivot = new THREE.Group();
      pivot.position.set(x, 0.36, z);
      const spin = new THREE.Group();
      add(new THREE.LatheGeometry(PROFILE(w), lite ? 40 : 72).rotateZ(Math.PI / 2), tyreMat, 0, 0, 0, spin);
      // wheel cover, the rim lip round it and the centre nut on the outside
      add(out > 0 ? coverOut : coverIn, carbon, out * (w / 2 - 0.022), 0, 0, spin);
      add(out > 0 ? lipOut : lipIn, rimMat, out * (w / 2 - 0.022), 0, 0, spin);
      add(retainer, coverMat, out * (w / 2 - 0.03), 0, 0, spin);
      add(new THREE.CylinderGeometry(0.03, 0.03, 0.04, 6).rotateZ(Math.PI / 2), nutMat, out * (w / 2 - 0.016), 0, 0, spin);
      add(new THREE.CircleGeometry(0.226, 32), black, -out * (w / 2 - 0.03), 0, 0, spin).rotation.y = (-out * Math.PI) / 2;
      // brake duct drum inside the wheel
      add(new THREE.CylinderGeometry(0.2, 0.2, 0.1, 24).rotateZ(Math.PI / 2), carbon, -out * (w / 2 - 0.02), 0, 0, pivot);
      pivot.add(spin);
      car.add(pivot);
      wheels.push(spin);
      return pivot;
    };
    for (const s of [-1, 1]) {
      wheelAt(s * 0.76, AXLE_Z, 0.28, true);
      wheelAt(s * 0.736, -AXLE_Z, 0.375, false);
      // front: wishbones, pull rod and track rod to the chassis
      arm([s * 0.64, 0.5, 1.8], [s * 0.12, 0.38, 2.05]);
      arm([s * 0.64, 0.5, 1.8], [s * 0.17, 0.44, 1.55]);
      arm([s * 0.65, 0.2, 1.8], [s * 0.12, 0.17, 2.1]);
      arm([s * 0.65, 0.2, 1.8], [s * 0.15, 0.16, 1.5]);
      arm([s * 0.62, 0.46, 1.84], [s * 0.14, 0.2, 1.62], 0.016, 0.016);
      arm([s * 0.63, 0.34, 1.7], [s * 0.14, 0.31, 1.66], 0.014, 0.01);
      // rear: wishbones, push rod and toe link
      arm([s * 0.56, 0.55, -1.8], [s * 0.12, 0.42, -1.55]);
      arm([s * 0.56, 0.55, -1.8], [s * 0.12, 0.4, -2.05]);
      arm([s * 0.56, 0.17, -1.8], [s * 0.12, 0.13, -1.5]);
      arm([s * 0.56, 0.17, -1.8], [s * 0.1, 0.13, -2.0]);
      arm([s * 0.56, 0.2, -1.75], [s * 0.1, 0.45, -1.65], 0.016, 0.016);
      arm([s * 0.56, 0.3, -2.0], [s * 0.1, 0.3, -2.05], 0.014, 0.01);
    }
  }

  body.scale.set(SHRINK_X, 1, SHRINK_Z);
  susp.scale.set(SHRINK_X, 1, SHRINK_Z);
  return { car, body, wheels, rainLight, exhaust, wheel, wheelScreen, repaint, frontWing };
}
