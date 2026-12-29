// The home's first picture is its floor plan, seen from above. It is not cut to the window as the others are: the
// whole flat has to be in sight, with room beside it (in an upright window below it) for the words and the
// names. Around the flat lie its terrace, the water and the garden: they go on past the picture's own frame, far
// enough for every shape of window (see `more` in film.js).

/** The pictures' own shape, and the box around the flat in them: left, top, right, bottom, in shares of the picture. */
const FLAT = {
  wide: { shape: 2560 / 1191, box: [0.348, 0.066, 0.853, 0.972] },
  tall: { shape: 1200 / 2000, box: [0.1, 0.108, 0.897, 0.54] }
};
/** How far the picture goes on past its frame: to the left, top, right and bottom, in shares of it. */
const REACH = { wide: [-0.156, -0.42, 1.196, 1.42], tall: [-0.0915, -0.34, 1.1915, 1.12] };
/** Room for the names at the right of the plan, and for the margin at the left of an upright one, in pixels. */
const NAMES = { wide: 174, tall: 92 };
const EDGE = 10;
/** Under the flat's own rooms stand two of the names, and so much of the picture's height is above their wall's foot. */
const FOOT = { wide: 0.905, tall: 0.508, name: 44 };
/** The least height the flat is shown at, however little room there is. */
const LEAST = 130;

/** Where the first picture lies when the flat fills the free part of the stage: `bar` pixels are taken at the top and `nav` at the bottom. */
export function planIn(stage, words, shape, { bar, nav }) {
  const s = stage.getBoundingClientRect();
  const w = words.getBoundingClientRect();
  const [left, top, right, foot] = shape === 'tall' ? [EDGE, bar + 6, s.width - NAMES.tall, w.top - s.top - EDGE] : [w.right - s.left + 30, bar + 8, s.width - NAMES.wide, s.height - nav];
  const { shape: ratio, box } = FLAT[shape];
  const free = Math.max(foot - top, LEAST);
  const h = Math.min(free / (box[3] - box[1]), (free - FOOT.name) / (FOOT[shape] - box[1]), Math.max(right - left, LEAST) / ((box[2] - box[0]) * ratio));
  // the flat and the names under it stand in the middle of what is free
  const deep = Math.max((box[3] - box[1]) * h, (FOOT[shape] - box[1]) * h + FOOT.name);
  return {
    x: (left + right) / 2 - ((box[0] + box[2]) / 2) * h * ratio,
    y: top + (free - deep) / 2 - box[1] * h,
    w: h * ratio,
    h
  };
}

/** Whether the garden reaches all the edges of a stage this large. Only on a phone on its side it may not. */
export const fills = (box, shape, W, H) => {
  const [l, t, r, b] = REACH[shape];
  return box.x + l * box.w < 1 && box.y + t * box.h < 1 && box.x + r * box.w > W - 1 && box.y + b * box.h > H - 1;
};

