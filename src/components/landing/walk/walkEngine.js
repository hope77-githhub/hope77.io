// The walk through the home and its rooms: a film of rendered pictures that the scroll runs back and forth, with
// the live things (the screens, the tactics boards, what hangs on the walls) laid over it. Every picture comes
// with the four corners of each of those surfaces, so what is on them stays where it hangs while the camera
// moves. The camera is never held to the pictures: the places between two of them are drawn from both (see
// film.js). The home has a film of its own, from its floor plan past all the doors, and so has every room (see
// tours.js). A room's first picture is what is seen in front of its door, so the one can go over into the other;
// between the floor plan and a room the plan comes close, or draws back.
import { Strip, readPack } from './plates';
import { createFilm, grown } from './film';
import { FLOORS } from './plan';
import { shareOf, sunAt } from './sunPath';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
/** An upright picture is never shown wider than this, as a share of the window's height. */
const WIDEST_UPRIGHT = 0.62;
/** How far outside the window, in the page's pixels, a thing in the first picture may lie and still be labelled. */
const CUT = 60;
/** Below this shape a window shows less of a wide picture, and looks at a place of its own in it. */
const SLIM = 1.5;
/** In a window this low (a phone on its side) the picture hangs lower by this much, out from behind the top bar: at the entrance, and further in. */
export const LOW = 480;
const DROP = [16, 34];
/** Upright, what a visitor walks up to in a room hangs this much lower, out from under the way back to the floor plan, where the window is high enough for the words below it. */
const HANG = 46;
/** On a phone the stops' own large pictures stay decoded within this many pictures of the visitor. */
const REACH_OUT = 40;
/** So many films are kept beside the one on show: the home's, and the rooms' fetched or left last. */
const ASIDE = 3;
/** One film goes over into the next within this time, in milliseconds. While the plan is on show the sun moves on to its next place in this time. */
const OVER = 260;
const MOVES_ON = 2400;
/** Of the pictures from the floor plan down to the first door so many are here before those from indoors are fetched as well. */
const AHEAD = 5;
/** From the floor plan down into the flat: the window is filled by the picture after this share of the way. */
const DOWN = 0.3;
/** And after this share the picture reaches the window's right and lower edge: from there on the flat goes on past its own. */
const EDGES = 0.1;
/** Into a room from the floor plan, the plan comes this many times as close, round that room; out of it, it draws back. In milliseconds. */
const CLOSE = 3.4;
export const DIVE = 420;
const RISE = 640;
/** A leap to a far place waits this long for the picture there, in milliseconds. */
const LEAP = 1200;
/**
 * The camera follows the scroll as if on a spring that never swings over: this many seconds behind, with a mouse
 * or trackpad and with a finger. A wheel scrolls in steps, and this makes one movement of them.
 */
const BEHIND = [0.17, 0.1];
/** Around the floor plan the wind and the water move (see breath.js): fetched this long after the plan is there, coming on over this time, and drawn no more often than this, in milliseconds, with a mouse and on a phone. */
const BREATH_AFTER = 250;
const BREATH_IN = 900;
const BREATH_EVERY = [12, 28];
/** Where a picture takes longer than this on the average of so many, the plan stands still. */
const TIRED = 42;
const TRIED = 40;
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
 * @param {object} opts.tour              the home or a room, see tours.js
 * @param {'dark'|'light'} opts.theme     at night or by day
 * @param {number} opts.sun                which of its places the sun is at by day, see sunPath.js
 * @param {boolean} opts.still            no travelling: the picture changes from stop to stop
 * @param {{x, y, w, h}} opts.plan        where the floor plan lies on the stage, see plan.js
 * @param {(place: object) => void} opts.onPlace   where the words may stand at each stop, after every resize
 * @param {() => object|null} opts.hour   the film of the evening or the morning that lies over the plan now, see hours.js
 * @param {() => void} opts.onReady       the tour's first picture is on the canvas
 * @param {() => void} opts.onRisen       out of a room, the floor plan has come to rest
 * @param {() => void} opts.onFail        the tour has nothing to show: its pictures did not arrive
 */
