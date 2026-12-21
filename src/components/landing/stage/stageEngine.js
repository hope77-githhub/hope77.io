// The home page's stage: two places shown at once and cut together along a slanted seam. Left of it, car
// #77 on a start straight at dusk; right of it, a football on a night pitch. Both were rendered ahead of
// time with the same camera move, the football one at the scale of a ball to a car's wheel, so the wheel
// and the ball cover the very same disc on the screen and the seam cuts through one round thing that is
// half tyre, half football.
//
// Scrolling (setScroll) turns the pictures: the disc rolls home and the view draws back while the lights
// come on. From there the visitor can take the start (race) or a shot (shoot); each has its own pictures.
// Everything is drawn on one 2D canvas, and only when something on it has changed.
import { paintScreenBase, paintScreenScene } from '../../world/projectScreens';
import { Strip, loadPack, readPack } from './plates';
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
  pitchView,
  ramp,
  shootView
} from './view';
import carWide from '../../../assets/stage/car-wide.bin?url';
import carTall from '../../../assets/stage/car-tall.bin?url';
import ballWide from '../../../assets/stage/ball-wide.bin?url';
import ballTall from '../../../assets/stage/ball-tall.bin?url';
import raceWide from '../../../assets/stage/race-wide.bin?url';
import raceTall from '../../../assets/stage/race-tall.bin?url';
import shootWide from '../../../assets/stage/shoot-wide.bin?url';
import shootTall from '../../../assets/stage/shoot-tall.bin?url';
import goWide from '../../../assets/video/start/go-wide.mp4';
import goTall from '../../../assets/video/start/go-tall.mp4';

const URLS = {
  wide: { car: carWide, ball: ballWide, race: raceWide, shoot: shootWide, go: goWide },
  tall: { car: carTall, ball: ballTall, race: raceTall, shoot: shootTall, go: goTall }
};

const FRAMES = 64;
const G = 9.81;
/** Seconds before the first red light, and between one and the next. */
const LIGHTS_AFTER = 1;
const LIGHT_GAP = 0.72;
/** How long a game's picture takes to sweep over the page's, and back. */
const SWEEP_IN = 0.95;
const SWEEP_OUT = 0.6;
/** Where the ball meets the goal's plane, in the goal's axes. */
const PLANE_Z = BALL_R;
/** The projects' screens are painted at this size. */
const SCREEN_W = 640;
const SCREEN_H = 360;
/** The race picture moves this much around its middle, like a camera held by hand. */
const HELD = 0.0035;

const easeInOut = (t) => {
  const x = clamp(t, 0, 1);
  return x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2;
};
const makeCanvas = (w, h) => {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return [canvas, canvas.getContext('2d')];
};

/**
 * @param {object} opts
 * @param {HTMLElement} opts.container
 * @param {Array} opts.targets        the project cards whose screens hang in the goal
 * @param {string} opts.lang
 * @param {object} opts.callbacks     onLights(n), onLightsOut(), onSpeed(kmh), onLaunched(), onShot({ kind, index })
 */
