// The ways through the building: where the visitor stands at every stop of a tour, which way he looks, through what window of
// his sight the place is shown, and along which ways he goes from one to another. All of it is worked out from the plan
// (plan.js), so it grows with the list of projects.
//
// A view is { eye, yaw, pitch, win, aim, floor, on }.
//   yaw, pitch   which way he looks, in degrees: 0 into the building, 90 to the right
//   win          the edges of what he sees one metre in front of him: left, right, foot, top. They need not lie evenly
//                round the middle, as with a shift lens: the thing looked at stands at the right of the picture, with room for
//                the words on the left, and still every upright line is upright
//   aim          where that picture lies on the stage: its place `u` is put at the place `to` of the stage. `half` is half the
//                width of the thing looked at, `words` what the words need beside it, `snug` whether a low window shows all of it
//   floor        how far down the picture the thing ends, below which words can stand on a phone
//   on           the live surface that is looked at
import { HALL as WALKED, ROOMS } from '../walk/tours';
import { BEFORE } from '../../../data/versions';
import { BACK, BAYS, EDGE, END, ENDS, GLASS, HALF, LONG, LOUNGE, SHORE, STEP, TERRACE, VILLA, WALL, WAYS, inRoom, intoBay, turnIn } from './plan';

/** The pictures' own shapes, which the windows above are cut to. */
export const SHAPE = { wide: 2560 / 1191, tall: 1200 / 2000 };
/** How high the eyes are. */
const EYES = 1.58;

const win = (half, u, v, shape) => {
  const w = 2 * half;
  const h = w / SHAPE[shape];
  return [-w * u, w * (1 - u), -h * v, h * (1 - v)];
};
const level = (u) => ({ u, to: u, half: 0, words: 0, snug: 0, slim: u });

// ---------------------------------------------------------------- the stops outside the rooms
/** The plan on the desk: the middle of its board, and how wide that is (render-src/house/props.py). One looks straight on and down on it, as through a shift lens. */
const PLAN_AT = { x: 1.35, y: 1.385, z: -0.994, width: 1.34 };
const ALONG = {
  wide: {
    hero: { eye: [-34, 23, 47], yaw: 33, pitch: 0, win: win(0.74, 0.5, 0.755, 'wide'), aim: level(0.5), floor: 0.7 },
    desk: { eye: [PLAN_AT.x, 1.9, PLAN_AT.z + 1.95], yaw: 0, pitch: 0, win: win(0.84, 0.5, 0.76, 'wide'), aim: { u: 0.5, to: 0.5, half: (PLAN_AT.width / 2 / 1.95 / 1.68) * SHAPE.wide, words: 0, snug: 0, slim: 0.5 }, floor: 0.9, on: 'directory' },
    window: { eye: [END.x, EYES, BACK + 6.3], yaw: 0, pitch: 0, win: win(0.66, 0.66, 0.44, 'wide'), aim: { u: 0.66, to: 0.66, half: 0.3, words: 0.36, snug: 0, slim: 0.66 }, floor: 0.7 },
    sea: { eye: [-4.2, 1.72, SHORE - 8.4], yaw: 11, pitch: 0, win: win(0.8, 0.5, 0.42, 'wide'), aim: level(0.58), floor: 0.7 },
    end: { eye: [-9.6, EYES, -VILLA.back], yaw: 78, pitch: 0, win: win(0.78, 0.5, 0.42, 'wide'), aim: level(0.56), floor: 0.7 }
  },
  tall: {
    hero: { eye: [-34, 24, 44], yaw: 36, pitch: 0, win: win(0.38, 0.5, 0.7, 'tall'), aim: level(0.5), floor: 0.6 },
    desk: { eye: [PLAN_AT.x, 1.98, PLAN_AT.z + 2.2], yaw: 0, pitch: 0, win: win(0.226, 0.5, 0.72, 'tall'), aim: level(0.5), floor: 0.8 },
    window: { eye: [END.x, EYES, BACK + 6.6], yaw: 0, pitch: 0, win: win(0.4, 0.5, 0.58, 'tall'), aim: { ...level(0.5), half: 0.13 }, floor: 0.56 },
    sea: { eye: [-3, 1.72, SHORE - 9], yaw: 4, pitch: 0, win: win(0.36, 0.5, 0.4, 'tall'), aim: level(0.5), floor: 0.62 },
    end: { eye: [-10, EYES, -VILLA.back], yaw: 84, pitch: 0, win: win(0.36, 0.5, 0.52, 'tall'), aim: level(0.5), floor: 0.6 }
  }
};
/** A view in a gallery, put into the building. */
const placed = (bay, { eye, yaw, ...view }) => ({ ...view, eye: intoBay(bay, eye), yaw: turnIn(bay, yaw) });
/** In front of a room: from beside the glass, turned a little the way it goes. In a gallery on the other side of the way that is to the other hand. */
const beforeRoom = (bay, shape) => {
  const s = bay.inward ? -1 : 1;
  return placed(
    bay,
    shape === 'wide'
      ? { eye: [GLASS + 0.55, EYES, 2.45 * s], yaw: 90 - 20 * s, pitch: 0, win: win(0.92, 0.5, 0.4, 'wide'), aim: { u: 0.66, to: 0.66, half: 0.19, words: 0.36, snug: 0, slim: 0.66 }, floor: 0.66 }
      : { eye: [GLASS + 0.3, EYES, 1.4 * s], yaw: 90 - 10 * s, pitch: 0, win: win(0.42, 0.5, 0.5, 'tall'), aim: { ...level(0.5), half: 0.13 }, floor: 0.7 }
  );
};
const beforeLounge = (shape) =>
  placed(
    LOUNGE,
    shape === 'wide'
      ? { eye: [1.6, EYES, 0.9], yaw: 80, pitch: 0, win: win(0.94, 0.5, 0.42, 'wide'), aim: level(0.56), floor: 0.66 }
      : { eye: [0.9, EYES, 1.3], yaw: 82, pitch: 0, win: win(0.46, 0.5, 0.5, 'tall'), aim: level(0.5), floor: 0.68 }
  );

