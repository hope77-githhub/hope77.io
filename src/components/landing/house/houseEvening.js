// The upper rooms of the villa are only panes of dark glass. When the sun has set, somebody is at home behind a few of them: a warm
// light through a curtain, each window a little different. By day nothing of this is drawn.
import * as THREE from 'three/webgpu';
import { VILLA } from './plan';

/** How far behind the wall's face the panes lie (render-src/house/museum.py, window). */
const DEEP = 0.115;
const WIDE = 1.16;
/** [the middle, the foot, how high, how bright], on the side of the drive and on that of the park. */
const LIT = {
  drive: [[-6.3, 4.25, 1.75, 0.9], [-3.1, 4.25, 1.75, 0.35], [0, 3.72, 2.33, 1], [3.1, 4.25, 1.75, 0.8], [9.3, 4.25, 1.75, 0.5], [-6.3, 0.75, 2, 0.7], [6.3, 0.75, 2, 1]],
  park: [[-9.3, 4.25, 1.75, 0.5], [-3.1, 4.25, 1.75, 1], [0, 4.25, 1.75, 0.6], [6.3, 4.25, 1.75, 0.9]]
};

/** @param {{ stuff: object }} o  the materials */
export function createEvening({ stuff }) {
  const [at, uv, bright, index] = [[], [], [], []];
  for (const [side, windows] of Object.entries(LIT)) {
    const s = side === 'drive' ? 1 : -1;
    for (const [x, foot, high, how] of windows) {
      const n = at.length / 3;
      for (const [u, v] of [[0, 0], [1, 0], [1, 1], [0, 1]]) {
        at.push(x + s * (u - 0.5) * WIDE, foot + v * high, s * (VILLA.z - DEEP));
        uv.push(u, v);
        bright.push(how);
      }
      index.push(n, n + 1, n + 2, n, n + 2, n + 3);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('bright', new THREE.Float32BufferAttribute(bright, 1));
  g.setIndex(index);
  const mesh = new THREE.Mesh(g, stuff.evening);
  mesh.visible = false;
  return { mesh, set: (day) => (mesh.visible = day < 0.9), dispose: () => g.dispose() };
}