export async function createStage({ container, targets: cards = [], lang = 'ko', callbacks = {} }) {
  const thrifty = Boolean(navigator.connection?.saveData);
  const phone = window.matchMedia('(pointer: coarse)').matches;
  let language = lang;
  let disposed = false;
  const stopped = new AbortController();

  const [canvas, g] = makeCanvas(1, 1);
  canvas.className = 'ld-gl';
  let W = 1; // the canvas, in its own pixels
  let H = 1;
  let px = 1; // canvas pixels to one of the page's
  let dirty = true;

  // ------------------------------------------------------------------ the pictures of the scroll
  /** Both halves' pictures in one shape; ready once each half has one to show. */
  const openTour = (shape) => {
    const halves = ['car', 'ball'].map((name) => {
      const strip = new Strip(FRAMES, phone ? 4 : 7);
      const ready = new Promise((resolve, reject) => {
        strip.onPicture = () => {
          dirty = true;
          resolve();
        };
        readPack(
          URLS[shape][name],
          (item, blob) => {
            // someone saving data gets every fourth picture, which is enough to see the movement
            if (thrifty && item.i % 4 !== 0 && item.i !== FRAMES - 1) return false;
            strip.add(item.i, blob);
            return true;
          },
          stopped.signal
        ).catch(reject); // a download that breaks off later leaves the pictures that arrived
      });
      return { strip, ready };
    });
    const [car, ball] = halves.map((h) => h.strip);
    return {
      shape,
      car,
      ball,
      ready: Promise.all(halves.map((h) => h.ready)),
      close: () => [car, ball].forEach((s) => s.close())
    };
  };
  const tourShape = () => (window.innerWidth / window.innerHeight < 0.8 ? 'tall' : 'wide');
  let tour = openTour(tourShape());
  await tour.ready;

  // ------------------------------------------------------------------ the pictures of the two games
  const openFilm = (url) => {
    const film = document.createElement('video');
    film.muted = true;
    film.playsInline = true;
    film.preload = 'auto';
    film.src = url;
    film.load();
    return film;
  };
  const games = {};
  /** A game's pictures in one shape: fetched when they are first wanted, then kept. */
  const game = (kind, shape) => {
    const key = `${kind}-${shape}`;
    if (games[key]) return games[key];
    const entry = { ready: false };
    games[key] = entry;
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
        setTimeout(() => delete games[key], 3000); // asked for again if it is still wanted
      });
    return entry;
  };
  // the whole goal has to fit across the picture, so the upright one takes over earlier there
  const gameShape = (kind) => (W / H < (kind === 'shoot' ? 1.16 : 0.8) ? 'tall' : 'wide');

  // ------------------------------------------------------------------ the projects' screens in the goal
  const screens = TARGETS.map(() => {
    const [c, cg] = makeCanvas(SCREEN_W, SCREEN_H);
    return { canvas: c, g: cg, based: false, swing: 0, swingV: 0, version: 0 };
  });
  const paintTarget = (i, now) => {
    const p = cards[i];
    const s = screens[i];
    if (!p) return;
    if (!s.based) {
      paintScreenBase(s.g, SCREEN_W, SCREEN_H, p, { lang: language, index: p.rank, total: 6, t: now });
      s.based = true;
    } else {
      paintScreenScene(s.g, SCREEN_W, SCREEN_H, p, now, { lang: language });
    }
    s.version += 1;
    dirty = true;
  };
  screens.forEach((_, i) => paintTarget(i, 3));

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
  let scroll = 0; // where the reader is
  let shown = 0; // where the picture is
  let mode = 'tour';
  let pointer = 0; // -1 (left half) to 1 (right half)
  let seam = 0.5; // where the cut crosses the disc's middle, 0 (left edge) to 1 (right edge)
  let seamV = 0;
  let seamHold = null; // a finger holding the cut
  let time = 0;
  let introT = -1; // seconds since the stage was shown
  let painted = -1;
  const cover = { kind: null, k: 0, entry: null }; // the game's picture sweeping over the page's
  const race = { phase: 'idle', t: 0, lit: 0, hold: 1, outAt: 0, v: 0, done: false, filming: false };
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
    const film = cover.entry?.film;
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
    if (race.phase === 'idle' || cover.kind !== 'race' || cover.k < 1) return;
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
      const film = cover.entry?.film;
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
    if (mode !== 'shoot' || shot.phase === 'fly') return false;
    if (cover.kind !== 'shoot' || cover.k < 1) {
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
  const slant = () => (W / H < 0.8 ? 0.3 : 0.14);
  /** Keeps what follows to the right of a cut, or to the left of it. */
  const clipBeyond = (x, pivot, right) => {
    const at = (y) => (x - (y / H - pivot) * slant()) * W;
    const edge = right ? W + 2 : -2;
    g.beginPath();
    g.moveTo(at(-2), -2);
    g.lineTo(edge, -2);
    g.lineTo(edge, H + 2);
    g.lineTo(at(H + 2), H + 2);
    g.closePath();
    g.clip();
  };
  let shade = null;
  /** The cut itself: a hairline of light with a little shade either side, like the gap between two prints. */
  const drawCut = (x, pivot) => {
    const wide = 60 * px;
    if (!shade) {
      shade = g.createLinearGradient(-wide, 0, wide, 0);
      for (let i = -10; i <= 10; i++) shade.addColorStop((i + 10) / 20, `rgba(0,0,0,${(0.45 * Math.exp((-Math.abs(i) * 6) / 16)).toFixed(3)})`);
    }
    g.save();
    g.transform(1, 0, (-slant() * W) / H, 1, (x + pivot * slant()) * W, 0);
    g.fillStyle = shade;
    g.fillRect(-wide, 0, wide * 2, H);
    g.fillStyle = 'rgba(237, 246, 255, 0.94)';
    g.fillRect(-0.85 * px, 0, 1.7 * px, H);
    g.restore();
  };

  /** Puts a picture on a surface seen at an angle; at(s, t) says where each part of it lands. */
  const lay = (picture, at, columns) => {
    const w = picture.width / columns;
    const h = picture.height;
    for (let c = 0; c < columns; c++) {
      const a = at(c / columns, 0);
      const b = at((c + 1) / columns, 0);
      const d = at(c / columns, 1);
      const more = c < columns - 1 ? 1.5 : 0; // a sliver under the next one, so no gap shows
      g.save();
      g.transform((b[0] - a[0]) / w, (b[1] - a[1]) / w, (d[0] - a[0]) / h, (d[1] - a[1]) / h, a[0], a[1]);
      g.drawImage(picture, c * w, 0, w + more, h, 0, 0, w + more, h);
      g.restore();
    }
  };

  const drawTour = () => {
    const f = shown * (FRAMES - 1);
    const reach = slant() * 0.6 + 0.02;
    const car = tour.car.nearest(f);
    const grass = tour.ball.nearest(f);
    if (!car || !grass) return;
    const p = grass[1] / (FRAMES - 1);
    const view = pitchView(p, grass[0].width / grass[0].height);
    const [ox, oy, ow, oh] = covering(grass[0]);
    const place = ([u, v]) => [ox + u * ow, oy + v * oh];
    const [ballX, ballY] = place(view.ball);
    const pivot = ballY / H; // the cut turns about the disc's middle
    if (seam > -reach) g.drawImage(car[0], ...covering(car[0]));
    if (seam < 1 + reach) {
      g.save();
      if (seam > -reach) clipBeyond(seam, pivot, true);
      g.drawImage(grass[0], ox, oy, ow, oh);
      // the projects' screens light up in the goal as the reader arrives, behind the ball
      const lit = ramp(0.3, 0.75, p);
      if (lit > 0) {
        g.beginPath();
        g.rect(0, 0, W, H);
        g.moveTo(ballX + view.ballR * oh, ballY);
        g.arc(ballX, ballY, view.ballR * oh, 0, Math.PI * 2);
        g.clip('evenodd');
        g.globalAlpha = lit * 0.94;
        TARGETS.forEach((at, i) => {
          if (cards[i]) lay(screens[i].canvas, (s, t) => place(view.goal(at.x + (s - 0.5) * TARGET_W, at.y + (0.5 - t) * TARGET_H)), 6);
        });
      }
      g.restore();
    }
    if (seam > -reach && seam < 1 + reach) drawCut(seam, pivot);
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
    if (aim && resting && cover.k === 1) {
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

  const draw = () => {
    if (cover.k < 1) drawTour();
    if (!cover.entry || cover.k <= 0) return;
    const paint = cover.kind === 'race' ? drawRace : drawShoot;
    if (cover.k === 1) {
      paint(cover.entry);
      return;
    }
    const reach = slant() * 0.6 + 0.04;
    const e = easeInOut(cover.k);
    const x = cover.kind === 'race' ? lerp(-reach, 1 + reach, e) : lerp(1 + reach, -reach, e);
    g.save();
    clipBeyond(x, 0.5, cover.kind === 'shoot');
    paint(cover.entry);
    g.restore();
    drawCut(x, 0.5);
  };

  // ------------------------------------------------------------------ one frame
  const tick = (dt) => {
    time += dt;
    if (introT >= 0) introT += dt;

    if (shown !== scroll) {
      shown += (scroll - shown) * Math.min(1, dt * 14);
      if (Math.abs(scroll - shown) < 0.0008) shown = scroll;
      const f = Math.round(shown * (FRAMES - 1));
      tour.car.seek(f);
      tour.ball.seek(f);
      dirty = true;
    }

    // the cut: the half the visitor points at gets more room
    let target = seamHold ?? 0.5 - pointer * 0.17;
    // the opening: the cut swings once each way, so it is plain that it moves
    if (introT > 0.15 && introT < 0.75) target = 0.68;
    else if (introT >= 0.75 && introT < 1.35) target = 0.34;
    if (mode === 'race') target = 1.45;
    if (mode === 'shoot') target = -0.45;
    if (seam !== target || seamV) {
      const stiff = seamHold != null ? 260 : mode === 'tour' ? 42 : 30;
      seamV += ((target - seam) * stiff - seamV * 2 * Math.sqrt(stiff)) * dt;
      seam += seamV * dt;
      if (Math.abs(target - seam) < 0.0002 && Math.abs(seamV) < 0.001) {
        seam = target;
        seamV = 0;
      }
      dirty = true;
    }

    // the game's picture sweeps in once it is here, and out again
    const wanted = mode === 'tour' ? 0 : 1;
    if (wanted) {
      if (cover.kind !== mode) Object.assign(cover, { kind: mode, k: 0, entry: null });
      const entry = game(mode, gameShape(mode));
      if (entry.ready && entry !== cover.entry) {
        cover.entry = entry;
        dirty = true;
      }
    }
    if (cover.entry && cover.k !== wanted) {
      cover.k = clamp(cover.k + (wanted ? dt / SWEEP_IN : -dt / SWEEP_OUT), 0, 1);
      dirty = true;
    }
    if (cover.kind === 'race' && cover.k > 0) dirty = true;

    if (early && cover.kind === 'shoot' && cover.k === 1) kick(...early);

    stepRace(dt);
    stepShot(dt);

    // the projects' own pictures, one at a time, while they can be seen
    if ((cover.kind === 'shoot' && cover.k > 0) || (cover.k < 1 && shown > 0.3 && seam < 1)) {
      const i = Math.floor(time * 45) % 6;
      if (i < screens.length && i !== painted) paintTarget(i, time);
      painted = i;
    }
  };

  // ------------------------------------------------------------------ size
  let coming = null; // the other shape's pictures, on their way
  const resize = () => {
    const w = Math.max(1, container.clientWidth);
    const h = Math.max(1, container.clientHeight);
    px = Math.min(window.devicePixelRatio || 1, 2, 2560 / w); // no sharper than the pictures themselves
    W = canvas.width = Math.round(w * px);
    H = canvas.height = Math.round(h * px);
    g.imageSmoothingQuality = 'high'; // a canvas forgets its settings when its size changes
    shade = null;
    dirty = true;
    if (tourShape() === tour.shape || coming) return; // a window being dragged asks many times over
    const next = openTour(tourShape());
    coming = next;
    const at = () => Math.round(shown * (FRAMES - 1));
    next.car.seek(at());
    next.ball.seek(at());
    next.ready.then(
      () => {
        coming = null;
        if (disposed || tourShape() !== next.shape) {
          next.close();
          return;
        }
        tour.close();
        tour = next;
        tour.car.seek(at());
        tour.ball.seek(at());
        dirty = true;
      },
      () => {
        coming = null;
        next.close();
      }
    );
  };

  // ------------------------------------------------------------------ the loop
  let raf = 0;
  let last = 0;
  let running = false;
  let visible = true;
  const loop = () => {
    raf = requestAnimationFrame(loop);
    const now = performance.now();
    tick(Math.min(0.05, (now - last) / 1000));
    last = now;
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
    if (disposed) return;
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
  // the two games' pictures follow once the page has settled
  const later = setTimeout(() => {
    if (disposed || thrifty) return;
    game('race', gameShape('race'));
    game('shoot', gameShape('shoot'));
  }, 4000);

  /** Where a point on the stage (0 to 1 each way) falls in the goal's mouth. */
  const goalPoint = (sx, sy) => {
    const entry = cover.kind === 'shoot' ? cover.entry : null;
    if (!entry) return null;
    const [x, y, w, h] = covering(entry.pictures.with);
    const hit = entry.view.cast((sx * W - x) / w, (sy * H - y) / h);
    if (!hit) return null;
    return { x: clamp(hit[0], -GOAL_W / 2 - 1.6, GOAL_W / 2 + 1.6), y: clamp(hit[1], 0.1, GOAL_H + 1.6) };
  };

  const api = {
    /** The stage is on screen: the cut swings once each way. */
    begin: () => {
      if (introT < 0) introT = 0;
    },
    setScroll: (p) => {
      scroll = clamp(p, 0, 1);
    },
    /** -1: the visitor points at the racing half, 1: at the football half. */
    setPointer: (x) => {
      pointer = clamp(x, -1, 1);
    },
    /** A finger holds the cut at x (0 to 1), or lets go (null). */
    holdSeam: (x) => {
      seamHold = x == null ? null : clamp(x, 0.08, 0.92);
    },
    setLanguage: (next) => {
      if (next === language) return;
      language = next;
      screens.forEach((s, i) => {
        s.based = false;
        paintTarget(i, time || 3);
      });
    },
    enterRace: () => {
      mode = 'race';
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
      shot.phase = 'idle';
      turned = tilt = 0;
      early = null;
    },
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
    leave: () => {
      mode = 'tour';
      Object.assign(race, { phase: 'idle', v: 0, lit: 0, filming: false });
      cover.entry?.film?.pause();
      shot.phase = 'idle';
      Object.assign(net, { push: 0, v: 0 });
      aim = null;
    },
    dispose: () => {
      disposed = true;
      stopped.abort();
      clearTimeout(later);
      cancelAnimationFrame(raf);
      document.removeEventListener('visibilitychange', run);
      seen.disconnect();
      ro.disconnect();
      canvas.remove();
      tour.close();
      coming?.close();
      Object.values(games).forEach((entry) => {
        Object.values(entry.pictures || {}).forEach((b) => b.close());
        entry.film?.removeAttribute('src');
        entry.film?.load();
      });
    }
  };
  if (import.meta.env.DEV) {
    api.dbg = {
      race,
      shot,
      cover,
      screens,
      games,
      state: () => ({ seam, shown, mode, shape: tour.shape, decoded: [...tour.car.bitmaps.keys()], ball, W, H }),
      setSeam: (x) => {
        seam = x;
        seamHold = x;
        seamV = 0;
      }
    };
  }
  return api;
}