// ---------------------------------------------------------------- the rooms
/** What works in each room: the middle of what is looked at, how wide that is in metres, and how high over it its label hangs. */
const MAIN = {
  voice: { on: 'voice', at: [0.1, 1.13, 4.42], width: 0.88, share: 0.375, tall: 0.757, foot: 0.585, label: 1.42 },
  checks: { on: 'board', at: [0, 1.56, 4.95], width: 1.02, share: 0.245, tall: 0.5, foot: 0.67, label: 2.4 },
  telemetry: { on: 'low', at: [-0.06, 1.485, 4.7], width: 1.38, share: 0.45, tall: 0.94, foot: 0.65, label: 2.05 },
  dressing: { on: 'board', at: [0, 1.56, 4.95], width: 1.02, share: 0.245, tall: 0.5, foot: 0.67, label: 2.4 },
  pitch: { on: 'board', at: [0, 1.56, 4.95], width: 1.02, share: 0.245, tall: 0.5, foot: 0.67, label: 2.4 },
  office: { on: 'laptop', at: [0, 0.875, 4.45], width: 0.332, share: 0.3406, tall: 0.72, foot: 0.6, pitch: -14, label: 1.02 },
  planets: { on: 'laptop', at: [0.62, 1.38, 4.833], width: 0.92, share: 0.37, tall: 0.8, foot: 0.6, label: 2.36 },
  showcase: { on: 'main', at: [0, 1.54, 4.948], width: 1.7, share: 0.42, tall: 0.86, foot: 0.62, label: 2.14 }
};
/** The board on the wall at the right: how far into the room it hangs, how high, and how wide it is. */
const BOARD = { x: HALF - 0.035, y: 1.5, d: 2.35, width: 1.7, part: 1.227 };
/** How a project looked before hangs across from it, on the left wall: as far into the room, and as high, unless a room has its wall full there. */
const THEN = { y: 1.5, d: 2.35, width: 1.5, high: 0.9375 };
export const thenOf = (bay) => {
  const [x, a, b, lo, hi] = [-HALF + 0.05, THEN.d - THEN.width / 2, THEN.d + THEN.width / 2, THEN.y - THEN.high / 2, THEN.y + THEN.high / 2];
  return [[x, hi, a], [x, hi, b], [x, lo, b], [x, lo, a]].map((p) => inRoom(bay, p));
};
const inside = (bay, shape) => {
  const m = MAIN[bay.part];
  const wide = shape === 'wide';
  const room = (x, y, d) => inRoom(bay, [x, y, d]);
  const turn = (yaw) => turnIn(bay, yaw);
  const half = wide ? 0.657 : m.on === 'low' ? 0.245 : 0.255;
  // as far away as it has to be seen from to take its share of the picture
  const away = m.width / ((wide ? m.share : m.tall) * 2 * half);
  const tilt = ((m.pitch || 0) * Math.PI) / 180;
  const u = wide ? 0.7 : 0.5;
  const v = wide ? 0.46 : 0.64;
  const main = { eye: room(m.at[0], m.at[1] - Math.sin(tilt) * away, m.at[2] - Math.cos(tilt) * away), yaw: turn(90), pitch: m.pitch || 0, win: win(half, u, v, shape), aim: { u, to: u, half: ((wide ? m.share : m.tall) / 2) * SHAPE[shape], words: 0.36, snug: 1, slim: u }, floor: m.foot, on: m.on };
  const wall = wide
    ? { eye: room(BOARD.x - BOARD.width / (0.4445 * 2 * 0.782), BOARD.y, BOARD.d), yaw: turn(180), pitch: 0, win: win(0.782, 0.7, 0.5, 'wide'), aim: { u: 0.7, to: 0.7, half: 0.4779, words: 0.36, snug: 1, slim: 0.7 }, floor: 0.84, on: 'wall' }
    : { eye: room(BOARD.x - BOARD.part / (0.731 * 2 * 0.346), BOARD.y, BOARD.d), yaw: turn(180), pitch: 0, win: win(0.346, 0.5, 0.645, 'tall'), aim: { u: 0.5, to: 0.5, half: 0.2193, words: 0.36, snug: 1, slim: 0.5 }, floor: 0.575, on: 'wall' };
  const before = wide
    ? { ...wall, eye: room(-BOARD.x + THEN.width / (0.4 * 2 * 0.782), THEN.y, THEN.d), yaw: turn(0), aim: { ...wall.aim, half: 0.43 }, floor: 0.8, on: 'then' }
    : { ...wall, eye: room(-BOARD.x + THEN.width / (0.72 * 2 * 0.346), THEN.y, THEN.d), yaw: turn(0), aim: { ...wall.aim, half: 0.216 }, floor: 0.5, on: 'then' };
  return {
    door: beforeRoom(bay, shape),
    then: before,
    // with something on both walls, past and present are in the same picture: from the middle, a step further back
    whole: wide && BEFORE[bay.project]
      ? { eye: room(0, EYES, -2.46), yaw: turn(90), pitch: 0, win: win(1, 0.5, 0.42, 'wide'), aim: level(0.66), floor: 0.72 }
      : wide
      ? { eye: room(-0.55, EYES, -2.1), yaw: turn(98), pitch: 0, win: win(0.88, 0.5, 0.42, 'wide'), aim: level(0.58), floor: 0.62 }
      : { eye: room(-0.6, EYES, -2.3), yaw: turn(100), pitch: 0, win: win(0.4, 0.5, 0.52, 'tall'), aim: level(0.5), floor: 0.7 },
    main,
    wall
  };
};

