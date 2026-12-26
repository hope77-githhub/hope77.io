// The home page is a floor of an apartment house. Its hall has a door for every project, and behind each door
// is that project's room. The hall and every room is a tour: places the visitor rests at, in order, and a film
// that leads from one to the next (see walkEngine). The scrolling is the one control of all of them. `stay` is
// the scrolling spent at a place and `go` that on the way to the next, in screens.
import { PROJECT_ORDER } from '../../../data/projects';

/** How many steps a place has that tells something, and how much scrolling one step takes. */
const STEPS = 3;
const STEP = 0.36;

const FILMS = import.meta.glob('../../../assets/home/*.bin', { query: '?url', import: 'default', eager: true });
const STILLS = import.meta.glob('../../../assets/images/landing/*-{wide,tall}{,-day}.webp', { query: '?url', import: 'default', eager: true });
/** Every set of pictures is there upright and wide, at night (the black version of the site) and by day (the white one). */
const nameOf = (key, shape, light) => `${key}-${shape}${light === 'light' ? '-day' : ''}`;

function tour(key, places) {
  const stops = places.map((s) => (s.steps ? { ...s, turns: STEPS, stay: STEPS * STEP } : { ...s, turns: 1 }));
  const last = stops.length - 1;
  return {
    key,
    stops,
    last,
    /** All the scrolling of the tour, in screens. */
    length: stops.reduce((sum, s) => sum + s.stay + s.go, 0),
    indexOf: (id) => stops.findIndex((s) => s.id === id),
    film: (shape, light) => FILMS[`../../../assets/home/${nameOf(key, shape, light)}.bin`],
    /** The picture that is there before the film: the hall from its entrance, or the whole room. */
    still: (shape, light) => STILLS[`../../../assets/images/landing/${nameOf(key, shape, light)}.webp`],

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

    /** The step stop i is at: a stop not come to yet waits at its first, and one left behind stays at its last. */
    turnOf: (stand, i) => (i < stand.stop ? stops[i].turns - 1 : i > stand.stop ? 0 : stand.turn),

    /** How far to scroll, in screens, to rest at one step of stop i. */
    screensTo: (i, turn = 0) => {
      let sum = 0;
      for (let k = 0; k < i; k++) sum += stops[k].stay + stops[k].go;
      return i === 0 ? 0 : sum + (stops[i].stay / stops[i].turns) * (turn + 0.42);
    }
  };
}

/** From the entrance past the seven doors to the glass in front of the garage. */
export const HALL = tour('hall', [
  { id: 'hero', kind: 'hero', stay: 0.2, go: 0.9 },
  ...PROJECT_ORDER.map((project, i) => ({ id: `r${i}`, kind: 'door', project, stay: 0.32, go: i < PROJECT_ORDER.length - 1 ? 0.58 : 0.9 })),
  { id: 'window', kind: 'window', stay: 0.45, go: 0 }
]);

/** In at the door, the whole room, the thing in it that works, and the board on the wall with how it was made. */
export const ROOMS = PROJECT_ORDER.map((project, i) => ({
  ...tour(`r${i}`, [
    { id: 'door', kind: 'door', stay: 0.04, go: 0.95 },
    { id: 'whole', kind: 'whole', stay: 0.3, go: 0.8 },
    { id: 'main', kind: 'main', steps: true, go: 0.85 },
    { id: 'wall', kind: 'wall', steps: true, go: 0 }
  ]),
  project,
  /** The number on the sign above its door, and the hall's stop in front of it. */
  number: 701 + i,
  door: i + 1,
  next: (i + 1) % PROJECT_ORDER.length
}));
export const roomOf = (project) => ROOMS.find((r) => r.project === project);
