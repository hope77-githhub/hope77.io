import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { transformWithEsbuild } from 'vite';
import { showFirst } from './src/components/landing/walk/firstPicture.js';
import { firstLight, sunOver } from './src/utils/daylight.js';
import { TALLY_URL } from './src/data/tallyStore.js';

const inPage = async (code) => (await transformWithEsbuild(code, 'first.js', { minify: true })).code.trim();

// Whether it is day or night over Seoul has to be known before anything is drawn.
function lightFirst() {
  return {
    name: 'light-first',
    transformIndexHtml: {
      order: 'pre',
      async handler(html) {
        if (!html.includes('/* first light */')) throw new Error('light-first: its place in index.html is gone');
        const code = await inPage(`(${firstLight})(${sunOver})`);
        return html.replace('/* first light */', () => code);
      }
    }
  };
}

// What the page opens on is downloaded together with the main bundle, instead of after React has mounted: at
// #/overview the 3D garage, on the home the picture of the building's front, for this window and time of day, which is
// put on the screen right away and begins to move when the film is there, and in a room the building: its code and its shape, or on a
// phone what shows it in photographs (the same choice as `inPictures` in house/quality.js).
function preloadFirst() {
  let base = '/';
  return {
    name: 'preload-first',
    apply: 'build',
    configResolved(config) {
      base = config.base;
    },
    transformIndexHtml: {
      order: 'post',
      async handler(html, ctx) {
        const files = Object.values(ctx.bundle ?? {});
        const chunk = (name) => files.find((f) => f.type === 'chunk' && f.name === name);
        const first = (name) => files.find((f) => f.type === 'asset' && (f.names ?? [f.name]).includes(`${name}.webp`));
        const fronts = ['hall-tall-night', 'hall-wide-night', 'hall-tall-day', 'hall-wide-day'].map(first);
        const data = ['house.json', 'house.bin.gz'].map((name) => files.find((f) => f.type === 'asset' && (f.names ?? [f.name]).includes(name)));
        const engines = ['garageEngine', 'houseEngine', 'housePhotos'].map(chunk);
        const entry = files.find((f) => f.type === 'chunk' && f.isEntry)?.fileName;
        if (![...engines, ...fronts, ...data].every(Boolean)) throw new Error('preload-first: a file it names is gone');
        const urls = fronts.map((f) => base + f.fileName);
        // an engine, and the parts it shares with the other one: three.js above all
        const [garageUrls, houseUrls, photoUrls] = engines.map((f) => [f.fileName, ...f.imports.filter((name) => name !== entry)].map((name) => base + name));
        const script = `<script>(function(){var h=location.hash,add=function(r,u,o){var l=document.createElement('link');l.rel=r;if(o)for(var k in o)l.setAttribute(k,o[k]);l.href=u;document.head.appendChild(l)},code=function(a){a.forEach(function(u){add('modulepreload',u)})},house=function(){var q=null,n=navigator.connection;try{q=localStorage.getItem('hope77.quality')}catch(e){}if(q==='photo'||!q&&(matchMedia('(pointer: coarse)').matches||n&&n.saveData))return code(${JSON.stringify(photoUrls)});code(${JSON.stringify(houseUrls)});${JSON.stringify(data.map((f) => base + f.fileName))}.forEach(function(u){add('preload',u,{as:'fetch',crossorigin:'anonymous'})})};if(h.indexOf('#/overview')===0)return code(${JSON.stringify(garageUrls)});if(h.indexOf('#/room')===0)return house();if(!h||h==='#'||h==='#/'){window.firstPicture=${JSON.stringify(urls)}[(document.documentElement.dataset.theme==='light'?2:0)+(matchMedia('(max-aspect-ratio: 13/10)').matches?0:1)];add('preload',window.firstPicture,{as:'image',fetchpriority:'high'})}})();</script>`;
        // right behind the script that knows the time of day, ahead of the stylesheets, which hold up every script after them
        const code = await inPage(`(${showFirst})(window.firstPicture)`);
        return html.replace('</script>', `</script>\n    ${script}`).replace('<div id="root"></div>', `<div id="root"></div>\n    <script>${code}</script>`);
      }
    }
  };
}

// https://vitejs.dev/config/
// GitHub Pages serves this repo at https://<user>.github.io/hope77.io/
export default defineConfig(({ mode }) => ({
  plugins: [react(), lightFirst(), preloadFirst()],
  base: mode === 'production' ? '/hope77.io/' : '/',
  // The garage draws with three.js's WebGPU renderer. The helpers it uses from three's examples import
  // plain 'three'; pointing that at the WebGPU build keeps one copy of three.js and leaves the WebGL
  // renderer out of the download.
  resolve: {
    alias: [{ find: /^three$/, replacement: 'three/webgpu' }]
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    // the 3D garage with three.js is a separate chunk loaded on demand, about 1 MB / 290 kB gzip
    chunkSizeWarningLimit: 1100
  }
}));