/** Every view of a tour, in the order of its stops, in this shape of window. */
export function viewsOf(tour, shape) {
  if (tour === WALKED) return tour.stops.map((s) => ALONG[shape][s.id] || (s.id === 'living' ? beforeLounge(shape) : beforeRoom(BAYS.find((b) => b.key === s.id), shape)));
  const all = inside(BAYS[ROOMS.indexOf(tour)], shape);
  return tour.stops.map((s) => all[s.id]);
}

// ---------------------------------------------------------------- the ways
/** The gravel path through the park, from the villa's door to the terrace: where it is after so many metres (render-src/house/park.py). */
const PATH = { from: -VILLA.z - 3.9, to: SHORE };
export const pathAt = (z) => {
  const [s, rest] = [PATH.from - z, z - PATH.to];
  return 1.5 * Math.sin((s * 2 * Math.PI) / 28.8) * Math.min(1, Math.max(0, Math.min(s, rest)) / 5);
};
/** That path as a line of points, for the plan on the desk. */
export const PATH_IN_PARK = Array.from({ length: 41 }, (_, i) => PATH.from + ((PATH.to - PATH.from) * i) / 40).map((z) => [pathAt(z), z]);
/** And the one from the terrace over the grass before the sea to the door of the left side. */
export const WALK = [
  [ENDS.L.x, ENDS.L.z - 3.6],
  [ENDS.L.x, ENDS.L.z - 7.6],
  [ENDS.L.x + 0.6, SHORE + 4],
  [ENDS.L.x + 5, SHORE - 2.2],
  [ENDS.L.x + 13, SHORE - 4.4],
  [TERRACE.x0 - 6, SHORE - 4.2],
  [TERRACE.x0, SHORE - 3.8]
];
/** The door of the hall on to the terrace. */
const SILL = END.z - 6;

