// The home page's stage: two places drawn at once and cut together along a slanted seam. Left of it, car
// #77 on a start straight; right of it, a football on a night pitch. Both cameras make the same move,
// the football one at the scale of a ball to a car's wheel, so the wheel and the ball cover the very same
// disc on the screen and the seam cuts through one round thing that is half tyre, half football.
//
// Scrolling (setScroll) rolls that disc home and draws both cameras back while the lights come on: five
// red lights over the track, five banks of floodlights over the pitch. From there the visitor can take
// the start (race) or a shot (shoot).
import * as THREE from 'three/webgpu';
import {
  Fn,
  If,
  Loop,
  clamp,
  convertToTexture,
  dot,
  exp,
  float,
  floor,
  fract,
  length,
  max,
  mix,
  pass,
  renderOutput,
  screenUV,
  sin,
  smoothstep,
  uniform,
  vec2,
  vec3,
  vec4
} from 'three/tsl';
import { bloom } from 'three/examples/jsm/tsl/display/BloomNode.js';
import { paintScreenBase, paintScreenScene } from '../../world/projectScreens';
import { BALL_R } from './ball';
import { buildPitch, GOAL, GOAL_H, GOAL_W, POST_R, TARGETS, TARGET_H, TARGET_W } from './pitch';
import { buildGrid, WHEEL_R } from './grid';

const FONT = '"Pretendard Variable", Pretendard, system-ui, -apple-system, "Segoe UI", sans-serif';
/** The football half is the racing half at this scale. */
const K = BALL_R / WHEEL_R;
/** How far the wheel rolls in while the reader scrolls: one full turn. */
const ROLL = 2 * Math.PI * WHEEL_R;
const FOV = 32;
const RAD = Math.PI / 180;
const G = 9.81;
/** Seconds between one red light and the next. */
const LIGHT_GAP = 0.72;
/** Where the ball meets the targets' faces, in the goal's axes. */
const PLANE_Z = -0.2;

