// The football on the home page: 32 panels, stitched, pebbled and a little used.
//
// The panels are worked out in the shader from the 32 face directions of a truncated icosahedron, so the
// seams stay sharp however close the camera is, and the ball needs no texture but its small print.
import * as THREE from 'three/webgpu';
import {
  Fn,
  If,
  Loop,
  abs,
  clamp,
  cross,
  dot,
  exp,
  float,
  floor,
  fract,
  length,
  max,
  mix,
  normalize,
  positionLocal,
  sin,
  smoothstep,
  texture,
  transformNormalToView,
  uniformArray,
  vec2,
  vec3,
  vec4
} from 'three/tsl';

/** Radius of a size 5 ball, in metres. */
export const BALL_R = 0.11;

// A panel's plane stands this much further from the middle for the pentagons than for the hexagons
const PENT_DISTANCE = 1.02654;

/** Directions of the 12 pentagons and 20 hexagons, each divided by its plane's distance (w = 1 for a pentagon). */
function panels() {
  const phi = (1 + Math.sqrt(5)) / 2;
  const pents = [];
  for (const a of [-1, 1]) {
    for (const b of [-phi, phi]) {
      pents.push(new THREE.Vector3(0, a, b), new THREE.Vector3(a, b, 0), new THREE.Vector3(b, 0, a));
    }
  }
  pents.forEach((v) => v.normalize());
  // a hexagon sits between every three pentagons that are next to each other
  const hexes = [];
  const near = (a, b) => a.dot(b) > 0.4;
  for (let i = 0; i < 12; i++) {
    for (let j = i + 1; j < 12; j++) {
      for (let k = j + 1; k < 12; k++) {
        if (near(pents[i], pents[j]) && near(pents[j], pents[k]) && near(pents[i], pents[k])) {
          hexes.push(new THREE.Vector3().add(pents[i]).add(pents[j]).add(pents[k]).normalize());
        }
      }
    }
  }
  return {
    hexes,
    list: [
      ...pents.map((v) => new THREE.Vector4(v.x, v.y, v.z, 0).divideScalar(PENT_DISTANCE).setW(1)),
      ...hexes.map((v) => new THREE.Vector4(v.x, v.y, v.z, 0))
    ]
  };
}

const hash = Fn(([q]) => {
  const p = fract(q.mul(0.3183099).add(0.1)).mul(17.0).toVar();
  return fract(p.x.mul(p.y).mul(p.z).mul(p.x.add(p.y).add(p.z)));
});
const noise = Fn(([x]) => {
  const i = floor(x).toVar();
  const f0 = fract(x);
  const f = f0.mul(f0).mul(f0.mul(-2.0).add(3.0)).toVar();
  const n = (dx, dy, dz) => hash(i.add(vec3(dx, dy, dz)));
  return mix(
    mix(mix(n(0, 0, 0), n(1, 0, 0), f.x), mix(n(0, 1, 0), n(1, 1, 0), f.x), f.y),
    mix(mix(n(0, 0, 1), n(1, 0, 1), f.x), mix(n(0, 1, 1), n(1, 1, 1), f.x), f.y),
    f.z
  );
});

/**
 * @param {{ makeCanvas: Function, toTexture: Function, font: string, lite?: boolean }} ctx
 * @returns {{ mesh: THREE.Mesh, material: THREE.Material, repaint: () => void }}
 */
