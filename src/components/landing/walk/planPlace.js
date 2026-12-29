// Where the floor plan's picture lies on the stage. Both functions stand for themselves, with every number they
// need inside: the build writes them into the page itself (see vite.config.js), so that a visitor on a slow line
// sees the plan while the scripts are still on their way.

/** The place of the first picture when the flat fills the free part of the stage, which begins at `left`, `top` and ends at `right`, `foot`. */
export function placeIn([left, top, right, foot], shape) {
  // the pictures' own shape, the box around the flat in them (left, top, right, bottom, in shares of the picture),
  // and where its walls end: under those stand two of the names, `name` pixels high
  const { ratio, box, walls } = { wide: { ratio: 2560 / 1191, box: [0.348, 0.066, 0.853, 0.972], walls: 0.905 }, tall: { ratio: 1200 / 2000, box: [0.1, 0.108, 0.897, 0.54], walls: 0.508 } }[shape];
  const name = 44;
  const least = 130; // the flat is shown no smaller than this, however little room there is
  const free = Math.max(foot - top, least);
  const h = Math.min(free / (box[3] - box[1]), (free - name) / (walls - box[1]), Math.max(right - left, least) / ((box[2] - box[0]) * ratio));
  // the flat and the names under it stand in the middle of what is free
  const deep = Math.max((box[3] - box[1]) * h, (walls - box[1]) * h + name);
  return {
    x: (left + right) / 2 - ((box[0] + box[2]) / 2) * h * ratio,
    y: top + (free - deep) / 2 - box[1] * h,
    w: h * ratio,
    h
  };
}

/** Before React runs: draws the plan where it is going to be. `urls` are its pictures: upright, wide, and both by day; `more` is the height of what stands under the words. */
export function showFirst(urls, place, more) {
  const at = window.location.hash;
  if (at && at !== '#' && at !== '#/') return;
  const root = document.documentElement;
  const page = document.createElement('div');
  page.style.cssText = 'height:200vh'; // the page is going to be long: the scroll bar takes its room at once
  document.getElementById('root').append(page); // React clears it away
  const W = root.clientWidth;
  const H = window.innerHeight;
  const tall = window.innerWidth / H < 1.3;
  const low = H < 480;
  const bar = parseFloat(getComputedStyle(root).getPropertyValue('--ui-topbar-h')) || 62;
  // the words are not there yet: this is the place they take, in Korean, in which the page begins
  const words = tall ? H - (W >= 600 ? 84 : W < 340 ? 91 : W < 380 ? 109.4 : 110.9) - more : low ? 260 : Math.min(window.innerWidth * 0.32, 490);
  const { x, y, w, h } = place(tall ? [10, bar + 6, W - 92, words - 10] : [words + 30, bar + 8, W - 174, H - (low ? 14 : 40)], tall ? 'tall' : 'wide');
  // the garden goes on past the picture's frame
  const [l, t, wide, high] = tall ? [-0.1, -0.34, 1.3, 1.46] : [-0.16021, -0.42, 1.36042, 1.84];
  const img = new Image();
  img.alt = '';
  img.src = urls[(root.dataset.theme === 'light' ? 2 : 0) + (tall ? 0 : 1)];
  img.style.cssText = `position:absolute;left:${x + w * l}px;top:${y + h * t}px;width:${w * wide}px;height:${h * high}px;max-width:none`;
  const stage = document.createElement('div');
  stage.style.cssText = `position:absolute;inset:0 0 auto;height:${H}px;overflow:hidden`;
  stage.append(img);
  page.append(stage);
}
