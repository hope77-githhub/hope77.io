// The change from day to night over the floor plan, and back: a short film each way. The one begins where the sun
// stands, which goes down over the water, and the lamps come on; in the other it rises over the garden and goes on
// to where it stands now. Both films hold the whole day (see sunPath.js) and the dusk or the dawn. Where the plan's wind and water move (see breath.js) it is drawn into
// the walk's canvas with them, and else it lies over it. The page takes on its other colours at dusk, and when the
// film is over the plan's own picture is there in its place.
import nightWide from '../../../assets/video/hours/wide-night.mp4';
import dayWide from '../../../assets/video/hours/wide-day.mp4';
import nightTall from '../../../assets/video/hours/tall-night.mp4';
import dayTall from '../../../assets/video/hours/tall-day.mp4';

const FILMS = { wide: { dark: nightWide, light: dayWide }, tall: { dark: nightTall, light: dayTall } };
/** Where the films lie: left, top, width and height, in shares of the plan's own frame. */
const BOX = { wide: [-0.15614, -0.42, 1.35229, 1.84], tall: [-0.09152, -0.34, 1.28304, 1.46] };
/** The pictures of a film: 48 a second, so many steps from sunrise to sunset, and so many from there to the night. */
const FPS = 48;
const DAY = 104;
const NIGHT = 56;
/** The picture with which the page changes over: as the sun goes down, and shortly before it is up. Its words have to be read on both. */
const TURN = { dark: 98, light: 42 };
/** At dusk and at dawn only the light moves: a little slower that can be seen. What there is of the day goes by in about so many seconds. */
const RATE = 0.82;
const HASTE = 1.15;
/** Within so many pictures the sun comes to rest. */
const REST = 22;
/** How long a press waits for its film; after that the page changes over without it. */
const PATIENCE = 900;
/** The film comes in over the plan's picture, and goes out over the next one. */
const IN = 140;
const OUT = 320;
const CUT = 140;

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
/** The hour a film is at: the share of the day that is over, and the share of the way from sunset to the night (at dawn from the night's end back to it). */
const hourOf = (to, time) => {
  const n = time * FPS - 0.5;
  return to === 'dark' ? { share: clamp(n / DAY, 0, 1), night: clamp((n - DAY) / NIGHT, 0, 1) } : { share: clamp((n - NIGHT) / DAY, 0, 1), night: clamp(1 - n / NIGHT, 0, 1) };
};
/** And where in a film that hour is, in seconds. */
const timeOf = (to, { share, night }) => ((to === 'dark' ? (night > 0 ? DAY + night * NIGHT : share * DAY) : night > 0 ? (1 - night) * NIGHT : NIGHT + share * DAY) + 0.5) / FPS;

/**
 * @param {HTMLElement} box   lies where the films' picture belongs
 * @param {() => Promise<void>} onOver   brings the plan's own picture on, under the film
 * @param {() => boolean} drawn   whether the film can be drawn into the plan, by way of `now`
 */