/** Where ways meet, and which of them are joined. */
const NODES = {
  road: [0, 20],
  drive: [0, 10.5],
  porch: [0, 5.2],
  door: [-0.4, 2.9],
  desk: [0.9, 1.7],
  front: [-1.7, 1.2],
  lounge: [4.4, 1.25],
  past: [-2.3, -1.4],
  back: [-2.95, -3.7],
  along: [-2.95, -VILLA.back],
  garden: [0, -VILLA.back],
  backR: [VILLA.x, -VILLA.back],
  backL: [-VILLA.x, -VILLA.back],
  lawn: [0, PATH.from + 0.4],
  R0: [BAYS[0].axis, -VILLA.back],
  L0: [-BAYS[0].axis, -VILLA.back],
  hallIn: [END.x, END.z - 2.4],
  hall: [END.x, SILL],
  sill: [END.x - END.half - 0.8, SILL],
  terrace: [TERRACE.x0 + 7, SHORE - 3.8]
};
const PATHS = [
  ['road', 'drive'],
  ['drive', 'porch'],
  ['porch', 'door'],
  ['door', 'desk'],
  ['desk', 'front'],
  ['desk', 'lounge'],
  ['door', 'front'],
  ['door', 'lounge'],
  ['front', 'past'],
  ['front', 'lounge'],
  ['past', 'back'],
  ['back', 'along'],
  ['along', 'garden'],
  ['along', 'backL'],
  ['backL', 'L0'],
  ['garden', 'backR'],
  ['backR', 'R0'],
  ['garden', 'lawn'],
  ['hallIn', 'hall'],
  ['hall', 'sill'],
  ['sill', 'terrace']
];
/** One after another, each joined to the one before it. */
const string = (names) => names.slice(1).forEach((name, i) => PATHS.push([names[i], name]));
for (const side of ['R', 'L']) {
  const line = [`${side}0`];
  for (const bay of BAYS.filter((b) => b.side === side).sort((a, b) => a.row - b.row)) {
    const way = WAYS[side][bay.row - 2];
    if (way) {
      const z = bay.z + STEP / 2;
      NODES[`${side}${bay.row}a`] = [way.from, z];
      line.push(`${side}${bay.row}a`);
      if (way.to !== way.from) {
        NODES[`${side}${bay.row}b`] = [way.to, z];
        line.push(`${side}${bay.row}b`);
      }
    }
    NODES[`${side}${bay.row}`] = [bay.axis, bay.z];
    line.push(`${side}${bay.row}`);
  }
  if (side === 'R') line.push('hallIn');
  else {
    WALK.forEach((p, i) => (NODES[`walk${i}`] = p));
    line.push(...WALK.map((_, i) => `walk${i}`), 'terrace');
  }
  string(line);
}
{
  const line = ['lawn'];
  const n = Math.max(2, Math.round((PATH.from - PATH.to) / 6.5));
  for (let i = 1; i <= n; i++) {
    const z = PATH.from + ((PATH.to - PATH.from) * i) / n;
    NODES[`park${i}`] = [pathAt(z), z];
    line.push(`park${i}`);
  }
  string([...line, 'terrace']);
}
const far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const nearest = (p, names) => names.reduce((best, name) => (far(p, NODES[name]) < far(p, NODES[best]) ? name : best));
/** The gallery a place is in. */
const galleryAt = (x, z) =>
  BAYS.find((b) => {
    const [a, c] = [intoBay(b, [GLASS, 0, 0])[0], intoBay(b, [WALL, 0, 0])[0]];
    return Math.abs(z - b.z) < LONG / 2 && x > Math.min(a, c) && x < Math.max(a, c);
  });

