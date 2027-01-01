/**
 * Before React runs: puts the picture of the building's front on the screen, where the page shows it as well. It stands for itself,
 * with everything it needs inside: the build writes it into the page (see vite.config.js), so that a visitor on a slow
 * line sees the building while the scripts are still on their way. `url` is its picture for this window and time of day,
 * if the page opens on it.
 */
export function showFirst(url) {
  if (!url) return;
  const page = document.createElement('div');
  page.style.cssText = 'height:200vh'; // the page is going to be long: the scroll bar takes its room at once
  document.getElementById('root').append(page); // React clears it away
  const tall = window.innerWidth / window.innerHeight < 1.3;
  const img = new Image();
  img.alt = '';
  img.src = url;
  img.style.cssText = `display:block;width:${tall ? `min(100%,${window.innerHeight * 0.62}px)` : '100%'};height:${window.innerHeight}px;margin:0 auto;object-fit:cover;object-position:50% ${tall ? 20 : 50}%`;
  page.append(img);
}
