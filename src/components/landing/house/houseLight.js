// The light in the building. How much of it reaches every point was worked out beforehand by following its way from surface to
// surface (a path tracer, see render-src/house/bake.py), and kept in layers: what the open sky gives, what the sun throws on
// from three of its places, and what the lamps give. A corner that little light reaches is dark in all of them: that is
// ambient occlusion. Here the layers are added up for the present time of day into one picture for every part of the
// building, which its surfaces read. So the sun can go round and set, and a frame still costs no more than one look at a picture.
import * as THREE from 'three/webgpu';
import { Fn, If, Loop, clamp, cos, sin, sqrt, mix as blend, dot, float, floor, ivec2, max, step as over, texture, textureLoad, uniform, uv, vec2, vec3, vec4 } from 'three/tsl';
import { sunAt } from '../walk/sunPath';
import TOPS from '../../../assets/house/light.json';
import SKY from '../../../assets/house/sky.json';

const FILES = import.meta.glob('../../../assets/house/light/*.webp', { query: '?url', import: 'default', eager: true });
const LAYERS = ['sky', 'sunA', 'sunB', 'sunC', 'lamps'];
/** The shares of the day at which the sun's light was worked out. */
const SUNS = [0.2, 0.5, 0.8];
/** How wide the picture of each piece is, in points (render-src/house/layout.py). */
const SIZES = { villa: 2048, gate: 256 };
const SIZE = 1024;
/** What lies in the shade is lit by the blue sky. A camera, and the eye, get used to that by about half, and so do the pictures of the sky's light. */
const CAMERA = [1.3, 1.03, 0.84];
/** Light that a lawn threw on to a white wall is green. The eye makes up for most of that, and a picture that shows it all looks wrong: this much of the colour stays. */
const KEEP = 0.62;
/** The moon, which stands over the sea at night, and lays its path on the water towards the one who comes. It is far brighter than a real one, as in a film. */
export const MOON = { to: [0.25, 0.27, -0.93], colour: [0.6, 0.75, 1], light: 0.18 };
/** Until its pictures are there a part is lit alike all over, by this much of the sky and of the lamps. */
const PLAIN = [0.3, 0.3];

/**
 * The file of a layer. A gallery lies on the one side of the way (`room.voice@R`) or, turned half round, on the other
 * (`room.voice@L`): the sky and the lamps are the same for both, and only the sun comes from another side.
 */
const fileOf = (name, layer) => {
  const [piece, side] = name.split('@');
  return layer.startsWith('sun') && side && TOPS[`${piece}-${side}-${layer}`] != null ? `${piece}-${side}-${layer}` : `${piece}-${layer}`;
};
const paler = (light) => blend(vec3(dot(light, vec3(0.2126, 0.7152, 0.0722))), light, KEEP);
const mix = (a, b, t) => a + (b - a) * t;
const mix3 = (a, b, t) => a.map((v, i) => mix(v, b[i], t));
const step = (x, a, b) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** What the photographs of the sky (houseSky.js) give in the middle, as they go over into one another. */
const ofSkies = (much, what) => [0, 1, 2].map((i) => much[0] * SKY.day[what][i] + much[1] * SKY.dusk[what][i] + much[2] * SKY.night[what][i]);
/** The colour of the shade as the sun goes down, next to that of midday: its light comes from a sky that is a little greener and less red. */
const COOLER = (() => {
  const by = SKY.dusk.gives.map((v, i) => v / SKY.day.gives[i]);
  const all = by[0] * 0.2126 + by[1] * 0.7152 + by[2] * 0.0722;
  return by.map((v) => v / all);
})();

/**
 * The light of a moment. `share` is how much of the day is over (0 the sun rises, 1 it sets), `day` 1 by day and 0 at
 * night, with the dusk between them. The way to the sun is turned into the building, whose front looks west: the sun comes up out of the sea.
 */
export function lightAt(share, day) {
  const [east, north, up] = sunAt(share);
  const high = Math.max(0, up);
  const sun = 3.1 * step(high, 0, 0.3) * day;
  const warm = 1 - step(high, 0.06, 0.5);
  const sunColour = mix3([1, 0.93, 0.83], [1, 0.6, 0.32], warm);
  const open = mix(0.42, 1.0, step(high, 0, 0.45)) * day;
  const dusk = 1 - step(high, 0.25, 0.41); // how much of the sky is that of the setting sun
  const skies = [day * (1 - dusk), day * dusk, 1 - day];
  const sky = mix3([0.082, 0.112, 0.188], mix3([1.02, 1, 0.98], COOLER.map((v) => v * 0.88), dusk).map((v) => v * open), day);
  const moon = MOON.light * (1 - step(day, 0, 0.15));
  return {
    // what throws the shadows: the sun, and once it has set the moon
    shine: moon > 0 ? { to: MOON.to, colour: MOON.colour, light: moon } : { to: [-north, Math.max(up, 0.02), -east], colour: sunColour, light: sun },
    sun,
    sunTo: [-north, Math.max(up, 0.02), -east],
    sunColour,
    skies,
    dusk: dusk * day,
    warm,
    day,
    sky,
    lamps: mix(1.65, 0.9, step(day, 0, 1)),
    posts: 1 - step(day, 0.3, 0.62), // the lamps of the park go on while it is still light enough to see them do so
    zenith: ofSkies(skies, 'top'),
    horizon: ofSkies(skies, 'low')
  };
}

