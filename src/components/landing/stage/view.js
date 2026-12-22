// The cameras the stage's pictures were rendered with, so that what is drawn over them (the projects'
// screens, the ball in flight, the aim) lands in the right place. Metres; y up, the camera looks along -z.

export const BALL_R = 0.11;
const RAD = Math.PI / 180;

/** From the ball to the goal. */
export const GOAL_FAR = Math.hypot(2.6, 8.6);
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

/** The view behind the ball, in the goal's axes: wide enough for the whole goal whatever the picture's shape. */
export function shootView(aspect) {
  const back = GOAL_FAR + 2.9;
  const fov = Math.max(34, (2 * Math.atan((GOAL_W / 2 + 0.55) / back / aspect)) / RAD);
  return camera([0, 0.66 + Math.max(0, fov - 40) * 0.012, back], [0, fov > 40 ? 0.35 : 0.95, 0], fov, aspect);
}
