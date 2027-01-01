// The building itself, small and in bronze, on the desk in the hall. It is put together from the same plan as the large one
// (plan.js), so it has as many galleries as there are projects, and the passages between them. The house of the place that is
// pointed at, on the board or here, takes the colour of its project.
import * as THREE from 'three/webgpu';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { show } from '../walk/showTexts';
import { HALL as WALKED } from '../walk/tours';
import { BACK, BAYS, EDGE, END, ENDS, GLASS, LONG, SHORE, TERRACE, VILLA, WALL, WAYS, intoBay } from './plan';

/** The tilted board of dark oak it stands on: the middle of its near edge, its size, and how far it leans (render-src/house/props.py). */
const STAND = { x: -0.15, y: 0.98, z: -0.58, deep: 0.84, thick: 0.035, tilt: (20 * Math.PI) / 180 };
/** How much room the building may take on it, and how much taller than it is it is made, or one would see only flat plates. */
const ROOM = [0.8, 0.78];
const TALLER = 1.5;
const BRONZE = [0.3, 0.2, 0.11];
const WIDE = 2.9;

/** A block from one corner to the other, without its underside. */
const block = (x0, z0, x1, z1, high, low = 0) => {
  const g = new THREE.BoxGeometry(Math.abs(x1 - x0), high - low, Math.abs(z1 - z0)).translate((x0 + x1) / 2, (low + high) / 2, (z0 + z1) / 2).toNonIndexed();
  return g;
};
/** A roof over a rectangle, whose ridge runs along x; on the ends named it slopes as well. */
const roof = (x0, z0, x1, z1, low, high, left, right) => {
  const g = new THREE.BoxGeometry(x1 - x0, high - low, z1 - z0);
  const at = g.attributes.position;
  for (let i = 0; i < at.count; i++) {
    if (at.getY(i) < 0) continue;
    const s = Math.sign(at.getX(i));
    at.setZ(i, 0);
    if (s < 0 ? left : right) at.setX(i, at.getX(i) - s * ((z1 - z0) / 2));
  }
  const out = g.translate((x0 + x1) / 2, (low + high) / 2, (z0 + z1) / 2).toNonIndexed();
  out.computeVertexNormals();
  return out;
};
/** A passage of glass along a line of points. */
const passage = (points) =>
  points.slice(1).map(([x, z], i) => {
    const [a, b] = points[i];
    const w = WIDE / 2;
    return block(Math.min(a, x) - w, Math.min(b, z) - w, Math.max(a, x) + w, Math.max(b, z) + w, 2.7);
  });

/** What stands on the board: the shapes, and the place each leads to with its colour. */
function houses() {
  const out = [];
  const add = (shapes, leads = null, colour = null) => out.push({ shapes, leads, colour });
  const { x, z, hall, back } = VILLA;
  add([block(-x, -z, hall, z, 7), roof(-x - 0.5, -z - 0.5, hall, z + 0.5, 7, 11, true, false), block(-2.1, z, 2.1, z + 2.3, 3.6)], { stop: 0, id: 'hero' }, '#8b97ab');
  add([block(hall, -z, x, z, 7), roof(hall, -z - 0.5, x + 0.5, z + 0.5, 7, 11, false, true)], { stop: WALKED.indexOf('living'), id: 'living' }, '#d8b184');
  for (const bay of BAYS) {
    const [a, b] = [intoBay(bay, [GLASS - 0.3, 0, 0])[0], intoBay(bay, [WALL + 0.3, 0, 0])[0]];
    const [c] = intoBay(bay, [EDGE, 0, 0]);
    // the part over the room is a little higher, with its lantern on it
    add([block(a, bay.z - LONG / 2, b, bay.z + LONG / 2, 4), block((c + b) / 2 - 2, bay.z - 1.4, (c + b) / 2 + 2, bay.z + 1.4, 4.9, 4)], { door: bay.key, id: bay.key }, show(bay.project).colour);
  }
  add([block(END.x - END.half, END.z - END.from, END.x + END.half, BACK, 3.4), block(END.x - END.half, BACK, END.x + END.half, BACK - 7.6, 3.6)], { door: 'window', id: 'window' }, '#8b97ab');
  const glass = [[[-x, -back], [x, -back]]];
  for (const side of ['R', 'L']) {
    const s = side === 'R' ? 1 : -1;
    const rows = BAYS.filter((bay) => bay.side === side).sort((p, q) => p.row - q.row);
    const from = rows[0] || BAYS[0];
    glass.push([[s * x, -back], [s * Math.abs(from.axis), -back], [s * Math.abs(from.axis), rows[0] ? rows[0].z + LONG / 2 : -back]]);
    for (const way of WAYS[side]) {
      const [before, after] = [rows.find((bay) => bay.z > way.z), rows.find((bay) => bay.z < way.z)].map(Boolean);
      if (before && after) glass.push([[way.from, way.z + 3.45], [way.from, way.z], [way.to, way.z], [way.to, way.z - 3.45]]);
    }
    glass.push([[ENDS[side].x, ENDS[side].z], [ENDS[side].x, ENDS[side].z - END.from]]);
  }
  add([...glass.flatMap(passage), block(TERRACE.x0, TERRACE.z1, TERRACE.x1, TERRACE.z0, 0.5)]);
  return out;
}

