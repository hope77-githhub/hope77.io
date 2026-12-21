// The racing half of the home page's stage: a start straight at night after rain. Car #77 stands on its
// grid slot, the pit building is lit behind it, and five pairs of red lights hang over the track ahead.
//
// Units are metres. The car's rear left wheel stands at the origin with its face to the camera (+z) and
// the car points to -x, so the wheel covers exactly the disc that the ball covers in the other half.
import * as THREE from 'three/webgpu';
import { Fn, exp, float, floor, fract, length, materialColor, max, mix, normalMap, positionWorld, reflector, sin, smoothstep, step, texture, uniform, uv, vec2, vec3 } from 'three/tsl';
import { mirrorFloor } from '../../world/garageGpu';
import { buildCar, AXLE_Z } from '../../world/garageCar';

/** Radius of the car's tyres. */
export const WHEEL_R = 0.36;
/** The rear wheel's outer face, from the car's middle. */
const FACE_X = 0.736 + 0.375 / 2;
/** Things along the straight repeat this often, so the launch can run for as long as it needs. */
const PERIOD = 24;
export const GANTRY_X = -21;

const rng = (seed) => {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
};

export function buildGrid({ makeCanvas, toTexture, font, lite }) {
  const rand = rng(77);
  const scene = new THREE.Scene();
  const HAZE = '#0a0f1b';
  scene.background = new THREE.Color(HAZE);
  scene.fog = new THREE.FogExp2(HAZE, 0.0125);
  const uMoved = uniform(0); // how far the ground has gone by under the car
  const uTime = uniform(0);

  const once = new THREE.Group(); // stands in one place on the straight
  const again = new THREE.Group(); // repeats every PERIOD metres
  scene.add(once, again);

  // ------------------------------------------------------------------ the car
  const built = buildCar({ makeCanvas, toTexture, font, lite });
  const { car, wheels, body } = built;
  car.rotation.y = -Math.PI / 2;
  car.position.set(-AXLE_Z, 0, -FACE_X);
  car.traverse((o) => {
    if (o.isMesh && o.castShadow === false && !o.material?.transparent) o.castShadow = true;
  });
  const carRoot = new THREE.Group();
  carRoot.add(car);
  scene.add(carRoot);

  // ------------------------------------------------------------------ the track
  const [albedoCv, ag] = makeCanvas(1024, 1024);
  const S = 1024;
  {
    ag.fillStyle = '#26282c';
    ag.fillRect(0, 0, S, S);
    // stones of every size, pressed into bitumen
    for (let i = 0; i < (lite ? 9000 : 26000); i++) {
      const x = rand() * S;
      const y = rand() * S;
      const r = 1.2 + rand() * rand() * 6.5;
      const v = 16 + rand() * 34;
      ag.fillStyle = `rgb(${v + rand() * 5} ${v + rand() * 4} ${v + rand() * 6})`;
      for (const ox of [0, x < 10 ? S : x > S - 10 ? -S : 0]) {
        for (const oy of [0, y < 10 ? S : y > S - 10 ? -S : 0]) {
          ag.beginPath();
          ag.ellipse(x + ox, y + oy, r, r * (0.6 + rand() * 0.4), rand() * 3, 0, Math.PI * 2);
          ag.fill();
        }
      }
    }
  }
  const asphalt = toTexture(albedoCv);
  // the stones' height, read back off the picture, as a normal map
  const asphaltN = (() => {
    const N = 512;
    const [cv, g] = makeCanvas(N, N, { willReadFrequently: true });
    g.drawImage(albedoCv, 0, 0, N, N);
    const img = g.getImageData(0, 0, N, N);
    const h = new Float32Array(N * N);
    for (let i = 0; i < N * N; i++) h[i] = img.data[i * 4 + 1];
    for (let y = 0; y < N; y++) {
      for (let x = 0; x < N; x++) {
        const i = y * N + x;
        const dx = h[y * N + ((x + 1) % N)] - h[y * N + ((x + N - 1) % N)];
        const dy = h[((y + 1) % N) * N + x] - h[((y + N - 1) % N) * N + x];
        const nx = -dx * 0.035;
        const ny = dy * 0.035;
        const l = 1 / Math.hypot(nx, ny, 1);
        img.data[i * 4] = (nx * l * 0.5 + 0.5) * 255;
        img.data[i * 4 + 1] = (ny * l * 0.5 + 0.5) * 255;
        img.data[i * 4 + 2] = (l * 0.5 + 0.5) * 255;
        img.data[i * 4 + 3] = 255;
      }
    }
    g.putImageData(img, 0, 0);
    return toTexture(cv, { srgb: false });
  })();

  const hash2 = Fn(([p]) => fract(sin(p.x.mul(127.1).add(p.y.mul(311.7))).mul(43758.5453)));
  const noise2 = Fn(([p]) => {
    const i = floor(p).toVar();
    const f0 = fract(p);
    const f = f0.mul(f0).mul(f0.mul(-2).add(3)).toVar();
    return mix(mix(hash2(i), hash2(i.add(vec2(1, 0))), f.x), mix(hash2(i.add(vec2(0, 1))), hash2(i.add(vec2(1, 1))), f.x), f.y);
  });
  const at = positionWorld.xz.sub(vec2(uMoved, 0));
  /** 1 where water stands. */
  const wetAt = Fn(() => smoothstep(0.46, 0.66, noise2(at.mul(vec2(0.42, 0.7))).mul(0.7).add(noise2(at.mul(2.6)).mul(0.3))));
  const CAR_Z = -FACE_X;
  const paintAt = Fn(() => {
    const q = at;
    const band = (d, half) => float(1).sub(smoothstep(half - 0.012, half + 0.012, d.abs()));
    // the grid slot: a bar ahead of the front wheels with two short sides
    const noseX = -5.0;
    const front = band(q.x.sub(noseX), 0.07).mul(step(q.y.sub(CAR_Z).abs(), 1.35));
    const sides = band(q.y.sub(CAR_Z).abs().sub(1.3), 0.06).mul(step(noseX, q.x)).mul(step(q.x, noseX + 0.95));
    // the edge of the track, and the start line under the lights
    const edge = band(q.y.sub(9.6), 0.08).add(band(q.y.sub(-4.1), 0.06));
    const start = band(q.x.sub(GANTRY_X + 4), 0.22).mul(step(q.y.sub(2.75).abs(), 6.8));
    return front.add(sides).add(edge).add(start).clamp(0, 1).mul(noise2(q.mul(9)).mul(0.35).add(0.68));
  });
  const trackMat = new THREE.MeshStandardNodeMaterial({ roughness: 0.85, metalness: 0 });
  // the stones stand out close by; under water and far off the surface is flat, or it would glitter
  trackMat.normalNode = Fn(() => {
    const near = float(1).sub(smoothstep(2, 9, length(positionWorld.xz.sub(vec2(0, 1)))));
    const s = mix(float(0.75), float(0.05), wetAt()).mul(near.mul(0.9).add(0.1));
    return normalMap(texture(asphaltN, vec2(at.x, at.y.negate()).mul(1.15)), vec2(s, s));
  })();
  trackMat.colorNode = Fn(() => {
    const near = texture(asphalt, at.mul(1.15)).rgb;
    const far = texture(asphalt, at.mul(0.11)).rgb;
    const col = mix(near, far, 0.35).toVar();
    // rubber laid down by every start before this one
    const lane = (z) => exp(at.y.sub(z).mul(at.y.sub(z)).mul(-14));
    const rubber = max(lane(CAR_Z - 0.74), lane(CAR_Z + 0.74)).mul(noise2(at.mul(vec2(0.35, 3))).mul(0.6).add(0.4));
    col.mulAssign(float(1).sub(rubber.mul(0.62)));
    col.assign(mix(col, vec3(0.62, 0.63, 0.65), paintAt().mul(0.85)));
    // water darkens it
    col.mulAssign(mix(0.62, 0.26, wetAt()));
    return col;
  })();
  trackMat.roughnessNode = mix(float(0.78), float(0.1), wetAt());
  const plane = new THREE.PlaneGeometry(520, 260).rotateX(-Math.PI / 2);
  {
    // the picture stays put on the ground while the ground goes by
    const p = plane.attributes.position;
    const t = plane.attributes.uv;
    for (let i = 0; i < p.count; i++) t.setXY(i, p.getX(i) * 1.15, -p.getZ(i) * 1.15);
  }
  let mirror = null;
  const mirrorOn = uniform(1);
  if (!lite) {
    mirror = reflector({ resolutionScale: 0.5, bounces: false });
    mirror.target.rotateX(-Math.PI / 2);
    scene.add(mirror.target);
    mirrorFloor(trackMat, mirror, mirrorOn);
  }
  const track = new THREE.Mesh(plane, trackMat);
  track.receiveShadow = true;
  scene.add(track);

  // ------------------------------------------------------------------ the pit wall and what stands on it
  const uBuild = uniform(0);
  const concrete = new THREE.MeshStandardMaterial({ color: '#5d636e', roughness: 0.85 });
  const steel = new THREE.MeshStandardMaterial({ color: '#1a1f29', roughness: 0.55, metalness: 0.6 });
  const wall = new THREE.Mesh(new THREE.BoxGeometry(500, 1.05, 0.28), concrete);
  wall.position.set(0, 0.52, -4.9);
  wall.receiveShadow = true;
  scene.add(wall);
  const N_REP = 16; // periods drawn, most of them ahead of the car
  const first = -12;
  const repeat = (geo, mat, places) => {
    const inst = new THREE.InstancedMesh(geo, mat, places.length * N_REP);
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const e = new THREE.Euler();
    let k = 0;
    for (let r = 0; r < N_REP; r++) {
      for (const p of places) {
        q.setFromEuler(e.set(p.rx || 0, p.ry || 0, p.rz || 0));
        m.compose(new THREE.Vector3(p.x + (first + r) * PERIOD, p.y, p.z), q, new THREE.Vector3(p.sx || 1, p.sy || 1, p.sz || 1));
        inst.setMatrixAt(k++, m);
      }
    }
    inst.frustumCulled = false;
    again.add(inst);
    return inst;
  };
  // fence posts and the strip of light along the wall's top
  const post = new THREE.BoxGeometry(0.06, 2.2, 0.06);
  repeat(post, steel, Array.from({ length: 6 }, (_, i) => ({ x: i * 4, y: 2.1, z: -4.9 })));
  const lampsMat = (hex) => new THREE.MeshBasicMaterial({ color: hex, fog: true });
  const strip = lampsMat('#ff3a2c');
  repeat(new THREE.BoxGeometry(3.1, 0.05, 0.05), strip, Array.from({ length: 6 }, (_, i) => ({ x: i * 4 + 1.9, y: 1.09, z: -4.76 })));
  // the barrier on the other side
  const rail = new THREE.Mesh(new THREE.BoxGeometry(500, 0.95, 0.3), concrete);
  rail.position.set(0, 0.47, 13.4);
  scene.add(rail);
  repeat(new THREE.BoxGeometry(0.07, 3.2, 0.07), steel, Array.from({ length: 6 }, (_, i) => ({ x: i * 4, y: 2.4, z: 13.5 })));

  // boards on both barriers
  const boardPaint = [];
  const boardMat = (() => {
    const [cv, g] = makeCanvas(1536, 96);
    const paint = () => {
      [
        ['HOPE77', '#0d1c66', '#ffffff'],
        ['60 Hz TELEMETRY', '#0b0f1c', '#f2c230'],
        ['HOPE77', '#b9121b', '#ffffff']
      ].forEach(([text, bg, fg], i) => {
        g.fillStyle = bg;
        g.fillRect(i * 512, 0, 512, 96);
        g.fillStyle = fg;
        g.font = `italic 900 54px ${font}`;
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText(text, i * 512 + 256, 51);
      });
    };
    paint();
    const tex = toTexture(cv);
    tex.repeat.x = 2;
    boardPaint.push(() => {
      paint();
      tex.needsUpdate = true;
    });
    const mat = new THREE.MeshBasicNodeMaterial({ map: tex });
    mat.colorNode = materialColor.rgb.mul(uBuild).mul(0.75);
    return mat;
  })();
  const board = new THREE.PlaneGeometry(PERIOD, 0.72);
  repeat(board, boardMat, [
    { x: PERIOD / 2, y: 0.55, z: -4.74 },
    { x: PERIOD / 2, y: 0.55, z: 13.23, ry: Math.PI }
  ]);

  // ------------------------------------------------------------------ the pit building: lit garages under a dark upper floor
  {
    const BAY = 6;
    const [cv, g] = makeCanvas(1024, 256);
    for (let i = 0; i < 4; i++) {
      const x = i * 256;
      // seen through the open door, well out of focus
      const back = g.createLinearGradient(0, 0, 0, 256);
      back.addColorStop(0, '#3c4557');
      back.addColorStop(0.2, '#56627c');
      back.addColorStop(0.24, ['#1d2a66', '#571d24', '#232a38', '#1d2a66'][i]);
      back.addColorStop(0.8, ['#2a3a80', '#6d2a31', '#333c4d', '#2a3a80'][i]);
      back.addColorStop(0.82, '#7f899b');
      back.addColorStop(1, '#a3adbd');
      g.fillStyle = back;
      g.fillRect(x, 0, 256, 256);
      g.save();
      g.beginPath();
      g.rect(x, 0, 256, 256);
      g.clip();
      g.filter = 'blur(3px)';
      for (let k = 0; k < 22; k++) {
        g.fillStyle = ['#10141d', '#2a3146', '#b22a30', '#d9dee8', '#e0b23c', '#4f6ad0'][Math.floor(rand() * 6)];
        g.globalAlpha = 0.75;
        const w = 14 + rand() * 46;
        const h = 24 + rand() * 88;
        g.fillRect(x + rand() * 240, 236 - h + rand() * 18, w, h);
      }
      g.globalAlpha = 1;
      g.fillStyle = '#ffffff';
      g.globalAlpha = 1;
      for (let r = 0; r < 3; r++) {
        for (let k = 0; k < 4; k++) g.fillRect(x + 40 - r * 10 + k * (50 + r * 6), 40 - r * 13, 30 + r * 5, 3 + r * 1.5);
      }
      g.restore();
      g.filter = 'none';
      // the pillar between two garages
      g.fillStyle = '#0a0d14';
      g.fillRect(x, 0, 15, 256);
      g.fillRect(x + 241, 0, 15, 256);
    }
    const tex = toTexture(cv);
    const mat = new THREE.MeshBasicNodeMaterial({ map: tex });
    mat.colorNode = materialColor.rgb.mul(uBuild).mul(1.25);
    repeat(new THREE.PlaneGeometry(PERIOD, 3.6), mat, [{ x: PERIOD / 2, y: 1.8, z: -13 }]);
    const dark = new THREE.MeshStandardMaterial({ color: '#141925', roughness: 0.8 });
    const upper = new THREE.Mesh(new THREE.BoxGeometry(500, 4.2, 6), dark);
    upper.position.set(0, 5.8, -14.4);
    scene.add(upper);
    // the hospitality floor behind its glass: lamps, a bar, furniture against the light, all well out of focus
    const lounge = (() => {
      const [c2, h] = makeCanvas(2048, 128);
      const warm = h.createLinearGradient(0, 0, 0, 128);
      warm.addColorStop(0, '#3a2c1c');
      warm.addColorStop(0.35, '#6b4d2c');
      warm.addColorStop(1, '#17120d');
      h.fillStyle = warm;
      h.fillRect(0, 0, 2048, 128);
      h.filter = 'blur(4px)';
      for (let i = 0; i < 46; i++) {
        h.globalAlpha = 0.35 + rand() * 0.5;
        h.fillStyle = ['#ffdca6', '#ffc677', '#fff3dd', '#8fb2ff'][Math.floor(rand() * 4)];
        h.beginPath();
        h.arc(rand() * 2048, 14 + rand() * 26, 3 + rand() * 6, 0, Math.PI * 2);
        h.fill();
      }
      for (let i = 0; i < 80; i++) {
        h.globalAlpha = 0.65;
        h.fillStyle = '#0c0a09';
        const w = 14 + rand() * 60;
        const t = 24 + rand() * 46;
        h.fillRect(rand() * 2048, 128 - t, w, t);
      }
      h.filter = 'none';
      h.globalAlpha = 1;
      // some rooms are dark, and every pane has its frame
      for (let i = 0; i < 16; i++) {
        h.fillStyle = `rgba(4, 6, 11, ${rand() < 0.3 ? 0.88 : rand() * 0.45})`;
        h.fillRect(i * 128, 0, 128, 128);
        h.fillStyle = '#05070c';
        h.fillRect(i * 128, 0, 7, 128);
      }
      return toTexture(c2);
    })();
    // and a line of light under the roof's edge
    const winMat = new THREE.MeshBasicNodeMaterial();
    winMat.map = lounge;
    winMat.colorNode = materialColor.rgb.mul(uBuild).mul(0.8);
    repeat(new THREE.PlaneGeometry(PERIOD, 1.5), winMat, [{ x: PERIOD / 2, y: 5.9, z: -11.38 }]);
    const eaves = new THREE.MeshBasicNodeMaterial({ color: '#cfe0ff' });
    eaves.colorNode = materialColor.rgb.mul(uBuild).mul(2.6);
    repeat(new THREE.BoxGeometry(BAY - 0.5, 0.07, 0.1), eaves, Array.from({ length: 4 }, (_, i) => ({ x: i * BAY + 3, y: 3.75, z: -11.36 })));
  }

  // ------------------------------------------------------------------ the stand on the other side
  {
    const [cv, g] = makeCanvas(1024, 256);
    g.fillStyle = '#070b13';
    g.fillRect(0, 0, 1024, 256);
    const tones = ['#2b3a6e', '#8a2a30', '#5d6470', '#c9a24a', '#3b4250', '#7b8494'];
    for (let y = 8; y < 256; y += 15) {
      for (let x = 0; x < 1024; x += 9) {
        if (rand() < 0.2) continue;
        g.globalAlpha = 0.2 + rand() * 0.4;
        g.fillStyle = tones[Math.floor(rand() * tones.length)];
        g.beginPath();
        g.ellipse(x + rand() * 3, y, 4, 5.4, 0, 0, Math.PI * 2);
        g.fill();
      }
    }
    g.globalAlpha = 1;
    const mat = new THREE.MeshBasicNodeMaterial({ map: toTexture(cv) });
    mat.colorNode = materialColor.rgb.mul(uBuild).mul(0.75);
    repeat(new THREE.PlaneGeometry(PERIOD, 13), mat, [{ x: PERIOD / 2, y: 7, z: 24, ry: Math.PI, rx: 0 }]);
  }

  // ------------------------------------------------------------------ floodlight masts
  const mastLamp = lampsMat('#e8f0ff');
  repeat(new THREE.CylinderGeometry(0.09, 0.14, 12, 10), steel, [{ x: 6, y: 6, z: 15.2 }]);
  repeat(new THREE.BoxGeometry(2.4, 0.5, 0.18), mastLamp, [{ x: 6, y: 12, z: 15, rx: 0.5 }]);
  repeat(new THREE.BoxGeometry(1.7, 0.3, 0.14), mastLamp, [{ x: 18, y: 8.35, z: -11.2, rx: -0.6 }]);

  // ------------------------------------------------------------------ five pairs of red lights
  const lamps = Array.from({ length: 5 }, () => new THREE.MeshBasicMaterial({ color: '#2a0506', fog: false }));
  const glass = new THREE.CircleGeometry(0.115, 28);
  const hood = new THREE.CylinderGeometry(0.135, 0.135, 0.16, 28, 1, true, Math.PI / 2 - 1.75, 3.5).rotateX(Math.PI / 2);
  const hoodMat = new THREE.MeshStandardMaterial({ color: '#08090c', roughness: 0.7, side: THREE.DoubleSide });
  const podMat = new THREE.MeshStandardMaterial({ color: '#0c0e13', roughness: 0.45, metalness: 0.3 });
  const lightPanel = (scale) => {
    const panel = new THREE.Group();
    for (let i = 0; i < 5; i++) {
      const x = (i - 2) * 0.46;
      const pod = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.78, 0.2), podMat);
      pod.position.set(x, 0, -0.11);
      panel.add(pod);
      for (const y of [-0.17, 0.17]) {
        const lamp = new THREE.Mesh(glass, lamps[i]);
        lamp.position.set(x, y, 0.004);
        const h = new THREE.Mesh(hood, hoodMat);
        h.position.set(x, y, 0.07);
        panel.add(lamp, h);
      }
    }
    const beam = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.1, 0.1), steel);
    beam.position.set(0, 0.44, -0.12);
    panel.add(beam);
    panel.scale.setScalar(scale);
    return panel;
  };
  // one set on the pit wall beside the car, one on the bridge ahead of it
  const side = lightPanel(0.92);
  side.position.set(-2.55, 2.62, -4.62);
  once.add(side);
  for (const x of [-3.65, -1.45]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.1, 0.08), steel);
    leg.position.set(x, 2.05, -4.78);
    once.add(leg);
  }
  const bridge = lightPanel(1.9);
  bridge.rotation.y = Math.PI / 2;
  bridge.position.set(GANTRY_X, 4.5, CAR_Z);
  once.add(bridge);
  const truss = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.75, 20.2), steel);
  truss.position.set(GANTRY_X - 0.5, 5.9, 4.1);
  once.add(truss);
  for (const z of [-5.6, 13.9]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.5, 6, 0.5), steel);
    leg.position.set(GANTRY_X - 0.5, 3, z);
    once.add(leg);
  }
  const redGlow = new THREE.PointLight('#ff2016', 0, 9, 2);
  redGlow.position.set(-2.5, 2.4, -3.7);
  once.add(redGlow);
  const redAhead = new THREE.PointLight('#ff2016', 0, 30, 1.6);
  redAhead.position.set(GANTRY_X + 2, 4, CAR_Z);
  once.add(redAhead);

  // ------------------------------------------------------------------ light on the car
  const hemi = new THREE.HemisphereLight('#a6bbe6', '#1a1c22', 0.05);
  scene.add(hemi);
  const key = new THREE.DirectionalLight('#dfe8ff', 0);
  key.position.set(-5, 13, 8);
  key.target.position.set(-2, 0, -0.9);
  key.castShadow = true;
  key.shadow.mapSize.set(lite ? 1024 : 2048, lite ? 1024 : 2048);
  Object.assign(key.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 2, far: 40 });
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.02;
  key.shadow.radius = 3;
  scene.add(key, key.target);
  const pitLight = new THREE.DirectionalLight('#ffe9cf', 0);
  pitLight.position.set(-3, 5, -13);
  scene.add(pitLight, pitLight.target);
  // before the circuit is lit: just enough on the paint to tell what it is
  const wash = new THREE.SpotLight('#a9c2ff', 0, 12, 0.62, 1, 2);
  wash.position.set(-3.4, 4.2, 2.4);
  wash.target.position.set(-1.5, 0.5, -0.8);
  scene.add(wash, wash.target);
  // on the wheel alone, before the track is lit
  const glint = new THREE.SpotLight('#e4ecff', 0, 9, 0.145, 0.9, 2);
  glint.position.set(-1.7, 3.2, 2.7);
  glint.target.position.set(0, WHEEL_R, 0);
  scene.add(glint, glint.target);
  const edgeLight = new THREE.SpotLight('#9fbcff', 0, 8, 0.17, 0.9, 2);
  edgeLight.position.set(1.4, 2.6, -0.4);
  edgeLight.target.position.set(0, WHEEL_R, -0.15);
  scene.add(edgeLight, edgeLight.target);

  const red = new THREE.Color('#ff1d10');
  const dead = new THREE.Color('#230506');
  /**
   * @param {number[]} on     the five red lights, 0 to 1
   * @param {number} track    how lit the circuit is, 0 to 1
   * @param {number} intro    the light on the wheel in the first view, 0 to 1
   */
  const light = (on, trackLit, intro = 1) => {
    let sum = 0;
    on.forEach((v, i) => {
      sum += v;
      lamps[i].color.copy(dead).lerp(red, v).multiplyScalar(0.25 + v * 9);
    });
    redGlow.intensity = sum * 3.4;
    redAhead.intensity = sum * 26;
    key.intensity = trackLit * 6.2;
    pitLight.intensity = trackLit * 0.6;
    hemi.intensity = 0.05 + trackLit * 1.25;
    uBuild.value = 0.015 + trackLit * 0.9;
    glint.intensity = intro * (62 - trackLit * 50);
    edgeLight.intensity = intro * 34;
    wash.intensity = intro * (44 - trackLit * 36);
    strip.color.set('#ff3a2c').multiplyScalar(0.05 + trackLit * 1.6);
    mastLamp.color.set('#e8f0ff').multiplyScalar(0.05 + trackLit * 9);
    scene.environmentIntensity = 0.05 + trackLit * 0.62;
    env.level = 0.12 + trackLit * 0.5;
    env.apply();
  };

  // what the paint reflects: a picture of the lit straight, taken from where the car stands
  const env = {
    texture: null,
    level: 0,
    mats: null,
    apply() {
      if (!env.mats) return;
      env.mats.forEach((m) => (m.envMapIntensity = env.level * (m.userData.envScale ?? 1)));
    },
    set(tex) {
      env.texture = tex;
      env.mats = new Set();
      car.traverse((o) => {
        if (!o.isMesh) return;
        for (const m of Array.isArray(o.material) ? o.material : [o.material]) {
          if (!m?.isMeshStandardMaterial) continue;
          m.envMap = tex;
          m.needsUpdate = true;
          env.mats.add(m);
        }
      });
      env.apply();
    }
  };

  return {
    scene,
    car,
    carRoot,
    body,
    wheels,
    built,
    lamps,
    mirror,
    mirrorOn,
    env,
    light,
    exhaust: built.exhaust,
    rainLight: built.rainLight,
    /** The car has gone `d` metres past its grid slot (negative: it has not reached it yet). */
    setMoved: (d) => {
      uMoved.value = d;
      once.position.x = d;
      again.position.x = ((d % PERIOD) + PERIOD) % PERIOD;
    },
    setTime: (t) => {
      uTime.value = t;
    },
    repaint: () => {
      built.repaint();
      boardPaint.forEach((f) => f());
    }
  };
}
