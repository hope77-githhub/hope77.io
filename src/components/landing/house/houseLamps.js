// The lamps of the park: tall ones along its path and the drive, low ones beside the passages of glass, on the terrace and by the
// water, and small ones in the grass that shine up at the sculptures. By day they stand there switched off.
//
// Sixty lamps would be sixty lights for the graphics card to work out at every point of the picture, which none can do in time.
// But lamps do not move. So what they give is worked out once, when the evening first comes, for every place of the park:
// how much light falls down on the ground there, and from which side it comes along the ground (a sheet of numbers, one
// for every third of a metre; see `shine`). A wall keeps it off what lies behind, and the trunk of a tree throws its shadow.
// After that a surface needs a single look at the sheet, be there one lamp or a hundred (houseMaterials.js, `byLamps`).
import * as THREE from 'three/webgpu';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { BAYS, EDGE, ENDS, LAWN, LONG, SHORE, TERRACE, VILLA, WALL, WAYS, intoBay } from './plan';
import { LAKE_SIDE, THINGS_IN_PARK, lines } from './park';
import { ROOFS, pathAt } from './route';

/** Each kind of lamp: how high its light is, how strong, and how far it is followed, in metres. */
const KINDS = {
  post: { high: 2.84, light: 9.5, reach: 17 },
  low: { high: 0.68, light: 1.5, reach: 9 },
  up: { high: 0.14, light: 3.2, reach: 7 },
  tree: { high: 0.14, light: 7, reach: 9 },
  wall: { high: 0.14, light: 2.3, reach: 7 }
};
/** How thick a trunk is, for the shadow it throws. */
const TRUNKS = { oak1: 0.34, oak2: 0.36, beech: 0.46, maple: 0.13, willow: 0.32 };
const SCULPTURES = ['cairn', 'trio', 'knot', 'seed', 'ring', 'blades'];
/** How long a step of the sheet is, in metres, and how far over the ends of the park it reaches. */
const CELL = 0.34;

