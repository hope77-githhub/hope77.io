// Scrolling as walking. A trackpad sends on for a second after the fingers have left it, and a wheel jumps by a hundred
// pixels at once; a page that follows them to the pixel runs through a building of three hundred metres. So here the hand
// does not move the page itself. It says how far to go, and the page walks there: it starts and stops softly, a slow hand
// strolls and a quick one walks faster, and no hand is faster than a walk. What the hand asks for beyond a few steps is
// let go of, so that he stands a moment after the hand does, and does not go on for what a hard turn of the wheel once said.
//
// The page is still scrolled: its bar, a link to a place and the keys of a screen reader work on as they did.

/** How long it takes to follow the hand, in seconds, and how far ahead of him, in seconds of walking, a gentle one and a quick one may point. */
const SOFT = 0.36;
const AHEAD = [0.2, 1];
/** No word of the hand for so long means that it has let go, in milliseconds: of a wheel, and of a glass it was lifted from. */
const RESTS = 130;
const LIFTED = 20;
/** A hand that turns on by so many screens a second is a slow one, and by so many a quick one. */
const HANDS = [0.4, 2.2];
const LATELY = 0.4; // over so many seconds
/** What a finger on the glass moves for one of its own pixels, and how long a flick goes on, in seconds. */
const TOUCH = 1.5;
const FLICK = 0.32;
/** One press of an arrow key, and one line of a wheel that counts in lines, in pixels. */
const KEY = 70;
const LINE = 33;

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const smooth = (a, b, v) => {
  const u = clamp((v - a) / (b - a), 0, 1);
  return u * u * (3 - 2 * u);
};

/**
 * @param screen  how high a screen is, in pixels
 * @param range   () => [the first, the last] scrolling of the tour
 * @param pace    how many screens a second a gentle hand walks, and a quick one
 * @param onStep  called for every step with the place of the page, before it is scrolled there
 * @param onRest  (y, onward) => the place to come to rest at instead of y, or null. Asked once the hand has let go
 * @param onStand called when he has come to stand
 */
