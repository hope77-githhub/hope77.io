// The plan on the desk in the hall: the whole building and its park in wood, as an architect has them made, on a tilted board of
// walnut. It is put together from the same ground plan as the large one (plan.js, deskPlan.js), so it has as many galleries as there
// are projects. The houses are maple, the passages between them smoked glass, the lake and the sea are cast in resin. The
// house of the place that is pointed at comes up a little, stained in the colour of its project. The names on it are DeskStop.jsx's.
import * as THREE from 'three/webgpu';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { show } from '../walk/showTexts';
import { HALL as WALKED } from '../walk/tours';
import { BOARD, GARAGE, HALF_LONG, HOUSES, PLATES, SCALE, TALLER, onBoard, plateAt } from './deskPlan';
import { HAS_LAKE, LAKE_AT, THINGS_IN_PARK } from './park';
import { BACK, BAYS, EDGE, END, ENDS, LONG, SHORE, TERRACE, VILLA, WALL, WAYS, intoBay } from './plan';
import { PATH_IN_PARK, WALK } from './route';

/** What it is made of: the tint on the wood's own picture, or a colour; how rough; how much of a metal. */
const MAPLE = [1.25, 1.24, 1.2];
const CHERRY = [0.78, 0.5, 0.36];
const OAK = [0.62, 0.52, 0.42];
const GLASS = { tint: [0.028, 0.036, 0.04], rough: 0.42 };
const RESIN = { tint: [0.004, 0.045, 0.085], rough: 0.16 };
const BRASS = { tint: [0.6, 0.4, 0.16], rough: 0.36, metal: 0.8 };
const RED = { tint: [0.6, 0.05, 0.035], rough: 0.25 };
/** How much of the light each side of a thing gets: the top most, and its back, which looks away from the lamps, least. */
const lightOn = (n) => Math.min(1, Math.max(0.35, 0.6 + 0.4 * n.y + 0.16 * n.z - 0.07 * n.x));
/** So much does a house come up when one points at it, in metres, and how quickly. */
const UP = 0.011;
const QUICK = 17;

// ---------------------------------------------------------------- shapes, on the board: x to the right, y out of it, z down to its foot
const at = (x, z) => {
  const [u, v] = onBoard(x, z);
  return [u, -v];
};
/** A block over a rectangle of the building, without its underside. */
const block = (x0, z0, x1, z1, high, low = 0) => {
  const [[a, b], [c, d]] = [at(Math.min(x0, x1), Math.min(z0, z1)), at(Math.max(x0, x1), Math.max(z0, z1))];
  const k = SCALE * TALLER;
  return new THREE.BoxGeometry(c - a, (high - low) * k, d - b).translate((a + c) / 2, ((low + high) / 2) * k, (b + d) / 2).toNonIndexed();
};
/** A roof over a rectangle, whose ridge runs along x; on the ends named it slopes as well. */
const roof = (x0, z0, x1, z1, low, high, left, right) => {
  const g = block(x0, z0, x1, z1, high, low);
  const p = g.attributes.position;
  const mid = (p.array.reduce((m, v, i) => (i % 3 === 2 ? [Math.min(m[0], v), Math.max(m[1], v)] : m), [9, -9]).reduce((s, v) => s + v, 0)) / 2;
  const middle = at((x0 + x1) / 2, 0)[0];
  const top = high * SCALE * TALLER - 1e-5;
  for (let i = 0; i < p.count; i++) {
    if (p.getY(i) < top) continue;
    const s = Math.sign(p.getX(i) - middle);
    p.setZ(i, mid);
    if (s < 0 ? left : right) p.setX(i, p.getX(i) - s * ((z1 - z0) / 2) * SCALE);
  }
  g.computeVertexNormals();
  return g;
};
/** A flat strip along a line of points of the building, let into the board. */
const strip = (points, wide, high = 0.0008) => {
  const out = [];
  const p = points.map(([x, z]) => at(x, z));
  const side = p.map((q, i) => {
    const [a, b] = [p[Math.max(0, i - 1)], p[Math.min(p.length - 1, i + 1)]];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [(-(b[1] - a[1]) / l) * (wide / 2) * SCALE, ((b[0] - a[0]) / l) * (wide / 2) * SCALE];
  });
  for (let i = 1; i < p.length; i++) {
    const [a, b, s, t] = [p[i - 1], p[i], side[i - 1], side[i]];
    const q = [[a[0] + s[0], a[1] + s[1]], [b[0] + t[0], b[1] + t[1]], [b[0] - t[0], b[1] - t[1]], [a[0] - s[0], a[1] - s[1]]];
    out.push(...[0, 1, 2, 0, 2, 3].flatMap((k) => [q[k][0], high, q[k][1]]));
  }
  return flat(out);
};
/** A flat shape within an outline on the board. */
const slab = (outline, high = 0.0008) => {
  const shape = new THREE.Shape(outline.map(([u, w]) => new THREE.Vector2(u, -w)));
  const g = new THREE.ShapeGeometry(shape).toNonIndexed();
  const p = g.attributes.position;
  return flat(Array.from({ length: p.count }, (_, i) => [p.getX(i), high, -p.getY(i)]).flat());
};
function flat(points) {
  const g = new THREE.BufferGeometry();
  // whichever way round it came, it looks out of the board
  for (let i = 0; i < points.length; i += 9) {
    const [ax, , az, bx, , bz, cx, , cz] = points.slice(i, i + 9);
    if ((bz - az) * (cx - ax) - (bx - ax) * (cz - az) < 0) points.splice(i + 3, 6, cx, points[i + 1], cz, bx, points[i + 1], bz);
  }
  g.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(points.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array((points.length / 3) * 2), 2));
  return g;
}
const ball = (x, z, r, high, fine = 2) => {
  const [u, w] = at(x, z);
  return new THREE.IcosahedronGeometry(r, fine).translate(u, high, w);
};
const stick = (x, z, r, high) => {
  const [u, w] = at(x, z);
  return new THREE.CylinderGeometry(r, r, high, 8, 1, true).translate(u, high / 2, w).toNonIndexed();
};