/**
 * Adds the layers up. `scale` makes their sum smaller, for phones: at half the size a point is the middle of four, and not
 * more, or the light of one surface would show at the edge of the next.
 * @param {string[]} parts  the pieces of the building that stand there, a gallery's with the side it lies on
 * @returns {{ map, fetch, set, dispose }}
 */
export function createLight(renderer, { parts, scale = 1 }) {
  const nothing = new THREE.DataTexture(new Uint8Array(4), 1, 1);
  nothing.needsUpdate = true;
  const all = new Map(
    [...new Set(parts)].map((name) => {
      const size = (SIZES[name.split('@')[0]] || SIZE) * scale;
      const target = new THREE.RenderTarget(size, size, { type: THREE.HalfFloatType, depthBuffer: false, generateMipmaps: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
      const layers = LAYERS.map((layer) => ({ layer, node: texture(nothing), weight: uniform(new THREE.Vector3()), got: null, there: false }));
      const plain = uniform(new THREE.Vector3());
      const material = new THREE.NodeMaterial();
      material.depthTest = material.depthWrite = false;
      material.fragmentNode = Fn(() => {
        // the pictures hold the root of the light, which keeps its dark parts fine
        const sum = plain.toVar();
        for (const l of layers) {
          const c = l.node.sample(uv()).rgb;
          const light = c.mul(c).toVar();
          sum.addAssign((l.layer === 'lamps' ? light : paler(light)).mul(l.weight));
        }
        return vec4(sum, 1);
      })();
      return [name, { name, size, target, layers, plain, quad: new THREE.QuadMesh(material) }];
    })
  );

  const get = (part, l) => {
    l.got ??= new Promise((resolve, reject) => {
      const own = new THREE.ImageBitmapLoader();
      own.setOptions({ imageOrientation: 'flipY', premultiplyAlpha: 'none', colorSpaceConversion: 'none' });
      own.load(FILES[`../../../assets/house/light/${fileOf(part.name, l.layer)}.webp`], resolve, undefined, reject);
    }).then(
      (image) => {
        const t = new THREE.Texture(image);
        t.flipY = false;
        t.generateMipmaps = false;
        t.minFilter = THREE.LinearFilter;
        t.needsUpdate = true;
        l.node.value = t;
        l.there = true;
        return t;
      },
      () => {
        l.got = null; // lit plainly for now, and asked for again the next time
      }
    );
    return l.got;
  };

  /** Which layers a moment is made of, and how much of each. */
  const weigh = (light, share) => {
    const w = Object.fromEntries(LAYERS.map((l) => [l, [0, 0, 0]]));
    w.sky = light.sky.map((v, i) => v * CAMERA[i]);
    const at = Math.min(SUNS.length - 1.0001, Math.max(0, ((share - SUNS[0]) / (SUNS[2] - SUNS[0])) * 2));
    const i = Math.floor(at);
    const glow = light.sunColour.map((v) => v * light.sun);
    w[`sun${'ABC'[i]}`] = glow.map((v) => v * (1 - (at - i)));
    w[`sun${'ABC'[i + 1]}`] = glow.map((v) => v * (at - i));
    w.lamps = [1, 1, 1].map((v) => v * light.lamps);
    return w;
  };

  return {
    map: (part) => all.get(part).target.texture,
    /** Fetches the layers of a moment (or of every one). `each` is given every one that is on its way. Answers with what came: nothing in the place of one that did not. */
    fetch: (light, share, each = (p) => p) => {
      const w = light && weigh(light, share);
      return Promise.all([...all].flatMap(([name, part]) => part.layers.filter((l) => TOPS[fileOf(name, l.layer)] && (!w || w[l.layer].some((v) => v > 0.002))).map((l) => each(get(part, l)))));
    },
    /** Adds the layers up for a moment; what is not there yet is lit plainly. */
    set: (light, share) => {
      const w = weigh(light, share);
      const was = renderer.getRenderTarget();
      for (const part of all.values()) {
        const there = Boolean(TOPS[fileOf(part.name, 'sky')]) && part.layers.every((l) => l.there || !TOPS[fileOf(part.name, l.layer)] || w[l.layer].every((v) => v <= 0.002));
        part.plain.value.fromArray(there ? [0, 0, 0] : light.sky.map((v) => v * PLAIN[0] + light.lamps * PLAIN[1]));
        part.layers.forEach((l) => l.weight.value.fromArray(there ? w[l.layer] : [0, 0, 0]).multiplyScalar(TOPS[fileOf(part.name, l.layer)] || 0));
        renderer.setRenderTarget(part.target);
        part.quad.render(renderer);
      }
      renderer.setRenderTarget(was);
    },
    /** Takes the layers off the graphics card until they are needed again: their sum is all that is looked at. */
    rest: () => all.forEach((part) => part.layers.forEach((l) => l.there && l.node.value.dispose())),
    dispose: () => {
      for (const { target, layers, quad } of all.values()) {
        target.dispose();
        quad.material.dispose();
        layers.forEach((l) => l.got?.then((t) => (t?.image.close?.(), t?.dispose())));
      }
      nothing.dispose();
    }
  };
}

/**
 * How much of the sun reaches a point, read from the picture of depths as the sun sees it. A plain look would say yes or no
 * and leave steps at every edge. This weighs the 25 points round it, each by how near it is, with nine looks that the graphics
 * card mends by itself (Castano, "Shadow Mapping Summary"), so an edge is soft and has no grain.
 */
const evenly = (depthTexture, shadowCoord, shadow) => {
  const size = shadow.mapSize.width;
  const lit = (at) => texture(depthTexture, at).compare(shadowCoord.z);
  const p = shadowCoord.xy.mul(size).toVar();
  const base = floor(p.add(0.5)).toVar();
  const s = p.add(0.5).sub(base).toVar();
  const corner = base.sub(0.5).div(size).toVar();
  const [w0, w1, w2] = [s.mul(-3).add(4), vec2(7, 7), s.mul(3).add(1)].map((w) => w.toVar());
  const [o0, o1, o2] = [s.mul(-2).add(3).div(w0).sub(2), s.add(3).div(w1), s.div(w2).add(2)].map((o) => o.div(size).toVar());
  let sum = float(0);
  for (const [wx, ox] of [[w0, o0], [w1, o1], [w2, o2]]) for (const [wy, oy] of [[w0, o0], [w1, o1], [w2, o2]]) sum = sum.add(wx.x.mul(wy.y).mul(lit(corner.add(vec2(ox.x, oy.y)))));
  return sum.div(144);
};
export const softShadow = Fn(({ depthTexture, shadowCoord, shadow }) => evenly(depthTexture, shadowCoord, shadow));

/** How wide the sun is, as seen from here: so much wider does the edge of a shadow get with every metre to what throws it. Its bright rim of haze is counted in. */
const SUN_WIDE = 0.017;
/** How far round a point is looked for what stands before the sun, in metres, and the widest an edge gets, in points of the picture of depths. */
const AROUND = 0.16;
const WIDEST = 10;

/**
 * Shadows as the sun throws them: sharp where a thing stands on the ground, and softer the further off it is, for the sun is not a point but a disc
 * (Fernando, "Percentage-Closer Soft Shadows"). First it is looked how far off what stands in the way is, and then the edge is drawn as wide as
 * that makes it. Leaves and grass, of which many lie one over the other, keep the plain one.
 * @returns {{ filter, set: (cam: THREE.OrthographicCamera) => void }}
 */
export function sunShadow(looks) {
  const wide = uniform(new THREE.Vector2(1, 1)); // what the picture of depths covers, in metres
  const deep = uniform(1);
  // the looks lie in a spiral. They are a loop on the graphics card and not written out one by one: every material has this in it, and would take so much longer to get ready
  const spread = (i, n) => {
    const a = float(i).mul(2.39996).toVar();
    return vec2(cos(a), sin(a)).mul(sqrt(float(i).add(0.5).div(n)));
  };
  const filter = Fn(({ depthTexture, shadowCoord, shadow }, builder) => {
    if (builder.material.isMeshLambertNodeMaterial || !builder.renderer.backend.isWebGPUBackend) return evenly(depthTexture, shadowCoord, shadow);
    const size = shadow.mapSize.width;
    const z = shadowCoord.z.toVar();
    const at = shadowCoord.xy.toVar();
    const seek = vec2(AROUND).div(wide).toVar();
    const [sum, many] = [float(0).toVar(), float(0).toVar()];
    const few = Math.round(looks / 2);
    Loop(few, ({ i }) => {
      const d = textureLoad(depthTexture, ivec2(clamp(at.add(seek.mul(spread(i, few))), 0, 0.9999).mul(size))).r.toVar();
      const before = over(d, z.sub(0.0002)).toVar();
      sum.addAssign(d.mul(before));
      many.addAssign(before);
    });
    const lit = float(1).toVar();
    If(many.greaterThan(0), () => {
      const off = max(z.sub(sum.div(many)), 0).mul(deep);
      const edge = clamp(vec2(off.mul(SUN_WIDE / 2)).div(wide).mul(size), 0.8, WIDEST).div(size).toVar();
      const all = float(0).toVar();
      Loop(looks, ({ i }) => {
        all.addAssign(texture(depthTexture, at.add(edge.mul(spread(i, looks)))).compare(z));
      });
      lit.assign(all.div(looks));
    });
    return lit;
  });
  return {
    filter,
    set: (cam) => {
      wide.value.set(cam.right - cam.left, cam.top - cam.bottom);
      deep.value = cam.far - cam.near;
    }
  };
}
