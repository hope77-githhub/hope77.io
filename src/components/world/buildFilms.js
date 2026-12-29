// The way into the garage, as three short films: car #77 is put together out of its parts ('build'), stands there
// for as long as the garage needs ('hold', a loop), and the lens draws back from it to the very place the live
// camera starts from ('out'). The garage lies open to the lane, so that last one is there by night and by day.
import buildWide from '../../assets/video/build/build-wide.mp4';
import holdWide from '../../assets/video/build/hold-wide.mp4';
import nightWide from '../../assets/video/build/out-wide-dark.mp4';
import dayWide from '../../assets/video/build/out-wide-light.mp4';
import buildTall from '../../assets/video/build/build-tall.mp4';
import holdTall from '../../assets/video/build/hold-tall.mp4';
import nightTall from '../../assets/video/build/out-tall-dark.mp4';
import dayTall from '../../assets/video/build/out-tall-light.mp4';
import firstWide from '../../assets/images/build/first-wide.webp';
import firstTall from '../../assets/images/build/first-tall.webp';
import standWide from '../../assets/images/build/stand-wide.webp';
import standTall from '../../assets/images/build/stand-tall.webp';

const WIDE = { build: buildWide, hold: holdWide, out: { dark: nightWide, light: dayWide }, first: firstWide, stand: standWide };
const TALL = { build: buildTall, hold: holdTall, out: { dark: nightTall, light: dayTall }, first: firstTall, stand: standTall };

const SEEN_KEY = 'hope77.buildFilm';

/** The set for this window: the garage's own camera makes the same choice between wide and tall. */
export const buildFilms = () => (window.innerWidth / window.innerHeight < 0.8 ? TALL : WIDE);

/** The car is put together once a visit; after that the garage opens from the finished car. */
export const buildSeen = () => {
  try {
    return window.sessionStorage.getItem(SEEN_KEY) === '1';
  } catch {
    return false;
  }
};
export const rememberBuild = () => {
  try {
    window.sessionStorage.setItem(SEEN_KEY, '1');
  } catch {
    // private mode: it plays again next time
  }
};

/** Whether the way in begins in the white studio the car is built in, or at the finished car in its garage. */
export const startsInStudio = () => !buildSeen() && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let warming = null;
/** Fetches the films ahead, when the visitor is about to go in. */
export const warmBuild = (theme) => {
  if (warming || navigator.connection?.saveData) return;
  warming = new AbortController();
  const { signal } = warming;
  const films = buildFilms();
  const next = [...(buildSeen() ? [] : [films.build]), films.hold, films.out[theme]];
  next.reduce(
    (before, url) => before.then(() => (signal.aborted ? null : fetch(url, { signal }).then((r) => r.blob()))).catch(() => {}),
    Promise.resolve()
  );
};
/** From here on the films load by themselves. A file still being fetched ahead would keep its own film waiting. */
export const stopWarming = () => warming?.abort();