/**
 * As the building's own surfaces have it: where the light comes from (the board's own picture of it, whose corners are `lit`), the grain,
 * and the tint with the roughness.
 * @param {Array} things  [shape, what it is made of: a tint of wood, or { tint, rough, metal }]
 */
function dress(things, lit) {
  const n = new THREE.Vector3();
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  return mergeGeometries(
    things.map(([shape, made]) => {
      const { tint, rough = 0.5, metal = null } = Array.isArray(made) ? { tint: made } : made;
      const [p, normal, count] = [shape.attributes.position, shape.attributes.normal, shape.attributes.position.count];
      const [uv, uv1, paint] = [new Float32Array(count * 2), new Float32Array(count * 2), new Uint8Array(count * 4)];
      const own = ((p.getX(0) * 7.3 + p.getZ(0) * 3.1) % 1) * 0.8; // no two are cut from the same piece of wood
      for (let i = 0; i < count; i++) {
        n.fromBufferAttribute(normal, i);
        const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
        uv.set(Array.isArray(made) ? [(z + y) * 2.4 + own, x * 2.4 + own] : [metal || 0, 0], i * 2);
        const [s, t] = [x / BOARD.w + 0.5, -z / BOARD.h].map((v) => Math.min(0.97, Math.max(0.03, v)));
        uv1.set(mix(mix(lit[0], lit[1], s), mix(lit[3], lit[2], s), t), i * 2);
        const k = lightOn(n) * (y < 0.002 && n.y < 0.5 ? 0.72 : 1);
        paint.set([...tint.map((v) => Math.round(Math.sqrt(Math.min(1, (v * k) / 1.5)) * 255)), Math.round(rough * 255)], i * 4);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', p);
      g.setAttribute('normal', normal);
      g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      g.setAttribute('uv1', new THREE.BufferAttribute(uv1, 2));
      g.setAttribute('paint', new THREE.BufferAttribute(paint, 4, true));
      return g;
    })
  );
}

// ---------------------------------------------------------------- what stands on it
/** The place each house leads to, its colour, and its shapes. */
function houses() {
  const { x, z, hall } = VILLA;
  const own = {
    hero: { leads: { stop: 0 }, colour: '#9a7a52', shapes: [[block(-x, -z, hall, z, 6), MAPLE], [roof(-x - 0.5, -z - 0.5, hall, z + 0.5, 6, 9.5, true, false), CHERRY], [block(-2.1, z, 2.1, z + 2.3, 3.4), MAPLE]] },
    living: { leads: { stop: WALKED.indexOf('living') }, colour: '#d8b184', shapes: [[block(hall, -z, x, z, 6), MAPLE], [roof(hall, -z - 0.5, x + 0.5, z + 0.5, 6, 9.5, false, true), CHERRY]] },
    window: { leads: { door: 'window' }, colour: '#8b97ab', shapes: [[block(END.x - END.half, END.z - END.from, END.x + END.half, BACK, 3.6), MAPLE], [block(END.x - END.half, BACK, END.x + END.half, GARAGE, 4.6), { tint: [0.2, 0.22, 0.25], rough: 0.3 }]] }
  };
  for (const bay of BAYS) {
    const { box } = HOUSES.find((h) => h.id === bay.key);
    const [c, b] = [intoBay(bay, [EDGE, 0, 0])[0], intoBay(bay, [WALL, 0, 0])[0]];
    const { colour } = show(bay.project);
    const stain = new THREE.Color(colour).toArray();
    // the lantern over its room has the project's colour
    own[bay.key] = { leads: { door: bay.key }, colour, shapes: [[block(box[0], box[1], box[2], box[3], 4.2), MAPLE], [block((c + b) / 2 - 2.1, bay.z - 1.5, (c + b) / 2 + 2.1, bay.z + 1.5, 5.3, 4.2), { tint: stain, rough: 0.42 }]] };
  }
  return HOUSES.map(({ id, box }) => ({ id, box, ...own[id], leads: { ...own[id].leads, id } }));
}

/** The passages of glass. */
function passages() {
  const { x, back } = VILLA;
  const glass = [[[-x, -back], [x, -back]]];
  for (const side of ['R', 'L']) {
    const s = side === 'R' ? 1 : -1;
    const rows = BAYS.filter((bay) => bay.side === side).sort((p, q) => p.row - q.row);
    const from = rows[0] || BAYS[0];
    glass.push([[s * x, -back], [s * Math.abs(from.axis), -back], [s * Math.abs(from.axis), rows[0] ? rows[0].z + LONG / 2 : -back]]);
    for (const way of WAYS[side]) {
      const [before, after] = [rows.find((bay) => bay.z > way.z), rows.find((bay) => bay.z < way.z)];
      if (before && after) glass.push([[way.from, before.z - HALF_LONG], [way.from, way.z], [way.to, way.z], [way.to, after.z + HALF_LONG]]);
    }
  }
  glass.push([[ENDS.R.x, ENDS.R.z + LONG / 2 - HALF_LONG], [ENDS.R.x, ENDS.R.z - END.from]]);
  const w = 1.15;
  return glass.flatMap((points) => points.slice(1).map(([c, d], i) => [points[i], [c, d]]))
    .filter(([a, b]) => a[0] !== b[0] || a[1] !== b[1])
    .map(([a, b]) => block(Math.min(a[0], b[0]) - w, Math.min(a[1], b[1]) - (a[1] === b[1] ? w : 0), Math.max(a[0], b[0]) + w, Math.max(a[1], b[1]) + (a[1] === b[1] ? w : 0), 2.1));
}

/** Everything that cannot be pressed: the wood of the park, and what is not of wood. */
function park() {
  const wood = [];
  const other = [];
  const crowns = [];
  const inside = (x, z, [x0, z0, x1, z1], by) => x > x0 - by && x < x1 + by && z > z0 - by && z < z1 + by;
  for (const [kind, x, z, , size] of THINGS_IN_PARK) {
    const [u, v] = onBoard(x, z);
    if (Math.abs(u) > BOARD.w / 2 - 0.045 || v > BOARD.h - 0.07 || v < 0.13) continue;
    const grows = /oak|maple|beech|willow/.test(kind);
    // a crown would lie over a house or over its name
    if (HOUSES.some(({ box, side }) => inside(x, z, [box[0] - (side === 'right' ? 9 : 0), box[1], box[2] + (side === 'left' ? 9 : 0), box[3] + 5.5], grows ? 2.6 : 0.6))) continue;
    if (kind === 'bush' || kind === 'chairs') continue;
    if (!grows) {
      other.push([ball(x, z, 0.0062, 0.006, 1), BRASS]);
      continue;
    }
    const r = 0.0225 * size;
    crowns.push([x, z, r * 1.5]);
    wood.push([ball(x, z, r, r + 0.012), kind === 'maple' ? [0.95, 0.4, 0.22] : OAK], [stick(x, z, 0.0028, 0.016), OAK]);
  }
  for (const shape of passages()) other.push([shape, GLASS]);
  // the gravel path through the park, the one over the grass by the sea, and the drive
  wood.push([strip(PATH_IN_PARK, 1.5), MAPLE], [strip(WALK, 1.5), MAPLE], [strip([[0, VILLA.z + 2.2], [0, VILLA.z + 6.6]], 2.6), MAPLE]);
  wood.push([block(TERRACE.x0, TERRACE.z1, TERRACE.x1, TERRACE.z0, 0.25), [0.17, 0.12, 0.088]]);
  // the lake, and the sea along the top
  if (HAS_LAKE) other.push([slab(Array.from({ length: 48 }, (_, i) => (i / 48) * 2 * Math.PI).map((a) => at(LAKE_AT.x + 9.6 * Math.cos(a) * (1 + 0.1 * Math.sin(2 * a + 0.7) + 0.05 * Math.sin(3 * a)), LAKE_AT.z + 8.2 * Math.sin(a) * (1 + 0.07 * Math.cos(3 * a))))), RESIN]);
  const coast = Array.from({ length: 61 }, (_, i) => {
    const u = (i / 60 - 0.5) * BOARD.w;
    return [u, -(BOARD.h - 0.034 + 0.008 * Math.sin(u * 9.5 + 1) + 0.004 * Math.sin(u * 23))];
  });
  other.push([slab([...coast, [BOARD.w / 2, -BOARD.h], [-BOARD.w / 2, -BOARD.h]]), RESIN]);
  // the plates at the foot, and a pin where one stands: at the desk
  for (const i of PLATES.keys()) {
    const [u0, v0, u1, v1] = plateAt(i);
    other.push([new THREE.BoxGeometry(u1 - u0, 0.003, v1 - v0).translate((u0 + u1) / 2, 0.0015, -(v0 + v1) / 2).toNonIndexed(), BRASS]);
  }
  other.push([stick(-3.4, 3.2, 0.0018, 0.112), BRASS], [ball(-3.4, 3.2, 0.0092, 0.116, 3), RED]);
  return { wood, other, crowns };
}

/** The shade a thing throws on the board round its foot: dark at its walls, and gone a little further out. Under a tree it is round. */
function shades(boxes, crowns) {
  const [points, dark] = [[], []];
  for (const [x0, z0, x1, z1] of boxes) {
    const [[a, b], [c, d]] = [at(x0, z0), at(x1, z1)];
    const [e, back] = [0.016, 0.026]; // the lamps stand before the desk: the shade falls to the back
    const [inner, outer] = [[[a, b], [c, b], [c, d], [a, d]], [[a - e, b - back], [c + e, b - back], [c + e, d + e * 0.5], [a - e, d + e * 0.5]]];
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      for (const [q, s] of [[inner[i], 1], [inner[j], 1], [outer[j], 0], [inner[i], 1], [outer[j], 0], [outer[i], 0]]) {
        points.push(q[0], 0.0012, q[1]);
        dark.push(s);
      }
    }
  }
  for (const [x, z, r] of crowns) {
    const [u, w] = at(x, z);
    const rim = (i) => [u + r * Math.cos((i * Math.PI) / 7), w - 0.004 + r * Math.sin((i * Math.PI) / 7)];
    for (let i = 0; i < 14; i++) {
      for (const [q, s] of [[[u, w - 0.004], 1], [rim(i + 1), 0], [rim(i), 0]]) {
        points.push(q[0], 0.0012, q[1]);
        dark.push(s);
      }
    }
  }
  return { points, dark };
}

