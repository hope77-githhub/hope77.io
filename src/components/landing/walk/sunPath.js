// The sun's way over the building, as it is over Seoul on a clear day in autumn: it comes up behind the front door, stands
// over the pool at noon, and goes down beyond the garage. By day it is at one of nine places, by the hour. The light it throws on from
// surface to surface was worked out with the same numbers (render-src/house/layout.py, sun_at).

/** Which share of the day a place stands for: 0 the sun rises, 1 it sets. */
export const shareOf = (sun) => (6 + 5 * sun) / 52;

const NORTH = (37.57 * Math.PI) / 180;
const LEAN = (-10 * Math.PI) / 180;
const HALF = Math.acos(-Math.tan(NORTH) * Math.tan(LEAN));
/** The way to the sun at a share of the day, one metre long: to the east, to the north, and up. */
export function sunAt(share) {
  const hour = (2 * share - 1) * HALF;
  const high = Math.sin(NORTH) * Math.sin(LEAN) + Math.cos(NORTH) * Math.cos(LEAN) * Math.cos(hour);
  const flat = Math.sqrt(1 - high * high);
  const turn = Math.atan2(Math.sin(hour), Math.cos(hour) * Math.sin(NORTH) - Math.tan(LEAN) * Math.cos(NORTH));
  return [-Math.sin(turn) * flat, -Math.cos(turn) * flat, high];
}
