// The walk through the analysis room: a film of rendered pictures that the scroll runs back and forth, with
// the live things (the screens, the tactics board) laid over it. Every picture comes with the four corners
// of each of those surfaces, so what is on them stays where it hangs while the camera moves. The camera is
// never held to the pictures: the places between two of them are drawn from both (see film.js).
import { Strip, readPack } from './plates';
import { createFilm } from './film';
import wideUrl from '../../../assets/walk/walk-wide.bin?url';
import tallUrl from '../../../assets/walk/walk-tall.bin?url';
import wideDayUrl from '../../../assets/walk/walk-wide-day.bin?url';
import tallDayUrl from '../../../assets/walk/walk-tall-day.bin?url';

/** The same way through the same room, at night (the black version of the site) and by day (the white one). */
const URLS = { dark: { wide: wideUrl, tall: tallUrl }, light: { wide: wideDayUrl, tall: tallDayUrl } };
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
/** An upright picture is never shown wider than this, as a share of the window's height. */
const WIDEST_UPRIGHT = 0.62;
/** How far outside the window, in the page's pixels, a thing in the first picture may lie and still be labelled. */
const CUT = 60;
/** Below this shape a window shows less of a wide picture, and looks at a place of its own in it. */
const SLIM = 1.6;
/** In a window this low (a phone on its side) the picture hangs lower by this much, out from behind the top bar: at the entrance, and further in. */
export const LOW = 480;
const DROP = [16, 34];
/** A screen's live picture takes over from the rendered one within this many pictures of its stop. */
const NEAR = 9;
/**
 * The camera follows the scroll as if on a spring that never swings over: this many seconds behind, with a mouse
 * or trackpad and with a finger. A wheel scrolls in steps, and this makes one movement of them.
 */
const BEHIND = [0.17, 0.1];
/** While pictures are missing: how far apart the two that are drawn may lie, and how far one alone is moved on. */
const GAP = 8;
const REACH = 3;

/** The matrix that lays a w by h rectangle onto four corners (top left, top right, bottom right, bottom left). */
function matrixOnto(w, h, [x0, y0, x1, y1, x2, y2, x3, y3]) {
  const dx1 = x1 - x2;
  const dx2 = x3 - x2;
  const dy1 = y1 - y2;
  const dy2 = y3 - y2;
  const sx = x0 - x1 + x2 - x3;
  const sy = y0 - y1 + y2 - y3;
  const det = dx1 * dy2 - dx2 * dy1;
  const g = (sx * dy2 - dx2 * sy) / det;
  const k = (dx1 * sy - sx * dy1) / det;
  const a = x1 - x0 + g * x1;
  const b = x3 - x0 + k * x3;
  const d = y1 - y0 + g * y1;
  const e = y3 - y0 + k * y3;
  const n = (v) => +v.toFixed(8);
  return `matrix3d(${n(a / w)},${n(d / w)},0,${n(g / w)},${n(b / h)},${n(e / h)},0,${n(k / h)},0,0,1,0,${n(x0)},${n(y0)},0,1)`;
}

/** The box around four corners: left, top, right, bottom. */
const boxOf = (c) => [Math.min(c[0], c[6]), Math.min(c[1], c[3]), Math.max(c[2], c[4]), Math.max(c[5], c[7])];

/** Upright pictures for upright windows, and for everything too narrow to put words beside the things. */
export const shapeOf = (w, h) => (w / h < 1.3 ? 'tall' : 'wide');

/**
 * @param {object} opts
 * @param {HTMLElement} opts.stage        the pinned screen the walk is shown on
 * @param {HTMLCanvasElement} opts.canvas
 * @param {'dark'|'light'} opts.theme     the room at night or by day
 * @param {boolean} opts.still            no travelling: the picture changes from stop to stop
 * @param {(place: object) => void} opts.onPlace   where the words may stand at each stop, after every resize
 * @param {() => void} opts.onReady       the first picture is on the canvas
 */