/** Where one gets on to the ways from a place: [the points up to there, the names of what lies next]. */
function gate([x, z]) {
  if (z > VILLA.z + 0.4) return [[], [z > 15 ? 'road' : 'drive']];
  if (Math.abs(x) < VILLA.x && z > -VILLA.z) return [[], [x > VILLA.hall - 0.4 ? 'lounge' : z < -1.2 ? 'past' : z > 2.2 ? 'door' : x > 0.3 ? 'desk' : 'front']];
  if (Math.abs(x) < VILLA.x && z > -VILLA.back - 1.4) return [[], ['along', 'garden']];
  const bay = galleryAt(x, z);
  if (bay) return [Math.abs(x - bay.axis) > 1.4 ? [[bay.axis, z]] : [], [`${bay.side}${bay.row}`]];
  if (Math.abs(x - END.x) < END.half && z < END.z && z > END.z - END.to) return [[], ['hall']];
  return [[], [nearest([x, z], Object.keys(NODES))]];
}

/** The places one goes by from one place to another: the shortest way through the building and the park that does not lead through a wall. */
export function wayBetween(from, to) {
  const [a, b] = [from, to].map((p) => [p[0], p[2]]);
  const here = galleryAt(...a);
  if (here && here === galleryAt(...b)) return [];
  const [[outOf, starts], [into, ends]] = [gate(a), gate(b)];
  const [p, q] = [outOf.at(-1) || a, into.at(-1) || b];
  let found = null;
  // from the nearest place on: the usual search for the shortest way
  const open = new Map(starts.map((n) => [n, { cost: far(p, NODES[n]), points: [NODES[n]] }]));
  const done = new Set();
  while (open.size) {
    const [name, at] = [...open].reduce((m, e) => (e[1].cost < m[1].cost ? e : m));
    open.delete(name);
    done.add(name);
    if (ends.includes(name)) {
      const cost = at.cost + far(NODES[name], q);
      if (!found || cost < found.cost) found = { cost, points: at.points };
    }
    for (const path of PATHS) {
      if (!path.includes(name)) continue;
      const next = path[0] === name ? path[1] : path[0];
      if (done.has(next)) continue;
      const cost = at.cost + far(NODES[name], NODES[next]);
      if (!open.has(next) || cost < open.get(next).cost) open.set(next, { cost, points: [...at.points, NODES[next]] });
    }
  }
  // places close to one another would only make the way jolt
  const way = [];
  for (const point of [...outOf, ...(found?.points || []), ...[...into].reverse()]) if (far(point, way.at(-1) || a) > 1.3 && far(point, b) > 1.3) way.push(point);
  return way.map(([x, z]) => [x, EYES, z]);
}

// ---------------------------------------------------------------- what can be pressed, and what has a name
const opening = (bay) => [
  [EDGE + 0.4, 2.7, -HALF],
  [EDGE + 0.4, 2.7, HALF],
  [EDGE + 0.4, 0, HALF],
  [EDGE + 0.4, 0, -HALF]
].map((p) => intoBay(bay, p));
const doorOf = (bay) => ({ label: intoBay(bay, [EDGE + 1.6, 2.66, 0]), corners: opening(bay) });
/** From the way: the open side of every room, the lounge's, the glass of the garage, and the desk. */
export const DOORS = Object.fromEntries(BAYS.map((b) => [b.key, doorOf(b)]));
export const THINGS = {
  living: { ...doorOf(LOUNGE), corners: [[VILLA.hall, 2.7, -2.1], [VILLA.hall, 2.7, 2.1], [VILLA.hall, 0, 2.1], [VILLA.hall, 0, -2.1]] },
  window: { label: [END.x, 2.5, BACK + 0.1], corners: [[-3.1, 2.8], [3.1, 2.8], [3.1, 0], [-3.1, 0]].map(([x, y]) => [END.x + x, y, BACK + 0.1]) },
  desk: { label: [PLAN_AT.x, 2.05, PLAN_AT.z], corners: [[-0.65, 1.66], [3.35, 1.66], [3.35, 0], [-0.65, 0]].map(([x, y]) => [x, y, -0.55]) }
};
/** The villa's front as it is seen from outside. */
export const FRONTS = [
  [[-VILLA.x, 7, VILLA.z], [VILLA.x, 7, VILLA.z], [VILLA.x, 0, VILLA.z], [-VILLA.x, 0, VILLA.z]],
  [[-VILLA.x, 7, -VILLA.z], [-VILLA.x, 7, VILLA.z], [-VILLA.x, 0, VILLA.z], [-VILLA.x, 0, -VILLA.z]]
];
/** In the lounge: the shelf of the career, the certificates in their frames, and the portrait. */
export const KEPT = Object.fromEntries(Object.entries({ career: [7.7, 1.42, 0], certs: [4.93, 2.3, -3.4], about: [4.4, 2.42, 3.3] }).map(([k, p]) => [k, intoBay(LOUNGE, p)]));
/** The things in a room that have a label. */
export const SPOTS = BAYS.map((b) => {
  const m = MAIN[b.part];
  return { main: inRoom(b, [m.at[0], m.label, m.at[2]]), then: inRoom(b, [-HALF, THEN.y + 0.64, THEN.d]), wall: inRoom(b, [HALF, 2.16, BOARD.d]) };
});

