// What the building is made of, in three.js's node language, as the garage's shading is. Every surface adds up
//   the light that was worked out beforehand (houseLight.js), with the dark of its corners in it,
//   the sun, with the shadows it throws at this moment,
//   and the room it mirrors: a picture of the hall or the room around it, looked up where the mirrored ray meets the
//   room's walls, sharp on the floor's polish and broad on raw concrete. Where little light falls little is mirrored either.
import * as THREE from 'three/webgpu';
import {
  Fn,
  atan,
  attribute,
  cameraPosition,
  clamp,
  cross,
  cos,
  dFdx,
  dFdy,
  dot,
  exp,
  float,
  floor,
  fract,
  fwidth,
  log2,
  max,
  min,
  mix,
  normalLocal,
  normalMap,
  normalWorld,
  normalWorldGeometry,
  normalize,
  pmremTexture,
  positionLocal,
  positionView,
  positionWorld,
  pow,
  reflect,
  refract,
  sin,
  smoothstep,
  sqrt,
  output,
  texture,
  textureBicubicLevel,
  transformNormalToView,
  uniform,
  uv,
  varying,
  vec2,
  vec3,
  vec4
} from 'three/tsl';
import { createSky } from './houseSky';
import { TILE } from './houseWaves';
import { SEA, VILLA } from './plan';

const LUMA = vec3(0.2126, 0.7152, 0.0722);
const PICTURES = import.meta.glob('../../../assets/house/{tex,sky}/*.webp', { query: '?url', import: 'default', eager: true });
/** So many metres one tile of a picture covers is in the building's own places; only how strong its relief is stands here. */
const RELIEF = { brick: 1, paver: 0.9, slates: 1, lawn: 0.8, concrete: 0.9, oak: 0.8, veneer: 0.6, stone: 0.7, plaster: 0.6, carpet: 1, moss: 0.9, gravel: 1, bark: 1.2, beechbark: 0.9 };
/** The pieces were measured out for pictures of another size (render-src/house/kit.py, TILE): how often the photograph that is there now fits into one of those, across and up. */
const FITS = { brick: 1.44 / 2, paver: 1.44 / 1.9, slates: 1.6 / 1.5, oak: 1.2 / 2.1, veneer: 1.2 / 1.83, carpet: 0.64 / 1.7, gravel: 1 / 1.2, bark: [0.6, 1.2], beechbark: [1, 0.5], concrete: [3.6 / 2.7, 1.8 / 2.7] };
/** Twigs whose picture also tells how each of their leaves is turned. */
const TURNED = new Set(['leaf.broad', 'leaf.maple']);
/** What the weather leaves its marks on, and how strongly. */
const WEATHERED = { brick: 1, plaster: 1, concrete: 1, slates: 1.25, stone: 0.6 };
/** Kinds that wear another's picture. */
const WEARS = { plank: 'oak' };
/** The strongest tint a surface's points can carry (render-src/house/export.py keeps their root, as a share of this). */
const TINT = 1.5;
/** How much of a project's own colour is in the things of its room: the solids, the painted wall, the rug. */
const OWN = { own: 1, 'own.plaster': 0.62, 'own.carpet': 0.7 };

/**
 * @param {object} o
 * @param {(part: string) => THREE.Texture} o.map  the added-up light of a piece of the building (houseLight.js)
 * @param {object} o.zones     where each place's box lies and its picture was taken (plan.js)
 * @param {number} o.aniso     how finely pictures are read at a slant
 * @param {object|null} o.floor  the floor's mirror, or null where it has none
 * @param {object|null} o.pond   the lake's
 * @param {THREE.Texture} o.blank  what is mirrored until a place has its picture: nothing
 * @param {{ texture: THREE.Texture, area: object }} o.soil  how much sky and how much of the windows' light the ground gets (park.js)
 * @param {THREE.Texture} o.waves   the water's surface (houseWaves.js)
 * @param {THREE.Texture} o.caustics  the net of light under it (houseCaustics.js)
 * @param {{ x: number, z: number }} o.lake  the lake's middle
 * @param {number} o.shore        where the sea meets the beach
 * @param {THREE.DataTexture} o.lampLight  what the lamps of the park give to every place of it (houseLamps.js)
 */
