// The start on the home page: five red lights over car #77, and the launch. The place was rendered ahead of
// time; its pictures and the film of the launch are drawn on one 2D canvas.
import { loadPack } from './plates';
import raceWide from '../../../assets/stage/race-wide.bin?url';
import raceTall from '../../../assets/stage/race-tall.bin?url';
import goWide from '../../../assets/video/start/go-wide.mp4';
import goTall from '../../../assets/video/start/go-tall.mp4';

const URLS = {
  wide: { race: raceWide, go: goWide },
  tall: { race: raceTall, go: goTall }
};

/** Seconds before the first red light, and between one and the next. */
const LIGHTS_AFTER = 1;
const LIGHT_GAP = 0.72;
/** The race picture moves this much around its middle, like a camera held by hand. */
const HELD = 0.0035;

/**
 * @param {object} opts
 * @param {HTMLElement} opts.container
 * @param {object} opts.callbacks     onReady(), onLights(n), onLightsOut(), onSpeed(kmh), onLaunched()
 */
export function createStage({ container, callbacks = {} }) {
  let disposed = false;
  const stopped = new AbortController();

  const canvas = document.createElement('canvas');
  const g = canvas.getContext('2d');
  canvas.className = 'ld-gl';
  let W = 1; // the canvas, in its own pixels
  let H = 1;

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
    loadPack(URLS[shape].race, stopped.signal)
      .then((pictures) => {
        Object.assign(entry, { pictures, film: openFilm(URLS[shape].go), ready: true });
      })
      .catch((err) => {
        if (disposed) return;
        console.error(err);
        setTimeout(() => delete sets[shape], 3000); // asked for again if it is still wanted
      });
  };
  const shapeNow = () => (W / H < 0.8 ? 'tall' : 'wide');

  // ------------------------------------------------------------------ state
  let time = 0;
  const race = { phase: 'wait', t: 0, lit: 0, hold: 1, outAt: 0, v: 0, done: false, filming: false };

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

  let begun = false;
  const draw = () => {
    if (!now) return;
    drawRace(now);
    if (begun) return;
    begun = true;
    callbacks.onReady?.();
  };

  // ------------------------------------------------------------------ one frame
  const tick = (dt) => {
    time += dt;
    const shape = shapeNow();
    fetchSet(shape);
    if (sets[shape].ready) now = sets[shape];
    if (now) stepRace(dt);
  };

  // ------------------------------------------------------------------ size
  const resize = () => {
    const w = Math.max(1, container.clientWidth);
    const h = Math.max(1, container.clientHeight);
    const px = Math.min(window.devicePixelRatio || 1, 2, 2560 / w); // no sharper than the pictures themselves
    W = canvas.width = Math.round(w * px);
    H = canvas.height = Math.round(h * px);
    g.imageSmoothingQuality = 'high'; // a canvas forgets its settings when its size changes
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
  document.addEventListener('visibilitychange', run);
  seen.observe(container);
  ro.observe(container);
  draw();
  run();

  return {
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
}