/** Every lamp: [kind, x, z, the way it is turned to (only what shines up at something)]. */
export const LAMPS = (() => {
  const out = [];
  const roofed = (x, z, far) => ROOFS.some(([x0, z0, x1, z1]) => x > x0 - far && x < x1 + far && z > z0 - far && z < z1 + far);
  const add = (kind, x, z, to) => {
    // not in a wall, not in a tree, and not where there is a lamp already
    if (roofed(x, z, 0.5) || (!to && THINGS_IN_PARK.some(([k, tx, tz, , size]) => k !== 'bush' && Math.hypot(x - tx, z - tz) < ((TRUNKS[k] || 1.3) + 0.5) * size))) return;
    if (!to && out.some(([, lx, lz, aim]) => !aim && Math.hypot(x - lx, z - lz) < 3)) return;
    out.push([kind, x, z, to]);
  };
  // along the path through the park, now on its one side and now on the other
  const from = -VILLA.z - 7.5;
  const many = Math.round((from - SHORE - 4) / 9.4);
  for (let i = 0; i <= many; i++) {
    const z = from + ((SHORE + 4 - from) * i) / many;
    add('post', pathAt(z) + (i % 2 ? -1.85 : 1.85), z);
  }
  // at the door, round the place before it, and along the drive
  for (const s of [-1, 1]) add('post', 5.2 * s, 7.4);
  for (const [i, z] of [17.5, 26, 34.5, 43, 51.5].entries()) add('post', i % 2 ? -3.2 : 3.2, z);
  for (const s of [-1, 1]) for (const z of [13.4, 16.2]) add('low', s * (z < 15 ? 5.4 : 3), z);
  // beside the passages, on the side of the park
  for (const [side, s] of [['R', 1], ['L', -1]]) {
    for (const x of [7.5, 13.2]) add('low', s * x, -VILLA.back - 2.3);
    for (const w of WAYS[side]) for (const [x, d] of [[w.from, 3.6], [w.to, -3.6]]) add('low', x - s * 2.3, w.z + d);
    add('low', ENDS[side].x - s * 2.3, ENDS[side].z + 1.2);
  }
  // beside each gallery's glass
  for (const b of BAYS) add('low', b.inward ? b.axis + (b.side === 'R' ? 2.4 : -2.4) : b.axis - (b.side === 'R' ? 2.9 : -2.9), b.z);
  // on the walls a gallery turns to the drive and to the wood, so that from afar the house does not sink into the dark
  for (const b of BAYS) {
    const [out, mid] = [WALL + 1.9, (EDGE + WALL) / 2].map((x) => intoBay(b, [x, 0, 0])[0]);
    for (const d of [-1.9, 1.9]) add('wall', out, b.z + d, [intoBay(b, [WALL, 0, 0])[0], b.z + d]);
    add('wall', mid, b.z + LONG / 2 + 1.7, [mid, b.z]);
  }
  // round the terrace, and along the walk over the grass before the sea
  for (let x = TERRACE.x0 + 0.6; x < TERRACE.x1; x += 4.9) add('low', x, TERRACE.z1 - 0.55);
  const line = lines()[1];
  for (let i = 6; i < line.length - 6; i += 11) {
    const [[ax, az], [bx, bz]] = [line[i - 1], line[i + 1]];
    const long = Math.hypot(bx - ax, bz - az) || 1;
    // on the side of the building, or they would stand before the sea
    const s = (ax - bx) / long > 0 ? 1.75 : -1.75;
    add((i - 6) % 22 ? 'low' : 'post', line[i][0] + ((bz - az) / long) * s, line[i][1] - ((bx - ax) / long) * s);
  }
  for (const [x, z] of LAKE_SIDE) add('low', x, z);
  // and up at each sculpture, from the side one comes from
  for (const [kind, x, z, , size] of THINGS_IN_PARK) {
    if (!SCULPTURES.includes(kind)) continue;
    const s = x > 0 ? -1 : 1;
    const far = { ring: 2.9, blades: 2.6 }[kind] || 1.9 * size;
    for (const [dx, dz] of [[s * 0.62 * far, 0.78 * far], [-s * 0.86 * far, 0.5 * far]]) add('up', x + dx, z + dz, [x, z]);
  }
  // and into the crowns of the trees nearest to the way
  for (const [kind, x, z, , size] of THINGS_IN_PARK) if (TRUNKS[kind] && Math.abs(x) < 18 && z < -8) for (const s of [-1, 1]) add('tree', x + s * 1.5 * size, z + 1.3 * size, [x, z]);
  // one under each tree round the lake and before the sea, on the side one looks from, so that the park does not end in the dark
  const before = (x, z) => [-Math.sign(x) * 1.9, z < SHORE ? 1.2 : 0.5];
  for (const [kind, x, z, , size] of THINGS_IN_PARK) {
    if (!TRUNKS[kind] || Math.abs(x) < 18 || Math.abs(x) > 46 || !(z < SHORE || LAKE_SIDE.some(([lx, lz]) => Math.hypot(lx - x, lz - z) < 15))) continue;
    const [dx, dz] = before(x, z);
    add('tree', x + dx * size, z + dz * size, [x, z]);
  }
  return out;
})();

