// The football half of the home page's stage: a night match. The ball on wet grass, a full-size goal
// with the football projects' own screens hung in it as targets, the stand behind it and its five banks
// of floodlights.
//
// Units are metres, the ball stands at the origin. The goal faces the ball from `GOAL`, up and to the
// right of the first view, so that the same camera that saw the ball close up finds the goal as it draws back.
import * as THREE from 'three/webgpu';
import {
  Fn,
  abs,
  attribute,
  clamp,
  cos,
  exp,
  float,
  floor,
  fract,
  length,
  materialColor,
  max,
  mix,
  positionGeometry,
  positionLocal,
  positionWorld,
  sin,
  smoothstep,
  step,
  texture,
  transformNormalToView,
  uniform,
  uv,
  vec2,
  vec3
} from 'three/tsl';
import { beamMaterial } from '../../world/garageGpu';
import { buildBall, BALL_R } from './ball';

/** Where the goal line's middle is, seen from the ball. */
export const GOAL = new THREE.Vector3(2.6, 0, -8.6);
export const GOAL_W = 7.32;
export const GOAL_H = 2.44;
export const POST_R = 0.06;
const NET_DEPTH = 1.9;
/** The three targets in the goal's own axes: x to the shooter's right, y up. */
export const TARGETS = [
  { x: -2.42, y: 1.66 },
  { x: 2.42, y: 1.66 },
  { x: 0, y: 0.86 }
];
export const TARGET_W = 2.0;
export const TARGET_H = 1.125;

const rng = (seed) => {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
};

/**
 * @param {{ makeCanvas: Function, toTexture: Function, font: string, lite: boolean }} ctx
 */
