// Where everything lies on the wooden plan on the desk: the ground plan (plan.js) set down on its board. The houses of wood are
// put there by houseDesk.js, and the names by DeskStop.jsx, which lays them over the board as buttons. All of it grows with the
// list of projects: more of them make the plan smaller.
//
// On the board u goes to the right from its middle, and v up from its foot, in metres.
import { BACK, BAYS, END, GLASS, ROWS, TERRACE, VILLA, WALL, intoBay } from './plan';

/** How wide the board is, and how long its slope (render-src/house/props.py, PLAN). */
export const BOARD = { w: 1.34, h: 1.06 };
/** At its foot lie the four plates, over them the villa's names; at its top is the sea. */
const FOOT = 0.108;
const NAMES = 0.05;
const COAST = 0.05;
/** The glass of the garage is a shorter house here than it is. */
export const GARAGE = BACK - 3.4;
const [FRONT, REAR] = [VILLA.z + 2.3, Math.min(GARAGE, TERRACE.z1) - 0.6];
/** One metre of the building, on the board. */
export const SCALE = Math.min((BOARD.h - FOOT - NAMES - COAST) / (FRONT - REAR), BOARD.w / 84);
export const onBoard = (x, z) => [x * SCALE, FOOT + NAMES + (FRONT - z) * SCALE];
/** Half of a gallery's length here: a little shorter than it is, so that its name has room before it. */
export const HALF_LONG = 3.35;
/** How high the houses are made for one metre of theirs. */
export const TALLER = 0.78;
/** With more rows than this the names get too small to read and to press, and a list takes their place. */
export const MOST_ROWS = { wide: 7, tall: 5 };
export const FITS_ON = (shape) => ROWS <= MOST_ROWS[shape];

/** A house with its name: where its corners are in the building [x0, z0 (behind), x1, z1 (before)], and the side its name keeps to. */
const house = (id, [x0, z0, x1, z1], side) => ({ id, box: [Math.min(x0, x1), z0, Math.max(x0, x1), z1], side });
export const HOUSES = [
  ...BAYS.map((bay) => house(bay.key, [intoBay(bay, [GLASS - 0.3, 0, 0])[0], bay.z - HALF_LONG, intoBay(bay, [WALL + 0.3, 0, 0])[0], bay.z + HALF_LONG], bay.side === 'R' ? 'right' : 'left')),
  house('window', [END.x - END.half, GARAGE, END.x + END.half, END.z - END.from], 'beside'),
  house('hero', [-VILLA.x, -VILLA.z, VILLA.hall, VILLA.z], 'middle'),
  house('living', [VILLA.hall, -VILLA.z, VILLA.x, VILLA.z], 'middle')
];

/** The further up the board, the further off: there the letters are made larger, so that on the screen all are as large. */
const larger = (v) => Number((0.77 + (0.5 * v) / BOARD.h).toFixed(3));
const share = (u0, v0, u1, v1) => ({ '--ld-up': larger(v0), left: `${(50 + (100 * u0) / BOARD.w).toFixed(2)}%`, top: `${(100 - (100 * v1) / BOARD.h).toFixed(2)}%`, width: `${((100 * (u1 - u0)) / BOARD.w).toFixed(2)}%`, height: `${((100 * (v1 - v0)) / BOARD.h).toFixed(2)}%` });
/** How far a house reaches up the board as one sees it, for it stands out of it. */
const STANDS = 0.022;
const NAME = 0.056;
/** What one presses for a house: itself, and its name on the board before it. */
export const buttonOf = ({ box: [x0, z0, x1, z1], side }) => {
  const [a, b] = [onBoard(x0, z1), onBoard(x1, z0)];
  // the garage has the gallery next to it right before it: its name lies on the terrace beside it
  if (side === 'beside') return { ...share(a[0] - 0.176, a[1], b[0], b[1] + STANDS), '--ld-up': 1.06 };
  return share(a[0], a[1] - (side === 'middle' ? NAMES : NAME), b[0], b[1] + STANDS);
};
/** The plates at the foot, each as wide as its word needs: career, certificates, about, contact. */
export const PLATES = [0.126, 0.168, 0.118, 0.132];
const PLATE = { gap: 0.016, v0: 0.024, v1: 0.084 };
const sum = (list) => list.reduce((a, b) => a + b + PLATE.gap, 0);
export const plateAt = (i) => {
  const u = sum(PLATES.slice(0, i)) - (sum(PLATES) - PLATE.gap) / 2;
  return [u, PLATE.v0, u + PLATES[i], PLATE.v1];
};
/** One presses a little more than the plate. */
export const plateButton = (i) => {
  const [u0, v0, u1, v1] = plateAt(i);
  return share(u0 - PLATE.gap / 2, v0 - 0.022, u1 + PLATE.gap / 2, v1 + 0.02);
};
