// The places the walk through the analysis room rests at, in order, and how much of the page's scrolling
// each one takes: `stay` at the place itself and `go` on the way to the next, in screens.
export const STOPS = [
  { id: 'hero', ko: '입구', en: 'Entrance', stay: 0.2, go: 1.05 },
  { id: 'telemetry', ko: '텔레메트리', en: 'Telemetry', stay: 0.6, go: 0.8 },
  { id: 'board', ko: '전술 보드', en: 'Tactics', stay: 0.85, go: 0.75 },
  { id: 'review', ko: '슬로 리플레이', en: 'Slow replay', stay: 0.7, go: 1.15 },
  { id: 'voice', ko: 'Team Communication', en: 'Team Communication', stay: 0.65, go: 0.9 },
  { id: 'laptop', ko: '생기부 도구', en: 'School record tool', stay: 0.55, go: 0.9 },
  { id: 'window', ko: '개러지', en: 'Garage', stay: 0.45, go: 0 }
];
export const LAST = STOPS.length - 1;
export const indexOf = (id) => STOPS.findIndex((s) => s.id === id);

/** All the scrolling of the walk, in screens. */
export const LENGTH = STOPS.reduce((sum, s) => sum + s.stay + s.go, 0);

/** Scrolled this many screens into the walk: 2 at the third stop, 2.5 halfway from there to the fourth. */
export function placeAt(screens) {
  let left = screens;
  for (let i = 0; i < LAST; i++) {
    const { stay, go } = STOPS[i];
    if (left <= stay) return i;
    left -= stay;
    if (left < go) return i + left / go;
    left -= go;
  }
  return LAST;
}

/** How far to scroll, in screens, to rest at stop i. */
export function screensTo(i) {
  let sum = 0;
  for (let k = 0; k < i; k++) sum += STOPS[k].stay + STOPS[k].go;
  return i === 0 ? 0 : sum + STOPS[i].stay * 0.4;
}
