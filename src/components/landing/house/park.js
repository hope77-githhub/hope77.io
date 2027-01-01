// The park round the building: where its trees, its sculptures and the tables on the terrace stand, and the ground they stand on.
// All of it follows the plan (plan.js): the longer the building is, the longer the park, and the shore moves on with it. The
// things themselves are drawn in render-src/house/park.py, where the same rules stand for the path tracer.
import * as THREE from 'three/webgpu';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { ENDS, LAKE, LAWN, ROWS, SEA, SHORE, STEP, TERRACE, VILLA } from './plan';
import { ROOFS, WALK, pathAt } from './route';

/** The lake's middle, and half the width and depth of the lawn that is cut round it. There is one if the park is long enough. */
export const LAKE_AT = { x: -44.6, z: -46.4, w: 14.8, d: 12.8 };
export const HAS_LAKE = ROWS >= 4;
/** Places on the lawn beside it, for its lamps. */
export const LAKE_SIDE = HAS_LAKE ? [[LAKE_AT.x + 13.4, LAKE_AT.z + 9.2], [LAKE_AT.x + 14.2, LAKE_AT.z + 1.5], [LAKE_AT.x + 12.6, LAKE_AT.z - 5.6], [LAKE_AT.x + 4.5, LAKE_AT.z + 11.9]] : [];
/** Where the lawn begins to slope down to the sea. */
export const SLOPE = SHORE - 15.5;
/** How far the lawn reaches to the sides and to the front. */
const FAR = 420;
const FRONT = 260;
/** Up to here the coast is drawn stone by stone; further on it is a plain slope. */
const COAST = 110;

/** A number between 0 and 1 that looks drawn by lot, and is the same every time. */
const chance = (i) => {
  const v = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  return v - Math.floor(v);
};

/** Every thing in the park: [kind, x, z, turn, scale]. */
export const THINGS_IN_PARK = (() => {
  const b = -SHORE;
  const out = [['beech', 7.2, 17.5, 20, 1], ['oak2', 17.5, -13.5, 80, 1.05], ['oak1', 29, -3.5, 240, 1.05], ['oak1', -41, 6.5, 150, 1.05], ['maple', -14.6, -5.6, 40, 1]];
  for (const s of [-1, 1]) [[4.3, 1], [6.2, 1.15], [8.2, 0.92], [10.1, 1.05]].forEach(([x, size], i) => out.push(['bush', s * x, -5.3 - 0.5 * (i % 2), 50 * i + 25 * s, size]));
  out.push(...[['cairn', -6.4, 25.5, 0, 1], ['oak1', -12, 18.5, 310, 0.9], ['trio', 5.6, 37.5, 200, 1], ['oak2', 11.5, 47, 100, 0.95], ['knot', -4.8, 47.5, 25, 1], ['maple', -9.5, 34, 10, 1.1]].filter((q) => q[2] < b - 8));
  // the longer the building, the longer the park
  for (let i = 4; i < ROWS; i++) {
    const [y, s] = [(i + 0.5) * STEP, i % 2 ? 1 : -1];
    out.push([['oak1', 'oak2', 'maple'][i % 3], 9.5 * s, y + 1.5, (77 * i) % 360, 1], [['cairn', 'trio', 'knot', 'seed'][i % 4], -4.6 * s, y - 2, (40 * i) % 360, 1]);
  }
  // beside the building
  for (let i = 0; i <= ROWS; i++) {
    for (const s of [-1, 1]) {
      const q = 10 * i + 3 * s;
      const y = Math.min((i + 0.55) * STEP + 4 * chance(q + 1) - 2, b + 2);
      if (s < 0 && HAS_LAKE && y > 27 && y < 61) continue;
      out.push([['oak1', 'oak2'][(i + (s > 0 ? 1 : 0)) % 2], s * (38 + 4.5 * chance(q)), y, Math.floor(360 * chance(q + 2)), 0.9 + 0.25 * chance(q + 3)]);
      if (i % 2 === (s > 0 ? 1 : 0)) out.push([['oak2', 'oak1'][i % 2], s * (50 + 5 * chance(q + 4)), Math.min(y + 5, b + 2), 90 * i, 1.05]);
    }
  }
  if (HAS_LAKE) {
    const [x, y] = [LAKE_AT.x, -LAKE_AT.z];
    out.push(['willow', x + 7.2, y - 10.4, 0, 1.05], ['oak2', x - 13.5, y + 5, 30, 1.1], ['oak1', x - 9, y + 13.5, 200, 1], ['oak1', x - 12, y - 11, 120, 1.05], ['seed', x + 12.6, y + 9.6, 0, 1]);
  }
  const a = ENDS.R.x;
  out.push(['ring', -8.5, b + 9.5, 12, 1], ['blades', 7.5, b + 14.2, -8, 1], ['chairs', a - 7, b + 2.6, 10, 1], ['chairs', a - 9.8, b + 5, 70, 1], ['chairs', a - 13, b + 2.4, 130, 1], ['oak1', -24.5, b + 17.5, 60, 1.05], ['oak2', 33.5, b + 15.5, 10, 1.1], ['maple', -33, b + 9, 120, 1]);
  return out.map(([kind, x, y, turn, scale]) => [kind, x, -y, turn, scale]);
})();
const GROWS = ['maple', 'oak1', 'oak2', 'beech', 'willow', 'bush'];
/** How high a thing stands: what grows comes out of the lawn, and a plinth goes down into it by itself. */
export const footOf = (kind) => (GROWS.includes(kind) ? LAWN : 0);

