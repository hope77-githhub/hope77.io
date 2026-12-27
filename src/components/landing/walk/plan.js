// The home's first picture is its floor plan, seen from above. It is not cut to the window as the others are: the
// whole flat has to be in sight, with room beside it (in an upright window below it) for the words and the
// names. Around the flat there is nothing but ground, which goes on to the window's edges (see film.js).

/** The pictures' own shape, and the box around the flat in them: left, top, right, bottom, in shares of the picture. */
const FLAT = {
  wide: { shape: 2560 / 1191, box: [0.348, 0.066, 0.853, 0.972] },
  tall: { shape: 1200 / 2000, box: [0.1, 0.108, 0.897, 0.54] }
};
/** Room for the names at the right of a wide plan, and for the margin of an upright one, in pixels. */
const NAMES = 174;
const EDGE = 10;
/** Under the flat's own rooms stand two of the names, and so much of the picture's height is above their wall's foot. */
const FOOT = { share: 0.905, name: 44 };
/** The least height the flat is shown at, however little room there is. */
const LEAST = 130;

/** Where the first picture lies when the flat fills the free part of the stage: `bar` pixels are taken at the top and `nav` at the bottom. */
export function planIn(stage, words, shape, { bar, nav }) {
  const s = stage.getBoundingClientRect();
  const w = words.getBoundingClientRect();
  const [left, top, right, foot] = shape === 'tall' ? [EDGE, bar + 6, s.width - EDGE, w.top - s.top - EDGE] : [w.right - s.left + 30, bar + 8, s.width - NAMES, s.height - nav];
  const { shape: ratio, box } = FLAT[shape];
  const free = Math.max(foot - top, LEAST);
  const h = Math.min(free / (box[3] - box[1]), shape === 'tall' ? Infinity : (free - FOOT.name) / (FOOT.share - box[1]), Math.max(right - left, LEAST) / ((box[2] - box[0]) * ratio));
  // the flat and the names under it stand in the middle of what is free
  const deep = shape === 'tall' ? (box[3] - box[1]) * h : Math.max((box[3] - box[1]) * h, (FOOT.share - box[1]) * h + FOOT.name);
  return {
    x: (left + right) / 2 - ((box[0] + box[2]) / 2) * h * ratio,
    y: top + (free - deep) / 2 - box[1] * h,
    w: h * ratio,
    h
  };
}