export function createStride({ screen, range, pace, onStep, onRest, onStand }) {
  let y = 0; // where the page is, to the fraction of a pixel
  let goal = 0;
  let v = 0;
  let flow = 0; // how much the hand has turned lately
  let onward = true;
  let raf = 0;
  let last = 0;
  let spoke = 0; // when the hand was last heard of
  let quiet = RESTS;
  let asked = false; // whether it is settled where he comes to rest
  let held = false; // a finger on the glass

  /** Between a value for a gentle hand and one for a quick one: as quick as it has been lately. */
  const byHand = ([slow, quick]) => slow + (quick - slow) * smooth(HANDS[0], HANDS[1], flow / LATELY / screen());
  const most = () => screen() * byHand(pace);
  const step = (now) => {
    raf = requestAnimationFrame(step);
    const dt = clamp((now - last) / 1000, 0.001, 0.1);
    last = now;
    flow *= Math.exp(-dt / LATELY);
    if (!asked && !held && now - spoke > quiet) {
      asked = true;
      const to = onRest(goal, onward);
      if (to != null) goal = to;
    }
    // a spring that does not swing, and never goes faster than the walk
    const full = asked ? screen() * pace[0] : most();
    const pull = 2 / SOFT;
    const x = pull * dt;
    const fades = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);
    const off = clamp(y - goal, -full * SOFT, full * SOFT);
    const move = (v + pull * off) * dt;
    const before = y;
    v = (v - pull * move) * fades;
    y = y - off + (off + move) * fades;
    if ((goal - before) * (goal - y) < 0) {
      y = goal;
      v = 0;
    }
    const there = asked && Math.abs(goal - y) < 0.4 && Math.abs(v) < 6;
    if (there) y = goal;
    onStep(y);
    if (there) {
      stop();
      onStand?.();
    }
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
    v = flow = 0;
    held = false;
  };
  const start = () => {
    if (raf) return;
    y = goal = window.scrollY;
    last = performance.now();
    raf = requestAnimationFrame(step);
  };
  /** The hand turns the page on by so many pixels. */
  const push = (px, rests = RESTS) => {
    if (!px) return;
    start();
    // the other way: he turns on his heel, and does not first go where he was bound for
    if ((goal - y) * px < 0) goal = y;
    onward = px > 0;
    flow += Math.abs(px);
    const ahead = most() * (SOFT + byHand(AHEAD));
    const [lo, hi] = range();
    // what was given once is not taken back when the hand grows gentler
    goal = clamp(onward ? Math.max(goal, Math.min(goal + px, y + ahead)) : Math.min(goal, Math.max(goal + px, y - ahead)), lo, hi);
    spoke = performance.now();
    quiet = rests;
    asked = false;
  };

  /** Whether something under the hand scrolls by itself, or is moved by it. */
  const own = (el, root) => {
    for (let e = el; e && e !== root && e.nodeType === 1; e = e.parentElement) {
      if (e.matches('input, textarea, select, [role="slider"]')) return true;
      const s = getComputedStyle(e);
      if (s.touchAction === 'none' || (e.scrollHeight > e.clientHeight + 1 && /auto|scroll/.test(s.overflowY))) return true;
    }
    return false;
  };

  /**
   * Listens to the hand over `root`. `may(px)` says whether it may move him now by so many pixels: true, false, or null where the scrolling is
   * not about him at all. Without a number a finger has come down. `onHand` hears that it moves him, and `onFinger` that a finger does, which then does not look around.
   */
  const listen = (root, { may, onHand, onFinger }) => {
    const wheel = (e) => {
      // two fingers that pinch, or that go to the side, mean something else
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (e.target.closest?.('[role="dialog"]') || own(e.target, root)) return;
      const px = e.deltaY * (e.deltaMode === 1 ? LINE : e.deltaMode === 2 ? screen() * 0.9 : 1);
      const can = may(px);
      if (can == null) return;
      e.preventDefault();
      if (!can) return;
      onHand();
      push(px);
    };
    let finger = null;
    const down = (e) => {
      if (e.touches.length > 1 || own(e.target, root)) {
        finger = null;
        return;
      }
      const t = e.touches[0];
      finger = { x: t.clientX, y: t.clientY, at: t.clientY, walks: false, speed: 0, then: e.timeStamp };
      if (!may()) return;
      onHand();
      if (!raf) return;
      // a finger laid on the glass holds him, as it does any page
      goal = y + v * 0.12;
      asked = true;
    };
    const move = (e) => {
      if (!finger || e.touches.length > 1) return;
      const t = e.touches[0];
      if (!finger.walks) {
        const [dx, dy] = [Math.abs(t.clientX - finger.x), Math.abs(t.clientY - finger.y)];
        if (dx > dy) {
          if (dx > 6) finger = null; // to the side he looks around
          return;
        }
        if (dy < 3) return;
        finger.walks = true;
        onFinger?.();
      }
      if (e.cancelable) e.preventDefault();
      const by = finger.at - t.clientY;
      const dt = Math.max(1, e.timeStamp - finger.then) / 1000;
      finger.speed += (by / dt - finger.speed) * 0.35;
      finger.at = t.clientY;
      finger.then = e.timeStamp;
      if (!may(by * TOUCH)) return;
      push(by * TOUCH);
      held = true;
    };
    const up = (e) => {
      const f = finger;
      finger = null;
      held = false;
      if (!f?.walks || !may()) return;
      const rested = e.timeStamp - f.then > 90;
      push((rested ? 0 : f.speed * FLICK * TOUCH) || (onward ? 0.01 : -0.01), LIFTED);
    };
    const key = (e) => {
      if (e.defaultPrevented || e.altKey || e.metaKey || e.ctrlKey || (e.key !== 'ArrowUp' && e.key !== 'ArrowDown')) return;
      if (e.target.closest?.('input, textarea, select, [role="slider"], [role="dialog"], [contenteditable]') || (e.target !== document.body && own(e.target, root))) return;
      const px = e.key === 'ArrowDown' ? KEY : -KEY;
      const can = may(px);
      if (can == null) return;
      e.preventDefault();
      if (!can) return;
      onHand();
      push(px);
    };
    // the bar over the page belongs to the walk as well
    window.addEventListener('wheel', wheel, { passive: false });
    root.addEventListener('touchstart', down, { passive: true });
    root.addEventListener('touchmove', move, { passive: false });
    root.addEventListener('touchend', up, { passive: true });
    root.addEventListener('touchcancel', up, { passive: true });
    window.addEventListener('keydown', key);
    return () => {
      stop();
      window.removeEventListener('wheel', wheel);
      root.removeEventListener('touchstart', down);
      root.removeEventListener('touchmove', move);
      root.removeEventListener('touchend', up);
      root.removeEventListener('touchcancel', up);
      window.removeEventListener('keydown', key);
    };
  };

  return { listen, stop, walks: () => raf !== 0, at: () => y };
}
