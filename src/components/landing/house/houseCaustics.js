// The net of light on the floor of the water. Every small wave is a lens: under its crest the sun's rays run together, under its
// trough they part. So a fine net of points is laid over one square of the water (houseWaves.js), every point goes where its ray
// is bent to, and each mesh of the net gives the floor as much light as it has become smaller. Where several lie one over the other they add up,
// and that is the bright lines one sees in every pool (after Evan Wallace, "Rendering Realtime Caustics in WebGL").
import * as THREE from 'three/webgpu';
import { Fn, cross, dFdx, dFdy, min, positionGeometry, texture, varying, vec2, vec3, vec4 } from 'three/tsl';

/** How far a ray is carried off by a slope of one, as a share of the square: the larger, the sooner the lines run together. */
const BENT = 0.036;
/** The net reaches a little over the square, or there would be a seam. */
const OVER = 0.04;

/**
 * @param {THREE.Texture} waves  the water's surface
 * @returns {{ texture, tick, dispose }}  the square: how much light falls there, next to still water
 */
export function createCaustics(renderer, waves, { fine = 256, size = 512, aniso = 4 } = {}) {
  const target = new THREE.RenderTarget(size, size, { type: THREE.HalfFloatType, depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, anisotropy: aniso });
  const wide = 1 + 2 * OVER;
  const net = new THREE.PlaneGeometry(wide, wide, fine, fine).translate(0.5, 0.5, 0);
  const material = new THREE.NodeMaterial();
  material.depthTest = material.depthWrite = false;
  material.side = THREE.DoubleSide;
  material.transparent = true;
  material.blending = THREE.CustomBlending;
  material.blendEquation = THREE.AddEquation;
  material.blendSrc = material.blendDst = THREE.OneFactor;
  const from = positionGeometry.xy;
  material.vertexNode = Fn(() => {
    const to = from.add(texture(waves, from).level(0).xy.mul(BENT));
    // a picture's first line is its uppermost
    return vec4(to.x.mul(2).sub(1), to.y.mul(-2).add(1), 0.5, 1);
  })();
  const was = varying(from);
  material.fragmentNode = Fn(() => {
    const [a, b] = [dFdx(was), dFdy(was)];
    const before = cross(vec3(a, 0), vec3(b, 0)).z.abs().mul(size * size);
    return vec4(vec3(min(before, 6)), 1);
  })();
  const scene = new THREE.Scene();
  const mesh = new THREE.Mesh(net, material);
  mesh.frustumCulled = false;
  scene.add(mesh);
  const camera = new THREE.OrthographicCamera();
  const colour = new THREE.Color();
  return {
    texture: target.texture,
    tick: () => {
      const before = renderer.getRenderTarget();
      const alpha = renderer.getClearAlpha();
      renderer.getClearColor(colour);
      renderer.setClearColor(0x000000, 0);
      renderer.setRenderTarget(target);
      renderer.render(scene, camera);
      renderer.setRenderTarget(before);
      renderer.setClearColor(colour, alpha);
    },
    dispose: () => {
      target.dispose();
      material.dispose();
      net.dispose();
    }
  };
}