export function createMaterials({ map, zones, aniso, floor: floorMirror, pond: pondMirror, soil, lampLight, waves, caustics, lake, shore, blank, small = false, drifts = true }) {
  const made = new Map();
  const pictures = new Map();
  const waiting = [];
  const loader = new THREE.ImageBitmapLoader();
  loader.setOptions({ imageOrientation: 'flipY', premultiplyAlpha: 'none', colorSpaceConversion: 'none' });
  const u = {
    time: uniform(0),
    sky: uniform(new THREE.Color()), // what the open sky gives to a leaf
    lamps: uniform(0), // how far the lamps are up
    posts: uniform(0), // and those of the park
    zenith: uniform(new THREE.Color()),
    horizon: uniform(new THREE.Color()),
    sunTo: uniform(new THREE.Vector3(0, 1, 0)), // the way to the sun, at night to the moon
    sunColour: uniform(new THREE.Color()),
    night: uniform(0)
  };
  /** A picture, there at once as one grey point and filled in when it has come. A phone is given one of half the size, where there is one. */
  const picture = (name, colour, from = 'tex') => {
    let t = pictures.get(name);
    if (t) return t;
    t = new THREE.Texture();
    const blank = document.createElement('canvas');
    blank.width = blank.height = 1;
    const g = blank.getContext('2d');
    g.fillStyle = colour ? '#b9b2a6' : 'rgb(128,128,150)';
    g.fillRect(0, 0, 1, 1);
    t.image = blank;
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = from === 'sky' ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
    t.colorSpace = colour ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    t.anisotropy = aniso;
    t.flipY = false;
    t.needsUpdate = true;
    pictures.set(name, t);
    waiting.push(
      new Promise((resolve) => {
        loader.load(
          (small && PICTURES[`../../../assets/house/${from}/${name}-s.webp`]) || PICTURES[`../../../assets/house/${from}/${name}.webp`],
          (image) => {
            t.dispose();
            t.image = image;
            t.needsUpdate = true;
            resolve();
          },
          undefined,
          resolve // without it the surface is plain
        );
      })
    );
    return t;
  };

  const heaven = createSky({ picture: (name) => picture(name, false, 'sky'), time: u.time, drifts });

  // ------------------------------------------------------------------ what never repeats
  const hash = Fn(([p]) => fract(sin(dot(p, vec2(127.1, 311.7))).mul(43758.5453)));
  const noise = Fn(([p]) => {
    const i = floor(p).toVar();
    const f0 = fract(p);
    const f = f0.mul(f0).mul(f0.mul(-2).add(3)).toVar();
    return mix(mix(hash(i), hash(i.add(vec2(1, 0))), f.x), mix(hash(i.add(vec2(0, 1))), hash(i.add(vec2(1, 1))), f.x), f.y);
  });

  // ------------------------------------------------------------------ what is mirrored
  const probes = {}; // place -> { box: uniforms, nodes: those that read its picture }
  for (const [name, z] of Object.entries(zones)) probes[name] = { min: uniform(new THREE.Vector3(...z.min)), max: uniform(new THREE.Vector3(...z.max)), from: uniform(new THREE.Vector3(...z.from)), lit: uniform(1), nodes: [], texture: null };
  const mirrored = (zone, rough, bend = null) => {
    const p = probes[zone];
    const ray = reflect(normalize(positionWorld.sub(cameraPosition)), bend || normalWorld).toVar();
    // where the ray meets the walls of the place, and from there back to where its picture was taken
    const one = p.max.sub(positionWorld).div(ray);
    const two = p.min.sub(positionWorld).div(ray);
    const far = max(one, two);
    const t = max(min(min(far.x, far.y), far.z), 0);
    const node = pmremTexture(p.texture || blank, positionWorld.add(ray.mul(t)).sub(p.from), rough);
    p.nodes.push(node);
    return node;
  };
  /** How much a surface mirrors, by how it is turned to the eye and how rough it is (after Karis, for mobile). */
  const share = (base, rough, normal = normalWorld) => {
    const nv = clamp(dot(normal, normalize(cameraPosition.sub(positionWorld))), 0, 1);
    const r = rough.mul(vec4(-1, -0.0275, -0.572, 0.022)).add(vec4(1, 0.0425, 1.04, -0.04));
    const a = min(r.x.mul(r.x), pow(float(2), nv.mul(-9.28))).mul(r.x).add(r.y);
    return base.mul(a.mul(-1.04).add(r.z)).add(a.mul(1.04).add(r.w));
  };

  /**
   * How much of a point of the picture a leaf covers. Far away a leaf is smaller than a point, and a plain yes or no would make a
   * crown flicker: so the edge is as wide as a point, and what the smaller copies of the picture lose in leaves is given back.
   */
  const covered = (alpha, where, size) => {
    const p = where.mul(size);
    const level = max(log2(max(max(dFdx(p).length(), dFdy(p).length()), 1)), 0);
    const a = alpha.mul(level.mul(0.2).add(1));
    return clamp(a.sub(0.36).div(max(fwidth(a), 0.02)).add(0.5), 0, 1);
  };

  /** Where a place of the ground is on the map of the site (park.js). */
  const onMap = (p) => {
    const q = soil.area;
    return p.sub(vec2(q.x0, q.z0)).div(vec2(q.x1 - q.x0, q.z1 - q.z0));
  };
  /** What the lamps of the park give here, in all: the side it comes from (x, z), what falls down, and the whole of it. */
  const LAMP = vec3(1, 0.7, 0.4);
  const given = (p) => {
    const q = lampLight.area;
    return texture(lampLight, p.sub(vec2(q.x0, q.z0)).div(vec2(q.x1 - q.x0, q.z1 - q.z0)));
  };
  /** And what of that reaches a surface that is turned this way. It is looked up a step before the wall, where the light still is. */
  const byLamps = (n = normalWorld) => {
    const f = given(positionWorld.xz.add(normalWorldGeometry.xz.mul(0.5))).toVar();
    const y = positionWorld.y;
    const down = f.z.mul(max(n.y, 0)).mul(smoothstep(1.2, 2.8, y).oneMinus());
    const side = max(dot(n.xz, f.xy), 0).mul(smoothstep(1.8, 7.5, y).oneMinus());
    return LAMP.mul(u.posts).mul(down.add(side).add(f.w.mul(0.07).mul(smoothstep(1, 6, y).oneMinus())));
  };
  /** What stands in the open has the sky over it, but for what the building and the trees take away, and at night the light of the windows. */
  const open = (up = normalWorld.y, lamps = byLamps()) => {
    const where = texture(soil.texture, onMap(positionWorld.xz));
    const low = smoothstep(0.1, 2.6, positionWorld.y).oneMinus(); // higher up there is more of it
    return u.sky.mul(up.mul(0.3).add(0.62)).mul(mix(1, where.r, low)).add(vec3(1, 0.7, 0.42).mul(u.lamps).mul(where.g.mul(low).mul(0.34).add(0.012))).add(lamps);
  };
  /** The colour of the lawn at a place: a picture of it near by, broken up by patches of its own and by the bands the mower left, or one would see it repeat. */
  const lawnAt = (p) => {
    const near = texture(picture('lawn_c', true), vec2(p.x, p.y.negate()).div(2.4)).rgb;
    const wide = texture(picture('lawn_c', true), vec2(p.y, p.x).div(2.4).mul(0.19)).rgb;
    // tufts that stand up and hollows that lie in their own shade: what one sees of a lawn from further off than its blades
    const tufts = noise(p.mul(3.7)).mul(0.45).add(noise(p.mul(8.3).add(17)).mul(0.33)).add(noise(p.mul(19)).mul(0.22));
    const patches = noise(p.mul(0.09)).mul(0.4).add(noise(p.mul(0.41)).mul(0.24)).add(noise(p.mul(1.9)).mul(0.16)).add(tufts.sub(0.5).mul(0.62));
    const mown = smoothstep(-0.25, 0.25, sin(p.x.mul(0.5).add(p.y.mul(2.1)).add(noise(p.mul(0.05)).mul(5)))).mul(0.09);
    // no lawn is one green: dry patches that go towards straw, and dark ones where it is damp or clover grows
    const dry = smoothstep(0.42, 0.85, noise(p.mul(0.13).add(9)).mul(0.62).add(noise(p.mul(0.57).add(3)).mul(0.38)));
    const damp = smoothstep(0.5, 0.82, noise(p.mul(0.21).add(31)).mul(0.7).add(noise(p.mul(1.3).add(5)).mul(0.3)));
    const picked = mix(near, wide, 0.42).toVar();
    const own = mix(vec3(dot(picked, LUMA)), picked, 0.84); // seen from standing height one looks into the blades, and between them it is dull
    return own.mul(vec3(0.47, 0.465, 0.355)).mul(patches.add(0.5).add(mown)).mul(mix(vec3(1, 1, 1), vec3(1.22, 1.07, 0.88), dry)).mul(mix(vec3(1, 1, 1), vec3(0.66, 0.78, 0.72), damp));
  };

  /** Whether a place of the building lies in the open. A room's own walls end at its box; the villa has more rooms than the one it mirrors, and its back is the passage. */
  const outside = (zone) => {
    const p = positionWorld;
    if (zone === 'out') return smoothstep(2.9, 3.1, p.y);
    const [low, high] = zone === 'desk' ? [vec2(-VILLA.x, -VILLA.z), vec2(VILLA.x, VILLA.z)] : [probes[zone].min.xz, probes[zone].max.xz];
    const off = max(max(low.x.sub(p.x), p.x.sub(high.x)), max(low.y.sub(p.z), p.z.sub(high.y)));
    const beside = smoothstep(zone === 'desk' ? -0.06 : 0.06, zone === 'desk' ? -0.02 : 0.12, off);
    const passage = zone === 'desk' ? smoothstep(-VILLA.z + 0.3, -VILLA.z, p.z).mul(smoothstep(3.5, 3.3, p.y)) : float(0);
    return max(beside.mul(passage.oneMinus()), smoothstep(zone === 'desk' ? 6.2 : 3.75, zone === 'desk' ? 6.4 : 3.85, p.y));
  };
  /** What years of rain leave on a wall: streaks that run down it, a damp and mossy foot, and clouds of a darker tone. On a roof they run with it, and lichen grows. */
  const weather = (roof) => {
    const p = positionWorld;
    const along = p.x.add(p.z);
    const clouds = noise(vec2(along.mul(0.34), p.y.mul(0.42).add(p.x.sub(p.z).mul(0.2)))).mul(0.6).add(noise(vec2(along.mul(1.2), p.y.mul(1.5).add(p.x.mul(0.8)))).mul(0.4));
    const streaks = noise(vec2(along.mul(5.1), p.y.mul(0.32))).mul(0.55).add(noise(vec2(along.mul(13.7), p.y.mul(0.55).add(4))).mul(0.45));
    if (roof) {
      const lichen = smoothstep(0.6, 0.78, noise(p.xz.mul(1.9)).mul(0.55).add(noise(p.xz.mul(7.3)).mul(0.45)));
      const tone = mix(0.66, 1.16, clouds).mul(mix(0.84, 1.08, streaks)).mul(mix(0.86, 1.14, hash(floor(p.xz.mul(vec2(3.1, 3.7))))));
      return vec3(tone).mul(mix(vec3(1, 1, 1), vec3(1.3, 1.27, 0.98), lichen.mul(0.6)));
    }
    const foot = smoothstep(0.95, 0, p.y.add(noise(vec2(along.mul(1.7), 2)).mul(0.5))).toVar();
    // the rain does not run down everywhere: it does where a gutter or a sill lets it
    const runs = smoothstep(0.5, 0.78, noise(vec2(along.mul(0.83), p.y.mul(0.12).add(7)))).mul(smoothstep(0.35, 0.75, streaks));
    const tone = mix(0.84, 1.03, clouds).mul(runs.mul(-0.2).add(1)).mul(mix(0.965, 1.01, streaks));
    return vec3(tone).mul(mix(vec3(1, 1, 1), vec3(0.66, 0.68, 0.57), foot.mul(0.85)));
  };

  // ------------------------------------------------------------------ the surfaces
  const make = (kind, { zone, part, colour }) => {
    const paint = attribute('paint', 'vec4');
    const tint = paint.rgb.mul(paint.rgb).mul(TINT);
    if (kind === 'glow') {
      const m = new THREE.MeshBasicNodeMaterial();
      // a lamp is as bright as it is lit; how strong it is stands where others have their place in a picture
      m.colorNode = tint.mul(uv().x.mul(10)).mul(mix(0.5, 1, u.night));
      return m;
    }
    const [look, own] = [kind.replace(/^own\./, ''), OWN[kind]];
    // a leaf has no gloss: at a slant that would turn the rim of a crown white
    const m = look.startsWith('leaf.') ? new THREE.MeshLambertNodeMaterial() : new THREE.MeshStandardNodeMaterial();
    if (look.startsWith('leaf.')) {
      const at = vec2(uv().x, uv().y.oneMinus());
      const p = texture(picture(`${look.slice(5)}_c`, true), at);
      const hang = attribute('uv1', 'vec2');
      m.side = THREE.DoubleSide;
      m.alphaTest = 0.06;
      m.alphaToCoverage = true;
      // no crown, and no bough of it, is quite as green as the next
      const shade = noise(positionWorld.xz.mul(0.17).add(positionWorld.y.mul(0.23)));
      const leaf = p.rgb.mul(tint).mul(mix(vec3(0.82, 0.92, 0.86), vec3(1.16, 1.06, 0.9), shade));
      // a card that is seen from its edge would show as a streak
      const across = cross(dFdx(positionWorld), dFdy(positionWorld)).normalize().dot(normalize(cameraPosition.sub(positionWorld))).abs();
      m.colorNode = vec4(leaf, covered(p.a, uv(), small || look === 'leaf.willow' ? 512 : 1024).mul(smoothstep(0.06, 0.28, across)));
      let n = transformNormalToView(normalLocal);
      if (TURNED.has(look)) {
        // every leaf of a twig is turned its own way (render-src/house/leaves.py), so one is in the sun and the next is not
        const turned = texture(picture(`${look.slice(5)}_n`, false), at).xy.mul(2).sub(1);
        const [a, b, s, t] = [dFdx(positionView), dFdy(positionView), dFdx(uv()), dFdy(uv())];
        const [right, up] = [a.mul(t.y).sub(b.mul(s.y)), b.mul(s.x).sub(a.mul(t.x))];
        const flat = (v) => v.div(max(v.length(), 1e-8));
        n = normalize(n.add(flat(right).mul(turned.x).add(flat(up).mul(turned.y)).mul(s.x.mul(t.y).sub(s.y.mul(t.x)).sign()).mul(1.35)));
      }
      m.normalNode = n;
      // the light of the sky that is left this deep in the crown, and the sun that shines through the leaf
      const through = clamp(dot(normalize(positionWorld.sub(cameraPosition)), u.sunTo), 0, 1);
      const near = texture(soil.texture, onMap(positionWorld.xz)).g; // how near the windows are
      const fromLamps = vec3(1, 0.72, 0.46).mul(u.lamps).mul(hang.x).mul(smoothstep(0, 5, positionWorld.y).oneMinus()).mul(near.mul(0.3).add(0.006));
      // a lamp under the crown lights it from below, and shines through its leaves
      const fromPosts = LAMP.mul(u.posts).mul(given(positionWorld.xz).w).mul(smoothstep(2.2, 8.5, positionWorld.y).oneMinus()).mul(hang.x.mul(0.5).add(0.3)).mul(0.8);
      // light that has gone through a leaf is yellower than what it throws back; and its wax mirrors a little of the sky, which greys a crown from above
      const deep = pow(hang.x, 1.6).toVar();
      const shines = leaf.mul(vec3(1.25, 1.12, 0.5)).mul(u.sunColour).mul(deep.mul(0.07).add(pow(through, 3).mul(0.34).mul(hang.x)));
      const wax = u.sky.mul(vec3(0.021, 0.024, 0.028)).mul(deep).mul(clamp(normalLocal.y.mul(0.6).add(0.4), 0, 1));
      m.emissiveNode = leaf.mul(u.sky.mul(deep).mul(0.95).add(fromLamps).add(fromPosts)).add(shines).add(wax);
      const wind = sin(u.time.mul(1.1).add(positionLocal.x.mul(0.9)).add(positionLocal.z.mul(0.7))).add(sin(u.time.mul(2.3).add(positionLocal.x.mul(2.1))).mul(0.5));
      m.positionNode = positionLocal.add(vec3(wind, wind.mul(0.35), wind.mul(0.6)).mul(hang.y).mul(0.018));
      return m;
    }
    const plain = look === 'plain' || look === 'own';
    const wears = WEARS[look] || look;
    let base = tint;
    let rough = paint.a;
    let metal = float(0);
    if (plain) metal = uv().x;
    if (!plain) {
      const fits = FITS[wears] || 1;
      const where = uv().mul(Array.isArray(fits) ? vec2(...fits) : fits);
      const fine = texture(picture(`${wears}_n`, false), where);
      // Further off a brick of the floor is smaller than a point of the picture. Each would still throw the light its own way, and as one walks the
      // floor would flicker: so its grain is lost to the distance, as it is to the eye, and what is left is how rough the floor is as a whole
      const relief = look === 'oak' || look === 'paver' ? mix(fine, vec4(0.5, 0.5, fine.level(8).z.add(0.05), 1), smoothstep(0.012, 0.05, max(dFdx(where).length(), dFdy(where).length()))) : fine;
      const xy = relief.xy.mul(2).sub(1);
      base = tint.mul(texture(picture(`${wears}_c`, true), where).rgb);
      m.normalNode = normalMap(vec3(xy, sqrt(max(float(1).sub(dot(xy, xy)), 0))).mul(0.5).add(0.5), vec2(RELIEF[wears], RELIEF[wears]));
      rough = look === 'lawn' ? float(1) : clamp(relief.z, 0.08, 1);
      if (look === 'stone' && (zone === 'out' || zone === 'desk')) rough = max(rough, 0.24); // outside no marble keeps its full polish
      if (look === 'lawn') base = lawnAt(positionWorld.xz);
      // the beach is dark where a wave has just been
      if (look === 'gravel') base = base.mul(smoothstep(SEA + 0.04, SEA + 0.34, positionWorld.y).mul(0.55).add(0.45));
    }
    if (WEATHERED[look]) base = base.mul(mix(vec3(1, 1, 1), weather(look === 'slates'), outside(zone).mul(WEATHERED[look])));
    if (own && colour) base = mix(base, base.mul(vec3(...new THREE.Color(colour).toArray())).mul(1.9), own);
    const albedo = base.toVar();
    m.colorNode = albedo;
    m.roughnessNode = rough;
    m.metalnessNode = float(0);
    const lit = part ? texture(map(part), attribute('uv1', 'vec2')).rgb.add(byLamps()) : open();
    const f0 = mix(vec3(0.04), albedo, metal);
    // in a dark corner there is nothing bright to mirror
    const seen = smoothstep(0, 1, clamp(dot(lit, LUMA).div(probes[zone].lit.mul(0.55)), 0, 1)).mul(0.92).add(0.08);
    let glance = mirrored(zone, rough).mul(share(f0, rough)).mul(seen);
    if (look === 'lawn') glance = glance.mul(0.07); // the blades stand upright: next to nothing of the sky comes back flat
    if (floorMirror && part && (look === 'oak' || look === 'paver')) {
      const n = normalWorld;
      let up = smoothstep(0.9, 0.99, normalWorldGeometry.y);
      if (zone !== 'out') {
        // the blurred mirror would reach under the foot of a wall, where it sees the bright lawn outside: there the picture of the place takes over
        const [a, b] = [positionWorld.xz.sub(probes[zone].min.xz).abs(), positionWorld.xz.sub(probes[zone].max.xz).abs()];
        up = up.mul(smoothstep(0.03, positionWorld.sub(cameraPosition).length().mul(0.08).add(0.25), min(min(a.x, a.y), min(b.x, b.y)))); // the further off, the wider it is
      }
      const image = textureBicubicLevel(floorMirror.sample(floorMirror.uvNode.add(vec2(n.x, n.z).mul(0.03))), max(rough.mul(7).sub(0.8), 0)).rgb;
      glance = mix(glance, image.mul(share(f0, rough.mul(0.85))).mul(1.1), up);
    }
    m.emissiveNode = albedo.mul(lit).mul(metal.mul(-0.85).add(1)).add(glance);
    return m;
  };

  // ------------------------------------------------------------------ the sky, the water, the glass
  /** The sea where it is too far off for waves: a little of its own dark, and the sky as its slopes throw it back. */
  const seaFarOff = (a) => mix(mix(vec3(0.003, 0.007, 0.013), vec3(0.014, 0.05, 0.075), u.night.oneMinus()), heaven.at(vec3(a.x, 0.14, a.y).normalize(), float(5)), 0.62);
  /** The sky at the horizon that way, blurred: what is far off takes its colour on. */
  const rimOf = (a) => heaven.at(vec3(a.x, 0.035, a.y).normalize(), float(5));
  const skyColour = Fn(([way]) => {
    const d = normalize(way).toVar();
    const h = clamp(d.y, 0, 1);
    const col = heaven.at(vec3(d.x, h, d.z)).toVar();
    // the disc of the sun, which no photograph holds, and at night the moon with its dark seas
    const near = clamp(dot(d, u.sunTo), 0, 1).toVar();
    const aside = normalize(vec3(u.sunTo.z.negate(), 0, u.sunTo.x));
    const face = vec2(dot(d, aside), d.y.sub(u.sunTo.y)).mul(44);
    const seas = smoothstep(0.38, 0.72, noise(face.mul(1.7).add(5.3)).mul(0.62).add(noise(face.mul(4.1).add(1.7)).mul(0.38))).mul(0.5).mul(u.night).oneMinus();
    col.addAssign(u.sunColour.mul(pow(near, 1800).mul(0.5).add(smoothstep(0.99958, 0.9998, near).mul(seas).mul(mix(9, 6, u.night)))));
    // the finest of the stars: a photograph as wide as the sky is too coarse for them
    const s = d.xz.div(d.y.add(0.6)).mul(210).toVar();
    const star = hash(floor(s));
    const spot = smoothstep(0.3, 0.05, fract(s).sub(0.5).length());
    col.addAssign(vec3(0.8, 0.88, 1).mul(smoothstep(0.994, 1, star).mul(spot).mul(u.night).mul(smoothstep(0.06, 0.4, d.y)).mul(0.34)));
    // over the land a wood far off, round crowns one before the other; over the sea only a strip of the other shore
    const a = d.xz.div(max(d.xz.length(), 0.001)).toVar();
    const land = smoothstep(-0.42, -0.1, a.y);
    const above = smoothstep(14, 3, cameraPosition.y).mul(0.72).add(0.28); // from high up one looks over the trees
    const day = u.night.oneMinus();
    const rim = rimOf(a).toVar();
    for (const [k, tall, tone] of [[15, 0.085, 0.3], [29, 0.066, 0.55], [21, 0.046, 0.9]]) {
      const crowns = noise(a.mul(k)).mul(0.45).add(noise(a.mul(k * 3.1).add(k)).mul(0.3)).add(noise(a.mul(k * 9)).mul(0.16)).add(noise(a.mul(k * 27)).mul(0.07)).mul(tall).mul(land).mul(above).toVar();
      const leaf = mix(vec3(0.006, 0.010, 0.010), vec3(0.060, 0.092, 0.040), day).mul(noise(vec2(a.x.add(a.y).mul(k * 6), d.y.mul(460))).mul(0.8).add(0.5)).mul(smoothstep(0, tall * 0.7, d.y).mul(0.6).add(0.4));
      col.assign(mix(col, mix(rim.mul(0.5), leaf, tone), smoothstep(-0.001, 0.001, crowns.sub(d.y)).mul(smoothstep(0.001, 0.006, crowns))));
    }
    const shore = noise(vec2(a.x.mul(7), 2.5)).mul(0.5).add(noise(vec2(a.x.mul(23), 7.5)).mul(0.3)).add(noise(vec2(a.x.mul(90), 1.5)).mul(0.12)).mul(0.0125).mul(land.oneMinus()).mul(smoothstep(0.62, 0.2, a.x.add(0.25).abs()));
    col.assign(mix(col, mix(rim.mul(0.66), vec3(0.10, 0.14, 0.15).mul(day.add(0.08)), 0.28), smoothstep(-0.0008, 0.0008, shore.sub(d.y)).mul(0.9)));
    col.assign(mix(col, mix(seaFarOff(a), rim, 0.45), smoothstep(0, -0.0012, d.y)));
    return col;
  });
  const sky = new THREE.MeshBasicNodeMaterial({ side: THREE.BackSide, depthWrite: false });
  sky.colorNode = skyColour(positionLocal);

  /** The water's slope at a place, its height, and how rough what is too small or too far off to be seen leaves it (houseWaves.js). Two squares of it, of different size and turned, so that no eye finds the tile. */
  const rippled = (p) => {
    const turned = vec2(p.x.mul(0.8).sub(p.y.mul(0.6)), p.x.mul(0.6).add(p.y.mul(0.8)));
    const one = texture(waves, p.div(TILE)).toVar();
    const two = texture(waves, turned.div(TILE * 0.417).add(0.37)).toVar();
    // the second one's slopes, turned back
    const back = vec2(two.x.mul(0.8).add(two.y.mul(0.6)), two.y.mul(0.8).sub(two.x.mul(0.6))).mul(0.55);
    const rough = max(one.w.sub(dot(one.xy, one.xy)), 0).add(max(two.w.sub(dot(two.xy, two.xy)), 0).mul(0.3));
    return { slope: one.xy.add(back), high: one.z, rough };
  };

  /** The net of light that the waves throw on to the floor (houseCaustics.js): 1 is what still water would let through. Two of them, laid like the waves. */
  const netted = (p) => {
    const turned = vec2(p.x.mul(0.8).sub(p.y.mul(0.6)), p.x.mul(0.6).add(p.y.mul(0.8)));
    return texture(caustics, p.div(TILE)).r.mul(0.62).add(texture(caustics, turned.div(TILE * 0.417).add(0.37)).r.mul(0.38));
  };
  /** How much of the light is left after so many metres of water: the red goes first. */
  const left = (metres, colour) => exp(metres.mul(-1).mul(vec3(...colour)));

  // The lake: what it mirrors, and through that its floor, pebbles at the edge and mud further in. The sun falls on the floor through the waves.
  const water = new THREE.MeshLambertNodeMaterial();
  {
    /** How deep it is, in metres: the same outline as in render-src/house/park.py (shore). */
    const deepAt = (p) => {
      const q = p.sub(vec2(lake.x, lake.z)).div(vec2(11.1, -9.5)).toVar();
      const a = atan(q.y, q.x).toVar();
      const edge = sin(a.mul(2).add(0.6)).mul(0.1).add(sin(a.mul(3).add(2.1)).mul(0.07)).add(sin(a.mul(5).add(1)).mul(0.04)).add(1);
      const within = clamp(q.length().div(edge).oneMinus(), 0, 1).toVar();
      return smoothstep(0, 0.5, within).mul(0.85).add(within.mul(1.5)).add(0.1).add(noise(p.mul(0.8)).mul(within).mul(0.5));
    };
    // the lake lies behind trees: only a breath of the sea's wind gets there, and comes and goes
    const p = positionWorld.xz;
    const breeze = smoothstep(0.3, 0.8, noise(p.mul(0.09).add(vec2(u.time.mul(0.06), u.time.mul(0.02))))).mul(0.8).add(0.2);
    const slope = rippled(p.mul(2.6)).slope.mul(breeze).toVar();
    const n = normalize(vec3(slope.x.mul(-0.16), 1, slope.y.mul(-0.16))).toVar();
    const look = normalize(cameraPosition.sub(positionWorld)).toVar();
    const f = pow(float(1).sub(clamp(dot(n, look), 0, 1)), 5).mul(0.97).add(0.03).toVar();
    const image = pondMirror ? pondMirror.sample(pondMirror.uvNode.add(slope.mul(vec2(0.045, 0.12)))).rgb : mirrored('out', float(0.06), n);
    // down through the water, bent at its surface, to where the look meets the floor
    const down = refract(look.negate(), normalize(vec3(n.x.mul(2.5), 1, n.z.mul(2.5))), 1 / 1.333).toVar();
    const aside = down.xz.div(down.y.negate()).toVar();
    const first = deepAt(p).toVar();
    const deep = mix(first, deepAt(p.add(aside.mul(first))), 0.8).toVar();
    const floor0 = p.add(aside.mul(deep)).toVar();
    const long = deep.div(down.y.negate()).toVar();
    const mud = smoothstep(0.35, 1.5, deep.add(noise(floor0.mul(1.3)).sub(0.5).mul(0.9)));
    const bed = mix(texture(picture('gravel_c', true), floor0.div(1.25)).rgb.mul(vec3(0.74, 0.68, 0.5)), vec3(0.075, 0.07, 0.038).mul(noise(floor0.mul(3.1)).mul(0.5).add(0.7)), mud).toVar();
    // the sun's way down, and where it came in
    const ray = refract(u.sunTo.negate(), vec3(0, 1, 0), 1 / 1.333).toVar();
    const net = netted(floor0.sub(ray.xz.div(ray.y.negate()).mul(deep)).mul(2.6));
    const sharp = smoothstep(0.05, 0.5, deep).mul(0.85); // close under the surface the rays have not yet run together
    const through = f.oneMinus().toVar();
    const sunlit = bed.mul(left(long.add(deep.div(ray.y.negate())), [0.55, 0.19, 0.27])).mul(mix(1, net, sharp)).mul(through);
    const shade = texture(soil.texture, onMap(p)).r;
    const calm = bed.mul(left(long.add(deep), [0.55, 0.19, 0.27])).add(vec3(0.014, 0.034, 0.026).mul(left(long, [0.5, 0.5, 0.5]).oneMinus())).mul(u.sky).mul(shade).mul(0.9).mul(through);
    water.colorNode = sunlit; // with the shadows of the trees on it
    water.emissiveNode = calm.add(image.mul(f));
    water.normalNode = transformNormalToView(vec3(0, 1, 0));
  }

  // The open sea is too far below for a mirror of its own: what it throws back is the sky and the sun, worked out for the slope of
  // every wave. On the beach the waves run up, break, and leave foam.
  const sea = new THREE.MeshBasicNodeMaterial();
  {
    /** How far out a place lies from where the still water would meet the beach, in metres (render-src/house/park.py, coast). */
    const out = (p) => float(shore).sub(p.y).sub(sin(p.x.mul(0.09).add(1)).mul(1.6).add(sin(p.x.mul(0.23)).mul(0.9)).mul(0.877));
    /** The waves that run up the beach: one every five seconds or so, never in one straight line. Where in its course each is, from 0 to 1. */
    const runs = (p, far) => {
      const line = noise(vec2(p.x.mul(0.11), 3.3)).mul(0.9).add(noise(vec2(p.x.mul(0.031), 8.1)).mul(1.6));
      return far.add(u.time.mul(1.15)).div(5.6).add(line);
    };
    const near = (far) => smoothstep(11, 1.5, far);
    /** How high it stands there over the still water. */
    const rises = (p, far) => {
      const f = fract(runs(p, far));
      const front = smoothstep(0, 0.14, f).mul(smoothstep(0.95, 0.14, f));
      return front.sub(0.35).mul(0.17).mul(near(far));
    };
    sea.positionNode = Fn(() => {
      const p = positionLocal.xz;
      const far = out(p).toVar();
      const swell = texture(waves, p.div(TILE)).level(3).z.mul(smoothstep(2, 16, far)).mul(smoothstep(150, 60, far));
      return positionLocal.add(vec3(0, rises(p, far).add(swell), 0));
    })();
    sea.colorNode = Fn(() => {
      const p = positionWorld.xz;
      const way = positionWorld.sub(cameraPosition).toVar();
      const away = way.length().toVar();
      const look = way.div(away).negate().toVar();
      const far = out(p).toVar();
      // gusts: patches where the water is rougher, and darker
      const gust = noise(p.mul(vec2(0.011, 0.024)).add(vec2(u.time.mul(0.012), u.time.mul(-0.03)))).mul(0.75).add(noise(p.mul(vec2(0.045, 0.08)).add(vec2(0, u.time.mul(-0.05)))).mul(0.35)).add(0.5).toVar();
      const { slope, high, rough } = rippled(p);
      const calm = smoothstep(0, 9, far).mul(0.65).add(0.35);
      const s = slope.mul(gust).mul(calm).toVar();
      const spread = rough.mul(gust.mul(gust)).add(0.0007).toVar(); // of the slopes one no longer sees one by one
      const n = normalize(vec3(s.x.negate(), 1, s.y.negate())).toVar();
      const nv = max(dot(n, look), 0.02).toVar();
      // a rough sea throws back less of the low sky than a smooth one (Bruneton, Neyret & Holzschuch 2010)
      const f = pow(nv.oneMinus(), 5).div(pow(spread, 0.75).mul(22.7).add(1)).mul(0.98).add(0.02).toVar();
      const ray = reflect(look.negate(), n).toVar();
      const h = max(ray.y.abs(), 0.05).add(sqrt(spread).mul(0.5));
      const above = heaven.at(vec3(ray.x, clamp(h, 0, 1), ray.z).normalize(), sqrt(spread).mul(14).add(2));
      // the sun: how many of the small slopes of this place are turned so that they throw it into the eye
      const half = normalize(look.add(u.sunTo)).toVar();
      const lean = half.xz.div(max(half.y, 0.05)).negate().sub(s).toVar();
      const many = exp(dot(lean, lean).div(spread.mul(-2))).div(spread.mul(2 * Math.PI));
      const glint = min(many.mul(pow(float(1).sub(max(dot(half, look), 0)), 5).mul(0.98).add(0.02)).div(nv.mul(4)), mix(24, 9, u.night)).mul(mix(1, 0.5, u.night));
      // what comes up out of the water: dark and blue out there, greener over the sand, and light in the crest of a wave
      const day = u.night.oneMinus();
      const shallow = exp(max(far, 0).mul(-0.16));
      // over the beach one sees the pebbles lie, and the net of light on them
      const deep0 = max(far, 0).mul(0.19).add(0.03).toVar();
      const floor0 = p.sub(look.xz.div(max(look.y, 0.2)).mul(deep0).mul(0.62)).toVar();
      const net = netted(floor0.mul(1.5)).mul(smoothstep(0.05, 0.6, deep0)).add(smoothstep(0.6, 0.05, deep0));
      const bed = texture(picture('gravel_c', true), floor0).rgb.mul(vec3(1.0, 0.92, 0.74)).mul(u.sky.mul(0.62).add(u.sunColour.mul(max(u.sunTo.y, 0)).mul(0.4).mul(net)));
      const clear = left(deep0.mul(2.4), [0.72, 0.27, 0.24]).mul(smoothstep(60, 15, away));
      const crest = smoothstep(0.02, 0.3, high.mul(gust)).mul(smoothstep(160, 20, away));
      const up = mix(vec3(0.010, 0.050, 0.072), vec3(0.085, 0.165, 0.150), shallow).add(vec3(0.010, 0.050, 0.046).mul(crest));
      const deep = mix(mix(vec3(0.0035, 0.008, 0.0145), up, day).mul(u.sky.r.mul(0.6).add(0.4)), bed, clear);
      const col = mix(deep, above, clamp(f, 0, 1)).add(u.sunColour.mul(glint)).toVar();
      // foam: on the front of every wave that breaks, torn into lace behind it, and as a rim where the water ends
      const f0 = fract(runs(p, far)).toVar();
      const lace = noise(p.mul(1.7).add(vec2(0, u.time.mul(0.35)))).mul(0.55).add(noise(p.mul(4.9).sub(vec2(u.time.mul(0.12), 0))).mul(0.3)).add(noise(p.mul(13)).mul(0.2)).mul(0.78).add(min(texture(caustics, p.div(TILE * 0.3).add(u.time.mul(0.002))).r, 2.4).mul(0.14)).add(noise(p.mul(37)).mul(0.1)).toVar(); // foam hangs together in threads, like the net of light
      const breaks = smoothstep(0.02, 0.1, f0).mul(smoothstep(0.8, 0.12, f0)).mul(smoothstep(8.5, 3, far)).mul(smoothstep(0.25, 0.65, noise(vec2(p.x.mul(0.07).add(u.time.mul(0.05)), 5.5))).mul(0.55).add(0.45));
      const rim = smoothstep(1.15, 0, far.add(rises(p, far).mul(5.1)));
      // and far out a white head here and there, where the wind presses on a steep wave
      const heads = smoothstep(0.20, 0.34, dot(slope, slope).sqrt().mul(gust)).mul(smoothstep(0.1, 0.34, high)).mul(smoothstep(14, 30, far)).mul(smoothstep(420, 60, away));
      const white = clamp(smoothstep(0.62, 0.98, lace.add(breaks.mul(0.62)).sub(0.12)).mul(breaks.mul(1.2)).add(smoothstep(0.66, 1.02, lace.add(rim.mul(0.4))).mul(smoothstep(0, 0.35, rim))).add(heads.mul(smoothstep(0.4, 0.62, lace))), 0, 1);
      col.assign(mix(col, vec3(0.86, 0.89, 0.9).mul(u.sky.mul(0.8).add(u.sunColour.mul(0.34))), pow(white, 1.25).mul(0.82)));
      return vec4(mix(col, rimOf(look.xz.negate()), smoothstep(250, 1500, away).mul(0.45)), 1);
    })();
  }

  // the wood round the park: pictures of a tree that turn to the one who looks (see render-src/house/wood.py)
  const wood = new THREE.MeshBasicNodeMaterial({ side: THREE.DoubleSide, alphaTest: 0.06, alphaToCoverage: true });
  {
    const place = attribute('place', 'vec4'); // where it stands, and how large
    const which = attribute('which', 'float');
    const to = cameraPosition.xz.sub(place.xz);
    const across = normalize(vec2(to.y, to.x.negate()));
    wood.positionNode = vec3(place.x.add(across.x.mul(positionLocal.x).mul(place.w)), place.y.add(positionLocal.y.mul(place.w)), place.z.add(across.y.mul(positionLocal.x).mul(place.w)));
    const t = texture(picture('wood_c', true), vec2(uv().x.add(which).mul(0.5), uv().y));
    // the side of the crown that is turned to the sun is in its light
    const face = vec3(across.y.negate().mul(0.5).add(across.x.mul(uv().x.sub(0.5)).mul(1.6)), uv().y.mul(0.9), across.x.mul(0.5).add(across.y.mul(uv().x.sub(0.5)).mul(1.6)));
    const sunny = clamp(dot(normalize(face), u.sunTo).mul(0.6).add(0.4), 0, 1);
    wood.colorNode = vec4(t.rgb.mul(mix(vec3(0.5, 0.47, 0.44), vec3(1.36, 1.17, 1.06), smoothstep(0.3, 0.5, uv().y))).mul(u.sky.mul(1.15).add(u.sunColour.mul(sunny.mul(0.95)))), covered(t.a, uv(), 512));
  }

  // The shadow of each of them: too far off for the sun's picture of the shadows, it is the tree itself, laid down on the grass away from the sun.
  const woodShade = new THREE.MeshBasicNodeMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide });
  {
    const place = attribute('place', 'vec4');
    const from = normalize(u.sunTo.xz);
    const long = min(u.sunTo.xz.length().div(max(u.sunTo.y, 0.05)), 3.2);
    const aside = vec2(from.y, from.x.negate()).mul(positionLocal.x).sub(from.mul(positionLocal.y.mul(long))).mul(place.w);
    woodShade.positionNode = vec3(place.x.add(aside.x), place.y.add(0.17), place.z.add(aside.y));
    woodShade.colorNode = vec3(0.004, 0.008, 0.012);
    const sunny = dot(u.sunColour, LUMA).div(dot(u.sunColour.add(u.sky.mul(0.9)), LUMA).add(0.001));
    woodShade.opacityNode = clamp(texture(picture('wood_c', true), vec2(uv().x.add(attribute('which', 'float')).mul(0.5), uv().y)).a.mul(1.25), 0, 1).mul(sunny).mul(0.9);
  }

  // a dark frame on a wall, and its soft shadow there
  const frame = new THREE.MeshBasicNodeMaterial();
  frame.colorNode = vec3(0.016, 0.016, 0.018).mul(mix(1.6, 1, u.night)).mul(normalWorldGeometry.y.mul(0.5).add(1));
  const behind = new THREE.MeshBasicNodeMaterial({ transparent: true, depthWrite: false });
  {
    const near = uv().mul(uv().oneMinus()).mul(4);
    behind.colorNode = vec3(0, 0, 0);
    behind.opacityNode = smoothstep(0, 0.55, near.x).mul(smoothstep(0, 0.7, near.y)).mul(0.5);
  }

  // a lit room behind a curtain (houseEvening.js): brighter in the middle, where the two halves leave a gap, and in folds beside it
  const evening = new THREE.MeshBasicNodeMaterial();
  {
    const at = uv();
    const aside = at.x.sub(0.5).abs().mul(2);
    const folds = sin(at.x.mul(46).add(sin(at.y.mul(2.4)).mul(0.8))).mul(0.14).add(0.86);
    const room = vec3(1, 0.66, 0.36).mul(smoothstep(0, 1, at.y).mul(0.5).add(0.6));
    evening.colorNode = mix(room, room.mul(vec3(0.62, 0.5, 0.42)).mul(folds), smoothstep(0.26, 0.34, aside)).mul(attribute('bright', 'float')).mul(u.night).mul(0.62);
  }

  // the white glass of a lamp, and the glow round it in the damp air of the evening
  const lamp = new THREE.MeshBasicNodeMaterial({ side: THREE.DoubleSide });
  lamp.colorNode = vec3(0.62, 0.61, 0.58).mul(u.sky.add(u.sunColour.mul(0.3))).mul(u.posts.oneMinus()).add(vec3(1, 0.74, 0.46).mul(u.posts).mul(5.5));
  /** The soft shade round the foot of what stands on the plan on the desk: too fine for the picture of the light. */
  const shade = new THREE.MeshBasicNodeMaterial({ transparent: true, depthWrite: false });
  shade.colorNode = vec3(0);
  shade.opacityNode = pow(varying(attribute('dark', 'float')), 1.6).mul(0.62);
  const halo = new THREE.MeshBasicNodeMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
  {
    const place = attribute('place', 'vec4');
    const to = cameraPosition.sub(place.xyz);
    const across = normalize(vec2(to.z, to.x.negate()));
    const upright = vec3(across.x.mul(positionLocal.x), positionLocal.y, across.y.mul(positionLocal.x)).mul(place.w);
    halo.positionNode = place.xyz.add(upright).add(normalize(to).mul(0.45)); // a little before the lamp, so that its own hat does not cut it
    const r = uv().sub(0.5).length().mul(2);
    halo.colorNode = vec3(1, 0.68, 0.38).mul(u.posts).mul(pow(clamp(r.oneMinus(), 0, 1), 2.6)).mul(0.16).mul(varying(smoothstep(2, 9, to.length()))); // close by one stands within it, and it would only veil the eye
  }

  /** The grass round the eye (grass.js), set down in a square of `round` metres to every side. */
  const grass = (round) => {
    const m = new THREE.MeshLambertNodeMaterial({ side: THREE.DoubleSide });
    const where = attribute('plot', 'vec4');
    const root = attribute('root', 'vec3');
    const wide = round * 2;
    const off = where.xy.mul(wide).sub(cameraPosition.xz).add(round).div(wide);
    const spot = off.sub(floor(off)).mul(wide).sub(round).add(cameraPosition.xz);
    const turn = where.z.mul(6.283);
    const spin = (v) => vec2(v.x.mul(cos(turn)).sub(v.y.mul(sin(turn))), v.x.mul(sin(turn)).add(v.y.mul(cos(turn))));
    const foot = spot.add(spin(root.xy));
    const away = foot.sub(cameraPosition.xz).length();
    const grows = texture(soil.texture, onMap(foot)).level(0).b;
    const tall = where.w.mul(0.035).add(0.035).mul(smoothstep(0.5, 0.95, grows)).mul(smoothstep(round, round * 0.55, away));
    const lean = root.z.add(turn);
    const across = vec2(sin(lean).negate(), cos(lean)).mul(positionLocal.x.mul(away.mul(0.0011).add(0.0022)));
    const wind = sin(u.time.mul(1.7).add(foot.x.mul(0.8)).add(foot.y.mul(0.5))).mul(0.12);
    const over = vec2(cos(lean), sin(lean)).mul(positionLocal.z.mul(tall)).add(vec2(wind, wind.mul(0.5)).mul(positionLocal.y.mul(tall)));
    const flat = foot.add(across).add(over);
    m.positionNode = vec3(flat.x, positionLocal.y.mul(tall).add(-0.082), flat.y);
    m.normalNode = transformNormalToView(vec3(0, 1, 0));
    const high = varying(positionLocal.y);
    const own = varying(where.w.mul(0.5).add(0.78));
    // between the blades it is dark, and their tips have the light
    const leaf = lawnAt(positionWorld.xz).mul(own).mul(mix(1.05, 2.0, high));
    m.colorNode = leaf;
    const through = pow(clamp(dot(normalize(positionWorld.sub(cameraPosition)), u.sunTo), 0, 1), 3);
    const lamps = given(positionWorld.xz);
    m.emissiveNode = leaf.mul(open(float(1), LAMP.mul(u.posts).mul(lamps.z.add(lamps.w.mul(high).mul(0.1)))).add(u.sunColour.mul(through.mul(high).mul(0.35))));
    // the lens leaves out the gaps between the blades (houseLens.js): they are finer than it can see, and would only flicker
    m.outputNode = vec4(output.rgb, 0);
    return m;
  };

  const glass = new THREE.MeshBasicNodeMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide });
  {
    const look = normalize(cameraPosition.sub(positionWorld));
    const f = pow(float(1).sub(clamp(dot(normalWorldGeometry, look).abs(), 0, 1)), 5).mul(0.9).add(0.07);
    // high up there is nothing but the sky, which one has as sharp as it is; lower down stand the trees and the other walls
    const ray = reflect(look.negate(), normalWorldGeometry);
    glass.colorNode = mix(mirrored('out', float(0), normalWorldGeometry), heaven.at(vec3(ray.x, clamp(ray.y, 0, 1), ray.z).normalize()), smoothstep(0.34, 0.6, ray.y));
    glass.opacityNode = f.mul(0.78);
  }

  return {
    u,
    heaven,
    sky,
    water,
    sea,
    wood,
    woodShade,
    evening,
    frame,
    behind,
    lamp,
    halo,
    shade,
    lampLight,
    grass,
    glass,
    /** The material of a mesh: what it is made of, the place it mirrors, the part of the building whose light it has, and its project's colour. */
    of: (kind, { zone = 'out', part = null, colour = null } = {}) => {
      if (kind === 'glass' || kind === 'pond') return kind === 'glass' ? glass : water;
      const key = `${kind} ${zone} ${part} ${kind.startsWith('own') ? colour : ''}`;
      if (!made.has(key)) {
        const m = make(kind, { zone, part, colour });
        m.name = key;
        made.set(key, m);
      }
      return made.get(key);
    },
    /** From now on a place mirrors this picture of itself; `lit` is how bright that is on average. */
    see: (zone, t, lit) => {
      const p = probes[zone];
      p.texture = t;
      if (lit) p.lit.value = lit;
      p.nodes.forEach((n) => (n.value = t));
    },
    lit: (zone, v) => (probes[zone].lit.value = v),
    /** Answers when all the pictures are there. `each` is given every one that is on its way. */
    ready: (each = (p) => p) => Promise.all(waiting.map(each)),
    dispose: () => {
      [...made.values(), sky, sea, wood, woodShade, water, glass, evening, lamp, halo, frame, behind].forEach((m) => m.dispose());
      pictures.forEach((t) => (t.image?.close?.(), t.dispose()));
      lampLight.dispose();
    }
  };
}
