// What a camera and its film do to the picture, on a computer. First what the building's own pictures of light are too coarse or too
// slow for: the dark of small gaps, and the light that a patch of sun throws on to what is beside it. Then the air: shafts
// of light, and the haze of the distance. Then the camera that moves (motion blur), the glow round a lamp, and the blacks,
// colours and grain of a film. It follows the garage's lens (world/garageGpu.js) but for the blur of depth, as here one looks at a building and not at a thing.
import * as THREE from 'three/webgpu';
import { Fn, If, Loop, clamp, convertToTexture, dot, exp, float, floor, fract, getScreenPosition, getViewPosition, interleavedGradientNoise, length, max, min, mix, normalize, pass, pow, renderOutput, screenCoordinate, screenUV, sin, smoothstep, uniform, vec2, vec3, vec4 } from 'three/tsl';
import { ao } from 'three/addons/tsl/display/GTAONode.js';
import { ssgi } from 'three/addons/tsl/display/SSGINode.js';
import { godrays } from 'three/addons/tsl/display/GodraysNode.js';
import { bilateralBlur } from 'three/addons/tsl/display/BilateralBlurNode.js';
import { bloom } from 'three/addons/tsl/display/BloomNode.js';
import { denoise } from 'three/addons/tsl/display/DenoiseNode.js';
import { fxaa } from 'three/addons/tsl/display/FXAANode.js';

const LUMA = vec3(0.2126, 0.7152, 0.0722);
/** How much of a contact shadow is seen. */
const CONTACT = 0.8;
/** How long the shutter is open, in seconds: what moves past in that time is smeared. And the most that may be, as a share of the picture. */
const SHUTTER = 0.013;
const SMEAR = 0.045;
/** Between two pictures nobody goes further than this, in metres: it is a cut, and a cut is not smeared. */
const CUT = 2.5;
/** What the film does with the dark and the bright parts at midday, as the sun goes down, and at night: [the tint of the dark, the tint of the bright, how strong the colours are]. */
const FILM = [
  [[0.985, 1, 1.02], [1.015, 1.003, 0.975], 1.0],
  [[0.94, 0.995, 1.07], [1.035, 1.0, 0.945], 1.03],
  [[0.93, 0.985, 1.1], [1.04, 1.0, 0.93], 0.95]
];

/**
 * @param {object} o
 * @param {number} o.gaps     how many looks round a point the contact shadows take (0: none)
 * @param {number} o.bounce   in how many directions the light is followed that the sunny patches throw on (0: not at all)
 * @param {number} o.shafts   in how many steps a look is followed through the sunlit air (0: none)
 * @param {number} o.smear    how many looks along its way a point takes that moves past (0: none)
 * @param {number} o.glow     whether lamps have a glow round them (0: no)
 * @param {THREE.DirectionalLight} o.sun
 * @param {object} o.stuff    the sky and the light of the moment (houseMaterials.js)
 */