// ------------------------------------------------------------------ what they look like
/** A body turned on a lathe, from a line of [radius, height]. */
const turned = (line, round = 18) => {
  const g = new THREE.LatheGeometry(line.map(([r, y]) => new THREE.Vector2(r, y)), round).toNonIndexed();
  return g;
};
/** As the building's own surfaces have it: how metallic, whose light, and the tint with the roughness. */
const dress = (shapes, [r, v, b], rough, metal) => {
  const g = mergeGeometries(shapes);
  const n = g.attributes.position.count;
  const each = (...k) => Array.from({ length: n }, () => k).flat();
  g.setAttribute('uv', new THREE.Float32BufferAttribute(each(metal, 0), 2));
  g.setAttribute('uv1', new THREE.Float32BufferAttribute(each(0, 0), 2));
  g.setAttribute('paint', new THREE.BufferAttribute(new Uint8Array(each(...[r, v, b].map((c) => Math.round(Math.sqrt(c / 1.5) * 255)), Math.round(rough * 255))), 4, true));
  return g;
};
const BODIES = {
  // a slim pole with a flat hat, and a drum of white glass under it
  post: {
    metal: [[[0, 0.05], [0.085, 0.05], [0.085, 0], [0.085, 0.06], [0.03, 0.1], [0.026, 2.7], [0.12, 2.71], [0.125, 2.73]], [[0.118, 2.97], [0.36, 2.965], [0.365, 2.98], [0.14, 3.07], [0.03, 3.1], [0, 3.1]]],
    glass: [[0.112, 2.73], [0.112, 2.968]]
  },
  low: {
    metal: [[[0.06, 0], [0.06, 0.6], [0.05, 0.605]], [[0.05, 0.755], [0.105, 0.75], [0.105, 0.765], [0.03, 0.79], [0, 0.79]]],
    glass: [[0.046, 0.6], [0.046, 0.756]]
  },
  up: { metal: [[[0.075, 0], [0.075, 0.13], [0.062, 0.135], [0.058, 0.12]]], glass: [[0.058, 0.122], [0, 0.126]] }
};

/**
 * @param {{ stuff: object }} o  the materials
 * @returns {{ meshes, set }}  `set(day)` is called for every time of day
 */
export function createLamps({ stuff }) {
  const meshes = [];
  const o = new THREE.Object3D();
  for (const [kind, body] of Object.entries(BODIES)) {
    const at = LAMPS.filter(([k]) => k === kind || (kind === 'up' && (k === 'tree' || k === 'wall')));
    if (!at.length) continue;
    const metal = dress(body.metal.map((line) => turned(line)), [0.035, 0.031, 0.027], 0.48, 0.5);
    const glass = turned(body.glass);
    for (const [geometry, material, shadow] of [[metal, stuff.of('plain'), true], [glass, stuff.lamp, false]]) {
      const mesh = new THREE.InstancedMesh(geometry, material, at.length);
      at.forEach(([, x, z], i) => {
        o.position.set(x, LAWN, z);
        o.updateMatrix();
        mesh.setMatrixAt(i, o.matrix);
      });
      mesh.castShadow = shadow;
      mesh.receiveShadow = shadow;
      mesh.computeBoundingSphere();
      meshes.push(mesh);
    }
  }
  // the glow in the damp air round each of them
  const g = new THREE.InstancedBufferGeometry().copy(new THREE.PlaneGeometry(1, 1));
  const lit = LAMPS.filter(([, , , aim]) => !aim);
  g.instanceCount = lit.length;
  g.setAttribute('place', new THREE.InstancedBufferAttribute(new Float32Array(lit.flatMap(([k, x, z]) => [x, LAWN + KINDS[k].high, z, k === 'post' ? 3.4 : 1.25])), 4));
  const halo = new THREE.Mesh(g, stuff.halo);
  halo.frustumCulled = false;
  halo.renderOrder = 2;
  halo.visible = false;
  meshes.push(halo);
  let shone = false;
  return {
    meshes,
    halo,
    set: (day) => {
      halo.visible = day < 0.9;
      if (day > 0.9 || shone) return;
      shone = true;
      shine(stuff.lampLight.image.data, stuff.lampLight.area);
      stuff.lampLight.needsUpdate = true;
    }
  };
}

