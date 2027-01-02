// What is written in the building (signTexts.js), on the walls of the live one.
import * as THREE from 'three/webgpu';
import { texture, uniform, vec4 } from 'three/tsl';
import { intoBay } from './plan';
import { signTexts } from './signTexts';

export function createSigns({ lang: first = 'ko' } = {}) {
  let lang = first;
  const ink = uniform(1);
  const paper = uniform(1);
  const { pieces, ready } = signTexts();
  const all = pieces.map((s) => {
    const picture = new THREE.CanvasTexture(s.canvas);
    picture.colorSpace = THREE.SRGBColorSpace;
    picture.anisotropy = 8;
    const geometry = new THREE.PlaneGeometry(s.w, s.h).rotateY(s.turn + (s.bay?.turned ? Math.PI : 0)).translate(...(s.bay ? intoBay(s.bay, s.at) : s.at));
    const m = new THREE.MeshBasicNodeMaterial({ transparent: !s.paper, depthWrite: s.paper, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    const p = texture(picture);
    m.colorNode = vec4(p.rgb.mul(s.paper ? paper : ink), 1);
    if (!s.paper) m.opacityNode = p.a;
    const write = () => {
      s.write(lang);
      picture.needsUpdate = true;
    };
    return { picture, geometry, mesh: new THREE.Mesh(geometry, m), write };
  });
  const writeAll = () => all.forEach((s) => s.write());

  return {
    meshes: all.map((s) => s.mesh),
    /** Writes everything, once the letters have come (but it does not wait for them long) and the portrait is there. */
    ready: ready.then(writeAll),
    write: (next) => {
      lang = next;
      writeAll();
    },
    /** How much light falls on them by day (1) and at night (0). */
    light: (day) => {
      ink.value = 0.5 + 0.1 * day;
      paper.value = 0.34 + 0.04 * day;
    },
    dispose: () =>
      all.forEach((s) => {
        s.picture.dispose();
        s.geometry.dispose();
        s.mesh.material.dispose();
      })
  };
}
