/**
 * The loading window. The building takes seconds to put up, and while that goes on the page stands still every now and
 * then. So until it is done a window lies over the page, which is blurred behind it, and a bar in it says how far it is.
 * What can only be done the first time something is drawn is done behind it as well (house/houseEngine.js, `rehearse`).
 *
 * The window itself is in index.html, so that it is there before the scripts are, and its look in styles/boot.css. The bar
 * moves by an animation that the browser runs apart from the page: it goes on while the page is busy.
 */

/** The building's own code is the first part of the way, as a share of it. */
const CODE = 0.1;
/** Nobody waits longer than this, in ms. On a slow line the page opens with its first picture and its words, and the building comes when it is there. */
const PATIENCE = 20000;
/** The building comes out of its first picture in so many ms (.ld-room-film), and the blur goes after it. */
const COMES = 340;
/** Before the blur goes, so many pictures in a row have to come in time, but it does not wait for them longer than this. */
const EVEN = 8;
const LATE = 50;
const AT_MOST = 1500;
/** The blur goes in so many ms (.boot.is-off). */
const GOES = 420;
/** Keys that would scroll the page or walk behind the window. */
const KEYS = new Set([' ', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'PageUp', 'PageDown', 'Home', 'End', 'Escape']);

/** With news the bar takes so many ms to where it belongs, and then goes on by so much of the whole in so many ms. */
const STEP = 260;
const CREEP = 4000;
const FURTHER = 0.12;

const TEXT = { ko: '불러오는 중', en: 'Loading' };

let on = false;
let turn = 0; // counts what the window was asked to do: only the last of it still holds
let moves = null; // the animation of the bar
let counts = 0;
let patience = 0;

const parts = () => {
  const el = document.getElementById('boot');
  return el && { el, name: el.querySelector('.boot-name'), count: el.querySelector('.boot-count'), bar: el.querySelector('.boot-bar'), fill: el.querySelector('.boot-bar i') };
};
/** How far the bar is at this moment, also in the middle of a move. */
const now = (fill) => new DOMMatrixReadOnly(getComputedStyle(fill).transform).a || 0;

const count = () => {
  const { count: number, bar, fill } = parts();
  const percent = String(Math.min(100, Math.floor(now(fill) * 100)));
  if (bar.getAttribute('aria-valuenow') !== percent) {
    bar.setAttribute('aria-valuenow', percent);
    number.textContent = `${percent}%`;
  }
  counts = requestAnimationFrame(count);
};

const still = (e) => e.preventDefault();
const deaf = (e) => {
  if (!KEYS.has(e.key) || e.ctrlKey || e.metaKey || e.altKey) return;
  e.preventDefault();
  e.stopPropagation();
};
/** The page behind takes neither the focus nor the wheel. Its scroll bar stays, or the building would be drawn anew in another size. */
const hold = (el, held) => {
  document.getElementById('root').inert = held;
  const how = held ? 'addEventListener' : 'removeEventListener';
  for (const kind of ['wheel', 'touchmove']) el[how](kind, still, { passive: false });
  window[how]('keydown', deaf, true);
};

/** The bar goes to `share` of the way, and then on by itself, slower and slower, until there is news. */
const move = (share) => {
  const { fill } = parts();
  const from = now(fill);
  if (moves && share <= from) return; // it is there already, and on its way
  const to = Math.max(from, share);
  const was = moves;
  moves = fill.animate(
    [
      { transform: `scaleX(${from})`, easing: 'ease-out' },
      { transform: `scaleX(${to})`, offset: STEP / (STEP + CREEP), easing: 'cubic-bezier(0.2, 0.7, 0.4, 1)' },
      { transform: `scaleX(${Math.min(1, Math.max(to, Math.min(0.99, to + FURTHER)))})` }
    ],
    { duration: STEP + CREEP, fill: 'forwards' }
  );
  was?.cancel();
};

/** Lays the window over the page. `lang` is the page's language. */
export function openBoot(lang = 'ko') {
  const p = parts();
  if (!p) return;
  turn += 1;
  const mine = turn;
  const first = !p.el.hidden && !on; // it has been there since before the scripts
  p.name.textContent = TEXT[lang] || TEXT.ko;
  p.el.classList.remove('is-off');
  if (!on) {
    on = true;
    if (!first) {
      moves?.cancel();
      moves = null;
      p.fill.style.animation = 'none'; // that was for the time before the scripts
      p.el.classList.add('is-again');
      p.el.hidden = false;
    }
    hold(p.el, true);
    p.el.focus({ preventScroll: true });
    counts = requestAnimationFrame(count);
  }
  move(0);
  clearTimeout(patience);
  patience = setTimeout(() => mine === turn && closeBoot(), PATIENCE);
}

/** There is nothing to wait for after all: the window that was there before the scripts goes. */
export function skipBoot() {
  const p = parts();
  if (p && !on) p.el.hidden = true;
}

/** So much of the building is there, as a share of it. */
export function tellBoot(share) {
  if (on) move(CODE + (1 - CODE) * share);
}

/** Takes the window away: at once if there is nothing to wait for, or else when the building has come out and moves evenly (`even`). */
export async function closeBoot({ even = false, now: atOnce = false } = {}) {
  const p = parts();
  if (!p || !on) return;
  turn += 1;
  const mine = turn;
  clearTimeout(patience);
  const gone = () => {
    on = false;
    cancelAnimationFrame(counts);
    hold(p.el, false);
    p.el.blur();
  };
  if (atOnce) {
    gone();
    p.el.hidden = true;
    return;
  }
  if (even) {
    move(1);
    document.getElementById('root').inert = false; // the page is gone over for that, which is not to show later
    await Promise.all([new Promise((r) => setTimeout(r, COMES)), evenly()]);
    if (mine !== turn) return;
  }
  gone();
  p.el.classList.add('is-off');
  setTimeout(() => {
    if (mine === turn) p.el.hidden = true;
  }, GOES + 40);
}

/** Answers when the pictures of the page come one after another without a stop. */
const evenly = () =>
  new Promise((done) => {
    let row = 0;
    let last = performance.now();
    const stop = setTimeout(done, AT_MOST);
    const look = (t) => {
      row = t - last < LATE ? row + 1 : 0;
      last = t;
      if (row < EVEN) requestAnimationFrame(look);
      else {
        clearTimeout(stop);
        done();
      }
    };
    requestAnimationFrame(look);
  });
