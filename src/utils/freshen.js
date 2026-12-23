/**
 * GitHub Pages lets a browser keep the page for ten minutes, so a visitor who comes back right after an update
 * still gets the old one. This asks for the newest page once, past that copy, and starts over if it names another
 * script than the one that is running. Later on in a visit the page stays as it is; the next visit has the new one.
 */
const SOON = 5000;
const DONE = 'hope77-fresh';

export default async function freshen() {
  const running = document.querySelector('script[type="module"][src]')?.src;
  if (!running) return;
  const from = performance.now();
  try {
    const res = await fetch(window.location.pathname, { cache: 'no-cache' });
    if (!res.ok) return;
    const page = new DOMParser().parseFromString(await res.text(), 'text/html');
    const src = page.querySelector('script[type="module"][src]')?.getAttribute('src');
    if (!src) return;
    const newest = new URL(src, window.location.href).href;
    if (newest === running || sessionStorage.getItem(DONE) === newest) return;
    if (performance.now() - from > SOON || window.scrollY > 0) return;
    sessionStorage.setItem(DONE, newest); // once only, whatever comes back
    window.location.reload();
  } catch {
    // offline, or storage is closed: the page that is here will do
  }
}
