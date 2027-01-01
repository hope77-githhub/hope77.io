// The building's ground plan, worked out from the list of projects. As at the Louisiana Museum of Modern Art in Humlebaek an old
// villa stands in front, and from it low galleries of white brick wander through a park to the sea, joined by passages of glass.
//
//            ~ ~ ~ ~ ~  the sea  ~ ~ ~ ~ ~              One comes in at the villa, to the desk in its hall; the lounge lies
//              lawn   [ terrace ][ hall | garage ]      beside it. From there the way round begins: along the right side, a
//     lake  [ room ]                [ room ]            gallery for every project in the order of data/projects.js, to the hall
//           [ room ]   the park     [ room ]            by the terrace, where the garage is, over the grass before the sea
//           [ room ]                [ room ]            and back along the left side.
//              \____[   villa   ]____/
//
// The passages step aside and some galleries lie on the other side of the way, so that the view keeps turning: the park, the
// wood, the lake, the sea. A project that is added gets a gallery and a passage of its own here, in turn on the one side and on the
// other; the park and the shore move on with it, and nothing has to be drawn for it. x is to the right of the front door, y is
// up, and the way in leads to -z. The same plan is in render-src/house/museum.py, where the pieces are drawn.
import { PROJECT_ORDER } from '../../../data/projects';

/** From one gallery to the next, in metres, and how long one is along the way. */
export const STEP = 14.4;
export const LONG = 7.5;
/** In a gallery, from its own middle: the glass towards the park, the way through it, where the room begins, and its far wall. */
export const GLASS = -3.6;
export const AXIS = -2;
export const EDGE = 2;
export const WALL = 8;
/** Half a room's width, and how high its ceiling is. */
export const HALF = 3.45;
export const HIGH = 3.6;
/** How far to the side the ring runs, and how far a passage steps aside. */
const SIDE = 19.2;
const SHIFT = 4.8;
/** The villa: half its length, half its depth, the middle of the passage along its back, and where the lounge lies in it. */
export const VILLA = { x: 11.1, z: 3.9, back: 5.2, hall: 4.55, lounge: 2.6 };
/** How high the lawn lies, the lake and the sea. */
export const LAWN = -0.08;
export const LAKE = -0.3;
export const SEA = -5.4;

/** The rooms that were furnished by hand, each for one project. Every other project gets the `showcase`, in its own colour. */
const FURNISHED = {
  'log-entry-com-study': 'voice',
  'entry-data-quality-guard': 'checks',
  'log-entry-f1': 'telemetry',
  'log-entry-fco-liveboost': 'dressing',
  'log-entry-fco-trait': 'pitch',
  'log-entry-neis': 'office',
  'log-entry-skill-collection': 'planets'
};
/** How the passages step aside, one after another: 1 outwards, -1 back, 0 straight on. */
const STEPS = [1, 0, -1, 0];

const COUNT = PROJECT_ORDER.length;
/** How many galleries there are on each side: the right one gets the odd one. */
const RIGHT = Math.ceil(COUNT / 2);
/** After this project the way turns from the one side to the other, past the glass of the garage. */
export const TURN = RIGHT;
/** How many rows long the park is. */
export const ROWS = RIGHT;

/** One side of the ring: its galleries, in the order one comes to them from the villa, and the passages between them. */
function sideOf(s, many) {
  const galleries = [];
  const ways = [];
  let axis = s * SIDE;
  for (let row = 1; row <= many; row++) {
    if (row > 1) {
      const d = STEPS[(row - 2) % 4] * s;
      ways.push({ piece: `way.${['l', 's', 'r'][d + 1]}`, x: axis, z: -(row - 0.5) * STEP, from: axis, to: axis + d * SHIFT });
      axis += d * SHIFT;
    }
    // a gallery whose room lies towards the park has its glass on the wood or the lake
    const inward = row % 4 === (s > 0 ? 2 : 3);
    const turned = inward ? s > 0 : s < 0;
    galleries.push({ row, axis, z: -row * STEP, x: axis + (turned ? AXIS : -AXIS), turned, inward, side: s > 0 ? 'R' : 'L' });
  }
  return { galleries, ways, axis, end: -many * STEP - LONG / 2 };
}
const right = sideOf(1, RIGHT);
const left = sideOf(-1, COUNT - RIGHT);
/** The ends of the two sides: where the hall by the terrace begins, and the door of the left side. */
export const ENDS = { R: { x: right.axis, z: right.end }, L: { x: left.axis, z: left.end } };
/** Where the terrace begins. */
export const SHORE = right.end - 2.4;