// ------------------------------------------------------------------ what they give
/** The sheet of their light, still dark. For every place: the side the light comes from with its strength (x, z), what falls down on the ground, and all of it together. */
export function darkSheet() {
  const xs = LAMPS.map(([, x]) => x);
  const zs = LAMPS.map(([, , z]) => z);
  const far = 15;
  const area = { x0: Math.min(...xs) - far, z0: Math.min(...zs) - far, x1: Math.max(...xs) + far, z1: Math.max(...zs) + far };
  const [w, h] = [Math.ceil((area.x1 - area.x0) / CELL), Math.ceil((area.z1 - area.z0) / CELL)];
  const t = new THREE.DataTexture(new Uint16Array(w * h * 4), w, h, THREE.RGBAFormat, THREE.HalfFloatType);
  t.minFilter = t.magFilter = THREE.LinearFilter;
  t.needsUpdate = true;
  t.area = area;
  return t;
}
/** Whether the way from a to b passes through a house. */
const through = ([x0, z0, x1, z1], ax, az, bx, bz) => {
  let [from, to] = [0, 1];
  for (const [a, d, lo, hi] of [[ax, bx - ax, x0, x1], [az, bz - az, z0, z1]]) {
    if (Math.abs(d) < 1e-6) {
      if (a < lo || a > hi) return false;
      continue;
    }
    const [p, q] = [(lo - a) / d, (hi - a) / d];
    from = Math.max(from, Math.min(p, q));
    to = Math.min(to, Math.max(p, q));
    if (from > to) return false;
  }
  return true;
};
/** Adds up what every lamp gives to every place it reaches. */
function shine(out, area) {
  const w = Math.ceil((area.x1 - area.x0) / CELL);
  const h = Math.ceil((area.z1 - area.z0) / CELL);
  const sum = new Float32Array(w * h * 4);
  const solid = ROOFS.filter((r) => r[4] === 1);
  for (const [kind, x, z, aim] of LAMPS) {
    const { high, light, reach } = KINDS[kind];
    const walls = solid.filter(([x0, z0, x1, z1]) => x > x0 - reach && x < x1 + reach && z > z0 - reach && z < z1 + reach);
    const trees = THINGS_IN_PARK.filter(([k, tx, tz]) => TRUNKS[k] && Math.hypot(x - tx, z - tz) < reach);
    const to = aim && Math.atan2(aim[0] - x, aim[1] - z);
    const [i0, i1] = [x - reach, x + reach].map((v) => Math.min(w - 1, Math.max(0, Math.round((v - area.x0) / CELL))));
    const [j0, j1] = [z - reach, z + reach].map((v) => Math.min(h - 1, Math.max(0, Math.round((v - area.z0) / CELL))));
    for (let j = j0; j <= j1; j++) {
      for (let i = i0; i <= i1; i++) {
        const px = area.x0 + (i + 0.5) * CELL;
        const pz = area.z0 + (j + 0.5) * CELL;
        const [dx, dz] = [px - x, pz - z];
        const flat = Math.hypot(dx, dz);
        if (flat > reach || walls.some((r) => through(r, x, z, px, pz))) continue;
        // it ends softly where it is no longer followed
        let much = light * (1 - (flat / reach) ** 4) ** 2;
        for (const [k, tx, tz, , size] of trees) {
          const t = ((tx - x) * dx + (tz - z) * dz) / (flat * flat || 1);
          if (t <= 0 || t >= 1) continue;
          const off = Math.hypot(x + dx * t - tx, z + dz * t - tz);
          const r = TRUNKS[k] * size;
          much *= Math.min(1, Math.max(0.12, (off - r * 0.7) / (r * 0.6)));
        }
        if (aim) {
          // it is turned to one thing, and lights little beside it
          const turn = Math.abs(((Math.atan2(dx, dz) - to + 3 * Math.PI) % (2 * Math.PI)) - Math.PI);
          much *= Math.min(1, Math.max(0, kind === 'wall' ? (1.45 - turn) / 0.9 : (0.85 - turn) / 0.35));
        }
        if (much <= 0) continue;
        const n = (j * w + i) * 4;
        // on a wall it is looked for at the height of a hand, on the ground below
        const side = flat * flat + (high - 1.1) ** 2 + 0.05;
        const below = flat * flat + high * high;
        const along = (much * flat) / side ** 1.5;
        sum[n] -= (dx / (flat || 1)) * along;
        sum[n + 1] -= (dz / (flat || 1)) * along;
        sum[n + 2] += aim ? (much * 0.05) / (below + 0.6) : (much * high) / below ** 1.5;
        sum[n + 3] += much / side;
      }
    }
  }
  for (let i = 0; i < sum.length; i++) out[i] = sum[i] ? THREE.DataUtils.toHalfFloat(Math.max(-60, Math.min(60, sum[i]))) : 0;
}
