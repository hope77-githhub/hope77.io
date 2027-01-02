// The building in photographs: for a phone, which would be held up by drawing it live, and wherever that does not work. At every place the
// walk comes to there is a picture of what is seen from there, taken out of the same building (places.js). It is asked in the same words as
// the live one (houseEngine.js), and what hangs in the rooms lies over the pictures just as it does there.
import { surfaces } from '../../../assets/house/house.json';
import { BEFORE } from '../../../data/versions';
import { shapeOf } from '../walk/shape';
import { HALL } from '../walk/tours';
import { createOverlay } from './houseOverlay';
import { clamp, lie as lieOf, matrixOnto, seenBy, windowOf } from './houseView';
import { ACROSS, DOWN, PHOTOS, nameOf } from './places';
import { BAYS, intoBay } from './plan';
import { thenOf, viewsOf } from './route';
import { signTexts } from './signTexts';

const FILES = import.meta.glob('../../../assets/house/places/*.webp', { query: '?url', import: 'default', eager: true });
const fileOf = (name, shape, day) => FILES[`../../../assets/house/places/${name}-${shape}-${day ? 'day' : 'night'}.webp`];

/** One place goes over into the next within so many ms, and the one that is left comes so much nearer meanwhile, as if one walked on into it. */
const OVER = 460;
const NEARER = 0.16;
/** So much of that he sees under his hand, before he is halfway. */
const UNDER_HAND = 0.14;
/** A picture that is still on its way is waited for so long, in ms; then its small one comes first. */
const PATIENCE = 180;
/** So many pictures are kept at hand: a phone has no room for all of them. What comes again after that is still in the browser's store. */
const KEPT = 10;
/** An upright picture is made larger by no more than this, to fill a window that is wider. */
const LARGER = 1.5;

/** Where things hang in every room. */
const corners = { hall: { directory: surfaces.villa.directory } };
for (const bay of BAYS) {
  corners[bay.key] = Object.fromEntries(Object.entries(surfaces[`room.${bay.part}`]).map(([name, q]) => [name, q.map((p) => intoBay(bay, p))]));
  if (BEFORE[bay.project]) corners[bay.key].then = thenOf(bay);
}

/** The corners of a piece of writing in the building: top left, top right, bottom right, bottom left. */
const cornersOfSign = ({ w, h, at, turn, bay }) => {
  const [x, y, z] = bay ? intoBay(bay, at) : at;
  const way = turn + (bay?.turned ? Math.PI : 0);
  return [[-1, 1], [1, 1], [1, -1], [-1, -1]].map(([a, b]) => [x + (a * w * Math.cos(way)) / 2, y + (b * h) / 2, z - (a * w * Math.sin(way)) / 2]);
};