/** The wood round the park, which one only ever sees from afar: [which of two trees, x, z, scale]. */
export const WOOD = (() => {
  const b = -SHORE;
  const out = [];
  for (let i = 0; i < Math.round((150 * (b + 74)) / 138); i++) {
    const [x, y] = [196 * chance(1000 + 3 * i) - 98, -58 + (b + 74) * chance(1001 + 3 * i)];
    const a = Math.abs(x);
    if (a < 56 + 5 * Math.sin(y * 0.11) && !(y < -34 && a > 13)) continue;
    if (out.some((q) => Math.hypot(x - q[1], y - q[2]) < 6.5)) continue;
    out.push([i % 2, x, y, 0.95 + 0.45 * chance(1500 + i)]);
  }
  // further off still, seen only from above
  for (let i = 0; i < 420; i++) {
    const s = i % 2 ? 1 : -1;
    const [x, y] = [s * (104 + 250 * chance(2000 + 3 * i) ** 1.4), -230 + (b + 236) * chance(2001 + 3 * i)];
    out.push([(i >> 1) % 2, x, y, 0.95 + 0.6 * chance(2500 + i)]);
  }
  for (let i = 0; i < 160; i++) {
    const x = 220 * chance(3000 + 3 * i) - 110;
    if (Math.abs(x) > 14) out.push([i % 2, x, -66 - 150 * chance(3001 + 3 * i), 0.95 + 0.5 * chance(3500 + i)]);
  }
  return out.map(([which, x, y, scale]) => [which, x, -y, scale]);
})();

/** The pieces of ground that were drawn beforehand, and where they go. */
export const GROUND = [
  { piece: 'ground.drive', x: 0, z: 0 },
  { piece: 'ground.terrace', x: TERRACE.x1, z: SHORE },
  { piece: 'ground.coast', x: 0, z: SLOPE },
  ...(HAS_LAKE ? [{ piece: 'ground.lake', x: LAKE_AT.x, z: LAKE_AT.z }] : [])
];

