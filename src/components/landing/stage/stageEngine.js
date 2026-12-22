// The two things to play on the home page: the start, with five red lights over car #77, and the free kick
// at the goal the projects' screens hang in. Both places were rendered ahead of time; the pictures are
// drawn on one 2D canvas, and only when something on it has changed.
import { paintScreenBase, paintScreenScene } from '../../world/projectScreens';
import { loadPack } from './plates';
import {
  BALL_R,
  GOAL_FAR,
  GOAL_H,
  GOAL_W,
  POST_R,
  TARGETS,
  TARGET_H,
  TARGET_W,
  clamp,
  lerp,
  shootView
} from './view';
import raceWide from '../../../assets/stage/race-wide.bin?url';
import raceTall from '../../../assets/stage/race-tall.bin?url';
import shootWide from '../../../assets/stage/shoot-wide.bin?url';
import shootTall from '../../../assets/stage/shoot-tall.bin?url';
import goWide from '../../../assets/video/start/go-wide.mp4';
import goTall from '../../../assets/video/start/go-tall.mp4';

const URLS = {
  wide: { race: raceWide, shoot: shootWide, go: goWide },
  tall: { race: raceTall, shoot: shootTall, go: goTall }
};

const G = 9.81;
/** Seconds before the first red light, and between one and the next. */
const LIGHTS_AFTER = 1;
const LIGHT_GAP = 0.72;
/** Where the ball meets the goal's plane, in the goal's axes. */
const PLANE_Z = BALL_R;
/** The projects' screens are painted at this size. */
const SCREEN_W = 640;
const SCREEN_H = 360;
/** The race picture moves this much around its middle, like a camera held by hand. */
const HELD = 0.0035;

const makeCanvas = (w, h) => {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return [canvas, canvas.getContext('2d')];
};

/**
 * @param {object} opts
 * @param {HTMLElement} opts.container
 * @param {'race'|'shoot'} opts.kind
 * @param {Array} opts.targets        the project cards whose screens hang in the goal
 * @param {string} opts.lang
 * @param {object} opts.callbacks     onReady(), onLights(n), onLightsOut(), onSpeed(kmh), onLaunched(), onShot({ kind, index })
 */
