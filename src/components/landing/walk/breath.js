// The wind and the water around the floor plan, as part of the shaders that draw it (see film.js). The plan's
// picture came with the same place taken apart (render-src/flat/layers.sh): the ground without a leaf on it and
// with the water quite calm, the shadows of the leaves, and the leaves. The wind moves the leaves, and with them
// their shadows; on the water its ripples bend what is seen in it, gather the light on its bed into a net, and
// throw the sun back. All of it is reckoned in metres, on the ground and on the water, not on the screen.

/** Smooth chance: four numbers for every place, which the shader reads between the places. */
export const CHANCE = 128;
export function chance() {
  let seed = 7;
  const next = () => (seed = (seed * 1664525 + 1013904223) >>> 0) >>> 24;
  return Uint8Array.from({ length: CHANCE * CHANCE * 4 }, next);
}

export const BREATH = `
uniform sampler2D ground;
uniform sampler2D shade;   // how much light the leaves' shadows leave
uniform sampler2D leaves;
uniform sampler2D maps;    // one above the other: where there is water, how far the wind moves what stands there, how far the shadow that falls there
uniform sampler2D chance;
uniform float life;        // how much of all this there is: 0 is the picture as it was rendered
uniform float time;        // seconds
uniform float lit;         // 1 by day, 0 at night
uniform vec3 sun;          // the way to it, one metre long
uniform sampler2D dusk;    // the film of the evening or the morning (see hours.js), how much of it there is, and where it lies in the picture
uniform float over;
uniform vec4 cut;
uniform vec3 axisX;        // the camera's axes, its place, and the picture's edges one metre in front of it (left, right, bottom, top)
uniform vec3 axisY;
uniform vec3 axisZ;
uniform vec3 eye;
uniform vec4 edge;

const float POND = -0.46;  // how high the water lies, the pool's, and the terrace: as in garden.py
const float POOL = -0.16;
const float LAND = -0.05;
const vec2 WIND = vec2(0.83, 0.56);
const vec2 FIRE = vec2(2.80, -4.05);

vec4 soft(vec2 p) {
  vec2 i = floor(p);
  vec2 f = p - i;
  return texture(chance, (i + f * f * (3.0 - 2.0 * f) + 0.5) / ${CHANCE}.0);
}
float map(vec2 at, float k) {
  return texture(maps, vec2(at.x, (clamp(at.y, 0.004, 0.996) + k) / 3.0)).r;
}
/** The gusts: patches of stronger wind that travel over the garden. */
float gust(vec2 p) {
  return smoothstep(0.34, 0.72, 0.65 * soft(p * 0.085 - WIND * time * 0.30).x + 0.35 * soft(p * 0.21 - WIND * time * 0.62 + 7.0).y);
}
/** How far the wind has moved a crown at this place, in shares of the most it can. */
vec2 bent(vec2 p, float g) {
  vec4 slow = soft(p * 0.16 + 3.0);
  float swing = sin(time * (1.7 + 0.9 * slow.x) + slow.y * 12.0) * (0.14 + 0.30 * g);
  vec2 whole = WIND * (0.12 + 0.62 * g + swing) + vec2(-WIND.y, WIND.x) * 0.5 * sin(time * (1.3 + 0.7 * slow.z) + slow.w * 12.0) * (0.10 + 0.24 * g);
  vec2 boughs = (soft(p * 1.05 - WIND * time * 0.85 + slow.xy * 3.0).xy - 0.5) * (0.30 + 0.75 * g);
  vec2 twigs = (soft(p * 3.7 + vec2(time * 1.9, -time * 1.6)).zw - 0.5) * (0.16 + 0.34 * g);
  return whole + boughs + twigs;
}
/** Cells whose walls are bright: light that the ripples gather on the bed. The cells wander, so the net never comes back. */
float net(vec2 p, float speed) {
  vec2 i = floor(p);
  vec2 f = p - i;
  float first = 9.0;
  float second = 9.0;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 c = vec2(x, y);
      vec4 r = texelFetch(chance, ivec2(mod(i + c, ${CHANCE}.0)), 0);
      vec2 d = c + 0.5 + 0.42 * sin(time * speed * (0.6 + r.z) + 6.2832 * r.xy) - f;
      float q = dot(d, d);
      if (q < first) { second = first; first = q; } else if (q < second) second = q;
    }
  }
  return 1.0 - smoothstep(0.0, 0.42, sqrt(second) - sqrt(first));
}

vec3 filmed(vec2 at) { return textureLod(dusk, at * cut.xy + cut.zw, 0.0).rgb; }

vec3 alive(vec2 seat) {
  vec2 at = abs(mod(seat + 1.0, 2.0) - 1.0); // past its edge the garden goes on, mirrored
  // the levels are chosen here: further down the places asked for jump about
  vec2 size = vec2(textureSize(picture, 0));
  vec2 dx = dFdx(seat);
  vec2 dy = dFdy(seat);
  float wide = max(length(dx * size), length(dy * size));
  float level = log2(max(wide, 1e-4)) - 0.6;
  vec3 was = textureLod(picture, at, max(level, 0.0)).rgb;
  if (life <= 0.0) return was;
  vec3 hour = over > 0.0 ? filmed(at) : was;
  float less = log2(size.x / float(textureSize(ground, 0).x));
  float low = max(level - less, 0.0);

  vec3 ray = axisX * mix(edge.x, edge.y, at.x) + axisY * mix(edge.w, edge.z, at.y) - axisZ;
  vec2 land = eye.xy + ray.xy * ((LAND - eye.z) / ray.z);
  float away = (LAND - eye.z) / ray.z;
  mat2 onto = mat2(axisX.x, -axisY.x, axisX.y, -axisY.y); // from metres on the ground to metres across the picture, down
  vec2 metre = 1.0 / (away * vec2(edge.y - edge.x, edge.w - edge.z));

  float g = gust(land);
  vec2 lean = bent(land, g);

  // ---- the shadows
  vec2 off = onto * lean * metre * map(at, 2.0) * 1.25 * 0.24;
  vec3 now = textureLod(shade, at - off, max(low - 1.0, 0.0)).rgb;
  float once = textureLod(shade, at, max(low - 1.0, 0.0)).g;
  float wet = map(at, 0.0);
  float fresh = max(wet, smoothstep(0.015, 0.06, 1.0 - min(now.g, once)));

  // ---- the leaves
  vec2 sway = onto * lean * metre * map(at, 1.0) * 1.25 * 0.24;
  vec4 leaf = textureLod(leaves, at - sway, low);
  float was_leaf = textureLod(leaves, at, low + 1.6).a;
  fresh = max(fresh, smoothstep(0.0, 0.05, max(leaf.a, was_leaf)));
  if (fresh <= 0.0) return mix(was, hour, over);
  if (over > 0.0) hour = mix(hour, filmed(at - sway), leaf.a);

  vec3 bed = textureLod(ground, at, low).rgb;
  if (wet > 0.0) {
    bool pool = land.x > 6.4 && land.x < 14.6 && land.y > -5.6 && land.y < -2.2;
    float far = ((pool ? POOL : POND) - eye.z) / ray.z;
    vec2 p = eye.xy + ray.xy * far;
    float air = pool ? 0.35 : 0.30 + 0.90 * g;
    // three sizes of ripple, each made of two that run through one another
    vec2 slope = (soft(p * 0.62 - WIND * time * 0.42).xy + soft(p * 0.71 + vec2(0.3, -0.5) * time * 0.40 + 9.0).zw - 1.0) * 0.55;
    slope += (soft(p * 1.75 - WIND * time * 1.05).zw + soft(p * 1.95 + vec2(-0.6, 0.35) * time * 0.90 + 4.0).xy - 1.0) * 0.80 * air;
    vec2 fine = (soft(p * 5.2 - WIND * time * 2.7).xy + soft(p * 6.1 + vec2(0.7, 0.9) * time * 2.1 + 2.0).zw - 1.0) * air;
    vec2 bend = onto * (slope * 0.20 + fine * 0.05) * metre;
    vec2 to = at + bend * wet;
    if (map(to, 0.0) > 0.6) bed = textureLod(ground, to, low).rgb;
    if (over > 0.0 && map(to, 0.0) > 0.6) hour = mix(filmed(to), hour, leaf.a);
    vec3 dark = map(to, 0.0) > 0.6 ? textureLod(shade, to - off, max(low - 1.0, 0.0)).rgb : now;
    now = mix(now, dark, wet);
    // the light on the bed: at night it comes from the lamps that lie there
    vec2 q = p + slope * 0.55 + (soft(p * 1.1 + time * 0.12).xy - 0.5) * 0.9;
    float lines = pool ? 0.55 * net(q * 1.9, 1.5) + 0.45 * net(q * 3.1 + 5.0, 1.8) : 0.55 * net(q * 0.95, 0.9) + 0.45 * net(q * 1.55 + 5.0, 1.15);
    float bright = dot(bed, vec3(0.3, 0.6, 0.1));
    hour += (lines * lines - 0.14) * 0.16 * dot(hour, vec3(0.3, 0.6, 0.1)) * wet * (1.0 - leaf.a);
    bed += (lines * lines - 0.14) * (pool ? 0.34 : mix(0.48, 0.20, lit)) * bright * mix(vec3(0.85, 1.0, 1.0), vec3(1.0, 1.02, 0.98), lit) * wet;
    bed *= 1.0 + dot(slope, vec2(0.5, -0.8)) * 0.10 * wet;
    // the sun, or the moon, where a ripple throws it into the eye
    vec3 h = normalize(mix(vec3(-0.5436, -0.2890, 0.7880), sun, lit) - normalize(ray));
    vec2 steep = h.xy / h.z; // as steep as a ripple has to be for that
    vec2 spark = soft(mat2(0.80, 0.60, -0.60, 0.80) * p * 9.0 + time * 1.3).xy + soft(mat2(0.42, -0.91, 0.91, 0.42) * p * 14.0 - time * 1.9).zw - 1.0;
    float rough = mix(1.0, 2.6, lit); // the sun never stands as high as the moon: only the steepest ripples throw it up here
    vec2 miss = (slope * 0.09 + fine * 0.13 + spark * 0.09 * (0.6 + air)) * rough - steep;
    float flash = 0.8 * exp(-dot(miss, miss) * 560.0 / (rough * rough)) * exp(-dot(steep, steep) * mix(78.0, 6.0, lit));
    vec3 beam = mix(vec3(1.0, 0.74, 0.46), vec3(1.0, 0.98, 0.93), smoothstep(0.12, 0.52, sun.z));
    hour += flash * wet * (1.0 - leaf.a) * mix(vec3(0.16, 0.19, 0.24), mix(vec3(1.0, 0.62, 0.34), vec3(1.0, 0.98, 0.93), lit), smoothstep(0.55, 0.85, lit));
    bed += flash * wet * (pool ? 0.25 : 1.0) * mix(vec3(0.16, 0.19, 0.24), beam, lit) * now;
  }
  bed *= now;

  // leaves turn as they move, and catch the light one after another
  leaf.rgb *= 1.0 + (soft(land * 6.5 - WIND * time * 2.4).x - 0.5) * (0.16 + 0.34 * g);
  vec3 all = mix(was, bed * (1.0 - leaf.a) + leaf.rgb, fresh);

  // the embers in the bowl breathe, and all that they light
  float glow = exp(-dot(land - FIRE, land - FIRE) * 0.22) * (1.0 - lit);
  all *= 1.0 + glow * 0.30 * (0.6 * soft(vec2(time * 2.3, 0.5)).x + 0.4 * soft(vec2(time * 6.1, 3.5)).y - 0.5);
  return mix(mix(was, all, life), hour, over);
}
`;