const dress = (g, metres) => {
  const at = g.attributes.position;
  const n = at.count;
  const where = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) where.set([at.getX(i) / metres, -at.getZ(i) / metres], i * 2);
  g.setAttribute('uv', new THREE.BufferAttribute(where, 2));
  g.setAttribute('uv1', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
  return g;
};
/** The same tint at every point of a surface (see houseMaterials.js, where it is squared and multiplied). */
const paint = (g, [r, v, b]) => {
  const c = [r, v, b].map((k) => Math.round(Math.sqrt(k / 1.5) * 255));
  g.setAttribute('paint', new THREE.BufferAttribute(new Uint8Array(g.attributes.position.count * 4).map((_, i) => [...c, 255][i % 4]), 4, true));
  return g;
};
/** The lawn as far as it is flat. */
export function lawn() {
  const flat = ([x0, z0, x1, z1]) => dress(new THREE.PlaneGeometry(x1 - x0, z1 - z0).rotateX(-Math.PI / 2).translate((x0 + x1) / 2, LAWN, (z0 + z1) / 2), 2.4);
  const { x, z, w, d } = LAKE_AT;
  const fields = HAS_LAKE ? [[-FAR, z + d, FAR, FRONT], [x + w, z - d, FAR, z + d], [-FAR, z - d, x - w, z + d], [-FAR, SLOPE, FAR, z - d]] : [[-FAR, SLOPE, FAR, FRONT]];
  // the shore beyond the part that is drawn stone by stone
  const fall = [-SEA + LAWN + 0.4, 16.5];
  const slopes = [-1, 1].map((s) => dress(new THREE.PlaneGeometry(FAR - COAST, Math.hypot(...fall)).rotateX(-Math.PI / 2 - Math.atan2(...fall)).translate((s * (FAR + COAST)) / 2, LAWN - fall[0] / 2, SLOPE - fall[1] / 2), 2.4));
  return [...fields.map((q) => paint(flat(q), [0.8, 0.8, 0.66])), ...slopes.map((g) => paint(g, [0.8, 0.8, 0.66]))];
}
/** A path of gravel along a line of points. */
function ribbon(points, wide, y) {
  const n = points.length;
  const at = new Float32Array(n * 6);
  const up = new Float32Array(n * 6).map((_, i) => (i % 3 === 1 ? 1 : 0));
  const index = [];
  points.forEach(([x, z], i) => {
    const [a, b] = [points[Math.max(0, i - 1)], points[Math.min(n - 1, i + 1)]];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const [nx, nz] = [((b[1] - a[1]) / l) * (wide / 2), (-(b[0] - a[0]) / l) * (wide / 2)];
    at.set([x - nx, y, z - nz, x + nx, y, z + nz], i * 6);
    if (i) index.push(i * 2 - 2, i * 2, i * 2 - 1, i * 2 - 1, i * 2, i * 2 + 1);
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(at, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(up, 3));
  g.setIndex(index);
  return paint(dress(g, 1), [1.5, 1.5, 1.32]);
}
/** The path through the park, and the one over the grass before the sea, as lines. */
export function lines() {
  const from = -VILLA.z - 3.9;
  const park = Array.from({ length: 12 * ROWS + 1 }, (_, i) => {
    const z = from + ((SHORE - from) * i) / (12 * ROWS);
    return [pathAt(z), z];
  });
  const line = new THREE.CatmullRomCurve3(WALK.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'catmullrom', 0.5);
  const walk = line.getPoints(72).map((p) => [p.x, p.z]);
  return [park, walk];
}
export const paths = () => lines().map((line, i) => ribbon(line, 2.2, LAWN + 0.012 + 0.006 * i));
/** Where the still water meets the beach, but for the bends of the shore (houseMaterials.js, sea). */
export const WATERLINE = SLOPE - 21.9;
/** The sea, from the beach to where it meets the sky: near the shore in small pieces, which rise and fall with the waves. */
export function sea() {
  const [from, mid, far] = [SLOPE - 16, WATERLINE - 62, SLOPE - 1516];
  const near = new THREE.PlaneGeometry(2 * COAST, from - mid, 110, 96).rotateX(-Math.PI / 2).translate(0, SEA, (from + mid) / 2);
  const flat = (x0, z0, x1, z1) => new THREE.PlaneGeometry(x1 - x0, z0 - z1).rotateX(-Math.PI / 2).translate((x0 + x1) / 2, SEA, (z0 + z1) / 2);
  return mergeGeometries([near, flat(-900, from, -COAST, mid), flat(COAST, from, 900, mid), flat(-900, mid, 900, far)]);
}

/**
 * How much of the sky the building and the crowns of the trees take away from the ground, and how much light falls out of the
 * windows at night, as one picture of the whole site seen from above: red for the sky that is left, green for the windows, blue for where grass grows.
 * Without it the walls would seem to float over the grass: a corner is darker than the open lawn (ambient occlusion).
 */
export function shadeOfGround() {
  const size = 1024;
  const area = { x0: -64, z0: SLOPE - 8, x1: 64, z1: 26 };
  const [kx, kz] = [size / (area.x1 - area.x0), size / (area.z1 - area.z0)];
  const sheet = () => {
    const c = document.createElement('canvas');
    c.width = c.height = size;
    return c.getContext('2d');
  };
  // drawn far outside the sheet, so that only the soft shadow of each roof falls on to it
  const blurred = (g, [x0, z0, x1, z1], far, colour, grow = 0) => {
    g.shadowColor = colour;
    g.shadowBlur = far * ((kx + kz) / 2) * 2;
    g.shadowOffsetX = size * 2;
    g.fillStyle = '#000';
    g.fillRect((x0 - grow - area.x0) * kx - size * 2, (z0 - grow - area.z0) * kz, (x1 - x0 + 2 * grow) * kx, (z1 - z0 + 2 * grow) * kz);
  };
  const dark = sheet();
  dark.fillStyle = '#fff';
  dark.fillRect(0, 0, size, size);
  for (const [x0, z0, x1, z1, much] of ROOFS) {
    blurred(dark, [x0, z0, x1, z1], 0.5, `rgba(0,0,0,${0.5 * (0.5 + much / 2)})`, 0.15);
    blurred(dark, [x0, z0, x1, z1], 2.4, `rgba(0,0,0,${0.42 * (0.4 + 0.6 * much)})`, 0.5);
  }
  dark.shadowColor = 'transparent';
  for (const [kind, x, z, , scale] of THINGS_IN_PARK) {
    const r = ({ oak1: 5.4, oak2: 5.8, beech: 7.4, willow: 5.2, maple: 3.2, bush: 1.5 }[kind] || 1.1) * scale;
    const g = dark.createRadialGradient(0, 0, 0, 0, 0, r);
    const much = GROWS.includes(kind) ? 0.5 : 0.42;
    g.addColorStop(0, `rgba(0,0,0,${much})`);
    g.addColorStop(0.55, `rgba(0,0,0,${much * 0.55})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    dark.save();
    dark.translate((x - area.x0) * kx, (z - area.z0) * kz);
    dark.scale(kx, kz);
    dark.fillStyle = g;
    dark.fillRect(-r, -r, 2 * r, 2 * r);
    dark.restore();
  }
  const light = sheet();
  light.fillStyle = '#000';
  light.fillRect(0, 0, size, size);
  for (const [x0, z0, x1, z1, much] of ROOFS) if (much < 1) blurred(light, [x0, z0, x1, z1], 2.2, 'rgba(255,255,255,0.75)', 0.6);
  // grass grows wherever there is nothing else
  const green = sheet();
  green.fillStyle = '#fff';
  green.fillRect(0, 0, size, size);
  green.fillStyle = green.strokeStyle = '#000';
  const clear = (x0, z0, x1, z1, grow = 0.12) => green.fillRect((x0 - grow - area.x0) * kx, (z0 - grow - area.z0) * kz, (x1 - x0 + 2 * grow) * kx, (z1 - z0 + 2 * grow) * kz);
  for (const [x0, z0, x1, z1] of ROOFS) clear(x0, z0, x1, z1);
  clear(TERRACE.x0, TERRACE.z1, TERRACE.x1, TERRACE.z0);
  clear(area.x0, area.z0, area.x1, SLOPE, 0);
  clear(-2.6, VILLA.z, 2.6, VILLA.z + 4);
  green.save();
  green.scale(kx, kz);
  green.translate(-area.x0, -area.z0);
  const disc = (x, z, r) => {
    green.beginPath();
    green.arc(x, z, r, 0, 7);
    green.fill();
  };
  green.beginPath();
  green.ellipse(0, 10.6, 6.95, 4.75, 0, 0, 7);
  green.fill();
  green.fillRect(-2.15, 12, 4.3, 50);
  green.lineWidth = 2.3;
  for (const line of lines()) {
    green.beginPath();
    line.forEach(([x, z], i) => green[i ? 'lineTo' : 'moveTo'](x, z));
    green.stroke();
  }
  if (HAS_LAKE) green.fillRect(LAKE_AT.x - LAKE_AT.w, LAKE_AT.z - LAKE_AT.d, 2 * LAKE_AT.w, 2 * LAKE_AT.d);
  for (const [kind, x, z, , scale] of THINGS_IN_PARK) if (!GROWS.includes(kind)) disc(x, z, 1.1 * scale);
  green.restore();
  const [a, b, c] = [dark, light, green].map((g) => g.getImageData(0, 0, size, size).data);
  const data = new Uint8Array(size * size * 4);
  for (let i = 0; i < data.length; i += 4) data.set([a[i], b[i], c[i], 255], i);
  const t = new THREE.DataTexture(data, size, size);
  t.minFilter = t.magFilter = THREE.LinearFilter;
  t.needsUpdate = true;
  return { texture: t, area };
}