/** As the building's own surfaces have it: how metallic, whose light, and the tint with the roughness. */
const dress = (shapes, at) => {
  const g = mergeGeometries(shapes);
  const n = g.attributes.position.count;
  const each = (...v) => Array.from({ length: n }, () => v).flat();
  g.setAttribute('uv', new THREE.Float32BufferAttribute(each(0.85, 0), 2));
  g.setAttribute('uv1', new THREE.Float32BufferAttribute(each(...at), 2));
  g.setAttribute('paint', new THREE.BufferAttribute(new Uint8Array(each(...BRONZE.map((v) => Math.round(Math.sqrt(v / 1.5) * 255)), 92)), 4, true));
  g.computeBoundingBox();
  return g;
};

/** @param {{ stuff, at: number[] }} o  the materials, and where in the villa's picture of light the desk's top is */
export function createModel({ stuff, at }) {
  const mesh = new THREE.Group();
  const bronze = stuff.of('plain', { zone: 'desk', part: 'villa' });
  const parts = houses().map(({ shapes, leads, colour }) => {
    const house = new THREE.Mesh(dress(shapes, at), bronze);
    house.receiveShadow = true; // it stands under a roof
    mesh.add(house);
    return { house, leads, colour };
  });
  // its front looks at the one who stands before the desk, and its back is a little higher
  const all = new THREE.Box3().setFromObject(mesh);
  const size = all.getSize(new THREE.Vector3());
  const q = Math.min(ROOM[0] / size.x, ROOM[1] / size.z);
  const [c, n] = [Math.cos(STAND.tilt), Math.sin(STAND.tilt)];
  const along = STAND.deep / 2 + (q * (all.min.z + all.max.z)) / 2;
  mesh.matrix
    .makeBasis(new THREE.Vector3(q, 0, 0), new THREE.Vector3(0, c * q * TALLER, n * q * TALLER), new THREE.Vector3(0, -n * q, c * q))
    .setPosition(STAND.x - (q * (all.min.x + all.max.x)) / 2, STAND.y + n * along + c * STAND.thick, STAND.z - c * along + n * STAND.thick);
  mesh.traverse((o) => (o.matrixAutoUpdate = false));
  mesh.updateMatrixWorld(true);
  let lit = null;
  const corner = new THREE.Vector3();
  return {
    mesh,
    /** Lights up the house that leads to a place, or none. Answers whether anything has changed. */
    point: (id) => {
      if (id === lit) return false;
      lit = id;
      for (const { house, leads, colour } of parts) house.material = id && leads?.id === id && colour ? stuff.of('own', { zone: 'desk', part: 'villa', colour }) : bronze;
      return true;
    },
    /** The place to which the house at a point of the window leads. `project` tells where a place is seen. */
    at: (x, y, project) => {
      for (const { house, leads } of parts) {
        if (!leads) continue;
        const { min, max } = house.geometry.boundingBox;
        const c = [[min.x, max.z], [max.x, max.z], [max.x, min.z], [min.x, min.z]].map(([u, v]) => project(corner.set(u, 3, v).applyMatrix4(mesh.matrixWorld).toArray()));
        if (c.some((p) => !p)) return null;
        const sides = c.map(([x0, y0], i) => Math.sign((c[(i + 1) % 4][0] - x0) * (y - y0) - (c[(i + 1) % 4][1] - y0) * (x - x0)));
        if (sides.every((s) => s === sides[0])) return leads;
      }
      return null;
    },
    dispose: () => parts.forEach(({ house }) => house.geometry.dispose())
  };
}