export function createWalk({ stage, canvas, tour: start, theme: first = 'dark', sun: high = 2, still = false, plan = null, hour = () => null, onPlace, onReady, onRisen, onFail }) {
  const film = createFilm(canvas, () => {
    gardens.forEach((g) => (g.there = false));
    dirty = true;
  });
  const thrifty = Boolean(navigator.connection?.saveData);
  const phone = window.matchMedia('(pointer: coarse)').matches;
  const surfaces = new Map(); // name -> { el, w, h, shown }
  let W = 1; // the stage, in the page's pixels
  let H = 1;
  let tour = start;
  let reel = null; // the pictures being shown
  let coming = null;
  const aside = new Map(); // tour -> its pictures, put by: fetched ahead, or left a moment ago
  let theme = first;
  let sun = high;
  let spare = null; // the pictures of the other time of day, fetched before the page changes over
  let want = 0; // where the reader is: a stop, or on the way to the next (1.5 is halfway from the second to the third)
  let shown = 0;
  let speed = 0; // of `shown`, in stops a second
  let dirty = true;
  let ready = false;
  let disposed = false;

  // ------------------------------------------------------------------ the pictures
  /** Fetches a tour's pictures. With `by` they are only put by, and from place `by` on. */
  const open = (of, shape, light, by = null) => {
    const stopped = new AbortController();
    const r = { tour: of, shape, light, sun: of.key === 'hall' && light === 'light' ? sun : null, by, strip: null, list: [], stops: [], about: null, over: false, close: () => (stopped.abort(), r.strip?.close()) };
    const [url, ...more] = of.films(shape, light, r.sun);
    const add = (item, blob, depth) => {
      if (!item.size || (!r.stops.includes(item.i) && (still || (thrifty && item.i % 3)))) return true; // left out, the rest goes on
      r.strip.add(item.i, blob, still ? null : depth);
      return true;
    };
    let came = 0;
    let begun;
    const under = new Promise((resolve) => (begun = resolve));
    r.ready = new Promise((resolve, reject) => {
      const whole = readPack(
        url,
        (item, blob, depth) => {
          came += 1;
          if (came === AHEAD) begun(true);
          return add(item, blob, depth);
        },
        stopped.signal,
        (items) => {
          items.forEach((it) => (r.list[it.i] = it));
          r.about = items[0];
          r.stops = r.list.filter((it) => it.stop).map((it) => it.i);
          r.strip = new Strip(r.list.length, { around: phone ? 5 : 8, key: phone ? 20 : 12, always: r.stops, reach: phone && !still ? REACH_OUT : Infinity });
          r.strip.onPicture = () => {
            dirty = true;
            r.onPicture?.();
            resolve();
          };
          r.strip.onIdle = () => r.onPicture?.();
          if (r.by != null) r.strip.putBy(Math.round(frameAt(r.by, r)));
          else r.strip.seek(Math.round(frameAt(shown, r)));
        }
      ).finally(() => begun(Boolean(r.strip)));
      Promise.allSettled([whole, ...more.map((rest) => under.then((go) => go && readPack(rest, add, stopped.signal)))])
        .then((all) => {
          const lost = all.find((a) => a.status === 'rejected');
          if (lost) throw lost.reason;
        })
        .catch((err) => {
          // a download that breaks off later leaves the pictures that arrived
          if (!r.strip?.blobs.some(Boolean)) reject(err);
        })
        .finally(() => {
          r.over = true;
          r.onPicture?.();
          r.onOver?.();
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

  /** Has a film decode what is seen from where the reader stands, and answers whether that is there: the pictures
   * on either side of him, or for a `rough` look that of the nearest stop. What never arrives is not waited for. */
  const sees = (r, rough) => {
    if (!r.strip) return false;
    const f = frameAt(still ? Math.round(shown) : shown, r);
    r.strip.seek(Math.round(f));
    const [a, b] = r.strip.beside(f);
    if (a == null && b == null) return false;
    return (r.over && !r.strip.busy.size) || (a != null && b != null && b - a <= GAP) || (rough && r.strip.bitmaps.has(r.stops[clamp(Math.round(shown), 0, r.stops.length - 1)]));
  };
  /** Has the film on show, or the one on its way, follow the reader. */
  const seek = () => {
    const r = reel?.tour === tour ? reel : coming;
    if (r?.strip) r.strip.seek(Math.round(frameAt(shown, r)));
  };

  // ------------------------------------------------------------------ the wind and the water around the floor plan
  const gardens = new Map(); // the shape, the light and the sun's place -> { key, ready, ground, shade, leaves, maps, whole, there, from, settle }, where `whole` says that it is decoded and `there` that it is on the graphics card
  let slow = null; // { sum, n } while it is being tried, or true: it takes this machine too long
  let breathed = 0;
  let wished = 0;
  const PARTS = ['ground', 'shade', 'leaves', 'maps'];
  const bedOf = (shape, light, at = sun) => `${shape} ${light}${light === 'light' ? ` ${at}` : ''}`;
  /** Fetches what moves around the plan in this shape and light, and answers once it is decoded. */
  const plant = (shape, light, at = sun) => {
    const key = bedOf(shape, light, at);
    if (still || thrifty || !film.blends || slow === true || disposed) return Promise.resolve();
    let g = gardens.get(key);
    if (g) return g.ready;
    // those of the other shape of window, or of another sun, are not needed any longer
    gardens.forEach((old, k) => {
      if (k === bedOf(shape, 'dark') || k === bedOf(shape, 'light', at)) return;
      old.close();
      gardens.delete(k);
    });
    const stopped = new AbortController();
    g = { key, there: false, from: 0, close: () => (stopped.abort(), film.scrap(key), PARTS.forEach((k) => g[k]?.close())) };
    gardens.set(key, g);
    const parts = [];
    g.ready = readPack(start.garden(shape, light, at), (item, blob) => void parts.push(createImageBitmap(blob).then((b) => (disposed || gardens.get(key) !== g ? b.close() : (g[item.name] = b)))), stopped.signal)
      .then(() => Promise.all(parts))
      .then(() => {
        g.whole = PARTS.every((k) => g[k]);
      })
      .catch((err) => {
        // without it the plan stands still
        if (err.name !== 'AbortError') console.warn(err);
      });
    return g.ready;
  };
  /** The garden of the plan that is on show, if it can move. */
  const gardenOf = (r) => (r?.tour.key === 'hall' ? gardens.get(bedOf(r.shape, r.light, r.sun)) : null);
  /** Whether the plan's picture is in what is drawn. */
  const atPlan = () => reel?.tour === tour && tour.key === 'hall' && reel.strip && frameAt(shown) < 1;
  /** Has the plan drawn again and again while something moves in it. */
  const breathe = (now, dt) => {
    if (slow === true || !atPlan()) return;
    const g = gardenOf(reel);
    if (!g && drawn >= 0 && !fade) {
      wished ||= now;
      if (now - wished > BREATH_AFTER) plant(reel.shape, reel.light, reel.sun ?? sun);
    }
    // onto the graphics card, a little at a time: first that of the picture on show, then that of the other time of day
    const next = [g, ...gardens.values()].find((o) => o?.whole && !o.there);
    if (next && film.breathes(next)) {
      next.there = true;
      next.from = next === g ? now : now - BREATH_IN;
      next.settle?.();
    }
    if (!g?.there) return;
    const filmed = Boolean(hour()); // the film has pictures of its own to show
    if (!filmed && now - breathed < BREATH_EVERY[phone ? 1 : 0]) return;
    breathed = now;
    dirty = true;
    // a machine without graphics to speak of shows the plan as it was rendered
    if (filmed || dt >= 1) return;
    slow ??= { sum: 0, n: 0 };
    slow.sum += dt * 1000;
    slow.n += 1;
    if (slow.n < TRIED) return;
    if (slow.sum / slow.n > TIRED) {
      slow = true;
      gardens.forEach((old) => old.close());
      gardens.clear();
    } else slow = { sum: 0, n: 0 };
  };
  const live = (r, i) => {
    const g = i === 0 && gardenOf(r);
    if (!g?.there) return null;
    const now = performance.now();
    const u = clamp((now - g.from) / BREATH_IN, 0, 1);
    const day = r.light === 'light' ? 1 : 0;
    const over = hour();
    return { key: g.key, life: u * u * (3 - 2 * u), time: (now / 1000) % 3600, lit: over ? lerp(day, over.lit, over.over) : day, sun: sunAt(over ? over.share : shareOf(r.sun ?? sun)), hour: over };
  };
  /** Whether the film of the evening can be drawn into the plan; without that it lies over the canvas. */
  const moves = () => slow !== true && atPlan() && Boolean(gardenOf(reel)?.there);
  /** Answers when the garden of the other time of day can move too, or when it is too long in coming. */
  const planted = (light) => {
    const g = gardens.get(bedOf(shapeOf(W, H), light));
    if (!g || g.there || !moves()) return Promise.resolve();
    return Promise.race([new Promise((r) => (g.settle = r)), new Promise((r) => setTimeout(r, 1500))]);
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
    const full = cover(at);
    if (reel.tour.key !== 'hall' || !plan || at >= DOWN) return full;
    const ease = (u) => u * u * (3 - 2 * u);
    const from = { ...plan, left: 0, boxW: W };
    const l = Object.fromEntries(Object.keys(full).map((k) => [k, lerp(from[k], full[k], ease(Math.max(0, at) / DOWN))]));
    const out = ease(clamp(at / EDGES, 0, 1));
    l.x += Math.max(0, W - l.x - l.w) * out;
    l.y += Math.max(0, H - l.y - l.h) * out;
    return l;
  };
  const cover = (at) => {
    const [pw, ph] = reel.about.shape;
    const shape = pw / ph;
    const boxW = reel.shape === 'tall' ? Math.min(W, H * WIDEST_UPRIGHT) : W; // a wide tablet held upright keeps a margin either side
    const low = reel.shape === 'wide' && H <= LOW;
    const near = aim(at, 'snug');
    // a low window is wider than the picture: in front of a thing it is seen whole, and the words have the wall beside it
    const h = lerp(Math.max(H, boxW / shape), low ? H : Math.max(H, boxW / shape), near);
    const w = h * shape;
    const half = aim(at, 'half') * h; // half the width of the thing looked at
    const u = aim(at, W / H < SLIM ? 'slim' : 'u');
    // as far right as it fits, but never closer to the left edge than the words can do with
    const to = reel.shape === 'tall' ? 0.5 : Math.max(Math.min(aim(at, 'to'), 1 - (half + W * 0.025) / W), aim(at, 'words') + half / W);
    const left = (W - boxW) / 2;
    const x = clamp(left + boxW * to - u * w, left + boxW - w, Math.max(left, left + boxW - w));
    const y = (H - h) * (reel.shape === 'tall' ? 0.2 : 0.5) + (low ? lerp(...DROP, near) : 0) + (reel.shape === 'tall' && reel.tour.key !== 'hall' ? clamp((H - 700) / 2, 0, HANG) * clamp(at - 1, 0, 1) : 0);
    return { x, y, w, h, left, boxW };
  };

  /** For each stop: the edge of the thing looked at, which the words must not cross. */
  const place = () => {
    if (reel?.tour !== tour) return;
    const spots = reel.stops.map((i, n) => {
      const it = reel.list[i];
      const l = lie(n);
      const name = it.on;
      const q = name && it.s[name];
      const half = it.aim.half / (l.w / l.h);
      const [from, to] = q ? [Math.min(q[0], q[6]), Math.max(q[2], q[4])] : [it.aim.u - half, it.aim.u + half];
      const left = l.x + from * l.w;
      // beside a door there is a bare piece of wall, up to `wall`: the door before it, or the corner
      return { left, right: l.x + to * l.w, floor: l.y + it.floor * l.h, wall: it.wall ? l.x + it.wall * l.w : 0 };
    });
    for (const [name, s] of surfaces) fit(name, s);
    // for each stop: where the labels go on the things that are in sight there
    const pins = reel.stops.map((i, n) => {
      const l = lie(n);
      const from = l.left + 34;
      const to = l.left + l.boxW - 34;
      const there = {};
      for (const [k, p] of Object.entries(reel.list[i].pins)) {
        const x = l.x + p[0] * l.w;
        // a thing cut by the window's edge keeps its label, at the edge
        if (x > from - CUT && x < to + CUT) there[k] = [clamp(x, from, to), l.y + p[1] * l.h];
      }
      return there;
    });
    onPlace?.({ tour: tour.key, shape: reel.shape, spots, pins, w: W, h: H });
  };

  /** A surface is as large, in the page's pixels, as it is seen from its own stop, so nothing on it is scaled there. */
  const fit = (name, s) => {
    const q = reel?.tour === tour && reel.list[reel.stops[s.stop]]?.s[name];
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
  let leap = null; // the picture that stays until a far place has one
  let fade = null; // the picture that is leaving: another tour's, or with still pictures the stop's before
  let zoom = null; // the floor plan coming close to a room (`in`), or drawing back from it
  let lain = null; // where the picture on show lies
  let drawn = -1; // the picture on show, or the nearer one of two
  let spot = 0; // the exact place on show
  const picture = (i) => ({ key: `${reel.tour.key}${reel.shape}${reel.light}${reel.sun ?? ''} ${i}`, ...reel.strip.bitmaps.get(i), nearest: reel.list[i].near, view: reel.list[i].view, more: reel.list[i].more, live: live(reel, i) });
  /** The same place, seen k times as close round a point of the stage. */
  const closer = (l, k, [x, y]) => ({ ...l, x: x + (l.x - x) * k, y: y + (l.y - y) * k, w: l.w * k, h: l.h * k });
  const zoomed = (l, now) => {
    if (!zoom || reel.tour.key !== 'hall') return l;
    zoom.t0 ??= now;
    const u = clamp((now - zoom.t0) / (zoom.in ? DIVE : RISE), 0, 1);
    const q = FLOORS[reel.shape][zoom.id];
    const mid = [0, 1].map((n) => (q[n] + q[n + 2] + q[n + 4] + q[n + 6]) / 4);
    const about = [l.x + mid[0] * l.w, l.y + mid[1] * l.h];
    // it gathers speed on its way in, and comes to rest on its way out
    const k = CLOSE ** (zoom.in ? u * u : (1 - u) ** 3);
    zoom.about = about;
    dirty = dirty || u < 1;
    if (u === 1 && !zoom.in) {
      zoom = null;
      onRisen?.();
    }
    return closer(l, k, about);
  };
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
    if (!reel?.strip || reel.tour !== tour) return;
    if (leap) {
      // what is on show stays until the far place can be seen, and goes over into it
      if (now < leap.until && !reel.strip.bitmaps.has(Math.round(frameAt(shown)))) {
        dirty = true;
        return;
      }
      fade = { ...leap, t0: now };
      leap = null;
    }
    const found = around(still ? reel.stops[Math.round(clamp(shown, 0, reel.stops.length - 1))] : frameAt(shown));
    if (!found) return;
    // the pictures' own place, not the reader's: they may be a few apart while a download runs
    const at = placeOf(found.f);
    const l = zoomed(lie(at), now);
    lain = l;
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
    } else {
      const all = grown(l, one.more);
      if (all.x > 0.5 || all.y > 0.5 || all.x + all.w < W - 0.5 || all.y + all.h < H - 0.5) film.put(one, null, 0, l, { spread: true });
      film.put(one, two, found.part, l, { from });
    }
    const i = Math.round(found.f);
    if (still && drawn !== i && drawn >= 0 && reel.strip.bitmaps.has(drawn)) fade = { shot: picture(drawn), l: lie(placeOf(drawn)), t0: now };
    drawn = i;
    spot = found.f;
    if (fade) {
      // the reader goes on: the plan as it was is not to stay over what he sees now
      if (fade.of && spot > 0.02 && fade.ms > OVER) Object.assign(fade, { t0: now - ((now - fade.t0) / fade.ms) * OVER, ms: OVER });
      const k = (now - fade.t0) / (fade.ms || OVER);
      if (k < 1) {
        const was = fade.about ? closer(fade.l, 1 + 0.4 * Math.max(0, k), fade.about) : fade.l; // the plan is still coming closer
        if (fade.of) fade.shot.live = live(fade.of, fade.i); // its water moves on
        film.put(fade.shot, null, 0, was, { alpha: 1 - Math.max(0, k), clip: was.boxW < W ? [was.left, was.boxW] : null, spread: was.boxW === W });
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
      // behind a door frame or a chair the rendered one is seen, which has the same on it
      let alpha = q && !it.hid?.includes(name) && !next.hid?.includes(name) ? 1 : 0;
      if (q) {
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
    fade = null;
    leap = null;
    if (reel?.tour === next.tour && reel.shape === next.shape && reel.light === next.light && ready && drawn >= 0 && reel.strip?.bitmaps.has(drawn)) {
      // the same place an hour or so later
      const was = reel;
      fade = { shot: picture(drawn), of: was, i: drawn, l: lain, t0: performance.now(), ms: MOVES_ON };
      setTimeout(() => was.close(), MOVES_ON + OVER);
    } else if (reel?.tour === next.tour || !reel?.strip) reel?.close();
    else {
      // out of one door and in at the next: what was on show goes over into the new picture, and is put by
      if (ready && drawn >= 0 && reel.strip.bitmaps.has(drawn) && reel.shape === next.shape && reel.light === next.light) fade = { shot: picture(drawn), l: lain, about: zoom?.in && zoom.about, t0: performance.now() };
      putBy(reel, drawn);
      tidy();
    }
    if (zoom?.in) zoom = null;
    reel = next;
    if (!fade) film.forget();
    drawn = -1;
    reel.by = null;
    reel.strip.putBy(null);
    reel.strip.seek(Math.round(frameAt(shown)));
    place();
    dirty = true;
  };
  /** Keeps pictures for later, with only number i decoded; those kept longest go, but never the home's. */
  const putBy = (r, i) => {
    r.strip?.putBy(Math.max(0, i));
    aside.get(r.tour)?.close();
    aside.delete(r.tour);
    aside.set(r.tour, r);
    for (const [t, old] of aside) {
      if (aside.size <= ASIDE) break;
      if (t.key === 'hall' || t === r.tour) continue;
      old.close();
      aside.delete(t);
    }
  };
  /** Pictures put by for another shape of window or time of day are let go, and no longer fetched. */
  const tidy = () => {
    for (const [t, r] of aside) {
      if (suits(r)) continue;
      r.close();
      aside.delete(t);
    }
  };
  /** Whether these are the pictures of the tour, for this window and time of day. */
  const suits = (r, light = theme) => r.shape === shapeOf(W, H) && r.light === light && (r.sun == null || r.sun === sun);
  const fits = (r) => r?.tour === tour && suits(r);
  const choose = () => {
    tidy();
    if (fits(coming)) return;
    coming?.close();
    coming = null;
    if (fits(reel)) return;
    const next = aside.get(tour) || open(tour, shapeOf(W, H), theme);
    aside.delete(tour);
    coming = next;
    next.by = null;
    next.strip?.putBy(null);
    const look = () => {
      if (disposed || coming !== next || !sees(next, true)) return;
      coming = null;
      next.onPicture = null;
      take(next);
    };
    next.onPicture = look;
    next.ready.then(look, (err) => {
      next.close();
      if (disposed || coming !== next) return;
      coming = null;
      console.error(err);
      if (reel?.tour !== tour) onFail?.();
    });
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
    const past = (now - last) / 1000;
    const dt = Math.min(0.05, past);
    last = now;
    if (shown !== want) {
      follow(dt);
      seek();
      dirty = true;
    }
    breathe(now, past);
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
  window.addEventListener('online', choose); // what did not arrive is asked for again
  resize();
  seen.observe(stage);
  ro.observe(stage);
  run();

  /** Fetches the room as it is at the other time of day, and answers once it can be shown from where the reader stands. */
  const prepare = (next) => {
    const shape = shapeOf(W, H);
    if (spare?.tour === tour && suits(spare, next)) return spare.set;
    drop();
    if (next === theme) return Promise.resolve();
    if (tour.key === 'hall') plant(shape, next);
    const r = open(tour, shape, next);
    spare = r;
    r.set = new Promise((resolve) => {
      const look = () => sees(r) && resolve();
      r.settle = resolve;
      r.onPicture = look;
      r.ready.then(look, resolve);
    });
    return r.set;
  };
  /** Nobody waits for the other time of day any longer. */
  const drop = () => {
    spare?.settle();
    spare?.close();
    spare = null;
  };
  /** The page has changed over: the other room is on show at once, or as soon as it is here. */
  const show = (next) => {
    if (next === theme) return;
    theme = next;
    if (spare?.tour === tour && suits(spare) && spare.strip?.bitmaps.size) {
      const r = spare;
      spare = null;
      r.onPicture = null;
      coming?.close();
      coming = null;
      tidy();
      take(r);
      draw(performance.now());
      return;
    }
    drop();
    choose();
  };

  /** The sun has gone on to another of its places: what is seen from above goes over into that. */
  const sunTo = (place) => {
    if (place === sun) return;
    sun = place;
    if (spare?.sun != null) drop();
    wished = 0;
    const gone = [...aside].filter(([, r]) => !suits(r));
    choose();
    gone.forEach(([t, r]) => t !== tour && warm(t, r.by ?? 0).catch(() => {}));
  };

  /** Fetches a tour ahead of the visitor, to be entered at place `at`, and answers once that can be shown. */
  const warm = (of, at = 0) => {
    if (of === tour) return Promise.resolve();
    tidy();
    let r = aside.get(of);
    if (!r) {
      r = open(of, shapeOf(W, H), theme, at);
      putBy(r, 0);
      r.ready.catch(() => {
        if (aside.get(of) === r) aside.delete(of);
        r.close();
      });
    } else {
      r.by = at;
      r.strip?.putBy(Math.round(frameAt(at, r)));
    }
    return r.ready;
  };
  /** Goes over to another tour, at place `at` of it; onto the floor plan it draws back from the room `from`. Answers whether that can be seen at once. */
  const enter = (of, at, from = null) => {
    if (of === tour) return true;
    if (from) zoom = { id: from };
    else if (!zoom?.in) zoom = null;
    tour = of;
    want = at;
    shown = at;
    speed = 0;
    coming?.close();
    coming = null;
    tidy();
    const r = aside.get(of);
    // back before the pictures of the tour in between had come: those of this one never went
    const never = fits(reel);
    const quick = never || Boolean(r?.strip?.bitmaps.has(Math.round(frameAt(at, r))));
    ready = quick;
    if (never) {
      fade = null;
      seek();
      place();
    } else if (quick) {
      aside.delete(of);
      take(r);
    }
    if (quick) draw(performance.now());
    else choose();
    // the page is about to change over: now it waits for this tour's pictures
    if (spare) {
      const { light, settle } = spare;
      spare.settle = () => {};
      prepare(light).then(settle);
    }
    return quick;
  };
  /** What is at a place of the stage, seen from the stop the reader is at: the room of a door ({ door }), the stop of a thing that hangs in a room ({ stop }), or null. */
  const thingAt = (x, y) => {
    if (drawn < 0 || reel?.tour !== tour) return null;
    const at = placeOf(drawn);
    const { doors = {}, s: things } = reel.list[reel.stops[Math.round(at)]];
    const l = lie(at);
    const [u, v] = [(x - l.x) / l.w, (y - l.y) / l.h];
    // the corners go round the door: inside, the place is on the same side of all four edges
    const inside = (q) => {
      const side = [0, 2, 4, 6].map((k) => Math.sign((q[(k + 2) % 8] - q[k]) * (v - q[k + 1]) - (q[(k + 3) % 8] - q[k + 1]) * (u - q[k])));
      return side.every((n) => n === side[0]);
    };
    const door = Object.keys(doors).find((k) => inside(doors[k]));
    if (door) return { door };
    const thing = Object.keys(things).find((k) => surfaces.has(k) && inside(things[k]));
    return thing ? { stop: surfaces.get(thing).stop } : null;
  };

  return {
    /** Answers when the pictures of the tour on show have all come. */
    arrived: () => (!reel || reel.over ? Promise.resolve() : new Promise((r) => (reel.onOver = r))),
    prepare,
    show,
    sunTo,
    moves,
    planted,
    warm,
    enter,
    thingAt,
    /** From the floor plan the visitor goes into a room: the plan comes close to it, until another tour is entered. */
    dive: (id) => {
      zoom = { id, in: true };
      dirty = true;
    },
    /** Asks once more for pictures that did not arrive. */
    retry: choose,
    /** The floor plan's place on the stage has changed. */
    frame: (box) => {
      plan = box;
      if (tour.key !== 'hall') return;
      place();
      dirty = true;
    },
    /** Where the reader is: 0 at the first stop, 1 at the second, and between them on the way. He walks there, is there at once (`jump`), or sees one place go over into the other ('leap'). */
    walkTo: (at, jump = false) => {
      want = at;
      if (!jump) return;
      if (jump === 'leap' && drawn >= 0 && reel?.tour === tour && reel.strip.bitmaps.has(drawn)) leap = { shot: picture(drawn), l: lie(placeOf(drawn)), until: performance.now() + LEAP };
      shown = at;
      speed = 0;
      seek();
      dirty = true;
    },
    /** Takes an element down again. */
    unhang: (name, el) => {
      if (surfaces.get(name)?.el === el) surfaces.delete(name);
    },
    /** Hangs an element on a surface of the room; `stop` is where it is looked at. */
    hang: (name, el, { stop }) => {
      const s = { el, w: 1, h: 1, stop, alpha: null };
      surfaces.set(name, s);
      fit(name, s);
      dirty = true;
    },
    state: () => ({ tour: tour.key, aside: [...aside].map(([t, r]) => `${t.key}:${r.strip?.bitmaps.size || 0}`), want, shown, drawn, spot, shape: reel?.shape, light: reel?.light, sun: reel?.sun, stops: reel?.stops, have: reel?.strip?.blobs.filter(Boolean).length, decoded: reel?.strip?.bitmaps.size, breath: slow === true ? 'tired' : Boolean(gardenOf(reel)?.there), W, H }),
    dispose: () => {
      disposed = true;
      cancelAnimationFrame(raf);
      document.removeEventListener('visibilitychange', run);
      window.removeEventListener('online', choose);
      seen.disconnect();
      ro.disconnect();
      reel?.close();
      coming?.close();
      gardens.forEach((g) => g.close());
      gardens.clear();
      drop();
      aside.forEach((r) => r.close());
      film.close();
      surfaces.clear();
    }
  };
}
