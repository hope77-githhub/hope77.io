// What lies over the picture of the house and is part of the page: the live screens and boards on its surfaces, the names over what one can
// go to, and what a press on the picture leads to. Where each of them is seen is worked out anew with every move.
import { DESK, HALL } from '../walk/tours';
import { clamp, lerp, matrixOnto } from './houseView';
import { DOORS, KEPT, SPOTS, THINGS, whereIs } from './route';

/**
 * @param {object} now  how things stand, always as they are at the moment it is asked:
 *   tour, shape, views, W, H    the tour, and the stage
 *   shown, flight, ready        where one is in the tour, whether one is on the way to another, and whether there is a picture
 *   eye                         where one stands, in metres
 *   corners                     room -> name of a surface -> its corners
 *   lie(stop)                   the picture's place on the stage at a stop
 *   project(point)              where a point is seen from here: [x, y, how far off], or null
 *   seenFrom(stop, points)      and from a stop
 *   onPlan(x, y, project)       which house of the plan on the desk lies there
 * @param {(place: object) => void} onPlace   where the words may stand at each stop, after every resize
 */
export function createOverlay(now, onPlace) {
  const surfaces = new Map(); // name -> { el, w, h, stop, seen, alpha }
  const labels = new Map(); // id -> element

  /** The corners of a live surface. Upright, the board on the wall is as wide as a phone can show it: its middle part. */
  const cornersOf = (name) => {
    const q = now.corners[now.tour.key]?.[name];
    if (!q || name !== 'wall' || now.shape === 'wide') return q;
    const k = (1 - 1.227 / 1.7) / 2;
    const between = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
    return [between(q[0], q[1], k), between(q[0], q[1], 1 - k), between(q[3], q[2], 1 - k), between(q[3], q[2], k)];
  };
  const fit = (name, s) => {
    const q = cornersOf(name);
    if (!q || !now.views[s.seen]) return;
    const c = now.seenFrom(s.seen, q);
    if (c.some((p) => !p)) return;
    s.w = Math.max(1, Math.round(c[1][0] - c[0][0]));
    s.h = Math.max(1, Math.round(c[3][1] - c[0][1]));
    s.el.style.width = `${s.w}px`;
    s.el.style.height = `${s.h}px`;
    // what the window's right edge takes off it: its contents keep clear of that part
    s.el.style.setProperty('--ld-cut', `${Math.round(clamp(Math.max(c[1][0], c[2][0]) - now.W, 0, s.w / 2))}px`);
  };
  /** For each stop: the edge of the thing looked at, which the words must not cross, and where the labels go. */
  const layOut = () => {
    const { tour, views, W, H } = now;
    if (!views.length) return;
    const spots = views.map((v, n) => {
      const l = now.lie(n);
      const q = v.on && cornersOf(v.on);
      const c = q && now.seenFrom(n, q);
      const half = v.aim.half / (l.w / l.h);
      const [from, to] = c?.every(Boolean) ? [Math.min(c[0][0], c[3][0]), Math.max(c[1][0], c[2][0])] : [l.x + (v.aim.u - half) * l.w, l.x + (v.aim.u + half) * l.w];
      return { left: from, right: to, floor: l.y + v.floor * l.h, wall: 0 };
    });
    for (const [name, s] of surfaces) fit(name, s);
    const inside = tour === HALL ? null : SPOTS[Number(tour.key.slice(1))];
    const pins = views.map((_, n) => {
      if (!inside || n !== 1) return {};
      const ids = Object.keys(inside);
      const c = now.seenFrom(n, ids.map((k) => inside[k]));
      return Object.fromEntries(ids.map((k, i) => [k, c[i] && [clamp(c[i][0], 34, W - 34), c[i][1]]]).filter(([, p]) => p));
    });
    onPlace?.({ tour: tour.key, shape: now.shape, spots, pins, w: W, h: H });
  };
  /** Puts every live surface where it is seen from here. */
  const lay = () => {
    const { W, H, shown } = now;
    // the board on the desk from near by, and what hangs in a room once one is inside
    const near = now.flight ? false : now.tour === HALL ? Math.abs(shown - DESK) < 0.34 : shown > 0.55;
    for (const [name, s] of surfaces) {
      const q = cornersOf(name);
      const c = q && q.map(now.project);
      let alpha = c && c.every(Boolean) && near ? 1 : 0;
      if (alpha) {
        const flat = c.flatMap(([x, y]) => [x, y]);
        const xs = c.map((p) => p[0]);
        const ys = c.map((p) => p[1]);
        // from behind, or out of sight
        const front = (c[1][0] - c[0][0]) * (c[3][1] - c[0][1]) - (c[1][1] - c[0][1]) * (c[3][0] - c[0][0]) > 0;
        if (!front || Math.max(...xs) < 0 || Math.max(...ys) < 0 || Math.min(...xs) > W || Math.min(...ys) > H) alpha = 0;
        else s.el.style.transform = matrixOnto(s.w, s.h, flat);
      }
      if (alpha !== s.alpha) {
        s.el.style.opacity = String(alpha);
        s.el.style.visibility = alpha ? 'visible' : 'hidden';
        s.alpha = alpha;
      }
    }
  };
  /** Where each thing one can go to has its name, and how near one has to be to read it. */
  const placeOfLabel = (id) => {
    const here = whereIs(now.eye);
    // from outside there is nothing to name yet, and in the depth of a room neither
    if (here === 'front' || here === 'room') return null;
    if (KEPT[id]) return here === 'lounge' || here === 'hall' ? [KEPT[id], 11] : null;
    if (DOORS[id]) return [DOORS[id].label, here === 'hall' || here === 'lounge' ? 0 : here === 'park' ? 30 : 24];
    if (id === 'window') return [THINGS.window.label, here === 'end' || here === 'park' ? 30 : 12];
    return THINGS[id] && (here === 'hall' || here === 'back') ? [THINGS[id].label, 16] : null;
  };
  const name = () => {
    const { W, H } = now;
    const taken = [];
    // at the desk the board has all the names, and nothing may lie over it
    const named = now.tour === HALL && !now.flight && Math.abs(now.shown - DESK) > 0.34;
    const seen = [...labels].map(([id, el]) => {
      const found = named ? placeOfLabel(id) : null;
      const c = found && now.project(found[0]);
      return { el, c, far: found?.[1] };
    });
    // the nearest first: one that would lie over it is left out
    seen.sort((a, b) => (a.c?.[2] ?? Infinity) - (b.c?.[2] ?? Infinity));
    for (const { el, c, far } of seen) {
      let on = Boolean(c && c[2] < far && c[2] > 1.6 && c[0] > 30 && c[0] < W - 30 && c[1] > 70 && c[1] < H - 20);
      if (on) {
        const half = (el.ldWidth ??= el.firstElementChild?.offsetWidth || 90) / 2 + 5;
        on = !taken.some(([x, y, h]) => Math.abs(x - c[0]) < h + half && Math.abs(y - c[1]) < 36);
        if (on) taken.push([c[0], c[1], half]);
      }
      if (on) el.style.transform = `translate(${c[0].toFixed(1)}px, ${c[1].toFixed(1)}px)`;
      if (el.dataset.on !== String(on)) el.dataset.on = String(on);
      if (on) el.style.setProperty('--far', String(clamp((c[2] - 6) / 22, 0, 1).toFixed(2)));
    }
  };

  /** Whether the place of the stage lies in four corners seen from here. */
  const inside = (points, x, y) => {
    const c = points.map(now.project);
    if (c.some((p) => !p)) return false;
    const side = c.map(([x0, y0], i) => {
      const [x1, y1] = c[(i + 1) % 4];
      return Math.sign((x1 - x0) * (y - y0) - (y1 - y0) * (x - x0));
    });
    return side.every((n) => n === side[0]);
  };
  const thingAt = (x, y) => {
    const { tour } = now;
    if (!now.ready || now.flight) return null;
    if (tour === HALL && Math.abs(now.shown - DESK) < 0.3) {
      const found = now.onPlan?.(x, y, now.project);
      if (found) return found;
    }
    if (tour === HALL) {
      const ids = [...Object.keys(DOORS), ...Object.keys(THINGS)].filter((id) => placeOfLabel(id) && inside((DOORS[id] || THINGS[id]).corners, x, y));
      if (!ids.length) return null;
      // one behind the other: the nearest
      const far = (id) => Math.hypot(...(DOORS[id] || THINGS[id]).label.map((v, i) => v - now.eye[i]));
      const [id] = ids.sort((a, b) => far(a) - far(b));
      return THINGS[id] && id !== 'window' ? { stop: HALL.indexOf(id), id } : { door: id, id };
    }
    const found = Object.keys(now.corners[tour.key] || {}).find((k) => surfaces.has(k) && inside(cornersOf(k), x, y));
    return found ? { stop: surfaces.get(found).stop, id: found } : null;
  };

  return {
    layOut,
    lay,
    name,
    thingAt,
    unhang: (id, el) => {
      if (surfaces.get(id)?.el === el) surfaces.delete(id);
    },
    /** Hangs an element on a surface of the room; `stop` is where it is looked at, and it is as sharp as it has to be from there, or from `seen`. */
    hang: (id, el, { stop, seen = stop }) => {
      const s = { el, w: 1, h: 1, stop, seen, alpha: null };
      surfaces.set(id, s);
      fit(id, s);
    },
    /** Gives a thing in the hall its label. */
    label: (id, el) => {
      if (el) labels.set(id, el);
      else labels.delete(id);
    },
    /** The names are in another language now, and have another width. */
    renamed: () => labels.forEach((el) => delete el.ldWidth),
    dispose: () => {
      surfaces.clear();
      labels.clear();
    }
  };
}
