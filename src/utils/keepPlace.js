/**
 * Loading a page again should leave the reader where they were. A browser puts the scroll back the moment a page has
 * loaded, but this one is still empty then: React fills it a little later, and the reader was left at the top. So the
 * place is written down on the way out, and taken up again as soon as the page stands.
 */
const KEY = 'hope77.place';

/** Writes the place down whenever the page is left or put away (a phone may close it without another word). */
export function keepPlace() {
  const write = () => {
    try {
      window.sessionStorage.setItem(KEY, JSON.stringify({ hash: window.location.hash, y: Math.round(window.scrollY) }));
    } catch {
      // storage is closed: the page opens at its top
    }
  };
  const putAway = () => document.visibilityState === 'hidden' && write();
  window.addEventListener('pagehide', write);
  document.addEventListener('visibilitychange', putAway);
  return () => {
    window.removeEventListener('pagehide', write);
    document.removeEventListener('visibilitychange', putAway);
  };
}

/** How far down the reader was, on a page that was loaded again or come back to. A new visit starts at the top. */
export function keptPlace() {
  const how = window.performance.getEntriesByType('navigation')[0]?.type;
  if (how !== 'reload' && how !== 'back_forward') return 0;
  try {
    const place = JSON.parse(window.sessionStorage.getItem(KEY));
    return place?.hash === window.location.hash && place.y > 0 ? place.y : 0;
  } catch {
    return 0; // storage is closed, or holds something else
  }
}

/** Goes there. Only for the page's first picture. */
export function takePlace() {
  const y = keptPlace();
  if (y) window.scrollTo({ top: y, behavior: 'instant' });
}