/** The corners of every room, in shares of the first picture (r0 to r6 are the projects', the window looks into the garage). */
export const FLOORS = {
  wide: {
    r0: [0.38, 0.4304, 0.4504, 0.4304, 0.4581, 0.2456, 0.3914, 0.2456],
    r1: [0.454, 0.4304, 0.5268, 0.4304, 0.5305, 0.2456, 0.4615, 0.2456],
    r2: [0.5229, 0.6178, 0.4464, 0.6178, 0.4373, 0.841, 0.5184, 0.841],
    r3: [0.4425, 0.6178, 0.3685, 0.6178, 0.3548, 0.841, 0.4332, 0.841],
    r4: [0.7196, 0.6528, 0.7255, 0.841, 0.8455, 0.841, 0.834, 0.6528],
    r5: [0.7151, 0.5122, 0.7193, 0.6452, 0.8245, 0.6452, 0.8166, 0.5122],
    r6: [0.711, 0.3794, 0.7148, 0.5027, 0.8161, 0.5027, 0.8088, 0.3794],
    window: [0.5756, 0.0749, 0.7853, 0.0749, 0.8019, 0.364, 0.5733, 0.3728],
    living: [0.5697, 0.8467, 0.7213, 0.8467, 0.7071, 0.3772, 0.5733, 0.3772, 0.5728, 0.4377, 0.4513, 0.4377, 0.4441, 0.6098, 0.5715, 0.6098],
    kitchen: [0.3677, 0.6098, 0.4441, 0.6098, 0.4513, 0.4377, 0.3783, 0.4377],
    entry: [0.5304, 0.4304, 0.5692, 0.4304, 0.5708, 0.2456, 0.534, 0.2456],
    bath: [0.5224, 0.841, 0.5657, 0.841, 0.5676, 0.6178, 0.5268, 0.6178],
    balcony: [0.5705, 0.9572, 0.7181, 0.9572, 0.7159, 0.8816, 0.5711, 0.8816]
  },
  tall: {
    r0: [0.1338, 0.2921, 0.2509, 0.2921, 0.257, 0.2027, 0.1428, 0.2027],
    r1: [0.2569, 0.2921, 0.3781, 0.2921, 0.3811, 0.2027, 0.2629, 0.2027],
    r2: [0.3752, 0.3778, 0.2512, 0.3778, 0.2447, 0.474, 0.372, 0.474],
    r3: [0.245, 0.3778, 0.1251, 0.3778, 0.1154, 0.474, 0.2384, 0.474],
    r4: [0.6926, 0.3933, 0.6967, 0.474, 0.885, 0.474, 0.8769, 0.3933],
    r5: [0.6893, 0.3301, 0.6924, 0.3899, 0.862, 0.3899, 0.8562, 0.3301],
    r6: [0.6861, 0.2679, 0.6891, 0.3257, 0.8558, 0.3257, 0.8501, 0.2679],
    window: [0.457, 0.1155, 0.8257, 0.1155, 0.8394, 0.2605, 0.4551, 0.2647],
    living: [0.4525, 0.4764, 0.6901, 0.4764, 0.6796, 0.2669, 0.4551, 0.2669, 0.4547, 0.2955, 0.2527, 0.2955, 0.2473, 0.3742, 0.4538, 0.3742],
    kitchen: [0.1234, 0.3742, 0.2473, 0.3742, 0.2527, 0.2955, 0.1314, 0.2955],
    entry: [0.3841, 0.2921, 0.4487, 0.2921, 0.45, 0.2027, 0.387, 0.2027],
    bath: [0.3783, 0.474, 0.4462, 0.474, 0.4475, 0.3778, 0.3814, 0.3778],
    balcony: [0.453, 0.5277, 0.6878, 0.5277, 0.6863, 0.4958, 0.4534, 0.4958]
  }
};
/** Where the rooms everyone uses have a free piece of floor for their names. */
const FREE = {
  wide: { living: [0.6426, 0.6931], kitchen: [0.4124, 0.5832], bath: [0.5492, 0.7917], balcony: [0.658, 0.9333] },
  tall: { living: [0.5714, 0.4147], kitchen: [0.1806, 0.3639], bath: [0.416, 0.4591], balcony: [0.5941, 0.5208] }
};

/** The same in pixels of the stage, for a plan that lies at `box`: { rooms, free }. */
export function floorsAt(box, shape) {
  const lay = (all) => Object.fromEntries(Object.entries(all).map(([k, q]) => [k, q.map((v, n) => (n % 2 ? box.y + v * box.h : box.x + v * box.w))]));
  return { rooms: lay(FLOORS[shape]), free: lay(FREE[shape]) };
}

/** The flat drawn small, for the way back to its plan: every room as left, top, width and height, in decimetres. */
export const SMALL = {
  box: [0, 0, 186, 184],
  rooms: {
    r0: [2, 44, 29, 43],
    r1: [33, 44, 30, 43],
    r2: [33, 126, 30, 42],
    r3: [2, 126, 29, 42],
    r4: [139, 133, 45, 35],
    r5: [139, 106, 41, 27],
    r6: [139, 77, 41, 27],
    window: [82, 0, 96, 73],
    entry: [65, 44, 15, 43],
    bath: [65, 126, 15, 42],
    living: [82, 75, 55, 93],
    kitchen: [2, 89, 78, 35],
    balcony: [82, 170, 55, 13]
  }
};
