// The pit stop shown while the garage is built, as three short films: #77 comes in and gets a new wheel
// ('stop'), stands on red for as long as the garage needs ('hold', a loop), and is sent away ('go'),
// which uncovers the garage from the very place the live camera starts.
import stopWide from '../../assets/video/pit/stop-wide.mp4';
import holdWide from '../../assets/video/pit/hold-wide.mp4';
import goWide from '../../assets/video/pit/go-wide.mp4';
import stopTall from '../../assets/video/pit/stop-tall.mp4';
import holdTall from '../../assets/video/pit/hold-tall.mp4';
import goTall from '../../assets/video/pit/go-tall.mp4';
import firstWide from '../../assets/images/pit/first-wide.webp';
import firstTall from '../../assets/images/pit/first-tall.webp';
import standWide from '../../assets/images/pit/stand-wide.webp';
import standTall from '../../assets/images/pit/stand-tall.webp';

const WIDE = { stop: stopWide, hold: holdWide, go: goWide, first: firstWide, stand: standWide };
const TALL = { stop: stopTall, hold: holdTall, go: goTall, first: firstTall, stand: standTall };

/** When the car comes to rest in 'stop', and when its light turns green in 'go' (seconds into each). */
export const STANDS_AT = 1.5;
export const GREEN_AT = 0.34;

const SEEN_KEY = 'hope77.pitStop';

/** The set for this window: the garage's own camera makes the same choice between wide and tall. */
export const pitFilms = () => (window.innerWidth / window.innerHeight < 0.8 ? TALL : WIDE);

/** The whole stop is played once a visit; after that the garage opens from the red light. */
export const pitStopSeen = () => {
  try {
    return window.sessionStorage.getItem(SEEN_KEY) === '1';
  } catch {
    return false;
  }
};
export const rememberPitStop = () => {
  try {
    window.sessionStorage.setItem(SEEN_KEY, '1');
  } catch {
    // private mode: it plays again next time
  }
};

const CALL_KEY = 'hope77.pitCall';
/** How near the visitor has come to the moment the car stands (see PitCall), in milliseconds; null before the first time. */
export const bestCall = () => {
  try {
    const kept = window.localStorage.getItem(CALL_KEY);
    return kept == null || Number.isNaN(Number(kept)) ? null : Number(kept);
  } catch {
    return null;
  }
};
export const keepCall = (ms) => {
  try {
    window.localStorage.setItem(CALL_KEY, String(ms));
  } catch {
    // private mode: the time is shown, not kept
  }
};

let warmed = false;
/** Fetches the films of the whole stop ahead, when the visitor is about to call the car in. */
export const warmPitStop = () => {
  if (warmed) return;
  warmed = true;
  const films = pitFilms();
  [films.stop, films.hold, films.go].reduce((before, url) => before.then(() => fetch(url)).then((r) => r.blob()).catch(() => {}), Promise.resolve());
};