/** @param {{ stuff, board: number[][], lit: number[][] }} o  the materials, the corners of the board (top left, top right, foot right, foot left), and where those of its foot and its top lie in the villa's picture of light */
export function createModel({ stuff, board, lit }) {
  const mesh = new THREE.Group();
  const [tl, , br, bl] = board.map((p) => new THREE.Vector3(...p));
  const [across, down] = [br.clone().sub(bl).normalize(), bl.clone().sub(tl).normalize()];
  const out = new THREE.Vector3().crossVectors(down, across);
  mesh.matrix.makeBasis(across, out, down).setPosition(bl.clone().add(br).multiplyScalar(0.5));
  const [wood, plain] = ['veneer', 'plain'].map((kind) => stuff.of(kind, { zone: 'desk', part: 'villa' }));
  const put = (things, material, to = mesh) => {
    const m = new THREE.Mesh(dress(things, lit), material);
    m.receiveShadow = true; // it stands under a roof
    to.add(m);
    return m;
  };
  const { wood: oak, other, crowns } = park();
  put(oak, wood);
  put(other, plain);
  const { points, dark } = shades([...HOUSES.map((h) => h.box), [TERRACE.x0, TERRACE.z1, TERRACE.x1, TERRACE.z0]], crowns);
  const shade = new THREE.BufferGeometry();
  shade.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
  shade.setAttribute('normal', new THREE.Float32BufferAttribute(points.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
  shade.setAttribute('dark', new THREE.Float32BufferAttribute(dark, 1));
  const under = new THREE.Mesh(shade, stuff.shade);
  under.renderOrder = 1;
  mesh.add(under);
  const parts = houses().map(({ id, box, leads, colour, shapes }) => {
    const group = new THREE.Group();
    const stain = new THREE.Color(colour).toArray().map((v, i) => Math.min(1.5, v * [1.5, 2.1, 3.2][i] + 0.03)); // the wood itself is yellow
    const isWood = ([, made]) => Array.isArray(made);
    const plainly = put(shapes.filter(isWood), wood, group);
    const stained = put(shapes.filter(isWood).map(([shape, made]) => [shape, made === CHERRY ? stain.map((v) => v * 0.7) : stain]), wood, group);
    stained.visible = false;
    if (!shapes.every(isWood)) put(shapes.filter((s) => !isWood(s)), plain, group);
    mesh.add(group);
    return { id, box, leads, group, plainly, stained, up: 0 };
  });
  mesh.traverse((o) => (o.matrixAutoUpdate = false));
  mesh.updateMatrixWorld(true);
  let on = null;
  const corner = new THREE.Vector3();
  return {
    mesh,
    /** Brings up the house that leads to a place, or none. Answers whether anything has changed. */
    point: (id) => {
      if (id === on) return false;
      on = id;
      for (const p of parts) [p.stained.visible, p.plainly.visible] = [p.id === id, p.id !== id];
      return true;
    },
    /** Lets them go up and down. Answers whether one is still on its way. */
    tick: (dt) => {
      let moves = false;
      for (const p of parts) {
        const to = p.id === on ? 1 : 0;
        if (p.up === to) continue;
        p.up += (to - p.up) * (1 - Math.exp(-dt * QUICK));
        if (Math.abs(to - p.up) < 0.01) p.up = to;
        p.group.matrix.makeTranslation(0, p.up * UP, 0);
        p.group.updateMatrixWorld(true);
        moves = true;
      }
      return moves;
    },
    /** The place to which the house at a point of the window leads. `project` tells where a place is seen. */
    at: (x, y, project) => {
      for (const { box: [x0, z0, x1, z1], leads } of parts) {
        const c = [[x0, z1], [x1, z1], [x1, z0], [x0, z0]].map(([p, q]) => project(corner.set(at(p, q)[0], 0.02, at(p, q)[1]).applyMatrix4(mesh.matrixWorld).toArray()));
        if (c.some((p) => !p)) return null;
        const sides = c.map(([px, py], i) => Math.sign((c[(i + 1) % 4][0] - px) * (y - py) - (c[(i + 1) % 4][1] - py) * (x - px)));
        if (sides.every((s) => s === sides[0])) return leads;
      }
      return null;
    },
    dispose: () => mesh.traverse((o) => o.geometry?.dispose())
  };
}