export function buildPitch({ makeCanvas, toTexture, font, lite }) {
  const rand = rng(1907);
  const scene = new THREE.Scene();
  const HAZE = '#0a121c';
  scene.background = new THREE.Color(HAZE);
  scene.fog = new THREE.FogExp2(HAZE, 0.011);
  const env = new THREE.Group(); // everything the ball rolls past
  scene.add(env);
  const uTime = uniform(0);
  const uRoll = uniform(0); // how far the ground has moved under the ball

  const toGoal = GOAL.clone().normalize();
  const goal = new THREE.Group();
  goal.position.copy(GOAL);
  goal.rotation.y = Math.atan2(-toGoal.x, -toGoal.z);
  env.add(goal);
  goal.updateWorldMatrix(true, false);

  // ------------------------------------------------------------------ the ball
  const ball = buildBall({ makeCanvas, toTexture, font, lite });
  const spin = new THREE.Group();
  spin.add(ball.mesh);
  const ballRoot = new THREE.Group();
  ballRoot.position.y = BALL_R;
  ballRoot.add(spin);
  scene.add(ballRoot);

  // ------------------------------------------------------------------ the ground
  // a close-up of cut turf: thousands of short strokes, for the grass too far off to be drawn blade by blade
  const turf = (() => {
    const S = lite ? 512 : 1024;
    const [cv, g] = makeCanvas(S, S);
    g.fillStyle = '#20381a';
    g.fillRect(0, 0, S, S);
    const n = lite ? 9000 : 30000;
    for (let i = 0; i < n; i++) {
      const x = rand() * S;
      const y = rand() * S;
      const l = 6 + rand() * 13;
      const a = -Math.PI / 2 + (rand() - 0.5) * 1.5;
      const v = rand();
      g.strokeStyle = `hsl(${92 + rand() * 22} ${34 + rand() * 22}% ${10 + v * v * 30}%)`;
      g.lineWidth = 0.8 + rand() * 1.3;
      for (const ox of [0, S, -S]) {
        for (const oy of [0, S]) {
          if (x + ox < -20 || x + ox > S + 20 || y + oy > S + 20) continue;
          g.beginPath();
          g.moveTo(x + ox, y + oy);
          g.quadraticCurveTo(x + ox + Math.cos(a) * l * 0.4, y + oy + Math.sin(a) * l * 0.6, x + ox + Math.cos(a) * l, y + oy + Math.sin(a) * l);
          g.stroke();
        }
      }
    }
    return toTexture(cv);
  })();
  const cosG = Math.cos(goal.rotation.y);
  const sinG = Math.sin(goal.rotation.y);
  const groundMat = new THREE.MeshStandardNodeMaterial({ roughness: 1, envMapIntensity: 0.12 });
  // the pitch as the goal sees it: gx along the goal line, gz out towards the ball
  const pitchAt = Fn(([w]) => {
    const p = w.sub(vec2(uRoll, 0)).sub(vec2(GOAL.x, GOAL.z));
    return vec2(p.x.mul(cosG).sub(p.y.mul(sinG)), p.x.mul(sinG).add(p.y.mul(cosG)));
  });
  /** 1 where the pitch is painted. */
  const lineAt = Fn(([q]) => {
    const half = 0.06;
    const band = (d) => float(1).sub(smoothstep(half - 0.012, half + 0.012, abs(d)));
    const goalLine = band(q.y);
    const six = max(band(q.y.sub(5.5)).mul(step(abs(q.x), 9.16)), band(abs(q.x).sub(9.16)).mul(step(q.y, 5.5)).mul(step(0, q.y)));
    const box = max(band(q.y.sub(16.5)).mul(step(abs(q.x), 20.16)), band(abs(q.x).sub(20.16)).mul(step(q.y, 16.5)).mul(step(0, q.y)));
    return clamp(goalLine.add(six).add(box), 0, 1);
  });
  /** Which way the mower went: the grass lies light one way and dark the other. */
  const mownAt = Fn(([q]) => smoothstep(-0.12, 0.12, sin(q.y.mul(Math.PI / 2.75))));
  groundMat.colorNode = Fn(() => {
    const w = positionWorld.xz;
    const q = pitchAt(w).toVar();
    const near = texture(turf, w.sub(vec2(uRoll, 0)).mul(1.1)).rgb;
    const far = texture(turf, w.sub(vec2(uRoll, 0)).mul(0.17)).rgb;
    const col = mix(near, far, 0.45).mul(mix(0.78, 1.18, mownAt(q))).toVar();
    // under the blades it is dark
    col.mulAssign(mix(0.3, 1.0, smoothstep(0.5, 3.6, length(w))));
    // looked at along the ground, only the blades' green tips show
    col.mulAssign(mix(vec3(1), vec3(0.62, 0.92, 0.42), smoothstep(1.5, 7, length(w))));
    // worn earth in front of the goal
    const worn = exp(length(q.sub(vec2(0, 0.9)).mul(vec2(0.55, 1.1))).negate());
    col.assign(mix(col, vec3(0.1, 0.075, 0.045), worn.mul(0.5)));
    col.assign(mix(col, vec3(0.72, 0.75, 0.72), lineAt(q).mul(0.82)));
    return col;
  })();
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(220, 220).rotateX(-Math.PI / 2), groundMat);
  ground.receiveShadow = true;
  scene.add(ground);

  // ------------------------------------------------------------------ grass, blade by blade, near the ball
  {
    const BLADES = 4;
    const pos = [];
    const nor = [];
    const tip = [];
    const idx = [];
    for (let b = 0; b < BLADES; b++) {
      const a = (b / BLADES) * Math.PI * 2 + rand();
      const r = 0.004 + rand() * 0.008;
      const h = 0.7 + rand() * 0.45;
      const lean = 0.15 + rand() * 0.4;
      const w = 0.0011 + rand() * 0.0007;
      const cx = Math.cos(a);
      const cz = Math.sin(a);
      const base = pos.length / 3;
      const LEVELS = [0, 0.4, 0.75, 1];
      LEVELS.forEach((k, i) => {
        const y = k * h;
        const out = r + lean * k * k * 0.018;
        const half = i === 3 ? 0 : w * (1 - k * 0.45);
        for (const s of i === 3 ? [0] : [-1, 1]) {
          pos.push(cx * out - cz * half * s, y, cz * out + cx * half * s);
          nor.push(cx * 0.7 - cz * s * 0.45, 0.7, cz * 0.7 + cx * s * 0.45);
          tip.push(k, b / BLADES);
        }
      });
      for (let i = 0; i < 2; i++) {
        const o = base + i * 2;
        idx.push(o, o + 1, o + 2, o + 1, o + 3, o + 2);
      }
      idx.push(base + 4, base + 5, base + 6);
    }
    const N = lite ? 18000 : 96000;
    const geo = new THREE.InstancedBufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    geo.setAttribute('aTip', new THREE.Float32BufferAttribute(tip, 2));
    geo.setIndex(idx);
    const seeds = new Float32Array(N * 4);
    const FAR = lite ? 3.4 : 5;
    const NEAR = lite ? 1.6 : 2.6;
    for (let i = 0; i < N; i++) {
      // where across the row (0 to 1) and how deep, thickest level with the ball
      const z = rand() < 0.66 ? -FAR * Math.pow(rand(), 1.9) : NEAR * Math.pow(rand(), 1.6);
      seeds.set([rand(), z, rand() * Math.PI * 2, rand()], i * 4);
    }
    geo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 4));
    geo.instanceCount = N;
    const mat = new THREE.MeshStandardNodeMaterial({ side: THREE.DoubleSide, roughness: 0.7, envMapIntensity: 0.1 });
    const seed = attribute('aSeed', 'vec4');
    const aTip = attribute('aTip', 'vec2');
    // Each row is as wide as the view at that depth. As the ground rolls by, a blade that leaves at one
    // end comes back at the other, so the grass never runs out.
    const bladeAt = Fn(() => {
      // half of them stay close about the ball for the close-up, half fill the wide view
      const w = mix(float(3.5).sub(seed.y).mul(1.3), abs(seed.y).mul(1.95).add(1.7), step(0.5, seed.w)).toVar();
      return vec2(fract(seed.x.add(uRoll.div(w))).sub(0.5).mul(w), seed.y);
    });
    mat.positionNode = Fn(() => {
      const g = positionGeometry;
      const at = bladeAt().toVar();
      const far = length(at);
      const c = cos(seed.z);
      const s = sin(seed.z);
      // further off there are fewer blades, so each is a little wider
      const wide = clamp(far.mul(0.8).add(0.7), 0.85, 3.4);
      const tall = mix(0.016, 0.029, fract(seed.w.mul(7.7)));
      const x = g.x.mul(c).sub(g.z.mul(s)).mul(wide);
      const z = g.x.mul(s).add(g.z.mul(c)).mul(wide);
      const y = g.y.mul(tall);
      const k = aTip.x.mul(aTip.x);
      const wind = sin(uTime.mul(1.5).add(at.x.mul(2.2)).add(at.y.mul(1.4))).mul(0.0035).add(sin(uTime.mul(3.7).add(seed.w.mul(20))).mul(0.0012));
      return vec3(at.x.add(x).add(wind.mul(k)), y, at.y.add(z).add(wind.mul(k).mul(0.5)));
    })();
    mat.normalNode = Fn(() => {
      const c = cos(seed.z);
      const s = sin(seed.z);
      const n = attribute('normal', 'vec3');
      return transformNormalToView(vec3(n.x.mul(c).sub(n.z.mul(s)), n.y.mul(1.4), n.x.mul(s).add(n.z.mul(c))).normalize());
    })();
    mat.colorNode = Fn(() => {
      const q = pitchAt(bladeAt());
      const v = fract(seed.w.mul(13.3).add(aTip.y));
      const base = vec3(0.004, 0.014, 0.002);
      const top = mix(vec3(0.035, 0.125, 0.012), vec3(0.1, 0.2, 0.022), v);
      const col = mix(base, top, aTip.x.mul(0.85).add(0.15)).mul(mix(0.82, 1.15, mownAt(q))).toVar();
      col.assign(mix(col, vec3(0.62, 0.66, 0.62), lineAt(q).mul(aTip.x).mul(0.9)));
      return col;
    })();
    const grass = new THREE.Mesh(geo, mat);
    grass.frustumCulled = false;
    grass.receiveShadow = true;
    scene.add(grass);
  }

  // ------------------------------------------------------------------ the goal
  const white = new THREE.MeshStandardMaterial({ color: '#e9ecef', roughness: 0.35 });
  const post = (x) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(POST_R, POST_R, GOAL_H + POST_R, 20), white);
    m.position.set(x, (GOAL_H + POST_R) / 2, 0);
    m.castShadow = true;
    goal.add(m);
  };
  post(-GOAL_W / 2 - POST_R);
  post(GOAL_W / 2 + POST_R);
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(POST_R, POST_R, GOAL_W + POST_R * 4, 20).rotateZ(Math.PI / 2), white);
  bar.position.y = GOAL_H + POST_R;
  bar.castShadow = true;
  goal.add(bar);

  // the net: a fine white mesh that hangs in and gives where the ball hits it
  const netTex = (() => {
    const S = 128;
    const [cv, g] = makeCanvas(S, S);
    g.clearRect(0, 0, S, S);
    g.strokeStyle = 'rgba(255,255,255,0.95)';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(S, S);
    g.moveTo(S, 0);
    g.lineTo(0, S);
    g.stroke();
    const t = toTexture(cv);
    return t;
  })();
  const uHit = uniform(new THREE.Vector3(0, 1, -1.4)); // in the goal's axes
  const uBulge = uniform(0);
  const netMat = new THREE.MeshStandardNodeMaterial({ color: '#dfe5ea', map: netTex, transparent: true, depthWrite: false, side: THREE.DoubleSide, roughness: 0.8 });
  netMat.positionNode = Fn(() => {
    const p = positionLocal.toVar();
    const d = length(p.sub(uHit));
    const pull = exp(d.mul(d).mul(-1.5)).mul(uBulge);
    p.z.subAssign(pull);
    p.z.addAssign(sin(uTime.mul(1.1).add(p.x.mul(1.3)).add(p.y)).mul(0.012));
    return p;
  })();
  const NET_CELL = 0.15;
  const sheet = (corners, nu, nv, w, h) => {
    // a grid between four corners, sagging a little in its middle
    const [a, b, c, d] = corners.map((v) => new THREE.Vector3(...v));
    const geo = new THREE.PlaneGeometry(1, 1, nu, nv);
    const p = geo.attributes.position;
    const t = geo.attributes.uv;
    const e = new THREE.Vector3();
    const f = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      const u = t.getX(i);
      const v = t.getY(i);
      e.lerpVectors(a, b, u);
      f.lerpVectors(d, c, u);
      e.lerp(f, v);
      p.setXYZ(i, e.x, e.y - Math.sin(u * Math.PI) * Math.sin(v * Math.PI) * 0.05, e.z - Math.sin(u * Math.PI * 2) ** 2 * 0.03);
      t.setXY(i, (u * w) / NET_CELL, (v * h) / NET_CELL);
    }
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, netMat);
    m.renderOrder = 3;
    goal.add(m);
  };
  const L = -GOAL_W / 2 - POST_R;
  const RR = GOAL_W / 2 + POST_R;
  const T = GOAL_H + POST_R;
  const topZ = -0.85;
  sheet([[L, 0, -NET_DEPTH], [RR, 0, -NET_DEPTH], [RR, T, topZ], [L, T, topZ]], 40, 14, RR - L, 2.8);
  sheet([[L, T, topZ], [RR, T, topZ], [RR, T, 0], [L, T, 0]], 30, 4, RR - L, 0.85);
  sheet([[L, 0, 0], [L, 0, -NET_DEPTH], [L, T, topZ], [L, T, 0]], 8, 10, 1.6, T);
  sheet([[RR, 0, 0], [RR, 0, -NET_DEPTH], [RR, T, topZ], [RR, T, 0]], 8, 10, 1.6, T);

  // ------------------------------------------------------------------ the targets: the projects' screens
  const frameMat = new THREE.MeshStandardMaterial({ color: '#11151d', roughness: 0.5, metalness: 0.4 });
  const strapMat = new THREE.MeshStandardMaterial({ color: '#c9ced6', roughness: 0.7 });
  const targets = TARGETS.map((at) => {
    const pivot = new THREE.Group(); // hangs from the crossbar and swings
    pivot.position.set(at.x, GOAL_H, -0.28);
    goal.add(pivot);
    const y = at.y - GOAL_H;
    const [cv, g2] = makeCanvas(lite ? 768 : 1024, lite ? 432 : 576);
    const tex = toTexture(cv, { repeat: false });
    const mat = new THREE.MeshBasicNodeMaterial({ map: tex, toneMapped: true, fog: false });
    const uLit = uniform(0);
    mat.colorNode = materialColor.rgb.mul(uLit);
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(TARGET_W, TARGET_H), mat);
    screen.position.set(0, y, 0.032);
    const box = new THREE.Mesh(new THREE.BoxGeometry(TARGET_W + 0.07, TARGET_H + 0.07, 0.06), frameMat);
    box.position.set(0, y, 0);
    box.castShadow = true;
    pivot.add(box, screen);
    for (const s of [-0.72, 0.72]) {
      const len = GOAL_H - at.y - TARGET_H / 2;
      const strap = new THREE.Mesh(new THREE.BoxGeometry(0.03, len, 0.008), strapMat);
      strap.position.set(s, -len / 2, 0);
      pivot.add(strap);
    }
    return { pivot, screen, canvas: cv, g: g2, tex, uLit, at, swing: 0, swingV: 0 };
  });

  // ------------------------------------------------------------------ advertising boards behind the goal
  const boards = (() => {
    const [cv, g] = makeCanvas(2048, 128);
    const paint = () => {
      const seg = [
        ['HOPE77', '#0d1c66', '#ffffff'],
        ['NIGHT MATCH', '#b9121b', '#ffffff'],
        ['HOPE77', '#f2c230', '#101a5a'],
        ['KICK OFF', '#0b0f1c', '#f2c230']
      ];
      seg.forEach(([text, bg, fg], i) => {
        g.fillStyle = bg;
        g.fillRect(i * 512, 0, 512, 128);
        g.fillStyle = fg;
        g.font = `italic 900 74px ${font}`;
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText(text, i * 512 + 256, 68);
      });
    };
    paint();
    const tex = toTexture(cv);
    tex.repeat.set(4, 1);
    const uLit = uniform(0);
    const mat = new THREE.MeshBasicNodeMaterial({ map: tex });
    // the picture is made of rows of diodes
    mat.colorNode = Fn(() => {
      const t = uv().mul(vec2(64 * 14, 14));
      const dotty = smoothstep(0.52, 0.2, length(fract(t).sub(0.5))).mul(0.5).add(0.62);
      return materialColor.rgb.mul(dotty).mul(uLit);
    })();
    const m = new THREE.Mesh(new THREE.PlaneGeometry(64, 0.95), mat);
    m.position.set(0, 0.52, -5.2);
    goal.add(m);
    const back = new THREE.Mesh(new THREE.BoxGeometry(64, 1.02, 0.2), frameMat);
    back.position.set(0, 0.5, -5.32);
    goal.add(back);
    return { uLit, paint, tex };
  })();

  // ------------------------------------------------------------------ the stand
  const uStand = uniform(0);
  {
    const [cv, g] = makeCanvas(lite ? 1024 : 2048, lite ? 256 : 512);
    const W = cv.width;
    const H = cv.height;
    g.fillStyle = '#080c14';
    g.fillRect(0, 0, W, H);
    const ROWS = 26;
    const rowH = H / ROWS;
    const tones = ['#2b3a6e', '#8a2a30', '#5d6470', '#c9a24a', '#3b4250', '#7b8494', '#27324f', '#a8adb8'];
    for (let r = 0; r < ROWS; r++) {
      const y = (r + 0.5) * rowH;
      g.fillStyle = 'rgba(255,255,255,0.05)';
      g.fillRect(0, y + rowH * 0.36, W, rowH * 0.12);
      const step2 = rowH * 0.62;
      for (let x = 0; x < W; x += step2) {
        if (rand() < 0.16) continue;
        // out of focus: soft spots of coats and scarves
        const c = tones[Math.floor(rand() * tones.length)];
        g.globalAlpha = 0.24 + rand() * 0.42;
        g.fillStyle = c;
        g.beginPath();
        g.ellipse(x + rand() * 3, y, rowH * 0.27, rowH * 0.36, 0, 0, Math.PI * 2);
        g.fill();
      }
    }
    // the camera is focused on the ball, so the stand is soft
    g.globalAlpha = 1;
    g.filter = `blur(${rowH * 0.12}px)`;
    g.drawImage(cv, 0, 0);
    g.filter = 'none';
    // the gangways
    g.fillStyle = '#10151f';
    for (let i = 0; i < 9; i++) g.fillRect((i / 9) * W, 0, rowH * 0.8, H);
    const tex = toTexture(cv);
    tex.repeat.set(2.4, 1);
    const mat = new THREE.MeshBasicNodeMaterial({ map: tex });
    // here and there someone takes a picture
    const flash = Fn(() => {
      const cell = floor(uv().mul(vec2(210, 34)));
      const h = fract(sin(cell.x.mul(127.1).add(cell.y.mul(311.7))).mul(43758.5453));
      const when = fract(uTime.mul(0.11).add(h.mul(97)));
      const at = length(fract(uv().mul(vec2(210, 34))).sub(0.5));
      return step(0.985, h).mul(smoothstep(0.012, 0, abs(when.sub(0.5)))).mul(smoothstep(0.5, 0.1, at)).mul(9);
    });
    mat.colorNode = materialColor.rgb.mul(uStand).add(flash().mul(uStand));
    const tier = (y0, z0, y1, z1) => {
      const len = Math.hypot(y1 - y0, z1 - z0);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(110, len), mat);
      m.position.set(0, (y0 + y1) / 2, (z0 + z1) / 2);
      m.rotation.x = Math.atan2(z1 - z0, y1 - y0);
      goal.add(m);
    };
    tier(1.5, -13, 8.4, -32);
    const dark = new THREE.MeshStandardMaterial({ color: '#0c1018', roughness: 0.9 });
    const lip = new THREE.Mesh(new THREE.BoxGeometry(110, 1.3, 0.5), dark);
    lip.position.set(0, 0.75, -12.9);
    goal.add(lip);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(110, 0.6, 15), dark);
    roof.position.set(0, 9.9, -36);
    roof.rotation.x = 0.08;
    goal.add(roof);
  }

  // ------------------------------------------------------------------ five banks of floodlights
  const banks = [];
  {
    const COLS = 7;
    const ROWS = 3;
    const housing = new THREE.MeshStandardMaterial({ color: '#141922', roughness: 0.6, metalness: 0.5 });
    const lampGeo = new THREE.CircleGeometry(0.21, 16);
    for (let i = 0; i < 5; i++) {
      const at = new THREE.Group();
      at.position.set((i - 2) * 5.1, 11.4, -33);
      at.rotation.x = 0.22;
      const back = new THREE.Mesh(new THREE.BoxGeometry(COLS * 0.52 + 0.2, ROWS * 0.52 + 0.2, 0.25), housing);
      back.position.z = -0.16;
      at.add(back);
      const mat = new THREE.MeshBasicMaterial({ color: '#eaf1ff', fog: false });
      const lamps = new THREE.InstancedMesh(lampGeo, mat, COLS * ROWS);
      const m = new THREE.Matrix4();
      for (let k = 0; k < COLS * ROWS; k++) {
        m.makeTranslation(((k % COLS) - (COLS - 1) / 2) * 0.52, (Math.floor(k / COLS) - 1) * 0.52, 0);
        lamps.setMatrixAt(k, m);
      }
      at.add(lamps);
      const beam = beamMaterial('#9db6e8', 0);
      const cone = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 5.2, 1, 24, 1, true).translate(0, -0.5, 0), beam);
      cone.scale.y = 24;
      cone.rotation.x = -1.2;
      at.add(cone);
      goal.add(at);
      banks.push({ mat, beam, color: new THREE.Color('#eaf1ff') });
    }
  }

  // ------------------------------------------------------------------ light
  const hemi = new THREE.HemisphereLight('#a9bfe6', '#1c2a16', 0.05);
  scene.add(hemi);
  // the banks behind the goal: a hard cold light from behind the ball, which draws its edge
  const key = new THREE.DirectionalLight('#e3ecff', 0);
  key.position.copy(goal.localToWorld(new THREE.Vector3(5, 17, -13)).multiplyScalar(0.8));
  key.castShadow = true;
  key.shadow.mapSize.set(lite ? 1024 : 2048, lite ? 1024 : 2048);
  Object.assign(key.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 2, far: 50 });
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.01;
  key.shadow.radius = 2.5;
  scene.add(key, key.target);
  key.target.position.set(1.2, 0, -3.6);
  // the stand behind the camera: softer, from the front left
  const front = new THREE.DirectionalLight('#cfdcff', 0);
  front.position.set(-7, 9, 9);
  scene.add(front, front.target);
  // on the ball alone, before the stadium is lit
  const glint = new THREE.SpotLight('#dfe9ff', 0, 4, 0.5, 0.8, 2);
  glint.position.set(0.7, 1.15, 0.35);
  glint.target.position.set(0, BALL_R, 0);
  scene.add(glint, glint.target);

  /** Lights the stadium: `on` holds the five banks' levels, 0 to 1. */
  const light = (on, intro = 1) => {
    let sum = 0;
    on.forEach((v, i) => {
      sum += v;
      const b = banks[i];
      b.mat.color.copy(b.color).multiplyScalar(0.05 + v * 13);
      b.beam.beamLevel = v * 0.05;
    });
    const k = sum / on.length;
    key.intensity = k * 4.6;
    front.intensity = k * 1.7;
    hemi.intensity = 0.22 + intro * 0.42 + k * 0.4;
    glint.intensity = intro * (3.9 - k * 2.6);
    uStand.value = 0.02 + k * 0.62;
    boards.uLit.value = 0.03 + k * 1.05;
    targets.forEach((t) => (t.uLit.value = k * 1.55));
    scene.environmentIntensity = 0.05 + k * 0.5;
    ball.material.envMapIntensity = 0.25 + k * 0.6;
  };

  return {
    scene,
    env,
    goal,
    ball,
    ballRoot,
    spin,
    targets,
    uHit,
    uBulge,
    light,
    setRoll: (x) => {
      env.position.x = x;
      uRoll.value = x;
    },
    setTime: (t) => {
      uTime.value = t;
    },
    repaint: () => {
      ball.repaint();
      boards.paint();
      boards.tex.needsUpdate = true;
    }
  };
}

