// What a camera and its film do to the picture, on a computer. Contact shadows: the dark of corners is in the building's
// own light already, and here the small gaps are added that its pictures are too coarse for, such as a stool on the floor
// or a book beside a book. Then the glow round a lamp, and the blacks, colours and grain of a photograph. It follows
// the garage's lens (world/garageGpu.js) but for the blur, as here one looks at a building and not at a thing.
import * as THREE from 'three/webgpu';
import { Fn, clamp, convertToTexture, dot, float, floor, fract, length, max, mix, pass, renderOutput, screenUV, sin, smoothstep, uniform, vec2, vec3, vec4 } from 'three/tsl';
import { ao } from 'three/addons/tsl/display/GTAONode.js';
import { godrays } from 'three/addons/tsl/display/GodraysNode.js';
import { bilateralBlur } from 'three/addons/tsl/display/BilateralBlurNode.js';
import { bloom } from 'three/addons/tsl/display/BloomNode.js';
import { denoise } from 'three/addons/tsl/display/DenoiseNode.js';

const LUMA = vec3(0.2126, 0.7152, 0.0722);
/** How much of a contact shadow is seen. */
const CONTACT = 0.62;

/**
 * @param {object} o
 * @param {number} o.gaps     how many looks round a point the contact shadows take (0: none)
 * @param {boolean} o.glow    the glow round lamps
 * @param {number} o.shafts   in how many steps a look is followed through the sunlit air (0: none)
 * @param {THREE.DirectionalLight} o.sun
 */
export function createLens(renderer, scene, eye, { sun, ...first }) {
  const pipeline = new THREE.RenderPipeline(renderer);
  pipeline.outputColorTransform = false;
  const view = pass(scene, eye, { samples: 4 });
  const colour = view.getTextureNode('output');
  const depth = view.getTextureNode('depth');
  let ratio = 1;

  // ------------------------------------------------------------------ the effects, each worked out once it is asked for
  const made = {};
  const once = (name, make) => (made[name] ??= make());
  const contact = () =>
    once('contact', () => {
      const gaps = ao(depth, null, eye);
      gaps.radius.value = 0.32;
      gaps.distanceExponent.value = 1.3;
      gaps.thickness.value = 1.2;
      gaps.scale.value = 1.3;
      gaps.distanceFallOff.value = 0.4;
      gaps.resolutionScale = Math.min(1, 0.5 / ratio);
      const soft = denoise(gaps.getTextureNode(), depth, null, eye);
      soft.lumaPhi.value = 10;
      soft.depthPhi.value = 2;
      soft.normalPhi.value = 3;
      soft.radius.value = 6;
      return { gaps, soft };
    });
  // Shafts of light: the air holds a little dust and damp, and where the sun falls through it one sees it. Every look is followed
  // in steps up to what it ends at, and at each step the sun's picture of the shadows tells whether that bit of air is lit.
  const inAir = uniform(new THREE.Color(0, 0, 0));
  const indoors = uniform(0);
  const sunny = new THREE.Color();
  const dust = () =>
    once('dust', () => {
      const ray = godrays(depth, eye, sun);
      ray.density.value = 1.5;
      ray.maxDensity.value = 0.26;
      ray.distanceAttenuation.value = 0;
      ray.resolutionScale = Math.min(1, 0.75 / ratio);
      // from indoors only the air of the room counts: the open air behind a window would lie over the view like milk
      const far = smoothstep(11, 24, view.getViewZNode().negate());
      return { ray, seen: bilateralBlur(ray.getTextureNode(), null, 4, 0.1).r.mul(inAir).mul(far.mul(indoors).oneMinus()) };
    });

  const uTime = uniform(0);
  const uScreen = uniform(new THREE.Vector2(1, 1));
  const glows = [];
  /** The finished picture with these effects. What is not in it is not worked out either. */
  const photo = (gaps, glow, shafts) =>
    once(`photo ${Boolean(gaps)} ${glow} ${Boolean(shafts)}`, () => {
      let rgb = colour.rgb;
      if (gaps) rgb = rgb.mul(mix(1, contact().soft.r, CONTACT));
      if (shafts) rgb = rgb.add(dust().seen);
      const from = convertToTexture(vec4(rgb, 1));
      let bright = from;
      if (glow) {
        const halo = bloom(from, 0.5, 0, 2.2);
        [1, 0.6 / 0.8, 0.25 / 0.6, 0.08 / 0.4, 0].forEach((k, i) => halo.bloomTintColors[i].setScalar(k));
        halo.setResolutionScale(0.25 / ratio);
        glows.push(halo);
        bright = from.add(halo);
      }
      const display = convertToTexture(renderOutput(bright));
      return Fn(() => {
        const d = screenUV.sub(0.5);
        const col = display.sample(screenUV).rgb.toVar();
        // blacks that are black, a firmer middle and a little more colour
        col.assign(max(col.sub(0.014), 0).div(0.986));
        col.assign(mix(col, col.mul(col).mul(col.mul(-2).add(3)), 0.52));
        col.assign(mix(vec3(dot(col, LUMA)), col, 1.14));
        col.mulAssign(float(1).sub(smoothstep(0.4, 0.95, length(d.mul(vec2(1, 0.8)))).mul(0.2)));
        const grain = fract(sin(dot(floor(screenUV.mul(uScreen)).add(fract(uTime.mul(7.31)).mul(113)), vec2(12.9898, 78.233))).mul(43758.5453)).sub(0.5);
        col.addAssign(grain.mul(mix(0.016, 0.005, smoothstep(0.05, 0.7, dot(col, LUMA)))));
        return vec4(clamp(col, 0, 1), 1);
      })();
    });
  const set = ({ gaps = 0, glow = false, shafts = 0 }) => {
    pipeline.outputNode = photo(gaps, glow, shafts);
    if (gaps) contact().gaps.samples.value = gaps;
    if (shafts) dust().ray.raymarchSteps.value = shafts;
    pipeline.needsUpdate = true;
  };
  set(first);

  return {
    /** Other effects from now on: { gaps, glow, shafts }. */
    set,
    render: () => pipeline.render(),
    size: (w, h, r) => {
      ratio = r;
      uScreen.value.set(w, h);
      glows.forEach((g) => g.setResolutionScale(0.25 / ratio));
      if (made.contact) made.contact.gaps.resolutionScale = Math.min(1, 0.5 / ratio);
      if (made.dust) made.dust.ray.resolutionScale = Math.min(1, 0.75 / ratio);
    },
    tick: (t) => (uTime.value = t),
    /** What colour the sun is, and how strong. */
    sunlit: (colour, strength) => sunny.copy(colour).multiplyScalar(strength),
    /** How far one is under a roof, and how high up: indoors the shafts stand out from the dark, under the trees they are a faint haze, and from above they would only veil the picture. */
    air: (under, height) => {
      indoors.value = under;
      inAir.value.copy(sunny).multiplyScalar(THREE.MathUtils.lerp(0.03 * (1 - THREE.MathUtils.smoothstep(height, 3, 12)), 0.6, under));
    },
    dispose: () => pipeline.dispose()
  };
}
