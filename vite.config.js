import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { transformWithEsbuild } from 'vite';
import { placeIn, showFirst } from './src/components/landing/walk/planPlace.js';
import { TALLY_URL } from './src/data/tallyStore.js';

// What the page opens on is downloaded together with the main bundle, instead of after React has mounted: at
// #/overview the 3D garage, and on the home the floor plan's picture, for this window and time of day, which is
// put on the screen right away.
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
        const garage = files.find((f) => f.type === 'chunk' && f.name === 'garageEngine');
        const plan = (name) => files.find((f) => f.type === 'asset' && (f.names ?? [f.name]).includes(`${name}.webp`));
        const plans = ['hall-tall', 'hall-wide', 'hall-tall-day', 'hall-wide-day'].map(plan);
        if (!garage || !plans.every(Boolean)) throw new Error('preload-first: a file it names is gone');
        const [garageUrl, ...urls] = [garage, ...plans].map((f) => base + f.fileName);
        const script = `<script>(function(){var h=location.hash,l=document.createElement('link');if(h.indexOf('#/overview')===0){l.rel='modulepreload';l.href=${JSON.stringify(garageUrl)}}else if(!h||h==='#'||h==='#/'){l.rel='preload';l.as='image';l.setAttribute('fetchpriority','high');l.href=${JSON.stringify(urls)}[(document.documentElement.dataset.theme==='light'?2:0)+(matchMedia('(max-aspect-ratio: 13/10)').matches?0:1)]}else return;document.head.appendChild(l)})();</script>`;
        // right behind the script that knows the time of day, ahead of the stylesheets, which hold up every script after them
        const { code } = await transformWithEsbuild(`(${showFirst})(${JSON.stringify(urls)}, ${placeIn}, ${process.env.VITE_TALLY_URL || TALLY_URL ? 54 : 0})`, 'first.js', { minify: true });
        return html.replace('</script>', `</script>\n    ${script}`).replace('<div id="root"></div>', `<div id="root"></div>\n    <script>${code.trim()}</script>`);
      }
    }
  };
}

// https://vitejs.dev/config/
// GitHub Pages serves this repo at https://<user>.github.io/hope77.io/
export default defineConfig(({ mode }) => ({
  plugins: [react(), preloadFirst()],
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