export function buildBall({ makeCanvas, toTexture, font, lite = false }) {
  const { list, hexes } = panels();
  const faces = uniformArray(list, 'vec4');

  // the print on one white panel: the name, as a maker's mark would sit
  const [cv, g] = makeCanvas(512, 512);
  const print = () => {
    g.clearRect(0, 0, 512, 512);
    g.fillStyle = '#101a5a';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = `900 104px ${font}`;
    g.letterSpacing = '-4px';
    g.fillText('HOPE77', 256, 236);
    g.fillStyle = '#d22a33';
    g.fillRect(96, 306, 320, 12);
    g.letterSpacing = '0px';
    g.fillStyle = '#101a5a';
    g.font = `700 30px ${font}`;
    g.fillText('SIZE 5', 256, 350);
  };
  print();
  const printTex = toTexture(cv, { repeat: false });

  // the panel that faces the camera from the side the ball is first seen from
  const face = hexes.reduce((best, v) => (v.z + v.x * 0.35 + v.y * 0.1 > best.z + best.x * 0.35 + best.y * 0.1 ? v : best));
  const up = new THREE.Vector3(0, 1, 0);
  const tx = new THREE.Vector3().crossVectors(up, face).normalize();
  const ty = new THREE.Vector3().crossVectors(face, tx).normalize();

  const mat = new THREE.MeshPhysicalNodeMaterial({ roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.32 });

  /** x: angle to the nearest seam, y: 1 on a pentagon, zw spare; the seam's direction comes back in `toward`. */
  const lookUp = (p, toward, along) => {
    const b1 = float(-2).toVar();
    const b2 = float(-2).toVar();
    const v1 = vec4(0).toVar();
    const v2 = vec4(0).toVar();
    Loop(32, ({ i }) => {
      const c = faces.element(i);
      const d = dot(p, c.xyz).toVar();
      If(d.greaterThan(b1), () => {
        b2.assign(b1);
        v2.assign(v1);
        b1.assign(d);
        v1.assign(c);
      }).ElseIf(d.greaterThan(b2), () => {
        b2.assign(d);
        v2.assign(c);
      });
    });
    const diff = v1.xyz.sub(v2.xyz).toVar();
    toward.assign(normalize(diff));
    along.assign(dot(p, normalize(cross(v1.xyz, v2.xyz))));
    return vec2(b1.sub(b2).div(length(diff)), v1.w).toVar();
  };

  mat.colorNode = Fn(() => {
    const p = normalize(positionLocal).toVar();
    const toward = vec3(0).toVar();
    const along = float(0).toVar();
    const s = lookUp(p, toward, along);
    const white = vec3(0.8, 0.81, 0.8);
    const navy = vec3(0.012, 0.018, 0.075);
    const col = mix(white, navy, s.y).toVar();
    // the print
    const u = dot(p, vec3(tx.x, tx.y, tx.z));
    const v = dot(p, vec3(ty.x, ty.y, ty.z));
    const mark = texture(printTex, vec2(u.mul(1.55).add(0.5), v.mul(1.55).add(0.5)));
    const onFace = smoothstep(0.9, 0.905, dot(p, vec3(face.x, face.y, face.z)));
    col.assign(mix(col, mark.rgb, mark.a.mul(onFace).mul(float(1).sub(s.y))));
    // use: scuffs, and grass and mud rubbed in, most of it along the seams
    const big = noise(p.mul(4.2).add(3.1)).toVar();
    const fine = noise(p.mul(21.0)).toVar();
    // three sizes of it, stretched the way the ball has skidded, so no patch has a clean edge
    const grit = noise(p.mul(vec3(64, 30, 64)));
    const smear = smoothstep(0.42, 0.98, big.mul(0.6).add(fine.mul(0.28)).add(grit.mul(0.3))).toVar();
    col.assign(mix(col, col.mul(vec3(0.42, 0.44, 0.27)), smear.mul(0.5)));
    const crease = exp(s.x.mul(-46.0));
    col.assign(mix(col, col.mul(vec3(0.2, 0.19, 0.16)), clamp(crease.mul(1.15), 0, 1)));
    return col;
  })();

  mat.normalNode = Fn(() => {
    const p = normalize(positionLocal).toVar();
    const toward = vec3(0).toVar();
    const along = float(0).toVar();
    const s = lookUp(p, toward, along);
    // each panel is blown up a little: flat in its middle, rolling down into the seam
    const slope = exp(s.x.mul(-30.0)).mul(0.62).add(exp(s.x.mul(-9.0)).mul(0.1)).toVar();
    // the stitches pull the edge in at every stitch
    slope.mulAssign(sin(along.mul(190.0)).mul(0.16).add(0.92));
    const n = p.sub(toward.mul(slope)).toVar();
    if (!lite) {
      // the pebbled skin
      const q = p.mul(150.0).toVar();
      const e = 0.55;
      const n0 = noise(q);
      const g3 = vec3(noise(q.add(vec3(e, 0, 0))).sub(n0), noise(q.add(vec3(0, e, 0))).sub(n0), noise(q.add(vec3(0, 0, e))).sub(n0));
      n.subAssign(g3.mul(0.085));
    }
    return transformNormalToView(normalize(n));
  })();

  mat.roughnessNode = Fn(() => {
    const p = normalize(positionLocal);
    return clamp(noise(p.mul(9.0)).mul(0.3).add(0.3).add(max(abs(p.y).sub(0.9), 0.0)), 0.25, 0.75);
  })();

  const mesh = new THREE.Mesh(new THREE.SphereGeometry(BALL_R, lite ? 48 : 96, lite ? 32 : 64), mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return {
    mesh,
    material: mat,
    repaint: () => {
      print();
      printTex.needsUpdate = true;
    }
  };
}
