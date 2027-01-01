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
 * @param {number} o.shafts   in how many steps a look is followed through the sunlit air (0: none)
 * @param {THREE.DirectionalLight} o.sun
 */
export function createLens(renderer, scene, eye, { gaps: looks = 12, shafts = 0, sun } = {}) {
  const pipeline = new THREE.RenderPipeline(renderer);
  pipeline.outputColorTransform = false;
  const view = pass(scene, eye, { samples: 4 });
  const colour = view.getTextureNode('output');
  const depth = view.getTextureNode('depth');

  const gaps = ao(depth, null, eye);
  gaps.radius.value = 0.32;
  gaps.distanceExponent.value = 1.3;
  gaps.thickness.value = 1.2;
  gaps.scale.value = 1.3;
  gaps.distanceFallOff.value = 0.4;
  gaps.samples.value = looks;
  const soft = denoise(gaps.getTextureNode(), depth, null, eye);
  soft.lumaPhi.value = 10;
  soft.depthPhi.value = 2;
  soft.normalPhi.value = 3;
  soft.radius.value = 6;
  const contact = uniform(CONTACT);
  // Shafts of light: the air holds a little dust and damp, and where the sun falls through it one sees it. Every look is followed
  // in steps up to what it ends at, and at each step the sun's picture of the shadows tells whether that bit of air is lit.
  const ray = shafts ? godrays(depth, eye, sun) : null;
  const inAir = uniform(new THREE.Color(0, 0, 0));
  const sunny = new THREE.Color();
  if (ray) {
    ray.raymarchSteps.value = shafts;
    ray.density.value = 1.5;
    ray.maxDensity.value = 0.6;
    ray.distanceAttenuation.value = 0;
    ray.resolutionScale = 0.5;
  }
  const dust = ray ? bilateralBlur(ray.getTextureNode(), null, 4, 0.1).r.mul(inAir) : 0;
  const lit = convertToTexture(vec4(colour.rgb.mul(mix(1, soft.r, contact)).add(dust), 1));
  const plain = convertToTexture(vec4(colour.rgb, 1));

  const uTime = uniform(0);
  const uScreen = uniform(new THREE.Vector2(1, 1));
  const photo = (from) => {
    const glow = bloom(from, 0.5, 0, 2.2);
    [1, 0.6 / 0.8, 0.25 / 0.6, 0.08 / 0.4, 0].forEach((k, i) => glow.bloomTintColors[i].setScalar(k));
    const display = convertToTexture(renderOutput(from.add(glow)));
    const node = Fn(() => {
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
    return { glow, node };
  };
  const [full, less] = [photo(lit), photo(plain)];
  pipeline.outputNode = full.node;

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
    render: () => pipeline.render(),
    size: (w, h, ratio) => {
      uScreen.value.set(w, h);
      full.glow.setResolutionScale(0.25 / ratio);
      less.glow.setResolutionScale(0.25 / ratio);
      gaps.resolutionScale = Math.min(1, 0.5 / ratio);
    },
    tick: (t) => (uTime.value = t),
    /** What colour the sun is, and how strong. */
    sunlit: (colour, strength) => sunny.copy(colour).multiplyScalar(strength),
    /** How far one is under a roof, and how high up: indoors the shafts stand out from the dark, under the trees they are a faint haze, and from above they would only veil the picture. */
    air: (under, height) => inAir.value.copy(sunny).multiplyScalar(THREE.MathUtils.lerp(0.02 * (1 - THREE.MathUtils.smoothstep(height, 3, 12)), 0.3, under)),
    /** Without contact shadows, for a graphics card that has enough to do. */
    plain: () => {
      pipeline.outputNode = less.node;
      pipeline.needsUpdate = true;
    },
    dispose: () => pipeline.dispose()
  };
}