/** The galleries round the way, one for every project: `part` is the piece of the building that stands there. */
export const BAYS = [...right.galleries, ...[...left.galleries].reverse()].map((g, i) => {
  const project = PROJECT_ORDER[i];
  const part = FURNISHED[project] || 'showcase';
  return { ...g, key: `r${i}`, project, part };
});
/** The passages, each with the way it makes. */
export const WAYS = { R: right.ways, L: left.ways };
/** The lounge is furnished like a gallery's room, and lies in the villa. */
export const LOUNGE = { key: 'lounge', x: VILLA.lounge, z: 0, turned: false };
/** The hall by the terrace, and the glass of the garage in it. */
export const END = { x: ENDS.R.x, z: ENDS.R.z, half: 4.2, from: 2.4, to: 9.6, high: 3.1 };
export const BACK = END.z - END.to + 0.1;
/** The terrace before the hall. */
export const TERRACE = { x0: ENDS.R.x - 20, x1: ENDS.R.x - END.half, z0: SHORE, z1: SHORE - 7.6 };

/** Every piece of the building: which, where, whether turned half round, and the place whose picture its surfaces mirror. */
export const PLACES = [
  { piece: 'villa', x: 0, z: 0, zone: 'desk' },
  { piece: 'armR', x: 0, z: 0, zone: 'out' },
  { piece: 'armL', x: 0, z: 0, zone: 'out' },
  ...[...right.ways, ...left.ways].map(({ piece, x, z }) => ({ piece, x, z, zone: 'out' })),
  ...BAYS.map((b) => ({ piece: `room.${b.part}`, x: b.x, z: b.z, turned: b.turned, sun: b.turned ? 'L' : 'R', zone: b.key, project: b.project })),
  { piece: 'end', x: ENDS.R.x, z: ENDS.R.z, zone: 'end' },
  { piece: 'gate', x: ENDS.L.x, z: ENDS.L.z, zone: 'out' }
];

/** A point of a gallery in its own measures, put into the building. */
export const intoBay = (bay, [x, y, z]) => (bay.turned ? [bay.x - x, y, bay.z - z] : [bay.x + x, y, bay.z + z]);
/** A place in a room in its own measures (to the right as one looks in, up, into the depth), put into the building. */
export const inRoom = (bay, [x, y, d]) => intoBay(bay, [WALL - 5 + d, y, x]);
/** A way one looks in a gallery, in degrees, put into the building. */
export const turnIn = (bay, yaw) => (bay.turned ? yaw - 180 : yaw);

/** Every place that mirrors itself: as a box, and where the picture of it is taken. */
const boxOf = (x0, x1, z0, z1, high, from) => ({ min: [Math.min(x0, x1), 0, Math.min(z0, z1)], max: [Math.max(x0, x1), high, Math.max(z0, z1)], from });
export const ZONES = {
  out: { min: [-90, -6, SHORE - 90], max: [90, 60, 70], from: [-2, 2.6, -24] },
  desk: boxOf(-VILLA.hall, VILLA.hall, -HALF, HALF, 3.3, [-1.4, 1.8, 0.6]),
  end: boxOf(END.x - END.half, END.x + END.half, END.z - END.from, END.z - END.to, END.high, [END.x, 1.7, END.z - 5.6]),
  ...Object.fromEntries(
    BAYS.map((b) => {
      const [a] = intoBay(b, [GLASS, 0, 0]);
      const [c] = intoBay(b, [WALL, 0, 0]);
      return [b.key, boxOf(a, c, b.z - HALF, b.z + HALF, HIGH, intoBay(b, [0.8, 1.9, 0]))];
    })
  )
};
