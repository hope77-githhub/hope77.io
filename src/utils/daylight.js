// Day and night on the site are those of Seoul: white from the sun's rising there to its setting, black from then
// on, whatever clock the visitor has. Both functions stand for themselves, with every number they need inside:
// vite.config.js writes them into the page, so that it is known before the first picture.

/**
 * The sky over Seoul at a moment (in milliseconds, as Date.now() tells it).
 * theme  'light' while the sun is up, else 'dark'
 * sun    which of the nine places the sun is at, 0 in the morning to 8 in the evening (see walk/sunPath.js); at night
 *        that of a morning, for whoever asks for the day then
 * until  when the sun sets or rises next
 */
export function sunOver(now) {
  const { sin, cos, asin, acos, atan2, PI } = Math;
  const deg = PI / 180;
  const [north, east] = [37.5665 * deg, 126.978];
  const days = now / 864e5 - 10957.5; // since the noon the almanac counts from, 1 January 2000
  const g = (357.529 + 0.98560028 * days) * deg;
  const mean = 280.459 + 0.98564736 * days;
  const long = (mean + 1.915 * sin(g) + 0.02 * sin(2 * g)) * deg;
  const tilt = 23.439 * deg;
  const high = asin(sin(tilt) * sin(long));
  const ahead = ((((mean - atan2(cos(tilt) * sin(long), cos(long)) / deg) % 360) + 540) % 360) - 180; // of an even clock, in degrees
  const noon = 12 - (east + ahead) / 15; // in hours of world time
  // its upper edge shows when its middle is this far below the horizon
  const half = acos((sin(-0.833 * deg) - sin(north) * sin(high)) / (cos(north) * cos(high))) / deg / 15;
  const past = ((((now / 36e5 - noon) % 24) + 36) % 24) - 12; // hours since it stood highest
  const up = Math.abs(past) < half;
  const share = (past + half) / (2 * half);
  return {
    theme: up ? 'light' : 'dark',
    sun: up ? Math.min(8, Math.max(0, Math.round((share * 52 - 6) / 5))) : 2,
    until: now + 36e5 * (up || past < 0 ? (up ? half : -half) - past : 24 - half - past)
  };
}

/** Puts the page into its light before anything is drawn: the visitor's own choice while it holds, or that of the sky. */
export function firstLight(over) {
  const now = Date.now();
  let { theme, sun } = over(now);
  try {
    localStorage.removeItem('hope77.theme'); // a choice was kept for good there
    const kept = JSON.parse(localStorage.getItem('hope77.light'));
    if (kept && now < kept.until && kept.until - now < 864e5) theme = kept.theme === 'light' ? 'light' : 'dark';
  } catch (e) {
    // private mode
  }
  Object.assign(document.documentElement.dataset, { theme, sun });
}
