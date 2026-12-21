// The cameras the stage's pictures were rendered with, so that what is drawn over them (the projects'
// screens, the ball in flight, the aim) lands in the right place. Metres; y up, the camera looks along -z.

export const BALL_R = 0.11;
export const WHEEL_R = 0.36;
/** The football half is the racing half at this scale. */
const K = BALL_R / WHEEL_R;
const RAD = Math.PI / 180;
const TOUR_FOV = 32;

/** The goal stands to the right of the ball's line, square to the shot. */
const GOAL_AT = [2.6, 8.6];
export const GOAL_FAR = Math.hypot(...GOAL_AT);
const FWD = GOAL_AT.map((v) => v / GOAL_FAR);
export const GOAL_W = 7.32;
export const GOAL_H = 2.44;
export const POST_R = 0.06;
export const TARGET_W = 2.0;
export const TARGET_H = 1.125;
/** Where the screens hang in the goal's mouth: metres right of its middle and up from the ground. */
export const TARGETS = [
  { x: -2.42, y: 1.66 },
  { x: 2.42, y: 1.66 },
  { x: 0, y: 0.86 }
];

export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const ramp = (a, b, v) => {
  const t = clamp((v - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

/**
 * A camera on the plane x = 0 that looks along it.
 * project() gives a place in the picture (0 to 1 each way) and how far in front of the camera it is.
 */
function camera(eye, look, fov, aspect) {
  let fy = look[1] - eye[1];
  let fz = look[2] - eye[2];
  const len = Math.hypot(fy, fz);
  fy /= len;
  fz /= len;
  const tan = Math.tan((fov / 2) * RAD);
  return {
    project(x, y, z) {
      const ry = y - eye[1];
      const rz = z - eye[2];
      const depth = ry * fy + rz * fz;
      const up = -ry * fz + rz * fy;
      return [0.5 + (x - eye[0]) / depth / tan / aspect / 2, 0.5 - up / depth / tan / 2, depth];
    },
    /** Half the height of the picture is this many metres at one metre's distance. */
    tan,
    /** Where the line through a place in the picture crosses z = 0. */
    cast(u, v) {
      const px = (u - 0.5) * 2 * tan * aspect;
      const py = (0.5 - v) * 2 * tan;
      const dz = fz + py * fy;
      const t = -eye[2] / dz;
      return t > 0 ? [eye[0] + px * t, eye[1] + (fy - py * fz) * t] : null;
    }
  };
}

/** The view while the reader scrolls, at p (0 to 1). Both halves share it, each at its own scale. */
function tour(p, aspect) {
  const e = ramp(0, 1, p) * 0.6 + p * 0.4;
  const tan = Math.tan((TOUR_FOV / 2) * RAD);
  const tall = aspect < 0.8;
  const d0 = WHEEL_R / (Math.min(0.56, 0.8 * aspect) * tan);
  const d1 = tall ? 12.5 : 10.2;
  return {
    d: d0 * Math.pow(d1 / d0, e),
    h: lerp(0.42, tall ? 1.7 : 1.25, e),
    y: lerp(tall ? 0.4 : 0.32, tall ? 1.45 : 1.5, e)
  };
}

/** The football half's view at p, with the goal's own axes placed in it. */
export function pitchView(p, aspect) {
  const v = tour(p, aspect);
  const cam = camera([0, v.h * K, v.d * K], [0, v.y * K, 0], TOUR_FOV, aspect);
  const left = (1 - p) * 2 * Math.PI * BALL_R; // the ball rolls home, and the camera keeps beside it
  return {
    ball: cam.project(0, BALL_R, 0),
    /** The ball's edge, as a share of the picture's height. */
    ballR: BALL_R / Math.hypot(v.d * K, v.h * K - BALL_R) / cam.tan / 2,
    /** A place in the goal's axes: x right, y up, z towards the ball. */
    goal: (x, y, z = 0) =>
      cam.project(GOAL_AT[0] + x * FWD[1] - z * FWD[0] - left, y, -(GOAL_AT[1] - x * FWD[0] - z * FWD[1]))
  };
}

/** The view behind the ball, in the goal's axes: wide enough for the whole goal whatever the picture's shape. */
export function shootView(aspect) {
  const back = GOAL_FAR + 2.9;
  const fov = Math.max(34, (2 * Math.atan((GOAL_W / 2 + 0.55) / back / aspect)) / RAD);
  return camera([0, 0.66 + Math.max(0, fov - 40) * 0.012, back], [0, fov > 40 ? 0.35 : 0.95, 0], fov, aspect);
}
