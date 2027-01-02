// The car of the garage as plain numbers, for car.py: bundle this, open it in a browser, and keep what window.__car says as car.json.
// The marks that are drawn on the car (garageLivery.js) should be left out, so that only its paint is told.
//   npx esbuild render-src/house/cardump.js --bundle --outfile=car/car.js
import * as THREE from 'three/webgpu';
import { buildCar } from '../../src/components/world/garageCar.js';
const makeCanvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d', { willReadFrequently: true })]; };
const toTexture = (c, { repeat = true } = {}) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const { car } = buildCar({ makeCanvas, toTexture, font: 'Arial', lite: true });
car.updateMatrixWorld(true);
const out = []; const px = new Map();
const read = (c) => { if (!px.has(c)) px.set(c, c.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, c.width, c.height)); return px.get(c); };
car.traverse((m) => {
  if (!m.isMesh) return; const g = m.geometry; const p = g.attributes.position; const uv = g.attributes.uv; const col = g.attributes.color; const mats = Array.isArray(m.material) ? m.material : [m.material];
  const idx = g.index ? [...g.index.array] : [...Array(p.count).keys()]; const v = new THREE.Vector3(); const P = []; for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld); P.push(+v.x.toFixed(5), +v.y.toFixed(5), +v.z.toFixed(5)); }
  const flip = m.matrixWorld.determinant() < 0; const groups = g.groups.length && mats.length > 1 ? g.groups : [{ start: 0, count: idx.length, materialIndex: 0 }];
  for (const q of groups) { const mat = mats[q.materialIndex]; const T = idx.slice(q.start, q.start + q.count); const C = []; const img = mat.map?.image?.getContext ? read(mat.map.image) : null;
    for (let i = 0; i < T.length; i += 3) { let c = [mat.color.r, mat.color.g, mat.color.b]; if (col) { const k = [0, 1, 2].map((a) => [0, 1, 2].reduce((s, j) => s + col.getComponent(T[i + j], a), 0) / 3); c = c.map((x, a) => x * k[a]); }
      if (img) { const k = [0, 0, 0]; let n = 0; for (const w of [[1/3, 1/3, 1/3], [.6, .2, .2], [.2, .6, .2], [.2, .2, .6]]) { let s = 0, t = 0; for (let j = 0; j < 3; j++) { s += uv.getX(T[i + j]) * w[j]; t += uv.getY(T[i + j]) * w[j]; } s = s * mat.map.repeat.x + mat.map.offset.x; t = t * mat.map.repeat.y + mat.map.offset.y; s -= Math.floor(s); t -= Math.floor(t); const x = Math.min(img.width - 1, Math.floor(s * img.width)); const y = Math.min(img.height - 1, Math.floor((mat.map.flipY ? 1 - t : t) * img.height)); const o = (y * img.width + x) * 4; if (img.data[o + 3] < 100) continue; n++; for (let a = 0; a < 3; a++) k[a] += (img.data[o + a] / 255) ** 2.2; } if (n) c = c.map((x, a) => x * k[a] / n); }
      C.push(c.map((x) => +x.toFixed(3))); if (flip) { const a = T[i]; T[i] = T[i + 1]; T[i + 1] = a; } }
    out.push({ P, T, C, rough: mat.roughness, metal: mat.metalness, side: mat.side, transparent: mat.transparent, emissive: mat.emissive?.getHex?.(), map: !!mat.map, up: [m.parent?.parent?.type, g.type] }); }
});
window.__car = JSON.stringify(out); document.title = 'ok';