export function createHours(box, onOver, drawn) {
  const films = new Map(); // address -> { el, there, loading }
  let on = null; // the film on show: { film, to, turn } where `turn` lets the page change over
  let inside = null; // the film that is drawn into the plan: { el, shape, to, from, till, t0, ms }, going from one strength to another
  let asked = 0;
  let raf = 0;

  const film = (shape, to) => {
    const url = FILMS[shape][to];
    let f = films.get(url);
    if (f) return f;
    const el = document.createElement('video');
    Object.assign(el, { muted: true, playsInline: true, disablePictureInPicture: true });
    f = { el, there: false };
    f.loading = fetch(url)
      .then((r) => (r.ok ? r.blob() : Promise.reject(new Error(`${url}: ${r.status}`))))
      .then(
        (blob) =>
          new Promise((resolve, reject) => {
            el.onloadeddata = resolve;
            el.onerror = () => reject(el.error);
            el.preload = 'auto';
            el.src = URL.createObjectURL(blob);
          })
      )
      .then(() => {
        f.there = true;
      })
      .catch(() => {
        films.delete(url); // asked for again the next time
        el.remove();
      });
    films.set(url, f);
    box.append(el);
    return f;
  };
  /** How much of the film in the plan there is. */
  const strength = () => inside && inside.from + (inside.till - inside.from) * Math.min(1, (performance.now() - inside.t0) / inside.ms);
  const hide = (f, ms) => {
    if (inside?.el === f.el) Object.assign(inside, { from: strength(), till: 0, t0: performance.now(), ms });
    f.el.style.transition = `opacity ${ms}ms ease`;
    f.el.style.opacity = '0';
    setTimeout(() => on?.film !== f && f.el.pause(), ms);
  };
  /** Takes the film away; what the page still waits for happens at once. */
  const stop = (ms = CUT) => {
    if (!on) return;
    const was = on;
    on = null;
    cancelAnimationFrame(raf);
    hide(was.film, ms);
    was.turn(true);
  };
  const over = async (mine) => {
    await onOver();
    if (on !== mine) return;
    on = null;
    hide(mine.film, OUT);
  };

  return {
    /** Whether a film lies over the plan. */
    covers: () => Boolean(on),
    /** What is drawn into the plan at this moment: the film, how much of it there is, where it lies, how light it is in it, and which share of its day is over. */
    now: () => {
      const over = strength();
      if (!over) {
        if (inside?.till === 0) inside = null;
        return null;
      }
      const { el, shape, to } = inside;
      const { share, night } = hourOf(to, el.currentTime);
      return { el, over, box: BOX[shape], lit: 1 - night, share };
    },
    /** Fetches a film ahead. */
    warm: (shape, to) => film(shape, to).loading,
    /** Shows the change to `to`, from the sun's place at `share` of the day or up to it, and answers when the page is to change over with it, or with false when there is no film to see. */
    play: async (shape, to, share) => {
      const press = (asked += 1);
      const next = film(shape, to);
      if (!next.there) await Promise.race([next.loading, wait(PATIENCE)]);
      if (press !== asked) return true; // pressed again meanwhile
      if (!next.there) {
        stop();
        return false;
      }
      const { el } = next;
      const was = on;
      const hour = was && was.film !== next ? hourOf(was.to, was.film.el.currentTime) : null;
      // turned round before the sun was down: it is still day
      if (hour && to === 'light' && !hour.night) {
        stop(OUT);
        return true;
      }
      // turned round later: the other film goes on from the same hour
      const from = timeOf(to, hour || (to === 'dark' ? { share, night: 0 } : { share: 0, night: 1 }));
      const end = to === 'dark' ? DAY + NIGHT : NIGHT + share * DAY; // the picture it ends with
      const day = to === 'dark' ? 1 - (hour ? hour.share : share) : share;
      const quick = clamp((day * DAY) / FPS / HASTE, RATE, 2);
      let turn;
      const turned = new Promise((r) => (turn = r));
      const mine = { film: next, to, turn };
      on = mine;
      was?.turn(true);
      cancelAnimationFrame(raf);
      try {
        el.currentTime = from;
        el.playbackRate = hourOf(to, from).night ? RATE : quick;
        await el.play();
      } catch {
        if (on === mine) on = null;
        el.style.opacity = '0';
        if (was) hide(was.film, CUT);
        return false;
      }
      if (on !== mine) return true;
      if (was ? inside : drawn()) {
        // the other film goes on from the same hour, so the one can stand in for the other at once
        inside = { el, shape, to, from: strength() || 0, till: 1, t0: performance.now(), ms: IN };
      } else {
        BOX[shape].forEach((v, i) => box.style.setProperty(['--ld-from-x', '--ld-from-y', '--ld-wide', '--ld-high'][i], v));
        films.forEach((f) => (f.el.style.zIndex = f === next ? '1' : '0'));
        el.style.transition = `opacity ${IN}ms ease`;
        el.style.opacity = '1';
      }
      if (was && was.film !== next) setTimeout(() => on?.film !== was.film && hide(was.film, 0), IN);
      const look = () => {
        if (on !== mine) return;
        const { night } = hourOf(to, el.currentTime);
        const n = el.currentTime * FPS - 0.5;
        if (n >= TURN[to]) turn(true);
        const left = end - n;
        if (el.ended || left <= 0.5) {
          el.pause();
          over(mine);
          return;
        }
        const rate = to === 'light' && left < REST ? Math.max(0.25, (quick * left) / REST) : night ? RATE : quick;
        if (Math.abs(rate - el.playbackRate) > 0.08) el.playbackRate = rate;
        raf = requestAnimationFrame(look);
      };
      raf = requestAnimationFrame(look);
      // the way back is next, most likely
      film(shape, to === 'dark' ? 'light' : 'dark');
      return turned;
    },
    stop,
    dispose: () => {
      on?.turn(true);
      on = null;
      inside = null;
      cancelAnimationFrame(raf);
      films.forEach(({ el }) => {
        el.pause();
        URL.revokeObjectURL(el.src);
        el.remove();
      });
      films.clear();
    }
  };
}