/** In which part of the building a place is. */
export function whereIs([x, y, z]) {
  if (y > 4 || z > VILLA.z + 0.3) return 'front';
  if (Math.abs(x) < VILLA.x && z > -VILLA.z) return x > VILLA.hall ? 'lounge' : 'hall';
  if (Math.abs(x) < VILLA.x && z > -VILLA.back - 1.3) return 'back';
  const bay = galleryAt(x, z);
  if (bay) return Math.abs(x - bay.axis) > 2.6 ? 'room' : 'gallery';
  if (Math.abs(x - END.x) < END.half && z < END.z - END.from && z > BACK) return 'end';
  return under(x, z) ? 'passage' : 'park';
}
/** The roofs of the building as rectangles: [x0, z0, x1, z1, how much of the sky they take away]. */
export const ROOFS = (() => {
  const box = (x0, z0, x1, z1, much) => [Math.min(x0, x1), Math.min(z0, z1), Math.max(x0, x1), Math.max(z0, z1), much];
  const wide = 1.3;
  const all = [box(-VILLA.x, -VILLA.z, VILLA.x, VILLA.z, 1), box(-VILLA.x, -VILLA.back - wide, VILLA.x, -VILLA.z, 0.55), box(END.x - END.half, END.z - END.from, END.x + END.half, END.z - END.to, 0.6)];
  for (const b of BAYS) all.push(box(intoBay(b, [GLASS, 0, 0])[0], b.z - LONG / 2, intoBay(b, [WALL, 0, 0])[0], b.z + LONG / 2, 1));
  for (const side of ['R', 'L']) {
    const x = NODES[`${side}0`][0];
    const first = BAYS.find((b) => b.side === side && b.row === 1);
    all.push(box(Math.sign(x) * VILLA.x, -VILLA.back - wide, x + Math.sign(x) * wide, -VILLA.back + wide, 0.45));
    if (first) all.push(box(x - wide, -VILLA.back, x + wide, first.z + LONG / 2, 0.45));
    for (const w of WAYS[side]) {
      all.push(box(w.from - wide, w.z + STEP / 2, w.from + wide, w.z - wide, 0.45), box(w.to - wide, w.z + wide, w.to + wide, w.z - STEP / 2, 0.45));
      if (w.to !== w.from) all.push(box(w.from, w.z - wide, w.to, w.z + wide, 0.45));
    }
    all.push(box(ENDS[side].x - wide, ENDS[side].z, ENDS[side].x + wide, ENDS[side].z - 2.4, 0.45));
  }
  return all;
})();
const under = (x, z) => ROOFS.some(([x0, z0, x1, z1]) => x > x0 && x < x1 && z > z0 && z < z1);
/** How far one is under a roof: 0 in the open, 1 in the middle of a room, and between them in the passages of glass. */
export function roofed([x, y, z]) {
  if (y > 4) return 0;
  let most = 0;
  for (const [x0, z0, x1, z1, much] of ROOFS) {
    const into = Math.min(x - x0, x1 - x, z - z0, z1 - z);
    if (into > -0.8) most = Math.max(most, much * Math.min(1, (into + 0.8) / 1.8));
  }
  return most;
}
