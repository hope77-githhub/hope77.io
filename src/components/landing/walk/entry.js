// The way in, as a film: over the park and the sea, along the path, up the lawn, in at the door and to the desk. It is made out of the very
// building the walk leads through (render-src/house/film.py), and its last picture is what one sees at the desk. Its first picture is the front as it is
// seen before and after it (assets/house/first).
const FILMS = import.meta.glob('../../../assets/video/entry/*.mp4', { query: '?url', import: 'default', eager: true });

/** An upright window wider than this, as a share of its height, sees more in the middle of the wide film. */
const UPRIGHT = 0.62;
/** From here on, in seconds, it goes down into the park, where there is no sky left for the words. */
export const GOES_IN = 2.8;
/** How long before its end the building has to be awake, in seconds. */
export const AWAKE = 0.9;

export const filmShape = () => (window.innerWidth / window.innerHeight <= UPRIGHT ? 'tall' : 'wide');
export const filmFor = (shape, theme) => FILMS[`../../../assets/video/entry/entry-${shape}-${theme === 'light' ? 'day' : 'night'}.mp4`];
/** It begins by itself the first time the page is opened in front of the building, and after that when it is asked for. */
let seen = false;
export const filmSeen = () => seen;
export const seeFilm = () => {
  seen = true;
};
/** Whoever saves data, or wants nothing to move, is shown the front and then the desk. */
export const canFilm = () => !navigator.connection?.saveData && !/(^|-)2g/.test(navigator.connection?.effectiveType || '') && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
