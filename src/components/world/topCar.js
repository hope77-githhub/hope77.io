// Car #77 from straight above, as drawn for the pit stop and the mini game: the body and its four wheels are two
// pictures of the same frame, 6 m by 2.4 m, the car driving to the right (render-src/scenes/topdown.py).
import body from '../../assets/images/garage/car.webp';
import wheels from '../../assets/images/garage/wheels.webp';

export { body, wheels };

const HUBS = [
  { x: 0.7589, y: 0.1833 },
  { x: 0.7589, y: 0.8167 },
  { x: 0.1923, y: 0.1933 },
  { x: 0.1923, y: 0.8067 }
];
const pct = (v) => `${(v * 100).toFixed(2)}%`;

/** One entry per wheel, the front ones first: which side it is on, and the style that shows only this wheel of the picture and turns it about its hub. */
export const WHEELS = HUBS.map(({ x, y }) => ({
  side: y < 0.5 ? -1 : 1,
  front: x > 0.5,
  style: { clipPath: `inset(${pct(y - 0.1)} ${pct(1 - x - 0.07)} ${pct(1 - y - 0.1)} ${pct(x - 0.07)})`, transformOrigin: `${pct(x)} ${pct(y)}` }
}));
