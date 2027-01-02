// What a window shows of a place: how its picture is laid on the stage, and where a point of the building is seen in it. The live house
// (houseEngine.js) and the photographs of it (housePhotos.js) go by the same rules, so the words and the live things hang alike over both.
import { LOW } from '../walk/shape';
import { HALL } from '../walk/tours';
import { SHAPE } from './route';

export const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
export const lerp = (a, b, t) => (1 - t) * a + t * b;
export const ease = (u) => u * u * (3 - 2 * u);
const radians = (v) => (v * Math.PI) / 180;

/** An upright picture counts as no wider than this, as a share of the window's height; what lies beside it is seen as well. */
const WIDEST_UPRIGHT = 0.62;
/** Below this shape a window shows less of a wide picture, and looks at a place of its own in it. */
const SLIM = 1.5;
/** In a window this low the picture hangs lower by this much, out from behind the top bar: at the entrance, and further in. */
const DROP = [16, 34];
const HANG = 46;

/** The matrix that lays a w by h rectangle onto four corners (top left, top right, bottom right, bottom left). */
export function matrixOnto(w, h, [x0, y0, x1, y1, x2, y2, x3, y3]) {
  const dx1 = x1 - x2;
  const dx2 = x3 - x2;
  const dy1 = y1 - y2;
  const dy2 = y3 - y2;
  const sx = x0 - x1 + x2 - x3;
  const sy = y0 - y1 + y2 - y3;
  const det = dx1 * dy2 - dx2 * dy1;
  const g = (sx * dy2 - dx2 * sy) / det;
  const k = (dx1 * sy - sx * dy1) / det;
  const a = x1 - x0 + g * x1;
  const b = x3 - x0 + k * x3;
  const d = y1 - y0 + g * y1;
  const e = y3 - y0 + k * y3;
  const n = (v) => +v.toFixed(8);
  return `matrix3d(${n(a / w)},${n(d / w)},0,${n(g / w)},${n(b / h)},${n(e / h)},0,${n(k / h)},0,0,1,0,${n(x0)},${n(y0)},0,1)`;
}

/** The picture's place on the stage at place `at` of a tour, as laid out for the words at each stop. `now`: { tour, views, shape, W, H }. */
export function lie({ tour, views, shape, W, H }, at) {
  const aim = (k) => {
    const i = clamp(Math.floor(at), 0, views.length - 2);
    return lerp(views[i].aim[k], views[i + 1].aim[k], ease(clamp(at - i, 0, 1)));
  };
  const ratio = SHAPE[shape];
  const boxW = shape === 'tall' ? Math.min(W, H * WIDEST_UPRIGHT) : W;
  const low = shape === 'wide' && H <= LOW;
  const near = aim('snug');
  const h = lerp(Math.max(H, boxW / ratio), low ? H : Math.max(H, boxW / ratio), near);
  const w = h * ratio;
  const half = aim('half') * h;
  const u = aim(W / H < SLIM ? 'slim' : 'u');
  const to = shape === 'tall' ? 0.5 : Math.max(Math.min(aim('to'), 1 - (half + W * 0.025) / W), aim('words') + half / W);
  const left = (W - boxW) / 2;
  const x = clamp(left + boxW * to - u * w, left + boxW - w, Math.max(left, left + boxW - w));
  const y = (H - h) * (shape === 'tall' ? 0.2 : 0.5) + (low ? lerp(...DROP, near) : 0) + (shape === 'tall' && tour !== HALL ? clamp((H - 700) / 2, 0, HANG) * clamp(at - 1, 0, 1) : 0);
  return { x, y, w, h, left, boxW };
}

/** What is seen through the whole stage when the picture with window `win` lies at `l`. */
export const windowOf = ([x0, x1, y0, y1], l, W, H) => [x0 - (l.x / l.w) * (x1 - x0), x0 + ((W - l.x) / l.w) * (x1 - x0), y1 - ((H - l.y) / l.h) * (y1 - y0), y1 + (l.y / l.h) * (y1 - y0)];

/** For one who stands at a view: where on a stage of W by H a point of the building is seen, and how far off it is. Behind him there is nothing. */
export function seenBy({ eye, yaw, pitch, win: [x0, x1, y0, y1] }, W, H) {
  const [cy, sy, cp, sp] = [Math.cos(radians(yaw)), Math.sin(radians(yaw)), Math.cos(radians(pitch)), Math.sin(radians(pitch))];
  return ([px, py, pz]) => {
    const [dx, dy, dz] = [px - eye[0], py - eye[1], pz - eye[2]];
    const [right, ahead] = [dx * cy + dz * sy, dx * sy - dz * cy];
    const [far, up] = [ahead * cp + dy * sp, dy * cp - ahead * sp];
    return far < 0.05 ? null : [((right / far - x0) / (x1 - x0)) * W, ((y1 - up / far) / (y1 - y0)) * H, far];
  };
}
