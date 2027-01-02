// What film.py and places.py have to know from the page: where the visitor stands at every place (places.json), and where the lamps of the park are (lamps.json).
//   node tell.mjs        (after the plan, the ways or the list of projects have changed)
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';

const here = path.dirname(fileURLToPath(import.meta.url));
const site = path.resolve(here, '../..');
const out = fs.mkdtempSync(path.join(os.tmpdir(), 'tell-'));
const from = (file) => JSON.stringify(path.join(site, 'src', file).replaceAll('\\', '/'));
const entry = path.join(out, 'entry.js');
fs.writeFileSync(
  entry,
  `import { PHOTOS } from ${from('components/landing/house/places.js')};
import { thenOf, viewsOf } from ${from('components/landing/house/route.js')};
import { BACK, BAYS, END } from ${from('components/landing/house/plan.js')};
import { BEFORE } from ${from('data/versions.js')};
import { LAMPS } from ${from('components/landing/house/houseLamps.js')};
const places = { thens: BAYS.filter((b) => BEFORE[b.project]).map(thenOf), garage: { x: END.x, y: 1.98, z: BACK - 1.7, w: 9.4, h: 4.27 } };
for (const shape of ['wide', 'tall'])
  places[shape] = PHOTOS.map(({ tour, i, name }) => {
    const v = viewsOf(tour, shape)[i];
    return { name, p: v.eye, yaw: v.yaw, pitch: v.pitch, win: v.win };
  });
export { LAMPS, places };`
);
await build({ root: site, configFile: false, logLevel: 'error', ssr: { noExternal: true }, build: { ssr: entry, outDir: out, emptyOutDir: false, copyPublicDir: false, rollupOptions: { output: { entryFileNames: 'told.mjs' } } } });
globalThis.self = globalThis; // three.js asks for it
const { LAMPS, places } = await import(pathToFileURL(path.join(out, 'told.mjs')));
fs.writeFileSync(path.join(here, 'lamps.json'), JSON.stringify(LAMPS));
fs.writeFileSync(path.join(here, 'places.json'), JSON.stringify(places));
fs.rmSync(out, { recursive: true });
console.log(places.wide.length, 'places,', LAMPS.length, 'lamps');
