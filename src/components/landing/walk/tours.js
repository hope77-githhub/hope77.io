// The home page is a villa with galleries round a park by the sea, one for every project (see house/plan.js). The way round
// it and every room is a tour: places the visitor rests at, in order, with a way from one to the next (see
// house/houseEngine.js). The scrolling is the one control of all of them; from the desk in the hall one can also be taken
// straight to any place. `stay` is the scrolling spent at a place and `go` that on the way to the next, in screens; `metres` is how long that way is.
import { PROJECT_ORDER, projectCard } from '../../../data/projects';
import { BEFORE } from '../../../data/versions';
import { BAYS, END, SHORE, TURN } from '../house/plan';

/** How many steps a place has that tells something, if it does not say so itself, and how much scrolling one step takes. */
const STEPS = 3;
const STEP = 0.36;

/**
 * How walking and scrolling belong together. The page never moves on by more than so many screens a second however hard
 * the wheel is turned (`PACE`: a gentle hand, and a quick one; see stride.js), and a way is as many screens long as makes
 * that a walk: `BRISK` half metres a screen, and on a long way through the park up to `LONG_WAY` more. So one notch of a wheel is
 * a good metre, a slow hand walks, and a fast one is from one room at the next in about three seconds.
 */
export const PACE = [0.5, 0.9];
const BRISK = 4.2;
const LONG_WAY = 2.3;
const walkOf = (metres) => BRISK + LONG_WAY * Math.min(1, Math.max(0, (metres - 15) / 30));
/** A way of so many metres, on foot. */
const walk = (metres) => ({ go: (metres / walkOf(metres)) * 0.5, metres });
/** From so near he goes up to a place by himself when the hand lets go, and its words are there; in metres. */
const NEAR = 6;
const IN_REACH = 3.6;

const FIRST = import.meta.glob('../../../assets/house/first/*.webp', { query: '?url', import: 'default', eager: true });

function tour(key, places) {
  const stops = places.map((s) => (s.steps ? { ...s, turns: s.steps === true ? STEPS : s.steps, stay: (s.steps === true ? STEPS : s.steps) * STEP } : { ...s, turns: 1 }));
  const last = stops.length - 1;
  return {
    key,
    stops,
    last,
    /** All the scrolling of the tour, in screens. */
    length: stops.reduce((sum, s) => sum + s.stay + s.go, 0),
    indexOf: (id) => stops.findIndex((s) => s.id === id),
    /** The picture that is there before the building is: its front, or the whole room. */
    still: (shape, light) => FIRST[`../../../assets/house/first/${key}-${shape}-${light === 'light' ? 'day' : 'night'}.webp`],

    /**
     * Where the visitor stands after so many screens.
     * at    the place: 2 at the third stop, 2.5 halfway from there to the fourth
     * stop  the last stop come to
     * turn  the step it is at
     * part  how much of the stop's own scrolling is done, 0 to 1
     */
    standAt: (screens) => {
      let left = Math.max(0, screens);
      for (let i = 0; i < last; i++) {
        const { stay, go, turns } = stops[i];
        if (left <= stay) return { at: i, stop: i, turn: Math.min(turns - 1, Math.floor((left / stay) * turns)), part: left / stay };
        left -= stay;
        if (left < go) return { at: i + left / go, stop: i, turn: turns - 1, part: 1 };
        left -= go;
      }
      const { stay, turns } = stops[last];
      const part = Math.min(1, left / stay);
      return { at: last, stop: last, turn: Math.min(turns - 1, Math.floor(part * turns)), part };
    },

    /** Whether what there is to say at stop i can be read from `at`. On a long way that is a matter of metres. */
    heard: (at, i) => {
      const { metres } = stops[at < i ? i - 1 : i];
      return Math.abs(at - i) < (metres ? Math.min(0.27, IN_REACH / metres) : 0.27);
    },
    /** The stop he goes on to by himself when the hand lets go of him at `at`: one that is close, or the next on a short way. Else he stays where he is. */
    bound: (at, onward) => {
      const i = Math.floor(at);
      const part = at - i;
      if (part < 0.004 || part > 0.996) return null;
      const { metres } = stops[i];
      const to = onward ? i + 1 : i;
      return !metres || metres < 2 * NEAR || Math.abs(to - at) * metres < NEAR ? to : null;
    },

    /** The step stop i is at: a stop not come to yet waits at its first, and one left behind stays at its last. */
    turnOf: (stand, i) => (i < stand.stop ? stops[i].turns - 1 : i > stand.stop ? 0 : stand.turn),

    /** And to come to it. */
    startOf: (i) => stops.slice(0, i).reduce((sum, s) => sum + s.stay + s.go, 0),
    /** How far to scroll, in screens, to rest at one step of stop i. */
    screensTo: (i, turn = 0) => {
      let sum = 0;
      for (let k = 0; k < i; k++) sum += stops[k].stay + stops[k].go;
      return i === 0 ? 0 : sum + (stops[i].stay / stops[i].turns) * (turn + 0.42);
    }
  };
}

