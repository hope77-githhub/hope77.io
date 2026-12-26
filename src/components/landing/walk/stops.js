// The places the walk through the analysis room rests at, in order. The scrolling is the one control of the
// whole walk: it brings the visitor up to a thing, takes each project on it from its raw data to the tool to the
// result, and walks on. `stay` is the scrolling spent at a place and `go` that on the way to the next, in screens.

/** The same three steps for every project. */
export const STEPS = [
  { id: 'raw', ko: '원본 데이터', en: 'Raw data' },
  { id: 'tool', ko: '도구', en: 'Tool' },
  { id: 'result', ko: '결과', en: 'Result' }
];
/** How much scrolling one step takes. */
const STEP = 0.36;

export const STOPS = [
  { id: 'hero', ko: '전체 보기', en: 'Whole room', stay: 0.2, go: 1.05 },
  { id: 'telemetry', shows: ['log-entry-f1'], go: 0.8 },
  { id: 'board', shows: ['log-entry-fco-trait', 'log-entry-fco-liveboost', 'entry-data-quality-guard'], go: 1.1 },
  { id: 'voice', shows: ['log-entry-com-study'], go: 0.9 },
  { id: 'laptop', shows: ['log-entry-neis', 'log-entry-skill-collection'], go: 0.9 },
  { id: 'window', ko: '개러지', en: 'Garage', stay: 0.45, go: 0 }
].map((s) => (s.shows ? { ...s, turns: s.shows.length * STEPS.length, stay: s.shows.length * STEPS.length * STEP } : { ...s, turns: 1 }));

export const LAST = STOPS.length - 1;
export const indexOf = (id) => STOPS.findIndex((s) => s.id === id);

/** All the scrolling of the walk, in screens. */
export const LENGTH = STOPS.reduce((sum, s) => sum + s.stay + s.go, 0);

/**
 * Where the visitor stands after so many screens.
 * at    the place: 2 at the third stop, 2.5 halfway from there to the fourth
 * stop  the last stop come to
 * turn  the step it is at: every project on the stop has three, one project after the other
 * part  how much of the stop's own scrolling is done, 0 to 1
 */
export function standAt(screens) {
  let left = Math.max(0, screens);
  for (let i = 0; i <= LAST; i++) {
    const { stay, go, turns } = STOPS[i];
    if (left <= stay || i === LAST) {
      const part = Math.min(1, left / stay);
      return { at: i, stop: i, turn: Math.min(turns - 1, Math.floor(part * turns)), part };
    }
    left -= stay;
    if (left < go) return { at: i + left / go, stop: i, turn: turns - 1, part: 1 };
    left -= go;
  }
  return null;
}

/** The step stop i is at: a stop not come to yet waits at its first, and one left behind stays at its last. */
export const turnOf = (stand, i) => (i < stand.stop ? STOPS[i].turns - 1 : i > stand.stop ? 0 : stand.turn);

/** How far to scroll, in screens, to rest at one step of stop i. */
export function screensTo(i, turn = 0) {
  let sum = 0;
  for (let k = 0; k < i; k++) sum += STOPS[k].stay + STOPS[k].go;
  return i === 0 ? 0 : sum + (STOPS[i].stay / STOPS[i].turns) * (turn + 0.42);
}
