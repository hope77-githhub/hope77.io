// The sky: three photographs of a whole real one (render-src/house/sky.py), by day, as the sun goes down, and with the moon up. Each is turned
// and stretched until its sun stands where the sun is at this hour, and the one goes over into the next as the day does. Whatever
// stands under it is lit by it: the same photographs give the colour of the shade, and glass, marble and water throw them back.
import * as THREE from 'three/webgpu';
import { Fn, asin, atan, clamp, exp2, float, fract, max, mix, texture, uniform, vec2, vec3 } from 'three/tsl';
import { MOON } from './houseLight';
import SKY from '../../../assets/house/sky.json';

export const SKIES = ['day', 'dusk', 'night'];
const TURN = 2 * Math.PI;
/** How long a cloud drifts before its picture begins anew, in seconds, and how far it gets, as a share of the way round. */
const DRIFT = [140, 0.016];

/** Where something stands in the sky: how far round, as a share of the way, and how high, in degrees. */
const standing = ([x, y, z]) => [Math.atan2(x, -z) / TURN, (Math.asin(y / Math.hypot(x, y, z)) * 180) / Math.PI];

/**
 * @param {object} o
 * @param {(name: string) => THREE.Texture} o.picture  fetches a photograph
 * @param {{ value: number }} o.time
 * @param {boolean} o.drifts   whether the clouds move
 */
export function createSky({ picture, time, drifts }) {
  const all = SKIES.map((name) => ({ name, ...SKY[name], map: picture(name), much: uniform(0), round: uniform(0), at: uniform(30) }));
  const night = all[2];
  [night.round.value, night.at.value] = standing(MOON.to);

  const look = (s, round, high, level) => {
    // what is under its sun in the photograph is under the sun here, and what is over it over it
    const e = mix(high.mul(s.high).div(s.at), high.sub(s.at).mul(90 - s.high).div(s.at.oneMinus().add(89)).add(s.high), high.greaterThan(s.at));
    const v = clamp(e.div(90), 0, 1).pow(1 / SKY.bend);
    const read = (by) => texture(s.map, vec2(round.sub(s.round).add(0.5).add(by), v)).level(level).rgb;
    let kept = read(0);
    if (drifts && s.name !== 'night') {
      // two of it, each drifting a little way, and the one is back at its beginning while only the other is seen
      const [a, b] = [fract(time.div(DRIFT[0])), fract(time.div(DRIFT[0]).add(0.5))];
      kept = mix(read(a.sub(0.5).mul(DRIFT[1])), read(b.sub(0.5).mul(DRIFT[1])), a.sub(0.5).abs().mul(2));
    }
    return exp2(kept.mul(s.stops).add(s.from));
  };
  /** The sky as it is seen that way; a higher `level` blurs it. */
  const at = Fn(([way, level]) => {
    const round = atan(way.x, way.z.negate()).div(TURN).toVar();
    const high = asin(clamp(way.y, 0, 1)).mul(180 / Math.PI).toVar();
    const sum = vec3(0).toVar();
    for (const s of all) sum.addAssign(look(s, round, high, level).mul(s.much));
    return sum;
  });

  return {
    at: (way, level = float(0)) => at(way, level),
    /** The sky of a moment (houseLight.js, lightAt). */
    set: (l) => {
      all.forEach((s, i) => (s.much.value = l.skies[i]));
      const [round, high] = standing(l.sunTo);
      for (const s of all.slice(0, 2)) [s.round.value, s.at.value] = [round, Math.max(high, 3)];
    }
  };
}
