import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Start downloading the 3D garage chunk together with the main bundle when the page opens on the
// garage (no hash or #/overview), instead of after React has mounted.
function preloadCircuitChunk() {
  let base = '/';
  return {
    name: 'preload-circuit-chunk',
    apply: 'build',
    configResolved(config) {
      base = config.base;
    },
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        const chunk = ctx.bundle && Object.values(ctx.bundle).find((c) => c.type === 'chunk' && c.name === 'garageEngine');
        if (!chunk) return html;
        const href = JSON.stringify(base + chunk.fileName);
        return [
          {
            tag: 'script',
            injectTo: 'head',
            children: `(function(){var h=location.hash;if(h&&h!=='#/'&&h.indexOf('#/overview')!==0)return;var l=document.createElement('link');l.rel='modulepreload';l.href=${href};document.head.appendChild(l);})();`
          }
        ];
      }
    }
  };
}

// https://vitejs.dev/config/
// GitHub Pages serves this repo at https://<user>.github.io/hope77.io/
export default defineConfig(({ mode }) => ({
  plugins: [react(), preloadCircuitChunk()],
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
