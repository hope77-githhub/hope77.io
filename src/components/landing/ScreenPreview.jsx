import React, { useEffect, useRef } from 'react';
import { paintScreenBase, paintScreenScene } from '../world/projectScreens';

/**
 * A project's own screen, the same one that hangs on the garage wall, drawn in a 2D canvas. Its panel
 * keeps moving while it is on screen; with reduced motion it holds one frame.
 */
export default function ScreenPreview({ project, lang, total, className = '' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !project) return undefined;
    const sharp = window.devicePixelRatio > 1.25;
    const W = sharp ? 1536 : 1024;
    const H = sharp ? 864 : 576;
    canvas.width = W;
    canvas.height = H;
    const g = canvas.getContext('2d');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const opts = { lang, index: project.rank, total };
    const t0 = performance.now();
    let gone = false;
    const paintBase = () => {
      if (gone) return;
      paintScreenBase(g, W, H, project, { ...opts, t: still ? 3 : 0 });
      paintScreenScene(g, W, H, project, still ? 3 : (performance.now() - t0) / 1000, { lang });
    };
    paintBase();
    // drawn again once the web font has arrived, if it had not yet
    document.fonts?.ready.then(paintBase);
    if (still) {
      return () => {
        gone = true;
      };
    }

    let raf = 0;
    let visible = false;
    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      paintScreenScene(g, W, H, project, (now - t0) / 1000, { lang });
    };
    const run = () => {
      cancelAnimationFrame(raf);
      if (visible && document.visibilityState === 'visible') raf = requestAnimationFrame(frame);
    };
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      run();
    });
    seen.observe(canvas);
    document.addEventListener('visibilitychange', run);
    return () => {
      gone = true;
      cancelAnimationFrame(raf);
      seen.disconnect();
      document.removeEventListener('visibilitychange', run);
    };
  }, [project, lang, total]);

  return <canvas ref={canvasRef} className={`ld-screen ${className}`} aria-hidden="true" />;
}