export async function createPhotos({ stage, canvas, tour: start, theme: first = 'dark', lang: spoken = 'ko', still = false, onPlace, onLoad, onReady, onFail }) {
  let W = 1;
  let H = 1;
  let shape = 'wide';
  let tour = start;
  let views = [];
  let at = 0; // where the reader is: a stop, or on the way to the next
  let day = first === 'light';
  let ready = false;
  let resting = false;
  let disposed = false;
  let crossing = false; // one place goes over into another
  let turns = 0;
  let sheet = null; // the photograph on top: { el, i, name, come, signs, scale }
  let raf = 0;

  const album = document.createElement('div');
  album.className = 'ld-room-film ld-photos';
  album.setAttribute('aria-hidden', 'true');
  canvas.after(album);

  let lang = spoken;
  const { pieces, ready: lettered } = signTexts();
  const write = () => {
    pieces.forEach((p) => p.write(lang));
    sheet?.signs.forEach((s) => {
      s.el.getContext('2d').clearRect(0, 0, s.el.width, s.el.height);
      s.write();
    });
  };
  lettered.then(() => !disposed && write());

  // ------------------------------------------------------------------ the pictures
  const kept = new Map(); // address -> a promise of the picture, ready to be shown
  const load = (url) => {
    if (!kept.has(url)) {
      const img = new Image();
      img.src = url;
      const come = img.decode().then(() => {
        come.here = true;
        return img;
      });
      come.catch(() => kept.delete(url));
      kept.set(url, come);
    }
    const come = kept.get(url);
    // the one asked for last is the last to go
    kept.delete(url);
    kept.set(url, come);
    if (kept.size > KEPT) kept.delete(kept.keys().next().value);
    return come;
  };
  const within = (ms, p) => Promise.race([p, new Promise((r) => setTimeout(r, ms))]);
  const small = () => fileOf('small', shape, day);
  /** What lies next to where he is comes ahead of him. */
  const ahead = () => {
    if (resting || navigator.connection?.saveData) return;
    const i = Math.round(at);
    for (const k of [i + 1, i - 1]) {
      const url = tour.stops[k] && !(tour === HALL && k === 0) && fileOf(nameOf(tour, k), shape, day);
      if (url) load(url).catch(() => {});
    }
  };

  // ------------------------------------------------------------------ where they lie, and what is seen
  const lie = (i) => {
    const l = lieOf({ tour, views, shape, W, H }, i);
    if (shape !== 'tall' || W <= l.boxW) return l;
    // a window wider than an upright picture: it comes nearer, round the height of the eyes
    const k = Math.min(LARGER, W / l.boxW);
    const [, , foot, top] = views[i].win;
    const eyes = l.y + (l.h * top) / (top - foot);
    return { ...l, x: W / 2 - (W / 2 - l.x) * k, y: eyes - (eyes - l.y) * k, w: l.w * k, h: l.h * k };
  };
  const poseOf = (i) => {
    const v = views[i];
    return { ...v, win: windowOf(v.win, lie(i), W, H) };
  };
  /** What one walks up to: the point straight ahead at the height of the eyes. */
  const farOff = (i) => {
    const { win: [l, r, f, t] } = poseOf(i);
    return [(W * -l) / (r - l), (H * t) / (t - f)];
  };
  const place = () => clamp(Math.round(at), 0, views.length - 1);
  const nearer = () => (still ? 1 : 1 + UNDER_HAND * Math.max(0, at - place()));
  const over = createOverlay(
    {
      get tour() { return tour; },
      get shape() { return shape; },
      get views() { return views; },
      get W() { return W; },
      get H() { return H; },
      get shown() { return at; },
      get flight() { return crossing; },
      get ready() { return ready; },
      get eye() { return views[place()].eye; },
      corners,
      lie,
      project: (p) => {
        const i = place();
        const c = seenBy(poseOf(i), W, H)(p);
        if (!c) return null;
        const [[x0, y0], k] = [farOff(i), nearer()];
        return [x0 + (c[0] - x0) * k, y0 + (c[1] - y0) * k, c[2] / k];
      },
      seenFrom: (i, points) => {
        const see = seenBy(poseOf(i), W, H);
        return points.map((p) => p && see(p));
      }
    },
    onPlace
  );

  // ------------------------------------------------------------------ one sheet of the album
  const fit = (s) => {
    const l = lie(s.i);
    const [x, y] = farOff(s.i);
    for (const sign of s.signs) {
      // what is written on the walls there, in the language of the page
      const c = sign.corners.map(seenBy(views[s.i], l.w, l.h));
      const seen = c.every(Boolean) && (c[1][0] - c[0][0]) * (c[3][1] - c[0][1]) - (c[1][1] - c[0][1]) * (c[3][0] - c[0][0]) > 0;
      sign.el.hidden = !seen;
      if (!seen) continue;
      const [w, h] = [Math.hypot(c[1][0] - c[0][0], c[1][1] - c[0][1]), Math.hypot(c[3][0] - c[0][0], c[3][1] - c[0][1])];
      Object.assign(sign.el.style, { width: `${w}px`, height: `${h}px`, transform: matrixOnto(w, h, c.flatMap(([a, b]) => [a, b])) });
    }
    Object.assign(s.el.style, { left: `${l.x}px`, top: `${l.y}px`, width: `${l.w}px`, height: `${l.h}px`, transformOrigin: `${x - l.x}px ${y - l.y}px` });
  };
  const sheetOf = (i) => {
    const name = nameOf(tour, i);
    const el = document.createElement('div');
    el.className = 'ld-photo';
    const url = fileOf(name, shape, day);
    const come = url ? load(url) : Promise.reject(new Error(`no picture of ${name}`));
    const put = (img) => {
      const own = img.cloneNode();
      own.alt = '';
      own.draggable = false;
      el.prepend(own);
    };
    const signs = pieces
      .filter((p) => p.id === (tour === HALL ? tour.stops[i].id : tour.key) && (tour === HALL || i < 2))
      .map((p) => {
        const own = document.createElement('canvas');
        own.className = p.paper ? 'is-paper' : '';
        own.width = p.canvas.width;
        own.height = p.canvas.height;
        return { el: own, corners: cornersOfSign(p), write: () => own.getContext('2d').drawImage(p.canvas, 0, 0) };
      });
    const s = { el, i, name, come, signs, scale: 1 };
    signs.forEach((sign) => {
      sign.write();
      el.append(sign.el);
    });
    if (!come.here && small()) {
      // the small one, out of the sheet they all lie on
      const n = PHOTOS.findIndex((p) => p.name === name);
      el.style.backgroundImage = `url("${small()}")`;
      el.style.backgroundSize = `${ACROSS * 100}% ${DOWN * 100}%`;
      el.style.backgroundPosition = `${((n % ACROSS) / (ACROSS - 1)) * 100}% ${(Math.floor(n / ACROSS) / Math.max(1, DOWN - 1)) * 100}%`;
    }
    come.then(put, () => {});
    fit(s);
    return s;
  };
  /** Turns over to the place he is at. */
  const turn = async ({ walks = true } = {}) => {
    const mine = ++turns;
    const next = sheetOf(place());
    crossing = true;
    over.lay();
    over.name();
    if (!next.come.here) await within(PATIENCE, next.come.catch(() => {}));
    if (disposed || mine !== turns) return; // he has gone on
    const old = sheet;
    sheet = next;
    album.append(next.el);
    if (old) {
      const how = { duration: still ? 200 : OVER, easing: 'cubic-bezier(0.3, 0, 0.3, 1)', fill: 'both' };
      const comes = next.el.animate([{ opacity: 0 }, { opacity: 1 }], how);
      if (walks && !still) old.el.animate([{ transform: `scale(${old.scale})` }, { transform: `scale(${old.scale + NEARER})` }], how);
      await comes.finished.catch(() => {});
      comes.cancel();
      old.el.remove();
    }
    if (disposed || mine !== turns) return;
    crossing = false;
    draw();
    ahead();
  };

  // ------------------------------------------------------------------ drawing is laying things out
  const draw = () => {
    raf = 0;
    if (disposed || !sheet || !ready) return;
    if (sheet.i === place() && !crossing) {
      sheet.scale = nearer();
      sheet.el.style.transform = sheet.scale === 1 ? '' : `scale(${sheet.scale.toFixed(4)})`;
    }
    over.lay();
    over.name();
  };
  const soon = () => {
    raf ||= requestAnimationFrame(draw);
  };
  const resize = () => {
    const was = shape;
    W = Math.max(1, stage.clientWidth);
    H = Math.max(1, stage.clientHeight);
    shape = shapeOf(W, H);
    views = viewsOf(tour, shape);
    over.layOut();
    if (!sheet) return;
    if (shape !== was) turn({ walks: false });
    else fit(sheet);
    soon();
  };
  const ro = new ResizeObserver(resize);
  resize();
  ro.observe(stage);

  const begin = async () => {
    try {
      onLoad?.(0.1);
      const sheetUrl = small();
      if (sheetUrl) load(sheetUrl).catch(() => {});
      const url = fileOf(nameOf(tour, place()), shape, day);
      if (!url) throw new Error('there are no photographs of the building');
      await within(4000, load(url)); // after that the small one will do
      if (disposed) return;
      onLoad?.(1);
      album.replaceChildren();
      sheet = null;
      ready = true;
      await turn();
      if (disposed) return;
      onReady?.('photo');
    } catch (err) {
      if (!disposed) onFail?.(err);
    }
  };
  setTimeout(begin); // he may still be told where to stand

  return {
    enter: (of, to) => {
      if (of === tour) return true;
      tour = of;
      views = viewsOf(tour, shape);
      at = to;
      over.layOut();
      if (!ready) return false;
      turn();
      return true;
    },
    walkTo: (to, jump = false) => {
      const was = place();
      at = to;
      if (!ready) return;
      if (place() !== was) turn({ walks: Boolean(jump) || place() > was });
      soon();
    },
    /** The page is about to change its light. */
    prepare: async (next) => {
      const url = fileOf(nameOf(tour, place()), shape, next === 'light');
      if (url && !resting) await within(3000, load(url).catch(() => {}));
    },
    show: (next) => {
      if (day === (next === 'light')) return;
      day = next === 'light';
      if (ready) turn({ walks: false });
    },
    rest: (v) => {
      resting = v;
      if (ready && !v) ahead();
    },
    /** A room that may be gone to next. */
    warm: (of) => {
      const url = of?.stops && fileOf(nameOf(of, 1), shape, day);
      return url ? load(url).catch(() => {}) : Promise.resolve();
    },
    retry: begin,
    leaveBehind: () => {
      const last = album.cloneNode(true);
      last.className = 'ld-house-over ld-photos';
      last.style.opacity = 1;
      album.after(last);
      return () => last.animate([{ opacity: 1 }, { opacity: 0 }], { duration: OVER, fill: 'forwards' }).finished.finally(() => last.remove());
    },
    hang: (id, el, how) => {
      over.hang(id, el, how);
      soon();
    },
    unhang: over.unhang,
    label: (id, el) => {
      over.label(id, el);
      soon();
    },
    write: (next) => {
      lang = next;
      write();
      over.renamed();
      soon();
    },
    thingAt: over.thingAt,
    // a photograph does not turn, and the sun in it stands still
    sunTo: () => {},
    point: () => {},
    grab: () => {},
    turnBy: () => {},
    letGo: () => {},
    nudge: () => {},
    leanTo: () => {},
    state: () => ({ tour: tour.key, at, place: sheet?.name, ready, crossing, level: 'photo' }),
    dispose: () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      over.dispose();
      album.remove();
      kept.clear();
    }
  };
}
