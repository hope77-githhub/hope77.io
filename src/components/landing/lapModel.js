// One lap of the Shanghai circuit, worked out from the outline of the track: how fast a car could take
// every corner, how hard it can brake into it and pull away from it. It feeds the lap board on the home
// page, and is an example, not recorded data.
import { TRACK_POINTS } from '../world/shanghaiTrack';

const N = 720;
const G = 9.81;
const TOP = 91; // m/s, about 328 km/h

function build() {
  const pts = TRACK_POINTS;
  const n = pts.length;
  const cum = [0];
  for (let i = 1; i <= n; i++) {
    const a = pts[i - 1];
    const b = pts[i % n];
    cum.push(cum[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1]));
  }
  const length = cum[n];
  const ds = length / N;
  let xs = new Float64Array(N);
  let zs = new Float64Array(N);
  for (let k = 0, j = 0; k < N; k++) {
    const s = k * ds;
    while (cum[j + 1] < s) j++;
    const f = (s - cum[j]) / (cum[j + 1] - cum[j] || 1);
    const a = pts[j];
    const b = pts[(j + 1) % n];
    xs[k] = a[0] + (b[0] - a[0]) * f;
    zs[k] = a[1] + (b[1] - a[1]) * f;
  }
  // the outline is made of straight pieces: round them off the way a car's line does
  const soften = (v) => {
    const out = new Float64Array(N);
    for (let k = 0; k < N; k++) out[k] = (v[(k + N - 1) % N] + 2 * v[k] + v[(k + 1) % N]) / 4;
    return out;
  };
  for (let i = 0; i < 5; i++) {
    xs = soften(xs);
    zs = soften(zs);
  }
  const heading = new Float64Array(N);
  for (let k = 0; k < N; k++) {
    const a = (k + N - 1) % N;
    const b = (k + 1) % N;
    heading[k] = Math.atan2(zs[b] - zs[a], xs[b] - xs[a]);
  }
  let bend = new Float64Array(N);
  for (let k = 0; k < N; k++) {
    let d = heading[(k + 2) % N] - heading[(k + N - 2) % N];
    d = Math.atan2(Math.sin(d), Math.cos(d));
    bend[k] = Math.abs(d) / (4 * ds);
  }
  for (let i = 0; i < 3; i++) bend = soften(bend);
  // the fastest each corner can be taken: the grip grows with speed as the wings push the car down
  const v = new Float64Array(N);
  for (let k = 0; k < N; k++) {
    let s = TOP;
    for (let i = 0; i < 8; i++) s = Math.min(TOP, Math.sqrt(((1.7 + 2.6 * (s / TOP) ** 2) * G) / Math.max(1e-5, bend[k])));
    v[k] = s;
  }
  // then what the brakes and the engine allow between corners
  for (let k = N * 2; k-- > 0; ) {
    const i = k % N;
    const next = v[(i + 1) % N];
    v[i] = Math.min(v[i], Math.sqrt(next * next + 2 * (1.8 + 3 * (next / TOP) ** 2) * G * ds));
  }
  for (let k = 0; k < N * 2; k++) {
    const i = k % N;
    const was = v[(i + N - 1) % N];
    const pull = Math.min(1.25 * G, (760 / Math.max(was, 12)) * (1 - (was / TOP) ** 3) + 0.4);
    v[i] = Math.min(v[i], Math.sqrt(was * was + 2 * pull * ds));
  }
  const time = new Float64Array(N + 1);
  const throttle = new Float32Array(N);
  const brake = new Float32Array(N);
  for (let k = 0; k < N; k++) {
    const next = v[(k + 1) % N];
    const a = (next * next - v[k] * v[k]) / (2 * ds);
    time[k + 1] = time[k] + (2 * ds) / (v[k] + next);
    brake[k] = Math.min(1, Math.max(0, -a / (3.6 * G)));
    throttle[k] = a < -1.2 ? 0 : Math.min(1, 0.45 + Math.max(0, a) / (0.6 * G) + (v[k] / TOP) * 0.45);
  }
  return { N, length, xs, zs, heading, speed: v, throttle, brake, time, lapTime: time[N] };
}

export const LAP = build();

/** Everything the car shows at lap position f (0 to 1). */
export function sampleLap(f) {
  const p = (((f % 1) + 1) % 1) * N;
  const i = Math.floor(p) % N;
  const j = (i + 1) % N;
  const t = p - Math.floor(p);
  const mix = (a) => a[i] + (a[j] - a[i]) * t;
  const kmh = mix(LAP.speed) * 3.6;
  const turn = Math.atan2(Math.sin(LAP.heading[j] - LAP.heading[i]), Math.cos(LAP.heading[j] - LAP.heading[i]));
  return {
    x: mix(LAP.xs),
    z: mix(LAP.zs),
    heading: LAP.heading[i] + turn * t,
    kmh,
    gear: Math.min(8, Math.max(2, Math.round(1.2 + kmh / 43))),
    throttle: mix(LAP.throttle),
    brake: mix(LAP.brake),
    time: LAP.time[i] + (LAP.time[i + 1] - LAP.time[i]) * t
  };
}

/** The lap position reached t seconds into the lap. */
export function positionAt(t) {
  const want = ((t % LAP.lapTime) + LAP.lapTime) % LAP.lapTime;
  let a = 0;
  let b = N;
  while (b - a > 1) {
    const m = (a + b) >> 1;
    if (LAP.time[m] <= want) a = m;
    else b = m;
  }
  return (a + (want - LAP.time[a]) / (LAP.time[a + 1] - LAP.time[a])) / N;
}
