import React, { useEffect, useRef } from 'react';

const COLS = 128;
const ROWS = 40;
const DOT = 7; // canvas pixels from one lamp to the next
const FONT = '"Pretendard Variable", Pretendard, system-ui, sans-serif';
const OFF = [26, 29, 38];
const RED = [255, 58, 44];
const GREEN = [52, 255, 126];
const SWEEP_MS = 420;

/** Which lamps are lit for this pair of words: the left half goes off (red), the right half comes on (green). */
function lampsFor(out, into) {
  const c = document.createElement('canvas');
  c.width = COLS;
  c.height = ROWS;
  const g = c.getContext('2d', { willReadFrequently: true });
  g.fillStyle = '#fff';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  const put = (text, x, room, size) => {
    let s = size;
    do {
      g.font = `800 ${s}px ${FONT}`;
      s -= 1;
    } while (g.measureText(text).width > room && s > 8);
    g.fillText(text, x, ROWS / 2 + 1.5);
  };
  put(out, COLS * 0.27, COLS * 0.5 - 6, 34);
  put(into, COLS * 0.775, COLS * 0.4, 40);
  const px = g.getImageData(0, 0, COLS, ROWS).data;
  const lit = new Float32Array(COLS * ROWS);
  for (let i = 0; i < lit.length; i++) lit[i] = px[i * 4 + 3] / 255 > 0.42 ? 1 : 0;
  return lit;
}

/**
 * The board the fourth official holds up at the touchline: what goes off in red, who comes on in green.
 * It is drawn lamp by lamp, and a new word sweeps across it.
 */
export default function SubBoard({ out, into, label }) {
  const ref = useRef(null);
  const was = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const g = canvas.getContext('2d');
    canvas.width = COLS * DOT;
    canvas.height = ROWS * DOT;
    let raf = 0;
    let gone = false;

    const paint = (from, to, k) => {
      g.fillStyle = '#07090e';
      g.fillRect(0, 0, canvas.width, canvas.height);
      const edge = k * (COLS + 14);
      for (let y = 0; y < ROWS; y++) {
        for (let x = 0; x < COLS; x++) {
          const i = y * COLS + x;
          const t = Math.min(1, Math.max(0, (edge - x) / 14));
          const v = from ? from[i] * (1 - t) + to[i] * t : to[i] * t;
          const on = x < COLS / 2 ? RED : GREEN;
          // the lamps at the front of the sweep flare as they change
          const m = Math.min(1, v + (t > 0 && t < 1 ? 0.12 : 0));
          g.fillStyle = `rgb(${OFF.map((c, j) => Math.round(c + (on[j] - c) * m)).join(',')})`;
          g.beginPath();
          g.arc((x + 0.5) * DOT, (y + 0.5) * DOT, DOT * (0.33 + 0.11 * m), 0, Math.PI * 2);
          g.fill();
        }
      }
    };

    const start = (animate) => {
      const to = lampsFor(out, into);
      const from = was.current;
      was.current = to;
      cancelAnimationFrame(raf);
      if (!animate) {
        paint(from, to, 1);
        return;
      }
      const t0 = performance.now();
      const step = (now) => {
        const k = Math.min(1, (now - t0) / SWEEP_MS);
        paint(from, to, k);
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    start(!still && was.current != null);
    // drawn again once the web font has arrived, if it had not yet
    if (document.fonts && document.fonts.status !== 'loaded') document.fonts.ready.then(() => !gone && start(false));
    return () => {
      gone = true;
      cancelAnimationFrame(raf);
    };
  }, [out, into]);

  return (
    <div className="ld-sub">
      <div className="ld-sub-case">
        <canvas ref={ref} className="ld-sub-lamps" role="img" aria-label={label} />
      </div>
      <span className="ld-sub-grip" aria-hidden="true" />
    </div>
  );
}