export function createStage({ container, kind, targets: cards = [], lang = 'ko', callbacks = {} }) {
  let language = lang;
  let disposed = false;
  const stopped = new AbortController();

  const [canvas, g] = makeCanvas(1, 1);
  canvas.className = 'ld-gl';
  let W = 1; // the canvas, in its own pixels
  let H = 1;
  let px = 1; // canvas pixels to one of the page's
  let dirty = true;

  // ------------------------------------------------------------------ the pictures
  const openFilm = (url) => {
    const film = document.createElement('video');
    film.muted = true;
    film.playsInline = true;
    film.preload = 'auto';
    film.src = url;
    film.load();
    return film;
  };
  const sets = {};
  let now = null; // the set being shown
  /** The pictures in one shape: fetched when they are first wanted, then kept. */
  const fetchSet = (shape) => {
    if (sets[shape]) return;
    const entry = { ready: false };
    sets[shape] = entry;
    loadPack(URLS[shape][kind], stopped.signal)
      .then(({ pictures, about }) => {
        Object.assign(entry, { pictures, about });
        if (kind === 'race') entry.film = openFilm(URLS[shape].go);
        else hang(entry);
        entry.ready = true;
        dirty = true;
      })
      .catch((err) => {
        if (disposed) return;
        console.error(err);
        setTimeout(() => delete sets[shape], 3000); // asked for again if it is still wanted
      });
  };
  // the whole goal has to fit across the picture, so the upright one takes over earlier there
  const shapeNow = () => (W / H < (kind === 'shoot' ? 1.16 : 0.8) ? 'tall' : 'wide');

  // ------------------------------------------------------------------ the projects' screens in the goal
  const screens = TARGETS.map(() => {
    const [c, cg] = makeCanvas(SCREEN_W, SCREEN_H);
    return { canvas: c, g: cg, based: false, swing: 0, swingV: 0, version: 0 };
  });
  const paintTarget = (i, at) => {
    const p = cards[i];
    const s = screens[i];
    if (!p) return;
    if (!s.based) {
      paintScreenBase(s.g, SCREEN_W, SCREEN_H, p, { lang: language, index: p.rank, total: 6, t: at });
      s.based = true;
    } else {
      paintScreenScene(s.g, SCREEN_W, SCREEN_H, p, at, { lang: language });
    }
    s.version += 1;
    dirty = true;
  };
  if (kind === 'shoot') screens.forEach((_, i) => paintTarget(i, 3));

  /** Gets the shooting picture ready: its camera, and each cut-out target with its place for the screen. */
  function hang(entry) {
    const view = shootView(entry.pictures.with.width / entry.pictures.with.height);
    entry.view = view;
    entry.faces = TARGETS.map((at, i) => {
      const cut = entry.pictures[`target${i}`];
      const [x, y, w, h] = entry.about[`target${i}`].rect;
      const [c, cg] = makeCanvas(cut.width, cut.height);
      // the screens are square to the camera, so one lands on its cut-out as a plain rectangle
      const [u0, v0] = view.project(at.x - TARGET_W / 2, at.y + TARGET_H / 2, 0);
      const [u1, v1] = view.project(at.x + TARGET_W / 2, at.y - TARGET_H / 2, 0);
      const to = [((u0 - x) / w) * cut.width, ((v0 - y) / h) * cut.height, ((u1 - u0) / w) * cut.width, ((v1 - v0) / h) * cut.height];
      return { canvas: c, g: cg, cut, x, y, w, h, to, at, version: -1 };
    });
  }

  // ------------------------------------------------------------------ state
  let time = 0;
  let painted = -1;
  const race = { phase: 'wait', t: 0, lit: 0, hold: 1, outAt: 0, v: 0, done: false, filming: false };
  const shot = { phase: 'idle', t: 0 };
  let ball = [0, BALL_R, GOAL_FAR]; // in the goal's axes, once it has been struck
  let vel = [0, 0, 0];
  let turned = 0; // how far the ball has rolled forward, in radians
  let tilt = 0; // and to which side a bent shot leans it
  const net = { at: null, push: 0, v: 0 };
  let aim = null;

  // ------------------------------------------------------------------ the start
  const armRace = () => Object.assign(race, { phase: 'wait', t: 0, lit: 0, v: 0, filming: false, hold: 0.7 + Math.random() * 1.9 });
  const launch = () => {
    Object.assign(race, { phase: 'launch', t: 0, lit: 0, done: false, filming: false });
    const film = now?.film;
    if (!film) return;
    film.currentTime = 0;
    film.play().then(
      () => {
        race.filming = true;
      },
      () => {} // without the film the picture holds for a moment, and the garage follows
    );
  };
  const stepRace = (dt) => {
    if (kind !== 'race' || !now) return;
    race.t += dt;
    if (race.phase === 'wait') {
      const n = race.t < LIGHTS_AFTER ? 0 : Math.min(5, 1 + Math.floor((race.t - LIGHTS_AFTER) / LIGHT_GAP));
      if (n !== race.lit) {
        race.lit = n;
        callbacks.onLights?.(n);
      }
      if (race.t > LIGHTS_AFTER + LIGHT_GAP * 4 + race.hold) {
        Object.assign(race, { phase: 'go', t: 0, lit: 0, outAt: performance.now() + 16 }); // seen one frame from now
        callbacks.onLightsOut?.();
      }
    } else if (race.phase === 'launch') {
      // held back by grip at first, then by power
      race.v += Math.min(13, 620 / Math.max(20, race.v)) * dt * Math.min(1, race.t / 0.12);
      callbacks.onSpeed?.(race.v * 3.6);
      const film = now?.film;
      const over = race.filming ? film.ended || film.currentTime > film.duration - 0.12 : race.t > 1.2;
      if ((over || race.t > 4) && !race.done) {
        race.done = true;
        callbacks.onLaunched?.();
      }
    }
  };

  // ------------------------------------------------------------------ the shot
  const spot = [0, BALL_R, GOAL_FAR];
  let path = null;
  /** The ball's place along its flight, 0 (struck) to 1 (at the goal). */
  const flight = (t) => {
    const u = 1 - t;
    return spot.map((_, i) => u * u * u * path[0][i] + 3 * u * u * t * path[1][i] + 3 * u * t * t * path[2][i] + t * t * t * path[3][i]);
  };
  let early = null; // a shot asked for before the goal was there
  const kick = (x, y, how = {}) => {
    if (kind !== 'shoot' || shot.phase === 'fly') return false;
    if (!now) {
      early = [x, y, how];
      return true;
    }
    const { curve = 0, time: secs = 0.72 } = how;
    early = null;
    turned = tilt = 0; // the last ball may still be in the net: this is a fresh one
    const end = [x, Math.max(BALL_R, y), PLANE_Z];
    const lift = 0.35 + Math.max(0, 1.2 - y) * 0.12;
    const p1 = spot.map((v, i) => lerp(v, end[i], 0.33));
    const p2 = spot.map((v, i) => lerp(v, end[i], 0.7));
    p1[0] += curve * 0.8;
    p2[0] += curve;
    p1[1] += lift * 0.7;
    p2[1] += lift;
    path = [spot, p1, p2, end];
    ball = [...spot];
    Object.assign(shot, { phase: 'fly', t: 0, secs, curve, settled: false, inside: false, netted: false });
    return true;
  };
  const finish = (kind, index = -1) => {
    if (shot.settled) return;
    shot.settled = true;
    callbacks.onShot?.({ kind, index });
  };
  /** The ball reaches the goal's plane: a screen, the woodwork, the net or nothing. */
  const arrive = () => {
    const [x, y] = path[3];
    const before = flight(0.97);
    vel = path[3].map((v, i) => (v - before[i]) / (0.03 * shot.secs));
    const hit = TARGETS.findIndex((a, i) => cards[i] && Math.abs(x - a.x) < TARGET_W / 2 + 0.05 && Math.abs(y - a.y) < TARGET_H / 2 + 0.05);
    const nearPost = Math.abs(Math.abs(x) - GOAL_W / 2 - POST_R) < POST_R + BALL_R * 0.8 && y < GOAL_H + 0.1;
    const nearBar = Math.abs(y - GOAL_H - POST_R) < POST_R + BALL_R * 0.8 && Math.abs(x) < GOAL_W / 2 + 0.1;
    shot.phase = 'loose';
    shot.t = 0;
    if (hit >= 0) {
      screens[hit].swingV += 2.3;
      vel = [vel[0] * 0.12, 0.6, Math.abs(vel[2]) * 0.16];
      finish('target', hit);
    } else if (nearPost || nearBar) {
      vel = [vel[0] * 0.3 + (nearPost ? -Math.sign(x) * 2.4 : 0), nearBar ? -1.5 : 1.4, Math.abs(vel[2]) * 0.42];
      finish('post');
    } else {
      shot.inside = Math.abs(x) < GOAL_W / 2 && y < GOAL_H;
      finish(shot.inside ? 'goal' : 'wide');
    }
  };
  const stepShot = (dt) => {
    // the targets swing on their straps, and the net springs back
    for (const s of screens) {
      if (!s.swing && !s.swingV) continue;
      s.swingV += (-s.swing * 21 - s.swingV * 1.5) * dt;
      s.swing += s.swingV * dt;
      if (Math.abs(s.swing) < 0.002 && Math.abs(s.swingV) < 0.01) s.swing = s.swingV = 0;
      dirty = true;
    }
    if (net.push || net.v) {
      net.v += (-net.push * 60 - net.v * 6) * dt;
      net.push += net.v * dt;
      if (Math.abs(net.push) < 0.004 && Math.abs(net.v) < 0.05) net.push = net.v = 0;
      dirty = true;
    }
    if (shot.phase === 'idle') return;
    dirty = true;
    if (shot.phase === 'fly') {
      shot.t += dt / shot.secs;
      ball = flight(Math.min(1, shot.t));
      turned += dt * 16;
      tilt = clamp(shot.curve * 0.35, -0.6, 0.6) * Math.min(1, shot.t * 3);
      if (shot.t >= 1) arrive();
      return;
    }
    shot.t += dt;
    vel[1] -= G * dt;
    if (shot.phase === 'loose') {
      ball = ball.map((v, i) => v + vel[i] * dt);
      if (shot.inside && !shot.netted) {
        const back = lerp(-1.9, -0.85, clamp(ball[1] / GOAL_H, 0, 1)) + BALL_R * 0.5;
        if (ball[2] < back || Math.abs(ball[0]) > GOAL_W / 2 - BALL_R) {
          shot.netted = true;
          net.at = [...ball];
          net.v = Math.min(9, Math.hypot(...vel) * 0.55);
          vel = [vel[0] * 0.05, vel[1] * 0.1, Math.abs(vel[2]) * 0.05];
        }
      }
      if (ball[1] < BALL_R) {
        ball[1] = BALL_R;
        vel = [vel[0] * 0.8, Math.abs(vel[1]) > 0.5 ? -vel[1] * 0.52 : 0, vel[2] * 0.8];
      }
      turned -= (vel[2] / BALL_R) * dt * 0.8;
      if (shot.t > 1.9) {
        // a fresh ball is dropped on the spot
        Object.assign(shot, { phase: 'drop', t: 0 });
        ball = [0, 0.95, GOAL_FAR];
        vel = [0, 0, 0];
        turned = tilt = 0;
      }
      return;
    }
    ball[1] += vel[1] * dt;
    if (ball[1] < BALL_R) {
      ball[1] = BALL_R;
      vel[1] = Math.abs(vel[1]) > 0.45 ? -vel[1] * 0.46 : 0;
    }
    if (shot.t > 1.1 || (vel[1] === 0 && shot.t > 0.4)) shot.phase = 'idle';
  };

  // ------------------------------------------------------------------ drawing
  /** Where a picture lies when it covers the whole canvas: [x, y, width, height]. */
  const covering = (picture, zoom = 1, dx = 0, dy = 0) => {
    const w = picture.videoWidth || picture.width;
    const h = picture.videoHeight || picture.height;
    const k = Math.max(W / w, H / h) * zoom;
    return [(W - w * k) / 2 + dx, (H - h * k) / 2 + dy, w * k, h * k];
  };
  const drawRace = (entry) => {
    // held by hand: the picture is a touch larger than the window and drifts inside it
    const dx = (Math.sin(time * 0.9) * 0.6 + Math.sin(time * 2.3) * 0.2) * HELD * W;
    const dy = Math.cos(time * 0.7) * 0.6 * HELD * H;
    const film = entry.film;
    const moving = race.phase === 'launch' && race.filming && film.readyState >= 2 && film.currentTime > 0;
    const picture = moving ? film : entry.pictures[race.lit];
    g.drawImage(picture, ...covering(picture, 1 + HELD * 4, dx, dy));
  };

  const drawBall = (entry, to, [x, y, z], alpha = 1) => {
    const [u, v, depth] = entry.view.project(x, y, z);
    if (depth < 0.3) return;
    const { cell, cols, count } = entry.about.spin;
    const half = ((BALL_R * 1.06) / depth / entry.view.tan / 2) * to[3];
    const turns = turned / (Math.PI * 2);
    const i = Math.round((turns - Math.floor(turns)) * count) % count;
    g.save();
    g.globalAlpha = alpha;
    g.translate(to[0] + u * to[2], to[1] + v * to[3]);
    if (tilt) g.rotate(tilt);
    g.drawImage(entry.pictures.spin, (i % cols) * cell, Math.floor(i / cols) * cell, cell, cell, -half, -half, half * 2, half * 2);
    g.restore();
  };

  /** The ball's shadow on the grass, softer and wider the higher it is. */
  const drawShadow = (entry, to, [x, y, z]) => {
    const [u, v, depth] = entry.view.project(x, 0, z);
    const r = ((BALL_R * (1.05 + y)) / depth / entry.view.tan / 2) * to[3] * 1.5;
    const dark = g.createRadialGradient(0, 0, 0, 0, 0, r);
    dark.addColorStop(0, `rgba(2,6,2,${(0.6 * (1 - y / 1.6)).toFixed(3)})`);
    dark.addColorStop(1, 'rgba(2,6,2,0)');
    g.save();
    g.translate(to[0] + u * to[2], to[1] + v * to[3]);
    g.scale(1, clamp(0.8 / depth, 0.12, 0.4));
    g.fillStyle = dark;
    g.fillRect(-r, -r, r * 2, r * 2);
    g.restore();
  };

  /** The net gives where the ball struck it: rings of the picture around that place, each pushed back a little more. */
  const drawNet = (entry, to) => {
    const [u, v, depth] = entry.view.project(...net.at);
    const x = to[0] + u * to[2];
    const y = to[1] + v * to[3];
    const reach = (0.85 / depth / entry.view.tan / 2) * to[3];
    for (let i = 1; i <= 16; i++) {
      const r = reach * (1 - i / 17);
      const k = 1 - 0.16 * net.push * (1 - (r / reach) ** 2) ** 2;
      g.save();
      g.beginPath();
      g.arc(x, y, r, 0, Math.PI * 2);
      g.clip();
      g.translate(x, y);
      g.scale(k, k);
      g.translate(-x, -y);
      g.drawImage(entry.pictures.without, ...to);
      g.restore();
    }
  };

  const ROWS = 26;
  const drawTargets = (entry, to) => {
    const { project } = entry.view;
    const top = GOAL_H + POST_R; // the straps go round the bar
    entry.faces.forEach((f, i) => {
      const s = screens[i];
      if (f.version !== s.version) {
        f.g.clearRect(0, 0, f.canvas.width, f.canvas.height);
        f.g.drawImage(f.cut, 0, 0);
        f.g.drawImage(s.canvas, ...f.to);
        f.version = s.version;
      }
      if (!s.swing) {
        g.drawImage(f.canvas, to[0] + f.x * to[2], to[1] + f.y * to[3], f.w * to[2], f.h * to[3]);
        return;
      }
      // swinging: row by row, each as near or far as it has swung
      const [middle, v0] = project(f.at.x, top, 0);
      const [, v1, rest] = project(f.at.x, top - 1, 0);
      const row = f.canvas.height / ROWS;
      let above = null;
      for (let r = 0; r <= ROWS; r++) {
        const v = f.y + (f.h * r) / ROWS;
        const m = Math.max(0, (v - v0) / (v1 - v0)); // metres below the bar
        const [u, swung, depth] = project(f.at.x, top - m * Math.cos(s.swing), -m * Math.sin(s.swing));
        const here = { u, v: m ? swung : v, k: rest / depth };
        if (above) {
          const k = (above.k + here.k) / 2;
          const x = to[0] + (above.u + (f.x - middle) * k) * to[2];
          g.drawImage(f.canvas, 0, (r - 1) * row, f.canvas.width, row, x, to[1] + above.v * to[3], f.w * k * to[2], (here.v - above.v) * to[3] + 0.7);
        }
        above = here;
      }
    });
  };

  const drawShoot = (entry) => {
    const resting = shot.phase === 'idle';
    const plate = resting ? entry.pictures.with : entry.pictures.without;
    const to = covering(plate);
    g.drawImage(plate, ...to);
    if (net.push && net.at) drawNet(entry, to);
    const behind = !resting && ball[2] < 0;
    // a ball that has gone past the goal drops behind the advertising boards
    const lost = behind && !shot.inside && ball[2] < -5 && ball[1] < 1.05;
    const drawMoving = () => {
      if (lost) return;
      if (ball[1] < 1.6 && (!behind || shot.inside)) drawShadow(entry, to, ball);
      if (shot.phase !== 'fly') {
        drawBall(entry, to, ball);
        return;
      }
      // a moment of its path, averaged like an open shutter
      for (let i = 0; i < 4; i++) drawBall(entry, to, flight(clamp(shot.t - (i * 0.0035) / shot.secs, 0, 1)), 1 / (i + 1));
    };
    if (behind) drawMoving();
    drawTargets(entry, to);
    if (!resting && !behind) drawMoving();
    if (aim && resting) {
      const [u, v, depth] = entry.view.project(aim.x, aim.y, 0);
      const r = Math.max((0.165 / depth / entry.view.tan / 2) * to[3], 9 * px);
      g.beginPath();
      g.arc(to[0] + u * to[2], to[1] + v * to[3], r, 0, Math.PI * 2);
      g.lineWidth = 4.5 * px;
      g.strokeStyle = 'rgba(0, 0, 0, 0.35)';
      g.stroke();
      g.lineWidth = 2.2 * px;
      g.strokeStyle = 'rgba(255, 255, 255, 0.95)';
      g.stroke();
    }
  };

  let begun = false;
  const draw = () => {
    if (!now) return;
    (kind === 'race' ? drawRace : drawShoot)(now);
    if (begun) return;
    begun = true;
    callbacks.onReady?.();
  };

  // ------------------------------------------------------------------ one frame
  const tick = (dt) => {
    time += dt;
    const shape = shapeNow();
    fetchSet(shape);
    if (sets[shape].ready && sets[shape] !== now) {
      now = sets[shape];
      dirty = true;
    }
    if (!now) return;
    if (kind === 'race') dirty = true;
    else if (early) kick(...early);
    stepRace(dt);
    stepShot(dt);

    // the projects' own pictures, one at a time, while they can be seen
    if (kind === 'shoot') {
      const i = Math.floor(time * 45) % 6;
      if (i < screens.length && i !== painted) paintTarget(i, time);
      painted = i;
    }
  };

  // ------------------------------------------------------------------ size
  const resize = () => {
    const w = Math.max(1, container.clientWidth);
    const h = Math.max(1, container.clientHeight);
    px = Math.min(window.devicePixelRatio || 1, 2, 2560 / w); // no sharper than the pictures themselves
    W = canvas.width = Math.round(w * px);
    H = canvas.height = Math.round(h * px);
    g.imageSmoothingQuality = 'high'; // a canvas forgets its settings when its size changes
    dirty = true;
  };

  // ------------------------------------------------------------------ the loop
  let raf = 0;
  let last = 0;
  let running = false;
  let visible = true;
  const loop = () => {
    raf = requestAnimationFrame(loop);
    const at = performance.now();
    tick(Math.min(0.05, (at - last) / 1000));
    last = at;
    if (!dirty) return;
    dirty = false;
    draw();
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
  const ro = new ResizeObserver(() => {
    resize();
    draw(); // a canvas that changes size is empty until it is drawn again
  });

  // ------------------------------------------------------------------ start-up
  container.appendChild(canvas);
  resize();
  document.fonts?.ready.then(() => {
    if (disposed || kind !== 'shoot') return;
    screens.forEach((s, i) => {
      s.based = false;
      paintTarget(i, 3);
    });
  });
  document.addEventListener('visibilitychange', run);
  seen.observe(container);
  ro.observe(container);
  draw();
  run();
  /** Where a point on the stage (0 to 1 each way) falls in the goal's mouth. */
  const goalPoint = (sx, sy) => {
    if (kind !== 'shoot' || !now) return null;
    const [x, y, w, h] = covering(now.pictures.with);
    const hit = now.view.cast((sx * W - x) / w, (sy * H - y) / h);
    if (!hit) return null;
    return { x: clamp(hit[0], -GOAL_W / 2 - 1.6, GOAL_W / 2 + 1.6), y: clamp(hit[1], 0.1, GOAL_H + 1.6) };
  };

  const api = {
    setLanguage: (next) => {
      if (next === language) return;
      language = next;
      screens.forEach((s, i) => {
        s.based = false;
        paintTarget(i, time || 3);
      });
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
    /** Shows where a point on the stage falls in the goal; no point, no ring. */
    setAim: (sx, sy) => {
      aim = sx == null ? null : goalPoint(sx, sy);
      dirty = true;
    },
    goalPoint,
    kick,
    /** A shot that finds target i. */
    kickAt: (i) => {
      const t = TARGETS[i];
      return t ? kick(t.x, t.y, { curve: t.x ? -Math.sign(t.x) * 1.1 : 0.5, time: 0.78 }) : false;
    },
    dispose: () => {
      disposed = true;
      stopped.abort();
      cancelAnimationFrame(raf);
      document.removeEventListener('visibilitychange', run);
      seen.disconnect();
      ro.disconnect();
      canvas.remove();
      Object.values(sets).forEach((entry) => {
        Object.values(entry.pictures || {}).forEach((b) => b.close());
        entry.film?.removeAttribute('src');
        entry.film?.load();
      });
    }
  };
  return api;
}