/** From one gallery to the next: out of the one, along the glass, and into the other. */
const between = (a, b) => walk(Math.abs(a.axis - b.axis) + Math.abs(a.z - b.z) + 5.3);
const doors = BAYS.map((b, i) => {
  const next = BAYS[i + 1];
  return { id: b.key, kind: 'door', project: b.project, stay: 0.2, ...(!next ? walk(Math.abs(b.axis) + Math.abs(b.z) + 1.2) : i === TURN - 1 ? walk(15.2) : between(b, next)) };
});
const first = BAYS[TURN];
/**
 * Down from above to the desk in the villa, to the lounge, along the galleries on the right to the garage behind its glass, out on
 * to the grass before the sea, back along the galleries on the left, and into the villa again.
 */
export const HALL = tour('hall', [
  { id: 'hero', kind: 'hero', stay: 0.12, go: 0.6 }, // the way in is a film (EntryFilm.jsx), and no scrolling
  { id: 'desk', kind: 'desk', stay: 0.24, ...walk(6.5) },
  { id: 'living', kind: 'living', stay: 0.2, ...walk(BAYS[0].axis + Math.abs(BAYS[0].z) + 13) },
  ...doors.slice(0, TURN),
  { id: 'window', kind: 'window', stay: 0.24, ...walk(END.x + 14) },
  { id: 'sea', kind: 'sea', stay: 0.24, ...walk(first ? Math.abs(first.axis) + Math.abs(first.z - SHORE) : Math.abs(SHORE)) },
  ...doors.slice(TURN),
  { id: 'end', kind: 'end', stay: 0.3, go: 0 }
]);
export const DESK = HALL.indexOf('desk');

/** In at the door, the whole room, how the project looked before (if it was made over), the thing in it that works, and the board on the wall with what came of it: what was measured, and pictures of it if there are any. */
const hasShots = (project) => projectCard(project).study.sections.some((s) => s.screenshots?.length);
export const ROOMS = PROJECT_ORDER.map((project, i) => ({
  ...tour(`r${i}`, [
    { id: 'door', kind: 'door', stay: 0.04, go: 0.95 },
    { id: 'whole', kind: 'whole', stay: 0.3, go: 0.8 },
    ...(BEFORE[project] ? [{ id: 'then', kind: 'wall', steps: true, go: 0.9 }] : []),
    { id: 'main', kind: 'main', steps: true, go: 0.85 },
    { id: 'wall', kind: 'wall', steps: hasShots(project) ? 2 : 1, go: 0 }
  ]),
  project,
  /** The walk's stop in front of it. */
  door: HALL.indexOf(`r${i}`),
  next: (i + 1) % PROJECT_ORDER.length
}));
export const roomOf = (project) => ROOMS.find((r) => r.project === project);