export function createWalk({ stage, canvas, theme: first = 'dark', still = false, onPlace, onReady }) {
  const film = createFilm(canvas, () => (dirty = true));
  const thrifty = Boolean(navigator.connection?.saveData);
  const phone = window.matchMedia('(pointer: coarse)').matches;
  const surfaces = new Map(); // name -> { el, w, h, shown }
  let W = 1; // the stage, in the page's pixels
  let H = 1;
  let reel = null; // the pictures being shown
  let coming = null;
  let theme = first;
  let spare = null; // the pictures of the other time of day, fetched before the page changes over
  let want = 0; // where the reader is: a stop, or on the way to the next (1.5 is halfway from the second to the third)
  let shown = 0;
  let speed = 0; // of `shown`, in stops a second
  let dirty = true;
  let ready = false;
  let disposed = false;

  // ------------------------------------------------------------------ the pictures
  const open = (shape, light) => {
    const stopped = new AbortController();
    const r = { shape, light, strip: null, list: [], stops: [], about: null, close: () => (stopped.abort(), r.strip?.close()) };
    r.ready = new Promise((resolve, reject) => {
      readPack(
        URLS[light][shape],
        (item, blob, depth) => {
          if (!r.stops.includes(item.i) && (still || (thrifty && item.i % 3))) return true; // left out, the rest goes on
          r.strip.add(item.i, blob, still ? null : depth);
          return true;
        },
        stopped.signal,
        (items) => {
          items.forEach((it) => (r.list[it.i] = it));
          r.about = items[0];
          r.stops = r.list.filter((it) => it.stop).map((it) => it.i);
          r.strip = new Strip(items.length, { around: phone ? 5 : 8, key: phone ? 20 : 12, always: r.stops });
          r.strip.onPicture = () => {
            dirty = true;
            r.onPicture?.();
            resolve();
          };
          r.strip.seek(Math.round(frameAt(shown, r)));
        }
      ).catch((err) => {
        // a download that breaks off later leaves the pictures that arrived
        if (!r.strip?.bitmaps.size) reject(err);
      });
    });
    return r;
  };
  /** The place on the walk as a picture's number, which may lie between two. */
  const frameAt = (at, r = reel) => {
    const last = r.stops.length - 1;
    const i = clamp(Math.floor(at), 0, last - 1);
    return lerp(r.stops[i], r.stops[i + 1], clamp(at - i, 0, 1));
  };

  // ------------------------------------------------------------------ where the picture lies on the stage
  /** Picture place (0 to 1) that is put at a place of the stage (0 to 1), so what matters stays in view. */
  const aim = (at, k) => {
    const stops = reel.stops.map((i) => reel.list[i].aim);
    const i = clamp(Math.floor(at), 0, stops.length - 2);
    const u = clamp(at - i, 0, 1);
    return lerp(stops[i][k], stops[i + 1][k], u * u * (3 - 2 * u));
  };
  const lie = (at) => {
    const [pw, ph] = reel.about.shape;
    const shape = pw / ph;
    const boxW = reel.shape === 'tall' ? Math.min(W, H * WIDEST_UPRIGHT) : W; // a wide tablet held upright keeps a margin either side
    const low = reel.shape === 'wide' && H <= LOW;
    const near = clamp(at, 0, 1);
    // a low window is wider than the picture: in front of a thing it is seen whole, and the words have the wall beside it
    const h = lerp(Math.max(H, boxW / shape), low ? H : Math.max(H, boxW / shape), near);
    const w = h * shape;
    const half = aim(at, 'half') * h; // half the width of the thing looked at
    const u = aim(at, W / H < SLIM ? 'slim' : 'u');
    // as far right as it fits, but never closer to the left edge than the words can do with
    const to = reel.shape === 'tall' ? 0.5 : Math.max(Math.min(aim(at, 'to'), 1 - (half + W * 0.025) / W), aim(at, 'words') + half / W);
    const left = (W - boxW) / 2;
    const x = clamp(left + boxW * to - u * w, left + boxW - w, Math.max(left, left + boxW - w));
    const y = (H - h) * (reel.shape === 'tall' ? 0.2 : 0.5) + (low ? lerp(...DROP, near) : 0);
    return { x, y, w, h, left, boxW };
  };

  /** For each stop: the edge of the thing looked at, which the words must not cross. */
  const place = () => {
    if (!reel) return;
    const spots = reel.stops.map((i, n) => {
      const it = reel.list[i];
      const l = lie(n);
      const name = it.on;
      const q = name && it.s[name];
      const half = it.aim.half / (l.w / l.h);
      const [from, to] = q ? [Math.min(q[0], q[6]), Math.max(q[2], q[4])] : [it.aim.u - half, it.aim.u + half];
      return { left: l.x + from * l.w, right: l.x + to * l.w, floor: l.y + it.floor * l.h };
    });
    for (const [name, s] of surfaces) fit(name, s);
    const pins = {};
    const first = lie(0);
    for (const [k, p] of Object.entries(reel.list[0].pins)) {
      if (!p) continue;
      const x = first.x + p[0] * first.w;
      const from = first.left + 34;
      const to = first.left + first.boxW - 34;
      // a thing cut by the window's edge keeps its label, at the edge
      if (x > from - CUT && x < to + CUT) pins[k] = [clamp(x, from, to), first.y + p[1] * first.h];
    }
    onPlace?.({ shape: reel.shape, spots, pins, w: W, h: H });
  };

  /** A surface is as large, in the page's pixels, as it is seen from its own stop, so nothing on it is scaled there. */
  const fit = (name, s) => {
    const q = reel?.list[reel.stops[s.stop]]?.s[name];
    if (!q) return;
    const l = lie(s.stop);
    s.w = Math.round((q[2] - q[0]) * l.w);
    s.h = Math.round((q[7] - q[1]) * l.h);
    s.el.style.width = `${s.w}px`;
    s.el.style.height = `${s.h}px`;
    // what the window's right edge takes off it: its contents keep clear of that part
    const cut = clamp(l.x + Math.max(q[2], q[4]) * l.w - W, 0, s.w / 2);
    s.el.style.setProperty('--ld-cut', `${Math.round(cut)}px`);
  };

  // ------------------------------------------------------------------ drawing
  let fade = null; // with still pictures: the one that is leaving
  let drawn = -1; // the picture on show, or the nearer one of two
  let spot = 0; // the exact place on show
  const picture = (i) => ({ key: `${reel.shape}${reel.light}${i}`, ...reel.strip.bitmaps.get(i), nearest: reel.list[i].near, view: reel.list[i].view });
  /** Where the camera stands at place f on the film. */
  const viewAt = (f) => {
    const a = reel.list[Math.floor(f)].view;
    const b = reel.list[Math.ceil(f)].view;
    const v = a.map((n, k) => lerp(n, b[k], f % 1));
    for (let k = 0; k < 9; k += 3) {
      const long = Math.hypot(v[k], v[k + 1], v[k + 2]);
      for (let c = 0; c < 3; c++) v[k + c] /= long;
    }
    return v;
  };
  /** What to draw for place f on the film: the pictures on either side of it, or the nearest one moved towards it. */
  const around = (f) => {
    const [a, b] = reel.strip.beside(f);
    if (a == null && b == null) return null;
    if (film.blends && !still && a != null && b != null && b - a <= GAP) return { a, b: b > a ? b : null, part: b > a ? (f - a) / (b - a) : 0, f };
    const near = a == null ? b : b == null ? a : f - a < b - f ? a : b;
    return { a: near, b: null, part: 0, f: film.blends && !still ? near + clamp(f - near, -REACH, REACH) : near };
  };
  const draw = (now) => {
    if (!reel?.strip) return;
    const found = around(still ? reel.stops[Math.round(clamp(shown, 0, reel.stops.length - 1))] : frameAt(shown));
    if (!found) return;
    // the pictures' own place, not the reader's: they may be a few apart while a download runs
    const at = placeOf(found.f);
    const l = lie(at);
    const one = picture(found.a);
    const two = found.b == null ? null : picture(found.b);
    const from = found.f === found.a ? null : viewAt(found.f);
    film.clear();
    if (l.boxW < W) {
      // the margins beside an upright picture carry on in the dark, or in the light
      const k = Math.max(W / l.w, 1);
      const back = { x: (W - l.w * k) / 2, y: (H - l.h * k) / 2, w: l.w * k, h: l.h * k };
      film.put(one, two, found.part, back, { dim: reel.light === 'light' ? 0.24 : 0.14, tone: reel.light === 'light' ? 0.93 : 0, from });
      film.put(one, two, found.part, l, { clip: [l.left, l.boxW], from });
    } else film.put(one, two, found.part, l, { from });
    const i = Math.round(found.f);
    if (still && drawn !== i && drawn >= 0 && reel.strip.bitmaps.has(drawn)) fade = { from: drawn, at: placeOf(drawn), t0: now };
    drawn = i;
    spot = found.f;
    if (fade) {
      const k = (now - fade.t0) / 240;
      if (k < 1 && reel.strip.bitmaps.has(fade.from)) {
        film.put(picture(fade.from), null, 0, lie(fade.at), { alpha: 1 - k });
        dirty = true;
      } else fade = null;
    }
    lay(found, l);
    if (!ready) {
      ready = true;
      onReady?.();
    }
  };
  const placeOf = (i) => {
    const s = reel.stops;
    let n = 0;
    while (n < s.length - 2 && i >= s[n + 1]) n += 1;
    return n + (i - s[n]) / (s[n + 1] - s[n]);
  };

  /** Puts every live surface where it is at the place on show. */
  const lay = ({ f }, l) => {
    const i = Math.floor(f);
    const it = reel.list[i];
    const next = reel.list[Math.ceil(f)];
    const u = f - i;
    for (const [name, s] of surfaces) {
      const from = it.s[name];
      const to = next.s[name];
      const q = from && to ? from.map((v, k) => v + (to[k] - v) * u) : u < 0.5 ? from : to;
      const home = reel.stops[s.stop];
      let alpha = q ? 1 : 0;
      if (q && !s.always) alpha = it.hid?.includes(name) || next.hid?.includes(name) ? 0 : clamp(1.6 - Math.abs(f - home) / NEAR, 0, 1);
      if (alpha > 0) {
        const c = q.map((v, k) => (k % 2 ? l.y + v * l.h : l.x + v * l.w));
        const [x0, y0, x1, y1] = boxOf(c);
        if (x1 < 0 || y1 < 0 || x0 > W || y0 > H) alpha = 0;
        else s.el.style.transform = matrixOnto(s.w, s.h, c);
      }
      if (alpha !== s.alpha) {
        s.el.style.opacity = String(alpha);
        s.el.style.visibility = alpha ? 'visible' : 'hidden';
        s.alpha = alpha;
      }
    }
  };

  // ------------------------------------------------------------------ size
  /** These pictures are the ones on show from now on. */
  const take = (next) => {
    reel?.close();
    reel = next;
    film.forget();
    drawn = -1;
    fade = null;
    reel.strip.seek(Math.round(frameAt(shown)));
    place();
    dirty = true;
  };
  const choose = () => {
    const shape = shapeOf(W, H);
    const fits = (r) => r?.shape === shape && r.light === theme;
    if (fits(reel) || fits(coming)) return;
    coming?.close();
    const next = open(shape, theme);
    coming = next;
    next.ready.then(
      () => {
        if (disposed || coming !== next) return;
        coming = null;
        take(next);
      },
      (err) => {
        if (coming === next) coming = null;
        if (!disposed && err?.name !== 'AbortError') console.error(err);
      }
    );
  };
  const resize = () => {
    W = Math.max(1, stage.clientWidth);
    H = Math.max(1, stage.clientHeight);
    film.resize(W, H, Math.min(window.devicePixelRatio || 1, 2, 2600 / W));
    choose();
    if (reel) {
      place();
      draw(performance.now());
    }
  };

  // ------------------------------------------------------------------ the loop
  let raf = 0;
  let last = 0;
  let running = false;
  let visible = true;
  const follow = (dt) => {
    const pull = 2 / BEHIND[phone ? 1 : 0];
    const x = pull * dt;
    const fades = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);
    const off = shown - want;
    const step = (speed + pull * off) * dt;
    speed = (speed - pull * step) * fades;
    shown = want + (off + step) * fades;
    if (still || (Math.abs(want - shown) < 0.0004 && Math.abs(speed) < 0.004)) {
      shown = want;
      speed = 0;
    }
  };
  const loop = (now) => {
    raf = requestAnimationFrame(loop);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (shown !== want) {
      follow(dt);
      reel?.strip?.seek(Math.round(frameAt(shown)));
      dirty = true;
    }
    if (!dirty) return;
    dirty = false;
    draw(now);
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
  document.addEventListener('visibilitychange', run);
  resize();
  seen.observe(stage);
  ro.observe(stage);
  run();

  /** Fetches the room as it is at the other time of day, and answers once it can be shown from where the reader stands. */
  const prepare = (next) => {
    const shape = shapeOf(W, H);
    if (next === theme) return Promise.resolve();
    if (spare?.light === next && spare.shape === shape) return spare.set;
    spare?.close();
    const r = open(shape, next);
    spare = r;
    r.set = new Promise((resolve, reject) => {
      const look = () => {
        const f = frameAt(still ? Math.round(shown) : shown, r);
        r.strip.seek(Math.round(f));
        const [a, b] = r.strip.beside(f);
        const close = a != null && b != null ? b - a <= GAP || (still && a === b) : false;
        if (close) resolve();
      };
      r.onPicture = look;
      r.ready.then(look, reject);
    });
    return r.set;
  };
  /** The page has changed over: the other room is on show at once, or as soon as it is here. */
  const show = (next) => {
    if (next === theme) return;
    theme = next;
    if (spare?.light === next && spare.shape === shapeOf(W, H) && spare.strip?.bitmaps.size) {
      const r = spare;
      spare = null;
      r.onPicture = null;
      coming?.close();
      coming = null;
      take(r);
      draw(performance.now());
      return;
    }
    spare?.close();
    spare = null;
    choose();
  };

  return {
    prepare,
    show,
    /** Where the reader is: 0 at the first stop, 1 at the second, and between them on the way. */
    walkTo: (at, jump = false) => {
      want = at;
      if (!jump) return;
      shown = at;
      speed = 0;
      reel?.strip?.seek(Math.round(frameAt(shown)));
      dirty = true;
    },
    /** Hangs an element on a surface of the room. It is seen near its stop, or always. */
    hang: (name, el, { stop, always = false }) => {
      const s = { el, w: 1, h: 1, stop, always, alpha: null };
      surfaces.set(name, s);
      fit(name, s);
      dirty = true;
    },
    /** Which surface is at a place of the stage in the picture on show. */
    surfaceAt: (x, y) => {
      if (drawn < 0) return null;
      const l = lie(placeOf(drawn));
      for (const [name, q] of Object.entries(reel.list[drawn].s)) {
        const [x0, y0, x1, y1] = boxOf(q.map((v, k) => (k % 2 ? l.y + v * l.h : l.x + v * l.w)));
        if (x >= x0 && x <= x1 && y >= y0 && y <= y1) return name;
      }
      return null;
    },
    state: () => ({ want, shown, drawn, spot, shape: reel?.shape, light: reel?.light, stops: reel?.stops, have: reel?.strip?.blobs.filter(Boolean).length, decoded: reel?.strip?.bitmaps.size, W, H }),
    dispose: () => {
      disposed = true;
      cancelAnimationFrame(raf);
      document.removeEventListener('visibilitychange', run);
      seen.disconnect();
      ro.disconnect();
      reel?.close();
      coming?.close();
      spare?.close();
      film.close();
      surfaces.clear();
    }
  };
}
