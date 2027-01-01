// The grass round the eye, blade by blade. Further off than a few metres nobody tells one blade from the next, and the lawn is
// a picture (houseMaterials.js). So there is only as much real grass as fits into a square round the visitor, and it goes along
// with him: a tuft that he leaves behind is set down again in front of him, always at the same places of the lawn, so that
// nothing seems to move. That is worked out on the graphics card for each tuft, from a map of where the lawn is (park.js).
import * as THREE from 'three/webgpu';

/** Half the side of the square, in metres. */
const ROUND = 12;
const BLADES = 5;

/** A number between 0 and 1 that looks drawn by lot, and is the same every time. */
const lot = (() => {
  let v = 7;
  return () => (v = (v * 16807) % 2147483647) / 2147483647;
})();

/** @param {{ stuff: object, many: number }} o  the materials, and how many thousand tufts there are */
export function createGrass({ stuff, many }) {
  const n = many * 1000;
  // one tuft: a few blades, each a triangle that leans its own way. x is across the blade, y from its foot to its tip, z how far it leans
  const at = [];
  const root = [];
  for (let b = 0; b < BLADES; b++) {
    const turn = ((b + 0.7 * lot()) / BLADES) * 2 * Math.PI;
    const from = [Math.cos(turn) * 0.035 * lot(), Math.sin(turn) * 0.035 * lot()];
    const tall = 0.65 + 0.5 * lot();
    const lean = 0.25 + 0.6 * lot();
    for (const [x, y] of [[-1, 0], [1, 0], [0, 1]]) {
      at.push(x, y * tall, y * lean);
      root.push(from[0], from[1], turn);
    }
  }
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
  g.setAttribute('root', new THREE.Float32BufferAttribute(root, 3));
  const where = new Float32Array(n * 4);
  for (let i = 0; i < n * 4; i++) where[i] = lot();
  g.setAttribute('plot', new THREE.InstancedBufferAttribute(where, 4));
  g.instanceCount = n;
  const mesh = new THREE.Mesh(g, stuff.grass(ROUND));
  mesh.frustumCulled = false;
  mesh.castShadow = false;
  mesh.receiveShadow = true;
  return mesh;
}
