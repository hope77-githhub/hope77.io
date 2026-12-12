import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Start downloading the 3D circuit chunk together with the main bundle when the page opens on the
// circuit (no hash or #/overview), instead of after React has mounted.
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
        const chunk = ctx.bundle && Object.values(ctx.bundle).find((c) => c.type === 'chunk' && c.name === 'circuitEngine');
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
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    // three.js (the 3D circuit) is a separate chunk loaded on demand, about 600 kB / 150 kB gzip
    chunkSizeWarningLimit: 700
  }
}));