const clampN = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ramp = (a, b, v) => {
  const t = clampN((v - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
const easeOut = (t) => 1 - (1 - clampN(t, 0, 1)) ** 3;
const easeInOut = (t) => {
  const x = clampN(t, 0, 1);
  return x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2;
};
/** When light i of five comes on as the reader scrolls. */
const lightAt = (i, p) => ramp(0.2 + i * 0.13, 0.25 + i * 0.13, p);

function makeCanvas(w, h, options) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return [canvas, canvas.getContext('2d', options)];
}

/**
 * @param {object} opts
 * @param {HTMLElement} opts.container
 * @param {Array} opts.targets        the project cards whose screens hang in the goal
 * @param {string} opts.lang
 * @param {object} opts.callbacks     onLights(n), onLightsOut(), onSpeed(kmh), onLaunched(), onShot({ kind, index })
 */
export async function createStage({ container, targets: cards = [], lang = 'ko', callbacks = {} }) {
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const lite = coarse || Math.min(window.innerWidth, window.innerHeight) < 600;
  const disposables = [];
  let language = lang;

  // ------------------------------------------------------------------ renderer
  const renderer = new THREE.WebGPURenderer({ antialias: false, powerPreference: 'high-performance' });
  const dpr = window.devicePixelRatio || 1;
  // drawn at the screen's own density; if the graphics card cannot keep up it drops a step (watch, below)
  const sharp = [...new Set(lite ? [Math.min(dpr, 1.5), 1] : [Math.min(dpr, 2), Math.min(dpr, 1.25), 0.8])];
  let sharpStep = 0;
  renderer.setPixelRatio(sharp[0]);
  renderer.toneMapping = THREE.AgXToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.domElement.className = 'ld-gl';
  await renderer.init();
  const aniso = Math.min(lite ? 4 : 16, renderer.getMaxAnisotropy());
  const toTexture = (canvas, { srgb = true, repeat = true } = {}) => {
    const tex = new THREE.CanvasTexture(canvas);
    if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
    if (repeat) tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.anisotropy = aniso;
    disposables.push(tex);
    return tex;
  };
  const ctx = { makeCanvas, toTexture, font: FONT, lite };

  const pitch = buildPitch(ctx);
  await new Promise((r) => setTimeout(r, 0)); // let the page breathe between the two halves
  const grid = buildGrid(ctx);

  const camA = new THREE.PerspectiveCamera(FOV, 1, 0.05, 600);
  const camB = new THREE.PerspectiveCamera(FOV, 1, 0.02, 300);

  // ------------------------------------------------------------------ the picture
  const passA = pass(grid.scene, camA, { samples: 4 });
  const passB = pass(pitch.scene, camB, { samples: 4 });
  const texA = passA.getTextureNode('output');
  const texB = passB.getTextureNode('output');
  const uSeam = uniform(1.4); // where the cut crosses the disc's middle, 0 (left edge) to 1 (right edge)
  const uPivot = uniform(0.5);
  const uSlant = uniform(0.12);
  const uRes = uniform(new THREE.Vector2(1, 1));
  const uPr = uniform(1);
  const uRush = uniform(0); // blur away from the end of the road at speed
  const uRushAt = uniform(new THREE.Vector2(0.5, 0.45));
  const uTime = uniform(0);

  const RUSH_STEPS = lite ? 10 : 20;
  const cut = Fn(() => {
    const at = screenUV;
    const a = texA.sample(at).rgb.toVar();
    If(uRush.greaterThan(0.001), () => {
      const away = at.sub(uRushAt).toVar();
      const k = smoothstep(0.1, 0.75, length(away.mul(vec2(uRes.x.div(uRes.y), 1)))).mul(uRush).toVar();
      const sum = a.toVar();
      // each pixel starts its steps somewhere else, or the steps show as copies
      const start = fract(sin(dot(at.mul(uRes), vec2(12.9898, 78.233))).mul(43758.5453)).toVar();
      Loop(RUSH_STEPS, ({ i }) => {
        const f = float(i).add(start).div(RUSH_STEPS);
        sum.addAssign(texA.sample(at.sub(away.mul(f).mul(k))).rgb);
      });
      a.assign(sum.div(RUSH_STEPS + 1));
    });
    const b = texB.sample(at).rgb;
    const d = at.x.sub(uSeam).add(at.y.sub(uPivot).mul(uSlant)).mul(uRes.x).toVar(); // pixels right of the cut
    const right = smoothstep(-0.8, 0.8, d);
    const col = mix(a, b, right).toVar();
    // the cut: a hairline of light with a little shade either side, like the gap between two prints
    const shade = exp(d.abs().div(uPr.mul(-16))).mul(0.45);
    col.mulAssign(float(1).sub(shade));
    col.addAssign(vec3(0.85, 0.92, 1).mul(float(1).sub(smoothstep(uPr.mul(0.35), uPr.mul(1.35), d.abs()))).mul(1.15));
    return vec4(col, 1);
  })();
  const both = convertToTexture(cut);
  const glow = bloom(both, lite ? 0.5 : 0.7, 0, 1.9);
  [1, 0.8, 0.5, 0.24, 0.1].forEach((v, i) => glow.bloomTintColors[i].setScalar(v));
  const display = convertToTexture(renderOutput(both.add(glow)));
  const pipeline = new THREE.RenderPipeline(renderer);
  pipeline.outputColorTransform = false;
  const LUMA = vec3(0.2126, 0.7152, 0.0722);
  pipeline.outputNode = Fn(() => {
    const at = screenUV;
    const d = at.sub(0.5);
    const off = d.mul(dot(d, d)).mul(uRush.mul(0.05).add(0.004));
    const col = vec3(display.sample(at.sub(off)).r, display.sample(at).g, display.sample(at.add(off)).b).toVar();
    col.assign(max(col.sub(0.018), 0).div(0.982));
    col.assign(mix(col, col.mul(col).mul(col.mul(-2).add(3)), 0.5));
    col.assign(mix(vec3(dot(col, LUMA)), col, 1.14));
    col.mulAssign(float(1).sub(smoothstep(0.35, 0.95, length(d.mul(vec2(1, 0.85)))).mul(0.42)));
    const px = floor(at.mul(uRes).div(uPr));
    const n = fract(sin(dot(px.add(fract(uTime.mul(7.31)).mul(113)), vec2(12.9898, 78.233))).mul(43758.5453)).sub(0.5);
    col.addAssign(n.mul(mix(0.028, 0.008, smoothstep(0.05, 0.7, dot(col, LUMA)))));
    return vec4(clamp(col, 0, 1), 1);
  })();

  // ------------------------------------------------------------------ the projects' screens in the goal
  const paintTarget = (t, i, now) => {
    const p = cards[i];
    if (!p) return;
    const W = t.canvas.width;
    const H = t.canvas.height;
    if (!t.based) {
      paintScreenBase(t.g, W, H, p, { lang: language, index: p.rank, total: 6, t: now });
      t.based = true;
    } else {
      paintScreenScene(t.g, W, H, p, now, { lang: language });
    }
    t.tex.needsUpdate = true;
  };
  pitch.targets.forEach((t, i) => paintTarget(t, i, 3));

  // ------------------------------------------------------------------ state
  let aspect = 1;
  let scroll = 0; // where the reader is
  let shown = scroll; // where the picture is
  let mode = 'tour';
  let pointer = 0; // -1 (left half) to 1 (right half)
  let seam = 0.5;
  let seamV = 0;
  let seamHold = null; // a finger holding the cut
  let time = 0;
  let introT = -1; // seconds since the stage was shown
  let modeK = 0; // 0: the reader's view, 1: the race or shooting view
  let modeWas = 'race';
  const five = [0, 0, 0, 0, 0];
  const race = { phase: 'idle', t: 0, lit: 0, hold: 1, outAt: 0, v: 0, gone: 0, spin: 0, done: false };
  const shot = { phase: 'idle', t: 0 };
  const pos = new THREE.Vector3(); // the ball, in the goal's axes, once it has been struck
  const vel = new THREE.Vector3();
  let bulge = 0;
  let bulgeV = 0;

  /** The camera of the reader's view at scroll position p, in the racing half's metres. */
  const tour = (p) => {
    const e = ramp(0, 1, p) * 0.6 + p * 0.4;
    const tan = Math.tan((FOV / 2) * RAD);
    const portrait = aspect < 0.8;
    const d0 = WHEEL_R / (Math.min(0.56, 0.8 * aspect) * tan);
    const d1 = portrait ? 12.5 : 10.2;
    return {
      d: d0 * Math.pow(d1 / d0, e),
      h: lerp(0.42, portrait ? 1.7 : 1.25, e),
      y: lerp(portrait ? 0.4 : 0.32, portrait ? 1.45 : 1.5, e)
    };
  };
  const eyeA = new THREE.Vector3();
  const lookA = new THREE.Vector3();
  const eyeB = new THREE.Vector3();
  const lookB = new THREE.Vector3();
  const wantEye = new THREE.Vector3();
  const wantLook = new THREE.Vector3();
  const toGoal = GOAL.clone().normalize();
  const probe = new THREE.Vector3();

  const placeCameras = (now) => {
    const v = tour(shown);
    const k = easeInOut(modeK);
    const portrait = aspect < 0.8;
    const dx = Math.sin(now * 0.31) * 0.005 * v.d * ramp(0, 3, introT);
    // racing half
    eyeA.set(dx, v.h, v.d);
    lookA.set(0, v.y, 0);
    let fovA = FOV;
    if (modeWas === 'race' && k > 0) {
      // behind the car, looking up the straight at the lights; at the launch it is left behind, then catches up
      const lag = race.phase === 'launch' ? Math.min(2.6, race.t * 1.5) * Math.exp(-Math.max(0, race.t - 1.1)) : 0;
      const shake = race.phase === 'launch' ? Math.min(1, race.v / 40) * 0.018 : 0;
      wantEye.set((portrait ? 7.4 : 5.7) + lag, 1.5 + Math.sin(now * 61) * shake, -0.92 + Math.sin(now * 47) * shake);
      wantLook.set(-14, 2.0, -0.92);
      eyeA.lerp(wantEye, k);
      lookA.lerp(wantLook, k);
      fovA = lerp(FOV, (portrait ? 56 : 38) + Math.min(26, race.v * 0.55), k);
    }
    camA.fov = fovA;
    camA.position.copy(eyeA);
    camA.lookAt(lookA);
    camA.updateProjectionMatrix();
    camA.updateMatrixWorld();
    // football half
    eyeB.set(dx * K, v.h * K, v.d * K);
    lookB.set(0, v.y * K, 0);
    let fovB = FOV;
    if (modeWas === 'shoot' && k > 0) {
      // behind the ball, wide enough for the whole goal whatever the window's shape
      const need = (GOAL_W / 2 + 0.55) / (GOAL.length() + 2.9);
      const tall = Math.max(34, (2 * Math.atan(need / aspect)) / RAD);
      wantEye.copy(toGoal).multiplyScalar(-2.9).setY(0.66 + Math.max(0, tall - 40) * 0.012);
      wantLook.copy(GOAL).setY(tall > 40 ? 0.35 : 0.95);
      eyeB.lerp(wantEye, k);
      lookB.lerp(wantLook, k);
      fovB = lerp(FOV, tall, k);
    }
    camB.fov = fovB;
    camB.position.copy(eyeB);
    camB.lookAt(lookB);
    camB.updateProjectionMatrix();
    camB.updateMatrixWorld();
    // the cut turns about the disc's middle
    if (modeK === 0) uPivot.value = 0.5 - probe.set(0, WHEEL_R, 0).project(camA).y / 2;
  };

  // ------------------------------------------------------------------ the start
  const armRace = () => {
    race.phase = 'wait';
    race.t = 0;
    race.lit = 0;
    race.v = 0;
    race.hold = 0.7 + Math.random() * 1.9;
  };
  const launch = () => {
    race.phase = 'launch';
    race.t = 0;
    race.lit = 0;
    race.done = false;
  };
  const stepRace = (dt) => {
    if (race.phase === 'idle') return;
    race.t += dt;
    if (race.phase === 'wait') {
      const n = race.t < 1.5 ? 0 : Math.min(5, 1 + Math.floor((race.t - 1.5) / LIGHT_GAP));
      if (n !== race.lit) {
        race.lit = n;
        callbacks.onLights?.(n);
      }
      if (race.t > 1.5 + LIGHT_GAP * 4 + race.hold) {
        race.phase = 'go';
        race.t = 0;
        race.lit = 0;
        race.outAt = performance.now() + 16; // seen one frame from now
        callbacks.onLightsOut?.();
      }
    } else if (race.phase === 'launch') {
      // held back by grip at first, then by power
      const a = Math.min(13, 620 / Math.max(20, race.v));
      race.v += a * dt * Math.min(1, race.t / 0.12);
      race.gone += race.v * dt;
      callbacks.onSpeed?.(race.v * 3.6);
      if (race.t > 2.75 && !race.done) {
        race.done = true;
        callbacks.onLaunched?.();
      }
    }
  };

  // ------------------------------------------------------------------ the shot
  const spot = pitch.goal.worldToLocal(new THREE.Vector3(0, BALL_R, 0));
  const p1 = new THREE.Vector3();
  const p2 = new THREE.Vector3();
  const end = new THREE.Vector3();
  const tmp = new THREE.Vector3();
  /** The ball's place along its flight, 0 (struck) to 1 (at the goal). */
  const flight = (t, out) => {
    const u = 1 - t;
    return out
      .copy(spot)
      .multiplyScalar(u * u * u)
      .addScaledVector(p1, 3 * u * u * t)
      .addScaledVector(p2, 3 * u * t * t)
      .addScaledVector(end, t * t * t);
  };
  const kick = (x, y, { curve = 0, time: secs = 0.72 } = {}) => {
    if (mode !== 'shoot' || shot.phase !== 'idle') return false;
    end.set(x, Math.max(BALL_R, y), PLANE_Z);
    const lift = 0.35 + Math.max(0, 1.2 - y) * 0.12;
    p1.lerpVectors(spot, end, 0.33);
    p2.lerpVectors(spot, end, 0.7);
    p1.x += curve * 0.8;
    p2.x += curve;
    p1.y += lift * 0.7;
    p2.y += lift;
    Object.assign(shot, { phase: 'fly', t: 0, secs, curve, settled: false, inside: false, netted: false });
    return true;
  };
  const finish = (kind, index = -1) => {
    if (shot.settled) return;
    shot.settled = true;
    callbacks.onShot?.({ kind, index });
  };
  const stepShot = (dt) => {
    // the targets swing on their straps, and the net springs back
    pitch.targets.forEach((t) => {
      t.swingV += (-t.swing * 21 - t.swingV * 1.5) * dt;
      t.swing += t.swingV * dt;
      t.pivot.rotation.x = t.swing;
    });
    bulgeV += (-bulge * 60 - bulgeV * 6) * dt;
    bulge += bulgeV * dt;
    pitch.uBulge.value = bulge;

    if (shot.phase === 'fly') {
      shot.t += dt / shot.secs;
      flight(Math.min(1, shot.t), pos);
      pitch.spin.rotation.x -= dt * 16;
      pitch.spin.rotation.y += dt * shot.curve * 14;
      if (shot.t >= 1) {
        flight(0.97, tmp);
        vel.subVectors(end, tmp).multiplyScalar(1 / (0.03 * shot.secs));
        const { x, y } = end;
        const hit = TARGETS.findIndex(
          (a, i) => cards[i] && Math.abs(x - a.x) < TARGET_W / 2 + 0.05 && Math.abs(y - a.y) < TARGET_H / 2 + 0.05
        );
        const nearPost = Math.abs(Math.abs(x) - GOAL_W / 2 - POST_R) < POST_R + BALL_R * 0.8 && y < GOAL_H + 0.1;
        const nearBar = Math.abs(y - GOAL_H - POST_R) < POST_R + BALL_R * 0.8 && Math.abs(x) < GOAL_W / 2 + 0.1;
        shot.phase = 'loose';
        shot.t = 0;
        if (hit >= 0) {
          pitch.targets[hit].swingV -= 3.4;
          vel.set(vel.x * 0.12, 0.6, Math.abs(vel.z) * 0.16);
          finish('target', hit);
        } else if (nearPost || nearBar) {
          vel.set(vel.x * 0.3 + (nearPost ? -Math.sign(x) * 2.4 : 0), nearBar ? -1.5 : 1.4, Math.abs(vel.z) * 0.42);
          finish('post');
        } else {
          shot.inside = Math.abs(x) < GOAL_W / 2 && y < GOAL_H;
          finish(shot.inside ? 'goal' : 'wide');
        }
      }
    } else if (shot.phase === 'loose') {
      shot.t += dt;
      vel.y -= G * dt;
      pos.addScaledVector(vel, dt);
      if (shot.inside && !shot.netted) {
        const back = lerp(-1.9, -0.85, clampN(pos.y / GOAL_H, 0, 1)) + BALL_R * 0.5;
        if (pos.z < back || Math.abs(pos.x) > GOAL_W / 2 - BALL_R) {
          shot.netted = true;
          pitch.uHit.value.set(pos.x, pos.y, pos.z);
          bulgeV = Math.min(9, vel.length() * 0.55);
          vel.set(vel.x * 0.05, vel.y * 0.1, Math.abs(vel.z) * 0.05);
        }
      }
      // off the advertising boards
      if (!shot.inside && pos.z < -5 + BALL_R && pos.z > -5.8 && pos.y < 1.05 && vel.z < 0) vel.z *= -0.4;
      if (pos.y < BALL_R) {
        pos.y = BALL_R;
        vel.y = Math.abs(vel.y) > 0.5 ? -vel.y * 0.52 : 0;
        vel.x *= 0.8;
        vel.z *= 0.8;
      }
      pitch.spin.rotation.x += (vel.z / BALL_R) * dt * 0.8;
      if (shot.t > 1.9) {
        // a fresh ball is dropped on the spot
        shot.phase = 'drop';
        shot.t = 0;
        pos.copy(spot).setY(0.95);
        vel.set(0, 0, 0);
        pitch.spin.rotation.set(0, 0, 0);
      }
    } else if (shot.phase === 'drop') {
      shot.t += dt;
      vel.y -= G * dt;
      pos.y += vel.y * dt;
      if (pos.y < BALL_R) {
        pos.y = BALL_R;
        vel.y = Math.abs(vel.y) > 0.45 ? -vel.y * 0.46 : 0;
      }
      if (shot.t > 1.1 || (vel.y === 0 && shot.t > 0.4)) shot.phase = 'idle';
    }
    if (shot.phase === 'idle') pitch.ballRoot.position.set(0, BALL_R, 0);
    else pitch.ballRoot.position.copy(pitch.goal.localToWorld(tmp.copy(pos)));
  };

  // where the visitor is aiming, as a ring in the goal's mouth
  const aim = new THREE.Mesh(
    new THREE.RingGeometry(0.15, 0.185, 40),
    new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.9, depthTest: false, fog: false })
  );
  aim.renderOrder = 9;
  aim.visible = false;
  aim.position.z = 0.05;
  pitch.goal.add(aim);
  let aimOn = false;
  const ray = new THREE.Raycaster();
  const plane = new THREE.Plane();
  const ndc = new THREE.Vector2();
  const normal = new THREE.Vector3(0, 0, 1).applyQuaternion(pitch.goal.quaternion);
  /** Where a point on the stage (0 to 1 each way) falls in the goal's mouth. */
  const goalPoint = (sx, sy) => {
    ray.setFromCamera(ndc.set(sx * 2 - 1, 1 - sy * 2), camB);
    plane.setFromNormalAndCoplanarPoint(normal, pitch.goal.getWorldPosition(tmp));
    const hit = ray.ray.intersectPlane(plane, new THREE.Vector3());
    if (!hit) return null;
    pitch.goal.worldToLocal(hit);
    return { x: clampN(hit.x, -GOAL_W / 2 - 1.6, GOAL_W / 2 + 1.6), y: clampN(hit.y, 0.1, GOAL_H + 1.6) };
  };

  // ------------------------------------------------------------------ one frame
  const tick = (dt) => {
    time += dt;
    uTime.value = time;
    pitch.setTime(time);
    grid.setTime(time);
    if (introT >= 0) introT += dt;

    shown += (scroll - shown) * Math.min(1, dt * 14);
    if (Math.abs(scroll - shown) < 0.0004) shown = scroll;
    const want = mode === 'tour' ? 0 : 1;
    modeK = Math.abs(want - modeK) < 0.001 ? want : clampN(modeK + Math.sign(want - modeK) * (dt / 1.25), 0, 1);

    // the cut: the half the visitor points at gets more room
    let target = seamHold ?? 0.5 - pointer * 0.17;
    // the opening: the cut swings once each way, so it is plain that it moves
    if (introT > 0.15 && introT < 0.75) target = 0.68;
    else if (introT >= 0.75 && introT < 1.35) target = 0.34;
    if (mode === 'race') target = 1.45;
    if (mode === 'shoot') target = -0.45;
    const stiff = seamHold != null ? 260 : mode === 'tour' ? 42 : 30;
    seamV += ((target - seam) * stiff - seamV * 2 * Math.sqrt(stiff)) * dt;
    seam += seamV * dt;
    uSeam.value = seam;
    const edge = Math.abs(uSlant.value) * 0.6 + 0.02;
    grid.scene.visible = seam > -edge;
    pitch.scene.visible = seam < 1 + edge;

    stepRace(dt);
    stepShot(dt);

    // rolling home; the opening adds one whole turn, which starts and ends on the same picture
    const rollIn = (1 - easeOut(Math.max(0, introT) / 2.2)) * ROLL;
    const left = (1 - shown) * ROLL + rollIn;
    grid.setMoved(-left + race.gone);
    pitch.setRoll(-left * K);
    const turn = -left / WHEEL_R;
    if (shot.phase === 'idle') pitch.spin.rotation.set(0, 0, turn);
    const launching = race.phase === 'launch';
    const slip = launching ? Math.min(1, race.t / 0.1) * 7 * Math.exp(-race.t * 1.4) : 0;
    race.spin += (slip / WHEEL_R) * dt;
    grid.wheels.forEach((w, i) => {
      w.rotation.x = turn + race.gone / WHEEL_R + (i % 2 === 1 ? race.spin : 0);
    });
    if (launching) {
      grid.body.rotation.x = -0.012 * Math.exp(-race.t * 0.9) * Math.min(1, race.t * 8);
      grid.body.position.y = Math.sin(time * 70) * 0.0016;
    } else {
      grid.body.rotation.x = 0;
      grid.body.position.y = race.phase === 'idle' ? 0 : Math.sin(time * 88) * 0.0011;
    }

    // light
    for (let i = 0; i < 5; i++) {
      if (mode === 'race') five[i] = i < race.lit ? 1 : 0;
      else five[i] += (lightAt(i, shown) - five[i]) * Math.min(1, dt * 18);
    }
    const shooting = mode === 'shoot' ? ramp(0, 1, modeK) : 0;
    const banks = five.map((_, i) => Math.max(lightAt(i, shown), shooting));
    const lit = Math.max(ramp(0.08, 0.82, shown), mode === 'race' ? modeK * 0.9 : 0);
    const intro = Math.max(0, ((1 - ramp(0.1, 0.7, shown)) * 0.85 + 0.15) * (1 - modeK));
    pitch.light(banks, intro);
    grid.light(five, lit, intro);
    uRush.value = launching ? clampN((race.v - 6) / 60, 0, 0.34) : 0;
    aim.visible = aimOn && mode === 'shoot' && modeK > 0.9 && shot.phase === 'idle';
    placeCameras(time);

    // the targets' own pictures, one a frame, while they can be seen
    if (pitch.scene.visible && shown + modeK > 0.2) {
      const i = Math.floor(time * 60) % 6;
      if (i < pitch.targets.length) paintTarget(pitch.targets[i], i, time);
    }
  };

  // ------------------------------------------------------------------ size
  const resize = () => {
    const w = Math.max(1, container.clientWidth);
    const h = Math.max(1, container.clientHeight);
    aspect = w / h;
    camA.aspect = camB.aspect = aspect;
    renderer.setSize(w, h, false);
    const pr = renderer.getPixelRatio();
    uRes.value.set(w * pr, h * pr);
    uPr.value = pr;
    uSlant.value = aspect < 0.8 ? 0.3 : 0.14;
    glow.setResolutionScale(Math.min(0.5, 0.35 / pr));
  };

  // ------------------------------------------------------------------ the loop
  let raf = 0;
  let last = 0;
  let running = false;
  let disposed = false;
  let visible = true;
  const gaps = [];
  /** Counts how long frames take; if the usual one is slower than about 48 a second, drops a sharpness step. */
  const watch = (gap) => {
    if (gap > 200 || sharpStep >= sharp.length - 1 || time < 4) return;
    gaps.push(gap);
    if (gaps.length < 90) return;
    gaps.sort((a, b) => a - b);
    const median = gaps[45];
    gaps.length = 0;
    if (median > 21) {
      sharpStep += 1;
      renderer.setPixelRatio(sharp[sharpStep]);
      resize();
    }
  };
  const loop = () => {
    raf = requestAnimationFrame(loop);
    const now = performance.now();
    const gap = now - last;
    last = now;
    tick(Math.min(0.05, gap / 1000));
    pipeline.render();
    watch(gap);
  };
  const run = () => {
    const should = visible && !document.hidden && !disposed;
    if (should === running) return;
    running = should;
    cancelAnimationFrame(raf);
    if (!running) return;
    last = performance.now();
    raf = requestAnimationFrame(loop);
  };
  const seen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    run();
  });
  const ro = new ResizeObserver(resize);

  // ------------------------------------------------------------------ start-up
  container.appendChild(renderer.domElement);
  resize();
  // what the car's paint and the ball mirror: each place, lit, photographed from where the thing stands
  {
    const pmrem = new THREE.PMREMGenerator(renderer);
    five.fill(1);
    grid.light(five, 1, 0);
    pitch.light(five, 0);
    // the wet track's own mirror would draw the place again for each side of the picture
    const mirror = grid.mirror?.reflector;
    const update = mirror?.updateBefore;
    grid.mirrorOn.value = 0;
    if (mirror) mirror.updateBefore = () => {};
    grid.carRoot.visible = false;
    pitch.ballRoot.visible = false;
    const a = pmrem.fromScene(grid.scene, 0.01, 0.1, 200, { size: 256, position: new THREE.Vector3(-1.7, 1, 0.4) });
    const b = pmrem.fromScene(pitch.scene, 0.02, 0.05, 200, { size: 256, position: new THREE.Vector3(0, 0.35, 0) });
    grid.carRoot.visible = true;
    pitch.ballRoot.visible = true;
    if (mirror) mirror.updateBefore = update;
    grid.mirrorOn.value = 1;
    pmrem.dispose();
    disposables.push(a, b);
    grid.scene.environment = a.texture;
    grid.env.set(a.texture);
    pitch.scene.environment = b.texture;
    pitch.ball.material.envMap = b.texture;
    five.fill(0);
  }
  document.fonts?.ready.then(() => {
    if (disposed) return;
    grid.repaint();
    pitch.repaint();
    pitch.targets.forEach((t, i) => {
      t.based = false;
      paintTarget(t, i, 3);
    });
  });
  document.addEventListener('visibilitychange', run);
  seen.observe(container);
  ro.observe(container);
  tick(0);
  pipeline.render();
  run();

  const api = {
    /** The stage is on screen: the wheel and the ball turn once and the cut swings. */
    begin: () => {
      if (introT < 0) introT = 0;
    },
    skipIntro: () => {
      introT = 99;
    },
    setScroll: (p) => {
      scroll = clampN(p, 0, 1);
    },
    /** -1: the visitor points at the racing half, 1: at the football half. */
    setPointer: (x) => {
      pointer = clampN(x, -1, 1);
    },
    /** A finger holds the cut at x (0 to 1), or lets go (null). */
    holdSeam: (x) => {
      seamHold = x == null ? null : clampN(x, 0.08, 0.92);
    },
    setLanguage: (next) => {
      if (next === language) return;
      language = next;
      pitch.targets.forEach((t, i) => {
        t.based = false;
        paintTarget(t, i, time || 3);
      });
    },
    enterRace: () => {
      mode = 'race';
      modeWas = 'race';
      race.gone = 0;
      race.spin = 0;
      armRace();
    },
    /** A press on the start screen: too early, or how many milliseconds after the lights went out. */
    press: (stamp = performance.now()) => {
      if (race.phase === 'wait' && race.lit > 0) {
        armRace();
        return { kind: 'early' };
      }
      if (race.phase !== 'go') return null;
      launch();
      return { kind: 'go', ms: Math.max(0, stamp - race.outAt) };
    },
    launch,
    enterShoot: () => {
      mode = 'shoot';
      modeWas = 'shoot';
      shot.phase = 'idle';
    },
    /** Shows where a point on the stage falls in the goal; no point, no ring. */
    setAim: (sx, sy) => {
      const p = sx == null ? null : goalPoint(sx, sy);
      aimOn = Boolean(p);
      if (p) aim.position.set(p.x, p.y, 0.05);
    },
    goalPoint,
    kick,
    /** A shot that finds target i. */
    kickAt: (i) => {
      const t = TARGETS[i];
      return t ? kick(t.x, t.y, { curve: t.x ? -Math.sign(t.x) * 1.1 : 0.5, time: 0.78 }) : false;
    },
    leave: () => {
      mode = 'tour';
      Object.assign(race, { phase: 'idle', v: 0, gone: 0, lit: 0 });
      shot.phase = 'idle';
      aimOn = false;
    },
    dispose: () => {
      disposed = true;
      cancelAnimationFrame(raf);
      document.removeEventListener('visibilitychange', run);
      seen.disconnect();
      ro.disconnect();
      renderer.domElement.remove();
      for (const scene of [grid.scene, pitch.scene]) {
        scene.traverse((o) => {
          o.geometry?.dispose?.();
          for (const m of Array.isArray(o.material) ? o.material : [o.material]) m?.dispose?.();
        });
      }
      disposables.forEach((d) => d.dispose());
      pipeline.dispose?.();
      renderer.dispose();
    }
  };
  if (import.meta.env.DEV) {
    api.dbg = {
      renderer,
      grid,
      pitch,
      camA,
      camB,
      race,
      shot,
      THREE,
      setSeam: (x) => {
        seam = x;
        seamHold = x;
        seamV = 0;
      },
      jump: (p) => {
        scroll = p;
        shown = p;
      },
      jumpMode: (m) => {
        api[m === 'race' ? 'enterRace' : 'enterShoot']();
        modeK = 1;
        seam = m === 'race' ? 1.45 : -0.45;
        seamV = 0;
      }
    };
  }
  return api;
}
