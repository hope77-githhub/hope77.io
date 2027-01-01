// The water's surface. Wind raises many waves at once, long and short, each on its own way, and a real sea is nothing but their
// sum. So here it is one too: some thirty waves, chosen the way a fresh wind would (Phillips' spectrum), each as fast as waves
// of its length are in deep water: the long ones overtake the short ones (speed = root of g / k). That is why the pattern
// never stands still and never comes back, as it would if a finished picture were pushed along.
//
// They are added up once a frame on a small square, and the sea is laid out with it as with tiles: every wave fits into the square a
// whole number of times, so the tiles join without a seam. The sea and the lake only read it (houseMaterials.js). Its smaller
// copies, which the graphics card makes, serve what lies far off; and how rough the water is there is kept beside the slopes, or
// the sun's path would grow thin with distance, and not broad.
import * as THREE from 'three/webgpu';
import { Fn, cos, dot, sin, uniform, uv, vec2, vec4 } from 'three/tsl';

/** How many metres of the sea one square is, and how many points wide. */
export const TILE = 31;
const SIZE = 256;
const G = 9.81;
/** Where the wind blows to (x, z): on to the shore, a little across; and how steep the water is in all. */
const WIND = [0.42, 0.91];
const STEEP = 0.125;

/** A number between 0 and 1 that looks drawn by lot, and is the same every time. */
const lot = (i) => {
  const v = Math.sin(i * 12.9898 + 4.137) * 43758.5453;
  return v - Math.floor(v);
};
/** The waves: how often each fits into the square along x and z, how high it is, how fast it goes, and where it begins. */
function raise(many) {
  const out = [];
  for (let i = 0; i < many; i++) {
    // from waves of sixteen metres down to half a metre, as many of each size
    const long = 15.5 * (0.52 / 15.5) ** ((i + 0.5) / many);
    const turn = Math.atan2(WIND[0], WIND[1]) + (lot(i) - 0.5) * (1.1 + 1.3 * (i / many));
    const often = TILE / long;
    const [nx, nz] = [Math.round(often * Math.sin(turn)), Math.round(often * Math.cos(turn)) || 1];
    const k = (2 * Math.PI * Math.hypot(nx, nz)) / TILE;
    // a wind of five metres a second raises none longer than about ten; short ones are all equally steep
    out.push({ nx, nz, k, steep: Math.exp(-0.5 * (0.62 / k) ** 2) * (0.75 + 0.5 * lot(i + 50)), fast: Math.sqrt(G * k), from: 2 * Math.PI * lot(i + 100) });
  }
  const sum = Math.sqrt(out.reduce((s, w) => s + w.steep ** 2 / 2, 0));
  return out.map((w) => ({ ...w, high: (w.steep * STEEP) / sum / w.k }));
}

/** @returns {{ texture, tick, dispose }}  the square: its slope (x, z), its height in metres, and how steep it is, squared */
export function createWaves(renderer, { many = 30, aniso = 4 } = {}) {
  const target = new THREE.RenderTarget(SIZE, SIZE, { type: THREE.HalfFloatType, depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, anisotropy: aniso });
  const time = uniform(0);
  const material = new THREE.NodeMaterial();
  material.depthTest = material.depthWrite = false;
  material.fragmentNode = Fn(() => {
    const at = uv().mul(2 * Math.PI).toVar();
    const slope = vec2(0, 0).toVar();
    const high = time.mul(0).toVar();
    for (const w of raise(many)) {
      const turn = dot(at, vec2(w.nx, w.nz)).sub(time.mul(w.fast)).add(w.from).toVar();
      high.addAssign(cos(turn).mul(w.high));
      const a = (-w.high * 2 * Math.PI) / TILE;
      slope.addAssign(sin(turn).mul(vec2(w.nx * a, w.nz * a)));
    }
    return vec4(slope, high, dot(slope, slope));
  })();
  const quad = new THREE.QuadMesh(material);
  return {
    texture: target.texture,
    tick: (t) => {
      time.value = t;
      const was = renderer.getRenderTarget();
      renderer.setRenderTarget(target);
      quad.render(renderer);
      renderer.setRenderTarget(was);
    },
    dispose: () => {
      target.dispose();
      material.dispose();
    }
  };
}
