// Reads the building: house.json says what there is, house.bin.gz holds the numbers of every mesh. They are kept as 16 bits
// between a mesh's own limits, each as the step from the one before it, low bytes first and then the high ones,
// because that packs best.
import * as THREE from 'three/webgpu';
import INFO from '../../../assets/house/house.json?url';
import NUMBERS from '../../../assets/house/house.bin.gz?url';

/** Unpacks a file as it comes in. Some servers send .gz files already unpacked: those begin with other bytes. */
async function unpack(res) {
  const raw = new Uint8Array(await res.arrayBuffer());
  if (raw[0] !== 0x1f || raw[1] !== 0x8b) return raw;
  return new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
}

/** One list of `n` whole numbers that begins at byte `at`, written into every `step`-th place of `into`. */
function read(bytes, at, n, into, first = 0, step = 1) {
  let v = 0;
  for (let i = 0, k = first; i < n; i++, k += step) {
    v = (v + bytes[at + i] + (bytes[at + n + i] << 8)) & 0xffff;
    into[k] = v;
  }
  return into;
}

/** Two lists of two bytes each, as up to four small numbers for every point. */
function bytesOf(bytes, [one, two], n, into) {
  const pair = new Uint16Array(n);
  [one, two].forEach((at, c) => {
    read(bytes, at, n, pair);
    for (let i = 0; i < n; i++) {
      into[i * 4 + c * 2] = pair[i] & 255;
      into[i * 4 + c * 2 + 1] = pair[i] >> 8;
    }
  });
  return into;
}

function build(m, bytes) {
  const g = new THREE.BufferGeometry();
  const spread = (parts, lo, s) => {
    const whole = new Uint16Array(m.n);
    const out = new Float32Array(m.n * parts.length);
    parts.forEach((at, c) => {
      read(bytes, at, m.n, whole);
      for (let i = 0; i < m.n; i++) out[i * parts.length + c] = lo[c] + (whole[i] / 65535) * s[c];
    });
    return new THREE.BufferAttribute(out, parts.length);
  };
  g.setAttribute('position', spread(m.p, m.lo, m.s));
  g.setAttribute('uv', spread(m.uv, m.ulo, m.us));
  const place = new Uint16Array(m.n * 2);
  m.lm.forEach((at, c) => read(bytes, at, m.n, place, c, 2));
  g.setAttribute('uv1', new THREE.BufferAttribute(place, 2, true));
  g.setAttribute('normal', new THREE.BufferAttribute(bytesOf(bytes, m.nrm, m.n, new Int8Array(m.n * 4)), 4, true));
  g.setAttribute('paint', new THREE.BufferAttribute(bytesOf(bytes, m.col, m.n, new Uint8Array(m.n * 4)), 4, true));
  const low = read(bytes, m.i[0], m.t, new Uint16Array(m.t));
  if (m.i[1] == null) g.setIndex(new THREE.BufferAttribute(low, 1));
  else {
    const high = read(bytes, m.i[1], m.t, new Uint16Array(m.t));
    g.setIndex(new THREE.BufferAttribute(Uint32Array.from(low, (v, i) => v + high[i] * 65536), 1));
  }
  g.computeBoundingSphere();
  g.computeBoundingBox();
  return g;
}

/**
 * Fetches the building.
 * @returns {{ parts: Map<string, {kind, geometry}[]>, surfaces: object, trees: object, stand: number[] }}  every piece of it round its own middle, where the live
 *   surfaces hang in them, where the trees stand, and where the desk's top is in the hall's picture of light
 */
export async function loadHouse(signal) {
  const [info, bytes] = await Promise.all([INFO, NUMBERS].map((url, i) => fetch(url, { signal }).then((res) => (res.ok ? (i ? unpack(res) : res.json()) : Promise.reject(new Error(`${url}: ${res.status}`))))));
  const parts = new Map();
  for (const m of info.meshes) {
    if (!parts.has(m.zone)) parts.set(m.zone, []);
    parts.get(m.zone).push({ kind: m.kind, geometry: build(m, bytes) });
  }
  return { parts, surfaces: info.surfaces, trees: info.trees, stand: info.stand };
}
