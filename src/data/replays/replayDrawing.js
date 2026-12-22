// Lines on the ground of a rendered scene, as the camera saw it. A camera is three rows of numbers (across, up
// and depth) that turn a place in metres, [x, y, z], into a place in the picture; the drawing is 1600 by 900.
const W = 1600;
const H = 900;
const NEAREST = 0.4; // metres in front of the camera
const n = (v) => Math.round(v * 10) / 10;
const join = (points) => points.map(([x, y], i) => `${i ? 'L' : 'M'}${n(x)} ${n(y)}`).join('');
export const turn = ([x, y], degrees) => {
  const a = (degrees * Math.PI) / 180;
  return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
};

export const project = ([across, up, depth]) => ([x, y, z]) => {
  const row = (r) => r[0] * x + r[1] * y + r[2] * z + r[3];
  const w = row(depth);
  if (w < NEAREST) return null; // beside the camera, or behind it
  return [((row(across) / w + 1) / 2) * W, ((1 - row(up) / w) / 2) * H];
};

/** A slice of a circle on the grass: `half` degrees to either side of `way`. */
export const sector = (at, middle, way, half, radius) => {
  const rim = Array.from({ length: 33 }, (_, i) => {
    const [dx, dy] = turn(way, -half + (half * i) / 16);
    return at([middle[0] + dx * radius, middle[1] + dy * radius, 0]);
  });
  return `${join([at([middle[0], middle[1], 0]), ...rim])}Z`;
};

export const spoke = (at, middle, way, length) => join([at([middle[0], middle[1], 0]), at([middle[0] + way[0] * length, middle[1] + way[1] * length, 0])]);

/** A line through places in the air or on the ground, as far as the camera sees it. */
export const line3d = (at, places) => {
  const seen = places.map(at);
  const end = seen.indexOf(null);
  return join(end < 0 ? seen : seen.slice(0, end));
};

/** The head of an arrow that comes from `from` and points at `to`: always as large, however far away it is. */
export const arrow = (at, from, to, size) => {
  const [a, b] = [at(from), at(to)];
  if (!a || !b) return '';
  const long = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const [dx, dy] = [((b[0] - a[0]) / long) * size, ((b[1] - a[1]) / long) * size];
  return `${join([b, [b[0] - dx - dy * 0.38, b[1] - dy + dx * 0.38], [b[0] - dx + dy * 0.38, b[1] - dy - dx * 0.38]])}Z`;
};

/** A label at its place in the picture, with a thin line to what it names. */
export const label = (kind, ko, en, place, to) => ({ kind, ko, en, at: place, lead: to ? join([place, to]) : '' });