export function createLens(renderer, scene, eye, { gaps: looks = 12, bounce = 0, shafts = 0, smear = 0, glow: glows = 1, sun, stuff } = {}) {
  const pipeline = new THREE.RenderPipeline(renderer);
  pipeline.outputColorTransform = false;
  const made = []; // what holds pictures of its own, to be given back with the lens
  const keep = (node) => {
    made.push(node);
    return node;
  };
  const paint = (node) => keep(convertToTexture(node));
  const view = keep(pass(scene, eye, { samples: 4 }));
  const colour = view.getTextureNode('output');
  const depth = view.getTextureNode('depth');
  const unproject = uniform(eye.projectionMatrixInverse);
  const intoWorld = uniform(new THREE.Matrix4());
  /** Where a point of the picture lies, as the camera sees it, and which way one looks at it. */
  const placeOf = (at) => getViewPosition(at, depth.sample(at).r, unproject);

  // ------------------------------------------------------------------ the dark of small gaps
  const gaps = keep(ao(depth, null, eye));
  gaps.radius.value = 0.34;
  gaps.distanceExponent.value = 1.3;
  gaps.thickness.value = 1.2;
  gaps.scale.value = 1.35;
  gaps.distanceFallOff.value = 0.4;
  gaps.samples.value = looks;
  const soft = denoise(gaps.getTextureNode(), depth, null, eye);
  soft.lumaPhi.value = 10;
  soft.depthPhi.value = 2;
  soft.normalPhi.value = 3;
  soft.radius.value = 6;
  const contact = uniform(CONTACT);
  const bright = uniform(1); // how bright something in the sun is at this moment
  /**
   * A gap takes away the light that comes from all sides, and not the sun's own, which has shadows of its own. And in a gap between two
   * white walls more light goes to and fro than between two dark ones (Jimenez, "Practical Realtime Strategies for Accurate Indirect Occlusion").
   */
  const shaded = (col) => {
    if (!looks) return col;
    const lum = dot(col, LUMA);
    const a = clamp(lum.div(bright.mul(0.7)), 0.05, 0.85);
    const v = soft.r;
    const often = v.mul(v.mul(a.mul(2.0404).sub(0.3324)).add(a.mul(-4.7951).add(0.6417))).add(a.mul(2.7552).add(0.6903)).mul(v);
    const inSun = smoothstep(bright.mul(0.55), bright.mul(1.3), lum).mul(0.65);
    return col.mul(mix(1, max(v, often), contact.mul(inSun.oneMinus())));
  };

  // ------------------------------------------------------------------ light that is thrown on
  // The pictures of light hold what goes from wall to wall through the whole day, a few centimetres to a point. What they cannot hold is
  // the edge of a patch of sun as it is now, and all that stands in the park. So the brightest of the picture is followed once more from there
  // on to what lies beside it (Therrien et al., "Screen Space Indirect Lighting with Visibility Bitmask").
  const give = uniform(1);
  const inRoom = uniform(1); // by day a room is dim next to what the sun falls on, and the eye opens up to it
  const from = uniform(0.3); // how bright something has to be, next to what lies in the sun, to throw light on
  const thrown = (() => {
    if (!bounce) return null;
    const source = paint(vec4(min(max(colour.rgb.sub(bright.mul(from)), 0), bright.mul(3)), 1));
    const node = keep(ssgi(source, depth, null, eye));
    node.useTemporalFiltering = false;
    node.useScreenSpaceSampling.value = false;
    node.sliceCount.value = bounce;
    node.stepCount.value = 8;
    node.radius.value = 3.4;
    node.thickness.value = 0.7;
    node.expFactor.value = 1.6;
    node.giIntensity.value = 5;
    node.resolutionScale = 0.5;
    const calm = denoise(node.getGINode(), depth, null, eye);
    calm.lumaPhi.value = 30;
    calm.depthPhi.value = 2;
    calm.normalPhi.value = 3;
    calm.radius.value = 9;
    return { node, light: calm.rgb.mul(give).mul(inRoom) };
  })();
  const passedOn = (col) => {
    if (!thrown) return col;
    // what a surface gives back of it is of its own colour, and next to nothing where it is black
    const lum = dot(col, LUMA).toVar();
    const own = col.div(max(lum, 1e-4)).min(3).mul(0.5).mul(clamp(lum.div(bright.mul(0.3)), 0, 1).sqrt());
    return col.add(thrown.light.mul(own));
  };

  // ------------------------------------------------------------------ the air
  // Shafts of light: the air holds a little dust and damp, and where the sun falls through it one sees it. Every look is followed
  // in steps up to what it ends at, and at each step the sun's picture of the shadows tells whether that bit of air is lit.
  const ray = shafts ? keep(godrays(depth, eye, sun)) : null;
  const inAir = uniform(new THREE.Color(0, 0, 0));
  const sunny = new THREE.Color();
  const indoors = uniform(0);
  if (ray) {
    ray.raymarchSteps.value = shafts;
    ray.density.value = 1.5;
    ray.maxDensity.value = 0.34;
    ray.distanceAttenuation.value = 0;
    ray.resolutionScale = 0.75;
  }
  const lit = ray ? keep(bilateralBlur(ray.getTextureNode(), null, 4, 0.1)).r : null;
  const haze = uniform(0); // how much of the far distance the air takes
  const airy = (col) => {
    const at = placeOf(screenUV).toVar();
    const way = normalize(intoWorld.mul(vec4(at, 0)).xyz).toVar();
    // what is far off lies behind the colour of the sky beside it
    const far = length(at).toVar();
    const veil = exp(max(far.sub(60), 0).mul(haze).negate()).oneMinus().mul(smoothstep(2200, 1300, far)).mul(smoothstep(0.35, 0.02, way.y));
    const out = mix(col, stuff.heaven.at(normalize(vec3(way.x, max(way.y, 0.03), way.z)), float(5)).mul(0.7), veil).toVar();
    // dust throws most of the light on: one sees it best against the sun (Henyey & Greenstein)
    if (lit) {
      const g = 0.62;
      const phase = float(1 - g * g).div(pow(float(1 + g * g).sub(dot(way, stuff.u.sunTo).mul(2 * g)), 1.5)).mul(0.62).add(0.12);
      // from indoors only the air of the room counts: the open air behind a window would lie over the view like milk
      const inside = smoothstep(11, 24, far).mul(indoors).oneMinus();
      out.addAssign(lit.mul(inAir).mul(min(phase, 2.4)).mul(inside));
    }
    return out;
  };

  const whole = paint(Fn(() => vec4(airy(passedOn(shaded(colour.rgb))), 1))());
  const plain = paint(vec4(colour.rgb, 1));

  // ------------------------------------------------------------------ the camera moves while the shutter is open
  const back = uniform(new THREE.Matrix4()); // from what the camera sees now to where that was on the last picture
  const open = uniform(0); // how much of the way since then the shutter was open for
  const moved = (from) => {
    if (!smear) return from;
    return paint(
      Fn(() => {
        const at = screenUV.toVar();
        const way = at.sub(getScreenPosition(placeOf(at), back)).mul(open).toVar();
        const long = length(way).toVar();
        way.mulAssign(min(float(SMEAR).div(max(long, 1e-5)), 1));
        const sum = from.sample(at).rgb.toVar();
        If(long.greaterThan(0.0007), () => {
          const first = interleavedGradientNoise(screenCoordinate).sub(0.5);
          Loop({ start: 1, end: smear, type: 'int', condition: '<' }, ({ i }) => {
            sum.addAssign(from.sample(clamp(at.add(way.mul(float(i).add(first).div(smear).sub(0.5))), 0.001, 0.999)).rgb);
          });
          sum.divAssign(smear);
        });
        return vec4(sum, 1);
      })()
    );
  };

  // ------------------------------------------------------------------ the film
  const uTime = uniform(0);
  const uScreen = uniform(new THREE.Vector2(1, 1));
  const film = { dark: uniform(new THREE.Vector3(1, 1, 1)), light: uniform(new THREE.Vector3(1, 1, 1)), strong: uniform(1.1) };
  const photo = (from) => {
    const sharp = moved(from);
    const glow = glows ? keep(bloom(sharp, 0.5, 0, 2.2)) : null;
    if (glow) [1, 0.6 / 0.8, 0.25 / 0.6, 0.08 / 0.4, 0].forEach((k, i) => glow.bloomTintColors[i].set(k, k * (1 - 0.05 * i), k * (1 - 0.12 * i))); // in a film the light goes on round a lamp, and the red of it furthest
    // the edge of a beam before the bright sky stays a row of steps however finely it is drawn, as the sky outshines the beam in every mixed point: so it is smoothed once more as it is seen
    const display = paint(fxaa(paint(renderOutput(glow ? sharp.add(glow) : sharp))));
    const node = Fn(() => {
      const d = screenUV.sub(0.5);
      // towards the corners a lens bends red and blue a little differently
      const aside = d.mul(dot(d, d)).mul(0.0042);
      const col = vec3(display.sample(screenUV.add(aside)).r, display.sample(screenUV).g, display.sample(screenUV.sub(aside)).b).toVar();
      // blacks that are black, a firmer middle and a little more colour
      col.assign(max(col.sub(0.014), 0).div(0.986));
      col.assign(mix(col, col.mul(col).mul(col.mul(-2).add(3)), 0.5));
      const lum = dot(col, LUMA).toVar();
      col.assign(mix(vec3(lum), col, film.strong));
      // the dark parts go towards the one colour and the bright ones towards the other
      col.mulAssign(mix(film.dark, film.light, smoothstep(0.08, 0.72, lum)));
      col.mulAssign(float(1).sub(smoothstep(0.4, 0.95, length(d.mul(vec2(1, 0.8)))).mul(0.22)));
      const grain = fract(sin(dot(floor(screenUV.mul(uScreen)).add(fract(uTime.mul(7.31)).mul(113)), vec2(12.9898, 78.233))).mul(43758.5453)).sub(0.5);
      col.addAssign(grain.mul(mix(0.016, 0.005, smoothstep(0.05, 0.7, lum))));
      return vec4(clamp(col, 0, 1), 1);
    })();
    return { glow, node };
  };
  const [full, less] = [photo(whole), photo(plain)];
  pipeline.outputNode = full.node;

  let dusk = 0;
  const was = { matrix: new THREE.Matrix4(), at: new THREE.Vector3(), time: 0, there: false };
  const now = new THREE.Matrix4();
  return {
    /** Has the graphics card put together what it needs for the whole scene, before the first picture. */
    compile: (onProgress) => {
      // the pass asks the renderer for it with its own settings, but has no word on how far that is
      renderer.compileAsync = (what, from) => {
        delete renderer.compileAsync;
        return renderer.compileAsync(what, from, null, onProgress);
      };
      return view.compileAsync(renderer);
    },
    render: () => {
      eye.updateMatrixWorld();
      intoWorld.value.copy(eye.matrixWorld);
      now.multiplyMatrices(eye.projectionMatrix, eye.matrixWorldInverse);
      const past = (performance.now() - was.time) / 1000;
      const cut = !was.there || past > 0.2 || was.at.distanceTo(eye.position) > CUT;
      open.value = cut ? 0 : Math.min(1.6, SHUTTER / Math.max(past, 0.004));
      back.value.multiplyMatrices(cut ? now : was.matrix, eye.matrixWorld);
      pipeline.render();
      was.matrix.copy(now);
      was.at.copy(eye.position);
      Object.assign(was, { time: performance.now(), there: true });
    },
    /** What comes next is another picture, and not the same one a moment later. */
    cut: () => (was.there = false),
    size: (w, h, ratio) => {
      uScreen.value.set(w, h);
      full.glow?.setResolutionScale(0.25 / ratio);
      less.glow?.setResolutionScale(0.25 / ratio);
      gaps.resolutionScale = Math.min(1, 0.5 / ratio);
      if (thrown) thrown.node.resolutionScale = Math.min(1, 0.5 / ratio);
      if (ray) ray.resolutionScale = Math.min(1, 0.75 / ratio);
    },
    tick: (t) => (uTime.value = t),
    /** The light of a moment (houseLight.js, lightAt): what colour the sun or the moon is, how strong, and what film is in the camera. */
    set: (l) => {
      sunny.setRGB(...l.shine.colour).multiplyScalar(l.shine.light);
      bright.value = Math.max(0.25, l.shine.light * 0.9);
      haze.value = 0.0003 + 0.0004 * l.skies[1] + 0.0004 * l.skies[2];
      const of = (k, i) => l.skies.reduce((sum, much, n) => sum + much * (i == null ? FILM[n][k] : FILM[n][k][i]), 0);
      film.dark.value.set(of(0, 0), of(0, 1), of(0, 2));
      film.light.value.set(of(1, 0), of(1, 1), of(1, 2));
      film.strong.value = of(2);
      dusk = l.dusk;
    },
    /** How far one is under a roof, and how high up: indoors the shafts stand out from the dark, under the trees they are a faint haze, stronger when the sun is low, and from above they would only veil the picture. */
    air: (under, height) => {
      indoors.value = under;
      from.value = THREE.MathUtils.lerp(0.2, 0.03, under); // in a room the sun falls on a dark floor, and that is what lights the wall beside it
      inRoom.value = 1 + 3.2 * under * THREE.MathUtils.smoothstep(bright.value, 0.4, 2);
      inAir.value.copy(sunny).multiplyScalar(THREE.MathUtils.lerp((0.016 + 0.05 * dusk) * (1 - THREE.MathUtils.smoothstep(height, 3, 12)), 0.36, under));
    },
    /** Without what is laid over the picture, for a graphics card that has enough to do. */
    plain: () => {
      pipeline.outputNode = less.node;
      pipeline.needsUpdate = true;
    },
    /** For looking at one of them at a time. */
    parts: { contact, give, haze, inAir, film, glow: full.glow },
    dispose: () => {
      made.forEach((node) => node.dispose?.());
      pipeline.dispose();
    }
  };
}
