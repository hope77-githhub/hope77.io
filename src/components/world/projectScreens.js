// The data wall's pictures: one animated scene per project, drawn on a 2D canvas. The engine paints
// them onto the garage screens, and the dive view paints the same picture full size, so going into a
// screen shows what was on it. Each scene is a small moving diagram of what the project does.
//
// The picture is laid out in reference units (1024 x 576) and scaled to the canvas. The left column
// (which project, its title, its headline number) is painted once; the panel on the right is painted
// again on every frame.

import { TRACK_POINTS } from './shanghaiTrack';

export const SCREEN_FONT = '"Pretendard Variable", Pretendard, system-ui, -apple-system, "Segoe UI", sans-serif';

const REF_W = 1024;
const REF_H = 576;
const PANEL = { x: 436, y: 80, w: 560, h: 464, r: 18 };
const PANEL_BG = '#0d1420';
const INK = '#f1f4f9';
const SOFT = '#8794a8';
const GOOD = '#3fcf8e';
const BAD = '#ff6a5c';
const YELLOW = '#f2c230';

const TONES = {
  'log-entry-com-study': '#9b7bff',
  'entry-data-quality-guard': '#4d8bff',
  'log-entry-f1': '#ff5a4e',
  'log-entry-fco-liveboost': '#2fc4ff',
  'log-entry-fco-trait': '#f2c230',
  'log-entry-neis': '#3fcf8e',
  'log-entry-skill-collection': '#f28fc0'
};
/** The colour each project's screen is drawn in. */
export const toneOf = (id) => TONES[id] || '#4d8bff';

// ------------------------------------------------------------------ helpers
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (a, b, x) => {
  const k = clamp((x - a) / (b - a), 0, 1);
  return k * k * (3 - 2 * k);
};
const easeOut = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
const mod = (v, m) => ((v % m) + m) % m;
const rng = (seed) => {
  let s = Math.floor(seed) % 2147483647 || 1;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
};
/** A repeatable number in [0, 1) for a cell, a row or a loop. */
const hash = (a, b = 0, c = 0) => {
  const v = Math.sin(a * 12.9898 + b * 78.233 + c * 37.719) * 43758.5453;
  return v - Math.floor(v);
};
const alpha = (hex, a) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
};
const pad2 = (n) => String(n).padStart(2, '0');

function rrect(g, x, y, w, h, r) {
  const k = Math.max(0, Math.min(r, w / 2, h / 2));
  g.beginPath();
  g.moveTo(x + k, y);
  g.arcTo(x + w, y, x + w, y + h, k);
  g.arcTo(x + w, y + h, x, y + h, k);
  g.arcTo(x, y + h, x, y, k);
  g.arcTo(x, y, x + w, y, k);
  g.closePath();
}

/** Breaks text into at most maxLines lines of maxW; a word too long for a line breaks by character. */
function wrapLines(g, text, maxW, maxLines) {
  const words = String(text || '')
    .split(/\s+/)
    .filter(Boolean);
  const lines = [];
  let line = '';
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (g.measureText(next).width <= maxW) {
      line = next;
      continue;
    }
    if (line) lines.push(line);
    if (g.measureText(word).width > maxW) {
      let part = '';
      for (const ch of word) {
        if (g.measureText(part + ch).width > maxW) {
          lines.push(part);
          part = ch;
        } else part += ch;
      }
      line = part;
    } else line = word;
  }
  if (line) lines.push(line);
  if (lines.length <= maxLines) return lines;
  const kept = lines.slice(0, maxLines);
  let last = kept[maxLines - 1];
  while (last && g.measureText(`${last}…`).width > maxW) last = last.slice(0, -1);
  kept[maxLines - 1] = `${last}…`;
  return kept;
}

/** Two lines of about the same length, so that a title's last word does not stand alone. */
function evenOut(g, lines) {
  if (lines.length !== 2) return lines;
  const [first, second] = lines.map((l) => l.split(' '));
  const wide = (words) => g.measureText(words.join(' ')).width;
  while (first.length > 1 && wide([first[first.length - 1], ...second]) <= wide(first)) second.unshift(first.pop());
  return [first.join(' '), second.join(' ')];
}

/** The dark backdrop with the project's colour glowing behind the title (painted, clipped, every frame). */
function backdrop(g, tone) {
  const bg = g.createLinearGradient(0, 0, 0, REF_H);
  bg.addColorStop(0, '#0e1422');
  bg.addColorStop(1, '#090d15');
  g.fillStyle = bg;
  g.fillRect(0, 0, REF_W, REF_H);
  const glow = g.createRadialGradient(150, 150, 10, 150, 150, 460);
  glow.addColorStop(0, alpha(tone, 0.17));
  glow.addColorStop(1, alpha(tone, 0));
  g.fillStyle = glow;
  g.fillRect(0, 0, REF_W, REF_H);
}

// ------------------------------------------------------------------ the left column
/**
 * Paints the whole picture once: the left column with the project's index, title, status, summary and
 * headline number, and the panel's first frame. Call it again when the language or the font changes.
 */
export function paintScreenBase(g, W, H, p, { lang = 'ko', font = SCREEN_FONT, index = p.rank, total = 6, t = 0 } = {}) {
  const T = (ko, en) => (lang === 'en' ? en : ko) || '';
  const tone = toneOf(p.id);
  const s = W / REF_W;
  g.setTransform(s, 0, 0, s, 0, 0);
  backdrop(g, tone);

  const X = 44;
  const MAXW = 352;
  g.textAlign = 'left';
  g.textBaseline = 'alphabetic';
  g.fillStyle = tone;
  g.font = `800 17px ${font}`;
  g.fillText(`PROJECT ${pad2(index)} / ${pad2(total)}`, X, 52);

  // title, up to three lines
  g.fillStyle = INK;
  g.font = `800 42px ${font}`;
  const lines = evenOut(g, wrapLines(g, T(p.titleKo, p.titleEn), MAXW, 3));
  lines.forEach((l, i) => g.fillText(l, X, 112 + i * 52));
  let y = 112 + (lines.length - 1) * 52;

  // status and period
  y += 46;
  const status = T(p.statusKo, p.statusEn);
  g.font = `800 15px ${font}`;
  const sw = g.measureText(status).width + 26;
  rrect(g, X, y - 20, sw, 30, 15);
  g.fillStyle = alpha(p.statusType === 'active' ? tone : GOOD, 0.16);
  g.fill();
  g.fillStyle = p.statusType === 'active' ? tone : GOOD;
  g.fillText(status, X + 13, y);
  g.fillStyle = SOFT;
  g.font = `600 16px ${font}`;
  g.fillText(T(p.periodKo, p.periodEn), X + sw + 12, y);

  // what it is, in one sentence
  y += 46;
  g.fillStyle = '#b7c0ce';
  g.font = `500 18px ${font}`;
  wrapLines(g, T(p.summaryKo, p.summaryEn), MAXW, 3).forEach((l, i) => g.fillText(l, X, y + i * 27));

  // the headline number, at the bottom
  if (p.statValue) {
    let px = 70;
    const unit = T(p.statUnitKo, p.statUnitEn);
    for (; px > 40; px -= 4) {
      g.font = `800 ${px}px ${font}`;
      const vw = g.measureText(p.statValue).width;
      g.font = `700 24px ${font}`;
      if (vw + 12 + g.measureText(unit).width <= MAXW) break;
    }
    g.font = `800 ${px}px ${font}`;
    g.fillStyle = tone;
    g.fillText(p.statValue, X, 476);
    const vw = g.measureText(p.statValue).width;
    g.font = `700 24px ${font}`;
    g.fillStyle = INK;
    g.fillText(unit, X + vw + 12, 476);
    g.font = `500 16px ${font}`;
    g.fillStyle = SOFT;
    wrapLines(g, T(p.statLabelKo, p.statLabelEn), MAXW, 2).forEach((l, i) => g.fillText(l, X, 508 + i * 23));
  }
  g.setTransform(1, 0, 0, 1, 0, 0);
  paintScreenScene(g, W, H, p, t, { lang, font });
}

// ------------------------------------------------------------------ the panel
/** Paints the panel on the right at time t (seconds). Repaints its own corner of the backdrop, so frames never pile up. */
export function paintScreenScene(g, W, H, p, t, { lang = 'ko', font = SCREEN_FONT } = {}) {
  const tone = toneOf(p.id);
  const s = W / REF_W;
  g.setTransform(s, 0, 0, s, 0, 0);
  g.save();
  g.beginPath();
  g.rect(PANEL.x - 3, PANEL.y - 3, PANEL.w + 6, PANEL.h + 6);
  g.clip();
  backdrop(g, tone);
  rrect(g, PANEL.x, PANEL.y, PANEL.w, PANEL.h, PANEL.r);
  g.fillStyle = PANEL_BG;
  g.fill();
  g.save();
  g.clip();
  g.translate(PANEL.x, PANEL.y);
  const T = (ko, en) => (lang === 'en' ? en : ko);
  const F = (weight, px) => `${weight} ${px}px ${font}`;
  g.textAlign = 'left';
  g.textBaseline = 'middle';
  g.lineCap = 'round';
  g.lineJoin = 'round';
  (SCENES[p.id] || generic)(g, PANEL.w, PANEL.h, t, { T, F, tone });
  g.restore();
  rrect(g, PANEL.x, PANEL.y, PANEL.w, PANEL.h, PANEL.r);
  g.strokeStyle = 'rgba(255,255,255,0.07)';
  g.lineWidth = 1.5;
  g.stroke();
  g.restore();
  g.setTransform(1, 0, 0, 1, 0, 0);
}

function label(g, F, text, x, y, color = SOFT, size = 13, weight = 700) {
  g.font = F(weight, size);
  g.fillStyle = color;
  g.fillText(text, x, y);
}

// ------------------------------------------------------------------ 1. RTS (LoL) communication research
// Five players' voice on lanes, the game's events on a strip under them, both on one moving timeline;
// a graph of who is talking to whom, and how much talk there is.
const COMMS = (() => {
  const L = 12;
  const events = [
    { t: 3.0, kind: 'fight' },
    { t: 7.2, kind: 'obj' },
    { t: 10.4, kind: 'fight' }
  ];
  const near = (x) =>
    events.some((e) => {
      const d = mod(x - e.t, L);
      return Math.min(d, L - d) < 1.3;
    });
  const r = rng(11);
  const utt = [];
  for (let lane = 0; lane < 5; lane++) {
    let x = 0.4 + r() * 1.2;
    while (x < L - 0.6) {
      const dense = near(x);
      const dur = 0.3 + r() * (dense ? 0.7 : 0.55);
      utt.push({ lane, start: x, dur, seed: r() * 10 });
      x += dur + (dense ? 0.12 + r() * 0.4 : 0.9 + r() * 2.1);
    }
  }
  return { L, events, utt };
})();
const ROLES = ['TOP', 'JGL', 'MID', 'BOT', 'SUP'];
const ROLE_COLORS = ['#9b7bff', '#4d8bff', '#3fcf8e', '#f2c230', '#ff7a6b'];

function eventIcon(g, x, y, kind, color) {
  g.save();
  g.translate(x, y);
  if (kind === 'fight') {
    g.strokeStyle = color;
    g.lineWidth = 2.6;
    g.beginPath();
    g.moveTo(-6, -6);
    g.lineTo(6, 6);
    g.moveTo(6, -6);
    g.lineTo(-6, 6);
    g.stroke();
  } else {
    g.fillStyle = color;
    g.beginPath();
    g.moveTo(0, -7);
    g.lineTo(7, 0);
    g.lineTo(0, 7);
    g.lineTo(-7, 0);
    g.closePath();
    g.fill();
  }
  g.restore();
}

function comms(g, w, h, t, { T, F, tone }) {
  const { L, events, utt } = COMMS;
  const tt = mod(t, L);
  const X0 = 66;
  const X1 = 352;
  const WIN = 6;
  const pps = (X1 - X0) / WIN;
  const laneY = (k) => 66 + k * 44;
  const speakingAt = (time, lane) =>
    utt.some((u) => u.lane === lane && mod(time - u.start, L) < u.dur);

  label(g, F, T('음성 ↔ 게임 기록, 한 시간축', 'Voice ↔ game log, one timeline'), 20, 30, SOFT, 14);
  ROLES.forEach((name, k) => {
    const y = laneY(k);
    rrect(g, X0, y - 14, X1 - X0, 28, 7);
    g.fillStyle = 'rgba(255,255,255,0.035)';
    g.fill();
    label(g, F, name, 20, y, ROLE_COLORS[k], 12, 800);
  });
  rrect(g, X0, 288, X1 - X0, 34, 7);
  g.fillStyle = 'rgba(255,255,255,0.035)';
  g.fill();
  label(g, F, 'GAME', 20, 305, SOFT, 12, 800);

  // game events: a band across every lane where they happen
  events.forEach((e) => {
    const age = mod(tt - e.t, L);
    if (age > WIN) return;
    const x = X1 - age * pps;
    const band = g.createLinearGradient(x - 36, 0, x + 36, 0);
    band.addColorStop(0, alpha(tone, 0));
    band.addColorStop(0.5, alpha(tone, 0.15));
    band.addColorStop(1, alpha(tone, 0));
    g.fillStyle = band;
    g.fillRect(x - 36, 46, 72, 280);
    g.strokeStyle = alpha(tone, 0.55);
    g.lineWidth = 1.5;
    g.setLineDash([4, 5]);
    g.beginPath();
    g.moveTo(x, 48);
    g.lineTo(x, 288);
    g.stroke();
    g.setLineDash([]);
    eventIcon(g, x, 305, e.kind, tone);
  });

  // voice, as little waveforms that grow out of the playhead
  const speaking = [false, false, false, false, false];
  utt.forEach((u) => {
    const age = mod(tt - u.start, L);
    if (age > WIN + u.dur) return;
    if (age < u.dur) speaking[u.lane] = true;
    const xs = X1 - age * pps;
    const x0 = Math.max(X0 + 2, xs);
    const x1 = Math.min(X1, xs + u.dur * pps);
    if (x1 <= x0) return;
    const y = laneY(u.lane);
    g.fillStyle = alpha(ROLE_COLORS[u.lane], age < u.dur ? 1 : 0.72);
    for (let x = x0; x < x1; x += 4) {
      const a = 0.3 + 0.7 * Math.abs(Math.sin((x - xs) * 0.37 + u.seed * 3) * Math.sin((x - xs) * 0.11 + u.seed));
      const bh = 4 + a * 17;
      g.fillRect(x, y - bh / 2, 2.4, bh);
    }
  });
  g.fillStyle = tone;
  g.fillRect(X1, 44, 2, 282);

  // who is talking to whom
  label(g, F, T('누가 누구에게', 'Who talks to whom'), 378, 30, SOFT, 14);
  const cx = 462;
  const cy = 142;
  const R = 62;
  const pts = ROLES.map((_, k) => {
    const a = -Math.PI / 2 + (k * Math.PI * 2) / 5;
    return [cx + Math.cos(a) * R, cy + Math.sin(a) * R];
  });
  for (let i = 0; i < 5; i++) {
    for (let j = i + 1; j < 5; j++) {
      const on = speaking[i] || speaking[j];
      g.strokeStyle = on ? alpha(tone, 0.8) : 'rgba(255,255,255,0.08)';
      g.lineWidth = on ? 2.4 : 1.4;
      g.beginPath();
      g.moveTo(pts[i][0], pts[i][1]);
      g.lineTo(pts[j][0], pts[j][1]);
      g.stroke();
    }
  }
  pts.forEach(([x, y], k) => {
    if (speaking[k]) {
      g.strokeStyle = alpha(ROLE_COLORS[k], 0.45);
      g.lineWidth = 3;
      g.beginPath();
      g.arc(x, y, 19 + 3 * Math.sin(t * 9 + k), 0, Math.PI * 2);
      g.stroke();
    }
    g.fillStyle = speaking[k] ? ROLE_COLORS[k] : alpha(ROLE_COLORS[k], 0.4);
    g.beginPath();
    g.arc(x, y, 15, 0, Math.PI * 2);
    g.fill();
    g.textAlign = 'center';
    label(g, F, ROLES[k], x, y + 0.5, '#0a0f18', 10, 800);
    g.textAlign = 'left';
  });

  // how much talk there is, over the last six seconds
  label(g, F, T('대화량', 'Talk volume'), 378, 248, SOFT, 13);
  for (let k = 0; k < 30; k++) {
    const time = tt - (29 - k) * 0.2;
    let n = 0;
    for (let lane = 0; lane < 5; lane++) if (speakingAt(time, lane)) n++;
    const bh = 4 + (n / 5) * 54;
    g.fillStyle = alpha(tone, 0.28 + (n / 5) * 0.7);
    rrect(g, 380 + k * 5.6, 326 - bh, 3.6, bh, 1.5);
    g.fill();
  }

  // legend and what it is for
  eventIcon(g, 28, 368, 'fight', tone);
  label(g, F, T('한타', 'Teamfight'), 44, 368, INK, 14, 600);
  eventIcon(g, 140, 368, 'obj', tone);
  label(g, F, T('오브젝트', 'Objective'), 156, 368, INK, 14, 600);
  g.font = F(500, 15);
  g.fillStyle = SOFT;
  wrapLines(g, T('결정적 순간에 팀의 대화가 어떻게 달라지는지 음성과 게임 기록을 맞춰 분석합니다.', 'Voice and game logs lined up to see how a team’s talk changes at decisive moments.'), w - 40, 2).forEach((l, i) =>
    g.fillText(l, 20, 408 + i * 24)
  );
}

// ------------------------------------------------------------------ 2. Data Quality Checker
// A match's records, checked row by row against three rules; the problems it finds light up.
function quality(g, w, h, t, { T, F, tone }) {
  const L = 8;
  const loop = Math.floor(t / L);
  const lt = t - loop * L;
  const prog = smooth(0.4, 5.0, lt);
  g.globalAlpha = Math.min(smooth(0, 0.35, lt), 1 - smooth(7.3, 8, lt));
  const COLS = T(['시간', '선수', '이벤트', 'X', 'Y', '결과'], ['Time', 'Player', 'Event', 'X', 'Y', 'Result']);
  const CW = [58, 62, 72, 42, 42, 58];
  const X0 = 50;
  const Y0 = 58;
  const RH = 34;
  const ROWS = 10;
  const pick = (k, lo, n) => lo + Math.floor(hash(loop, k) * n);
  const miss = { row: pick(1, 1, 3), col: pick(2, 1, 2) };
  const form = { row: pick(3, 4, 2), col: pick(4, 3, 2) };
  const conf = { row: pick(5, 8, 2), other: pick(6, 6, 2), col: 5 };
  const issueRows = [miss.row, form.row, conf.row, conf.other];
  const seen = (row) => prog * ROWS > row + 0.5;

  // header
  let x = X0;
  COLS.forEach((c, k) => {
    label(g, F, c, x + 6, 34, SOFT, 12, 700);
    x += CW[k];
  });
  g.fillStyle = 'rgba(255,255,255,0.08)';
  g.fillRect(18, 48, 348, 1.5);

  for (let i = 0; i < ROWS; i++) {
    const y = Y0 + i * RH;
    const bad = issueRows.includes(i);
    if (seen(i)) {
      g.fillStyle = bad ? 'rgba(255,106,92,0.11)' : 'rgba(63,207,142,0.055)';
      g.fillRect(18, y, 348, RH - 3);
    }
    // row number, or a mark once the row has been checked
    g.textAlign = 'center';
    if (seen(i)) label(g, F, bad ? '!' : '✓', 32, y + RH / 2 - 1, bad ? BAD : GOOD, 14, 800);
    else label(g, F, String(i + 1), 32, y + RH / 2 - 1, '#56627a', 12, 700);
    g.textAlign = 'left';
    x = X0;
    for (let c = 0; c < 6; c++) {
      const vw = (CW[c] - 14) * (0.35 + 0.6 * hash(i, c, loop));
      const cy = y + RH / 2 - 1;
      const isMiss = i === miss.row && c === miss.col;
      const isBad = (i === form.row && c === form.col) || ((i === conf.row || i === conf.other) && c === conf.col);
      if (isMiss) {
        if (seen(i)) {
          g.strokeStyle = BAD;
          g.lineWidth = 1.5;
          g.setLineDash([3, 3]);
          rrect(g, x + 4, cy - 9, CW[c] - 10, 18, 5);
          g.stroke();
          g.setLineDash([]);
        }
      } else {
        g.fillStyle = isBad && seen(i) ? BAD : 'rgba(255,255,255,0.17)';
        rrect(g, x + 6, cy - 4, vw, 8, 4);
        g.fill();
      }
      x += CW[c];
    }
  }
  // the two records that contradict each other
  if (seen(Math.max(conf.row, conf.other))) {
    const ya = Y0 + conf.other * RH + RH / 2;
    const yb = Y0 + conf.row * RH + RH / 2;
    g.strokeStyle = BAD;
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(362, ya);
    g.lineTo(370, ya);
    g.lineTo(370, yb);
    g.lineTo(362, yb);
    g.stroke();
  }
  // the scan line
  if (prog > 0 && prog < 1) {
    const sy = Y0 + prog * ROWS * RH;
    const grd = g.createLinearGradient(0, sy - 26, 0, sy);
    grd.addColorStop(0, alpha(tone, 0));
    grd.addColorStop(1, alpha(tone, 0.28));
    g.fillStyle = grd;
    g.fillRect(18, sy - 26, 348, 26);
    g.fillStyle = tone;
    g.fillRect(18, sy - 1, 348, 2);
  }

  // the three rules
  const rules = [
    { name: T('빠짐없이', 'Complete'), row: miss.row },
    { name: T('형식대로', 'Well-formed'), row: form.row },
    { name: T('모순 없이', 'Consistent'), row: Math.max(conf.row, conf.other) }
  ];
  rules.forEach((rule, k) => {
    const y = 18 + k * 112;
    rrect(g, 386, y, 158, 100, 12);
    g.fillStyle = 'rgba(255,255,255,0.045)';
    g.fill();
    label(g, F, rule.name, 402, y + 26, INK, 16, 800);
    rrect(g, 402, y + 48, 126, 6, 3);
    g.fillStyle = 'rgba(255,255,255,0.08)';
    g.fill();
    rrect(g, 402, y + 48, 126 * prog, 6, 3);
    g.fillStyle = tone;
    g.fill();
    const found = seen(rule.row);
    label(g, F, found ? T('1건 찾음', '1 found') : prog >= 1 ? T('통과', 'Pass') : T('검사 중', 'Checking'), 402, y + 76, found ? BAD : SOFT, 14, 700);
  });
  const done = smooth(5.0, 5.4, lt);
  if (done > 0) {
    g.globalAlpha *= done;
    rrect(g, 386, 358, 158, 42, 21);
    g.fillStyle = alpha(tone, 0.2);
    g.fill();
    g.textAlign = 'center';
    label(g, F, T('검사 끝 · 3건', 'Done · 3 issues'), 465, 379, INK, 15, 800);
    g.textAlign = 'left';
  }
  g.globalAlpha = 1;
  label(g, F, T('규칙은 데이터 명세에서 · 한 번 누르면 끝', 'Rules come from the data spec · one click'), 20, 436, SOFT, 14, 600);
}

// ------------------------------------------------------------------ 3. F125 Tool
// The car going round, its data streaming in, and the race engineer's radio calls.
const TRACK = (() => {
  const pts = TRACK_POINTS;
  const n = pts.length;
  const cum = [0];
  for (let i = 1; i <= n; i++) {
    const a = pts[i - 1];
    const b = pts[i % n];
    cum.push(cum[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1]));
  }
  const total = cum[n];
  const N = 240;
  const xs = new Float32Array(N);
  const zs = new Float32Array(N);
  let j = 0;
  for (let k = 0; k < N; k++) {
    const s = (k / N) * total;
    while (cum[j + 1] < s) j++;
    const f = (s - cum[j]) / (cum[j + 1] - cum[j] || 1);
    const a = pts[j];
    const b = pts[(j + 1) % n];
    xs[k] = a[0] + (b[0] - a[0]) * f;
    zs[k] = a[1] + (b[1] - a[1]) * f;
  }
  // speed from how sharply the line turns: slow in the corners, fast on the straights
  const raw = new Float32Array(N);
  for (let k = 0; k < N; k++) {
    const p0 = (k - 3 + N) % N;
    const p1 = (k + 3) % N;
    const a1 = Math.atan2(zs[k] - zs[p0], xs[k] - xs[p0]);
    const a2 = Math.atan2(zs[p1] - zs[k], xs[p1] - xs[k]);
    let d = Math.abs(a2 - a1);
    if (d > Math.PI) d = Math.PI * 2 - d;
    raw[k] = clamp(1 - d * 2.2, 0.22, 1);
  }
  const speed = new Float32Array(N);
  for (let k = 0; k < N; k++) {
    let sum = 0;
    for (let m = -5; m <= 5; m++) sum += raw[(k + m + N) % N];
    speed[k] = sum / 11;
  }
  const throttle = new Float32Array(N);
  const brake = new Float32Array(N);
  for (let k = 0; k < N; k++) {
    const d = speed[(k + 2) % N] - speed[k];
    throttle[k] = d > -0.01 ? clamp(0.55 + d * 12 + speed[k] * 0.4, 0, 1) : 0.05;
    brake[k] = d < -0.02 ? clamp(-d * 14, 0, 1) : 0;
  }
  let minX = Infinity;
  let maxX = -Infinity;
  let minZ = Infinity;
  let maxZ = -Infinity;
  for (let k = 0; k < N; k++) {
    minX = Math.min(minX, xs[k]);
    maxX = Math.max(maxX, xs[k]);
    minZ = Math.min(minZ, zs[k]);
    maxZ = Math.max(maxZ, zs[k]);
  }
  return { N, xs, zs, speed, throttle, brake, minX, maxX, minZ, maxZ };
})();

function radio(g, w, h, t, { T, F, tone }) {
  const { N, xs, zs, speed, throttle, brake, minX, maxX, minZ, maxZ } = TRACK;
  // the map
  label(g, F, 'LIVE · 60 Hz', 20, 30, tone, 13, 800);
  const bx = 26;
  const by = 50;
  const bw = 256;
  const bh = 188;
  const sc = Math.min(bw / (maxX - minX), bh / (maxZ - minZ));
  const ox = bx + (bw - (maxX - minX) * sc) / 2;
  const oy = by + (bh - (maxZ - minZ) * sc) / 2;
  const P = (k) => [ox + (xs[k] - minX) * sc, oy + (zs[k] - minZ) * sc];
  g.strokeStyle = 'rgba(255,255,255,0.2)';
  g.lineWidth = 5;
  g.beginPath();
  for (let k = 0; k <= N; k++) {
    const [x, y] = P(k % N);
    if (k) g.lineTo(x, y);
    else g.moveTo(x, y);
  }
  g.stroke();
  const LAP = 16;
  const f = mod(t / LAP, 1) * N;
  const idx = Math.floor(f);
  for (let m = 26; m > 0; m--) {
    const a = P((idx - m + N) % N);
    const b = P((idx - m + 1 + N) % N);
    g.strokeStyle = alpha(tone, (1 - m / 26) * 0.9);
    g.lineWidth = 5;
    g.beginPath();
    g.moveTo(a[0], a[1]);
    g.lineTo(b[0], b[1]);
    g.stroke();
  }
  const a = P(idx % N);
  const b = P((idx + 1) % N);
  const fr = f - idx;
  const car = [a[0] + (b[0] - a[0]) * fr, a[1] + (b[1] - a[1]) * fr];
  g.fillStyle = alpha(tone, 0.3);
  g.beginPath();
  g.arc(car[0], car[1], 11, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#ffffff';
  g.beginPath();
  g.arc(car[0], car[1], 5, 0, Math.PI * 2);
  g.fill();

  // the data streaming in, last four seconds
  const rows = [
    { name: T('속도', 'Speed'), data: speed, color: INK },
    { name: T('스로틀', 'Throttle'), data: throttle, color: GOOD },
    { name: T('브레이크', 'Brake'), data: brake, color: BAD }
  ];
  const span = Math.round(N / 4);
  rows.forEach((row, r) => {
    const y0 = 262 + r * 60;
    label(g, F, row.name, 20, y0 + 22, SOFT, 12, 700);
    g.fillStyle = 'rgba(255,255,255,0.035)';
    g.fillRect(84, y0, 206, 44);
    g.strokeStyle = row.color;
    g.lineWidth = 2;
    g.beginPath();
    for (let k = 0; k <= span; k++) {
      const v = row.data[(idx - span + k + N * 4) % N];
      const x = 84 + (k / span) * 206;
      const y = y0 + 40 - v * 36;
      if (k) g.lineTo(x, y);
      else g.moveTo(x, y);
    }
    g.stroke();
  });

  // team radio: a call every few seconds, the newest one speaking
  label(g, F, 'TEAM RADIO', 312, 30, tone, 13, 800);
  const MSGS = [
    [T('간격', 'GAP'), T('앞차와 1.3초, 따라붙고 있어', 'Gap ahead 1.3 s, closing in')],
    [T('타이어', 'TYRES'), T('타이어 온도 좋아, 페이스 유지해', 'Tyres in the window, hold this pace')],
    ['DRS', T('뒤차 DRS 거리 0.8초, 방어해', 'Car behind in DRS, 0.8 s, defend')],
    [T('섹터', 'SECTOR'), T('섹터 2 개인 베스트', 'Personal best in sector 2')],
    [T('피트', 'PIT'), T('이번 랩 박스, 박스', 'Box this lap, box')]
  ];
  const PER = 3;
  const k = Math.floor(t / PER);
  const local = t - k * PER;
  const slide = 1 - easeOut(local / 0.45);
  g.save();
  g.beginPath();
  g.rect(300, 46, 260, h - 46);
  g.clip();
  for (let back = 3; back >= 0; back--) {
    const msg = MSGS[mod(k - back, MSGS.length)];
    const y = 352 - back * 102 + slide * 102;
    if (y > h) continue;
    const newest = back === 0;
    g.globalAlpha = newest ? easeOut(local / 0.3) : Math.max(0, 0.75 - back * 0.22);
    rrect(g, 312, y, 232, 86, 14);
    g.fillStyle = newest ? alpha(tone, 0.16) : 'rgba(255,255,255,0.045)';
    g.fill();
    if (newest) {
      g.strokeStyle = alpha(tone, 0.55);
      g.lineWidth = 1.5;
      g.stroke();
    }
    label(g, F, msg[0], 326, y + 20, tone, 12, 800);
    if (newest && local < 1.9) {
      g.fillStyle = tone;
      for (let b2 = 0; b2 < 12; b2++) {
        const amp = 3 + Math.abs(Math.sin(t * 13 + b2 * 1.7) * Math.sin(t * 5 + b2)) * 9;
        g.fillRect(470 + b2 * 5.5, y + 20 - amp / 2, 2.6, amp);
      }
    }
    g.font = F(600, 16);
    g.fillStyle = INK;
    wrapLines(g, msg[1], 206, 2).forEach((l, i) => g.fillText(l, 326, y + 47 + i * 22));
  }
  g.restore();
  g.globalAlpha = 1;
}

// ------------------------------------------------------------------ 4. BoostLab
// Forty people using it at once: their requests flowing into the five tabs, answered without errors.
function load(g, w, h, t, { T, F, tone }) {
  label(g, F, T('동시 사용자 40명', '40 users at once'), 20, 30, SOFT, 14);
  const users = [];
  for (let i = 0; i < 40; i++) users.push([30 + (i % 5) * 24, 62 + Math.floor(i / 5) * 42]);
  const TABS = T(['라부 예측', '전적', '상점', '강화 · 랭커', '메타 분석'], ['Boosts', 'Records', 'Shop', 'Upgrades', 'Meta']);
  const SX = 214;
  const SY = 70;
  const tabY = (k) => SY + 22 + k * 58;

  // requests flying from people to the tabs
  for (let i = 0; i < 56; i++) {
    const per = 1.3 + hash(i, 1) * 0.9;
    const ph = mod(t / per + hash(i, 2), 1);
    const u = users[Math.floor(hash(i, 3) * 40)];
    const tab = Math.floor(hash(i, 4) * 5);
    const ex = SX;
    const ey = tabY(tab) + 4;
    const mx = (u[0] + ex) / 2;
    const my = Math.min(u[1], ey) - 30;
    for (let tr = 0; tr < 3; tr++) {
      const q = clamp(ph - tr * 0.035, 0, 1);
      const x = (1 - q) * (1 - q) * u[0] + 2 * (1 - q) * q * mx + q * q * ex;
      const y = (1 - q) * (1 - q) * u[1] + 2 * (1 - q) * q * my + q * q * ey;
      g.fillStyle = alpha(tone, 0.9 - tr * 0.3);
      g.beginPath();
      g.arc(x, y, 2.6 - tr * 0.6, 0, Math.PI * 2);
      g.fill();
    }
  }
  users.forEach(([x, y]) => {
    g.fillStyle = 'rgba(241,244,249,0.85)';
    g.beginPath();
    g.arc(x, y - 4, 4.2, 0, Math.PI * 2);
    g.fill();
    rrect(g, x - 6.5, y + 1.5, 13, 7, 3.5);
    g.fill();
  });
  // the service, one row per tab, lit as answers go out
  rrect(g, SX, SY - 6, 132, 300, 14);
  g.fillStyle = 'rgba(255,255,255,0.04)';
  g.fill();
  TABS.forEach((name, k) => {
    const y = tabY(k);
    const pulse = 0.5 + 0.5 * Math.sin(t * 6 + k * 1.3);
    rrect(g, SX + 10, y - 16, 112, 40, 10);
    g.fillStyle = alpha(tone, 0.08 + pulse * 0.12);
    g.fill();
    label(g, F, name, SX + 22, y + 4, INK, 14, 700);
    g.fillStyle = GOOD;
    g.beginPath();
    g.arc(SX + 110, y + 4, 3.5, 0, Math.PI * 2);
    g.fill();
  });

  // how much it handles
  label(g, F, T('초당 처리', 'Requests per second'), 372, 30, SOFT, 14);
  const fill = easeOut(mod(t, 9) / 1.6);
  const now = Math.round(480 + 24 * Math.sin(t * 2.3) * fill) * fill;
  const bars = [
    { name: T('이전', 'Before'), v: 18, color: '#56627a' },
    { name: T('지금', 'Now'), v: now, color: tone }
  ];
  bars.forEach((b, k) => {
    const y = 66 + k * 80;
    label(g, F, b.name, 372, y, SOFT, 13, 700);
    g.textAlign = 'right';
    label(g, F, `${Math.round(b.v)}`, 544, y, k ? INK : SOFT, 22, 800);
    g.textAlign = 'left';
    rrect(g, 372, y + 20, 172, 12, 6);
    g.fillStyle = 'rgba(255,255,255,0.07)';
    g.fill();
    rrect(g, 372, y + 20, Math.max(6, (172 * b.v) / 520), 12, 6);
    g.fillStyle = b.color;
    g.fill();
  });
  rrect(g, 372, 232, 172, 92, 14);
  g.fillStyle = 'rgba(63,207,142,0.1)';
  g.fill();
  label(g, F, T('오류', 'Errors'), 388, 258, SOFT, 13, 700);
  label(g, F, '0', 388, 296, GOOD, 40, 800);
  label(g, F, T('건', ''), 420, 302, GOOD, 16, 700);

  g.font = F(500, 15);
  g.fillStyle = SOFT;
  wrapLines(g, T('여러 사람이 함께 쓰도록 다시 설계해, 26/27 시즌 공개 준비를 마쳤습니다.', 'Rebuilt for many people at once, and ready for the 26/27 season.'), w - 40, 2).forEach((l, i) =>
    g.fillText(l, 20, 412 + i * 24)
  );
}

// ------------------------------------------------------------------ 5. New trait proposal
// The move the trait is for (back to goal, a heel one-touch, a no-look pass), and the 17 existing
// traits checked one by one before the new one.
function trait(g, w, h, t, { T, F, tone }) {
  // pitch, attacking upwards
  const PX = 18;
  const PY = 18;
  const PW = 270;
  const PH = 428;
  rrect(g, PX, PY, PW, PH, 12);
  g.fillStyle = '#0f2219';
  g.fill();
  g.save();
  rrect(g, PX, PY, PW, PH, 12);
  g.clip();
  for (let k = 0; k < 6; k++) {
    g.fillStyle = k % 2 ? 'rgba(255,255,255,0.018)' : 'rgba(0,0,0,0)';
    g.fillRect(PX, PY + k * (PH / 6), PW, PH / 6);
  }
  g.strokeStyle = 'rgba(255,255,255,0.22)';
  g.lineWidth = 2;
  g.strokeRect(PX + 14, PY + 14, PW - 28, PH - 28);
  g.strokeRect(PX + 62, PY + 14, PW - 124, 86);
  g.strokeRect(PX + 104, PY + 14, PW - 208, 30);
  g.beginPath();
  g.arc(PX + PW / 2, PY + PH - 14, 52, Math.PI, Math.PI * 2);
  g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.5)';
  g.fillRect(PX + PW / 2 - 26, PY + 8, 52, 6);
  g.restore();

  const L = 5.2;
  const lt = mod(t, L);
  const A = [PX + 120, PY + 360]; // the passer
  const B = [PX + 132, PY + 176]; // the striker, back to goal
  const D = [PX + 140, PY + 140]; // the defender behind him
  const C0 = [PX + 228, PY + 262];
  const C1 = [PX + 200, PY + 112]; // the runner
  const run = smooth(0.2, 2.2, lt);
  const C = [C0[0] + (C1[0] - C0[0]) * run, C0[1] + (C1[1] - C0[1]) * run];
  const GOAL = [PX + PW / 2 + 12, PY + 14];
  let ball;
  if (lt < 1.2) {
    const q = easeOut(lt / 1.2);
    ball = [A[0] + (B[0] - A[0]) * q, A[1] + (B[1] - A[1]) * q - Math.sin(q * Math.PI) * 6];
  } else if (lt < 2.3) {
    const q = smooth(1.3, 2.3, lt);
    const mx = (B[0] + C1[0]) / 2 + 10;
    const my = B[1] - 4;
    ball = [(1 - q) * (1 - q) * B[0] + 2 * (1 - q) * q * mx + q * q * C1[0], (1 - q) * (1 - q) * B[1] + 2 * (1 - q) * q * my + q * q * C1[1]];
  } else if (lt < 2.9) {
    const q = easeOut((lt - 2.3) / 0.6);
    ball = [C1[0] + (GOAL[0] - C1[0]) * q, C1[1] + (GOAL[1] - C1[1]) * q];
  } else ball = GOAL;
  const fade = 1 - smooth(4.6, 5.2, lt);

  // pass lines left behind
  g.setLineDash([5, 6]);
  g.lineWidth = 2;
  if (lt > 0.1) {
    g.strokeStyle = 'rgba(255,255,255,0.3)';
    g.beginPath();
    g.moveTo(A[0], A[1]);
    g.lineTo(B[0], B[1]);
    g.stroke();
  }
  if (lt > 1.3) {
    g.strokeStyle = alpha(tone, 0.85 * fade);
    g.beginPath();
    g.moveTo(B[0], B[1]);
    g.quadraticCurveTo((B[0] + C1[0]) / 2 + 10, B[1] - 4, C1[0], C1[1]);
    g.stroke();
  }
  g.setLineDash([]);

  const player = (p, mine, face) => {
    g.fillStyle = mine ? '#e9edf5' : alpha(BAD, 0.85);
    g.beginPath();
    g.arc(p[0], p[1], 9, 0, Math.PI * 2);
    g.fill();
    if (face !== undefined) {
      g.fillStyle = mine ? tone : BAD;
      g.beginPath();
      g.moveTo(p[0] + Math.cos(face) * 15, p[1] + Math.sin(face) * 15);
      g.lineTo(p[0] + Math.cos(face + 0.5) * 10, p[1] + Math.sin(face + 0.5) * 10);
      g.lineTo(p[0] + Math.cos(face - 0.5) * 10, p[1] + Math.sin(face - 0.5) * 10);
      g.closePath();
      g.fill();
    }
  };
  player(D, false, Math.PI / 2);
  player(A, true, -Math.PI / 2);
  player(B, true, Math.PI / 2); // facing his own half: back to goal
  player(C, true, -Math.PI / 2 - 0.3);
  // the touch
  const touch = smooth(1.15, 1.3, lt) * (1 - smooth(1.6, 2.2, lt));
  if (touch > 0) {
    g.strokeStyle = alpha(tone, touch);
    g.lineWidth = 3;
    g.beginPath();
    g.arc(B[0], B[1], 16 + (1 - touch) * 10, 0, Math.PI * 2);
    g.stroke();
  }
  g.fillStyle = '#ffffff';
  g.globalAlpha = fade;
  g.beginPath();
  g.arc(ball[0], ball[1], 5, 0, Math.PI * 2);
  g.fill();
  g.globalAlpha = 1;
  const tag = (text, x, y, on) => {
    if (on <= 0) return;
    g.globalAlpha = on;
    g.font = F(800, 13);
    const tw = g.measureText(text).width + 18;
    rrect(g, x, y - 13, tw, 26, 13);
    g.fillStyle = alpha(tone, 0.92);
    g.fill();
    label(g, F, text, x + 9, y, '#141008', 13, 800);
    g.globalAlpha = 1;
  };
  tag(T('등진 채 힐 원터치', 'Back to goal, heel one-touch'), PX + 22, B[1] + 34, smooth(1.2, 1.4, lt) * fade);
  tag(T('노룩 패스', 'No-look pass'), PX + 22, B[1] + 66, smooth(1.6, 1.8, lt) * fade);

  // seventeen traits checked, then the new one
  label(g, F, T('신규 특성 17종 조사', 'All 17 new traits audited'), 306, 30, SOFT, 14);
  const AL = 6.5;
  const at = mod(t + 1.2, AL);
  const checked = Math.floor(smooth(0.2, 3.6, at) * 17 + 0.0001);
  const reveal = smooth(3.8, 4.3, at) * (1 - smooth(6.1, 6.5, at));
  for (let k = 0; k < 18; k++) {
    const col = k % 3;
    const row = Math.floor(k / 3);
    const x = 306 + col * 80;
    const y = 52 + row * 58;
    const isNew = k === 17;
    rrect(g, x, y, 72, 50, 10);
    if (isNew) {
      g.fillStyle = alpha(tone, 0.08 + reveal * 0.5);
      g.fill();
      if (reveal > 0) {
        g.strokeStyle = alpha(tone, reveal);
        g.lineWidth = 2;
        g.stroke();
      }
      g.textAlign = 'center';
      label(g, F, 'NEW', x + 36, y + 25, reveal > 0.5 ? '#141008' : alpha(tone, 0.5), 15, 800);
      g.textAlign = 'left';
      continue;
    }
    const on = k < checked;
    g.fillStyle = on ? 'rgba(255,255,255,0.075)' : 'rgba(255,255,255,0.035)';
    g.fill();
    // a small abstract glyph per trait
    g.strokeStyle = on ? 'rgba(241,244,249,0.7)' : 'rgba(241,244,249,0.25)';
    g.lineWidth = 2;
    g.beginPath();
    const v = hash(k, 7);
    if (v < 0.33) g.arc(x + 24, y + 25, 9, 0, Math.PI * 2);
    else if (v < 0.66) {
      g.moveTo(x + 15, y + 33);
      g.lineTo(x + 24, y + 17);
      g.lineTo(x + 33, y + 33);
    } else {
      g.moveTo(x + 15, y + 25);
      g.quadraticCurveTo(x + 24, y + 12, x + 33, y + 25);
    }
    g.stroke();
    if (on) label(g, F, '✓', x + 50, y + 25, GOOD, 14, 800);
  }
  rrect(g, 306, 412, 232, 36, 18);
  g.fillStyle = alpha(tone, 0.14 + reveal * 0.1);
  g.fill();
  g.textAlign = 'center';
  label(g, F, T('직접 제안 · 넥슨 공모전 당첨', 'My idea · Nexon contest winner'), 422, 430, tone, 14, 800);
  g.textAlign = 'left';
}

// ------------------------------------------------------------------ 6. NEIS Letter Counter
// A school-record sheet scrolling past with its duplicate sentences found by row, and a sentence
// counted the way NEIS counts it.
function dupes(g, w, h, t, { T, F, tone }) {
  const SX = 18;
  const SW = 336;
  const HY = 18;
  const RH = 30;
  const VIS = 13;
  rrect(g, SX, HY, SW, 30 + VIS * RH, 10);
  g.fillStyle = 'rgba(255,255,255,0.03)';
  g.fill();
  label(g, F, '#', SX + 12, HY + 15, SOFT, 12, 800);
  label(g, F, T('평가 문장', 'Comments'), SX + 60, HY + 15, SOFT, 12, 800);
  g.fillStyle = 'rgba(255,255,255,0.08)';
  g.fillRect(SX, HY + 30, SW, 1.5);

  const off = t * 1.15;
  const base = Math.floor(off);
  const isDup = (r) => mod(r, 17) === 3 || mod(r, 17) === 9;
  const pairOf = (r) => (mod(r, 17) === 3 ? r + 6 : r - 6);
  g.save();
  g.beginPath();
  g.rect(SX, HY + 32, SW, VIS * RH - 2);
  g.clip();
  const rowY = (r) => HY + 32 + (r - off) * RH;
  const shown = [];
  for (let i = 0; i <= VIS; i++) {
    const r = base + i;
    const y = rowY(r);
    const dup = isDup(r);
    const key = dup ? Math.min(r, pairOf(r)) : r;
    if (dup) {
      g.fillStyle = alpha(YELLOW, 0.12);
      g.fillRect(SX, y, SW, RH - 2);
      shown.push(r);
    }
    g.textAlign = 'right';
    label(g, F, String(r + 1), SX + 36, y + RH / 2, dup ? YELLOW : '#56627a', 12, 700);
    g.textAlign = 'left';
    // sentences as bars; a duplicate shares one bar with its pair
    let x = SX + 60;
    for (let s = 0; s < 3; s++) {
      const same = dup && s === 1;
      const bw = 26 + hash(same ? key : r, s, 3) * 62;
      if (x + bw > SX + SW - 34) break;
      g.fillStyle = same ? YELLOW : 'rgba(255,255,255,0.17)';
      rrect(g, x, y + RH / 2 - 4, bw, 8, 4);
      g.fill();
      x += bw + 8;
    }
  }
  // brackets between duplicates
  shown.forEach((r) => {
    const q = pairOf(r);
    if (q < r) return;
    const ya = rowY(r) + RH / 2;
    const yb = rowY(q) + RH / 2;
    g.strokeStyle = YELLOW;
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(SX + SW - 26, ya);
    g.lineTo(SX + SW - 14, ya);
    g.lineTo(SX + SW - 14, yb);
    g.lineTo(SX + SW - 26, yb);
    g.stroke();
  });
  g.restore();
  const pair = shown.find((r) => mod(r, 17) === 3);
  label(g, F, pair !== undefined ? `Row ${pair + 1} ↔ Row ${pair + 7}` : T('중복 문장 찾는 중', 'Looking for duplicates'), SX, 446, YELLOW, 14, 800);

  // a sentence counted the NEIS way
  const CX = 370;
  rrect(g, CX, 18, 174, 214, 14);
  g.fillStyle = 'rgba(255,255,255,0.045)';
  g.fill();
  label(g, F, T('NEIS 바이트', 'NEIS bytes'), CX + 14, 40, SOFT, 13, 700);
  const sentence = T('수업 중 스스로 질문을 만들고 끝까지 답을 찾아가는 태도가 돋보임.', 'Asks own questions in class and follows each one through to an answer.');
  const chars = Array.from(sentence);
  const typed = Math.floor(clamp(mod(t, 7) / 4.5, 0, 1) * chars.length);
  const shownText = chars.slice(0, typed).join('');
  let bytes = 0;
  for (const ch of chars.slice(0, typed)) bytes += /[가-힣ㄱ-ㆎ]/.test(ch) ? 3 : ch === '\n' ? 2 : 1;
  g.font = F(500, 14);
  g.fillStyle = INK;
  wrapLines(g, shownText + (Math.floor(t * 2) % 2 ? '|' : ''), 146, 5).forEach((l, i) => g.fillText(l, CX + 14, 70 + i * 21));
  label(g, F, `${bytes}`, CX + 14, 196, tone, 30, 800);
  g.font = F(800, 30);
  label(g, F, 'byte', CX + 22 + g.measureText(`${bytes}`).width, 200, SOFT, 14, 700);
  label(g, F, T('한글 3 · 영문 · 공백 1', 'Hangul 3 · Latin, space 1'), CX + 14, 220, SOFT, 11, 600);

  // how long a duplicate check takes
  rrect(g, CX, 246, 174, 186, 14);
  g.fillStyle = 'rgba(255,255,255,0.045)';
  g.fill();
  label(g, F, T('중복 문장 확인', 'Duplicate check'), CX + 14, 270, SOFT, 13, 700);
  label(g, F, T('1시간+', '1 h+'), CX + 14, 310, '#6b7688', 24, 800);
  g.font = F(800, 24);
  const bw = g.measureText(T('1시간+', '1 h+')).width;
  g.fillStyle = BAD;
  g.fillRect(CX + 12, 309, bw + 4, 2.5);
  const pulse = 1 + 0.04 * Math.sin(t * 3);
  g.save();
  g.translate(CX + 14, 372);
  g.scale(pulse, pulse);
  label(g, F, T('2초', '2 s'), 0, 0, GOOD, 46, 800);
  g.restore();
  label(g, F, T('서버로 보내지 않음', 'Never leaves the browser'), CX + 14, 414, SOFT, 12, 600);
}

// ------------------------------------------------------------------ 7. Skill Collection
// The site in small: a galaxy for every collection of skills, a request typed in at the bottom, and a line
// that runs to the galaxy its skill came from.
const SKY = { x: 14, y: 14, w: 532, h: 318 };
const GALAXIES = [
  { x: 0.13, y: 0.43, color: '#7FB2FF', ko: 'Superpowers', en: 'Superpowers' },
  { x: 0.87, y: 0.44, color: '#FF9C8A' },
  { x: 0.5, y: 0.81, color: '#8FE3D0', ko: 'transitions.dev', en: 'transitions.dev' },
  { x: 0.31, y: 0.21, color: '#FFC06B' },
  { x: 0.69, y: 0.21, color: '#C5E384' },
  { x: 0.31, y: 0.67, color: '#F2A7C8' },
  { x: 0.5, y: 0.44, color: '#F0C9A0', ko: 'Claude 앱 기본', en: 'Claude app' },
  { x: 0.69, y: 0.66, color: '#B9A6FF' }
].map((s, k) => {
  // two arms winding out, more loosely strewn towards the rim
  const dots = [];
  for (let i = 0; i < 130; i++) {
    const u = Math.pow((i + 0.5) / 130, 0.8);
    dots.push({ r: 6 + u * 50 + (hash(i, k, 1) - 0.5) * 13 * u, a: (i % 2) * Math.PI + u * 4.4 + (hash(i, k, 2) - 0.5) * 0.7 * u, px: 1.1 + hash(i, k, 3) * 1.7, light: hash(i, k, 4) > 0.62 });
  }
  return { ...s, cx: SKY.x + s.x * SKY.w, cy: SKY.y + s.y * SKY.h, dots, tilt: (hash(k, 7) - 0.5) * 0.9, spin: 0.1 + hash(k, 8) * 0.07 };
});
const STARS = Array.from({ length: 120 }, (_, i) => [SKY.x + hash(i, 1) * SKY.w, SKY.y + hash(i, 2) * SKY.h, 0.5 + hash(i, 3) * 0.9, 0.25 + hash(i, 4) * 0.5]);
const REQUESTS = [
  { at: 0, ko: '에러가 나는데 원인을 모르겠어', en: 'I get an error and do not know why', skillKo: '원인부터 찾는 디버깅', skillEn: 'Systematic debugging' },
  { at: 6, ko: 'PDF 여러 개를 합치고 싶어', en: 'I want to merge several PDFs', skillKo: 'PDF 다루기', skillEn: 'Working with PDFs' },
  { at: 2, ko: '모달이 부드럽게 열리게 해줘', en: 'Make the modal open smoothly', skillKo: '화면 애니메이션', skillEn: 'Interface motion' }
];

function universe(g, w, h, t, { T, F }) {
  const LOOP = 6.4;
  const ask = REQUESTS[Math.floor(mod(t / LOOP, REQUESTS.length))];
  const u = mod(t, LOOP);
  const out = 1 - smooth(LOOP - 0.5, LOOP, u);
  const goal = GALAXIES[ask.at];
  const fly = easeOut((u - 2.2) / 0.9); // the request on its way up
  const lit = smooth(2.75, 3.15, u) * out;

  rrect(g, SKY.x, SKY.y, SKY.w, SKY.h, 12);
  g.fillStyle = '#04060b';
  g.fill();
  for (const [x, y, px, a] of STARS) {
    g.fillStyle = `rgba(214,224,255,${a})`;
    g.fillRect(x, y, px, px);
  }
  for (const s of GALAXIES) {
    const on = s === goal;
    g.globalAlpha = 1 - (on ? 0 : 0.62 * lit);
    g.save();
    g.translate(s.cx, s.cy);
    g.rotate(s.tilt);
    g.scale(1, 0.66);
    const core = g.createRadialGradient(0, 0, 0, 0, 0, 54);
    core.addColorStop(0, 'rgba(255,246,228,1)');
    core.addColorStop(0.12, 'rgba(255,234,196,0.85)');
    core.addColorStop(0.32, alpha(s.color, 0.3));
    core.addColorStop(1, alpha(s.color, 0));
    g.fillStyle = core;
    g.beginPath();
    g.arc(0, 0, 54, 0, Math.PI * 2);
    g.fill();
    g.rotate(t * s.spin);
    for (const d of s.dots) {
      g.fillStyle = d.light ? '#f6f3ee' : s.color;
      g.fillRect(Math.cos(d.a) * d.r - d.px / 2, Math.sin(d.a) * d.r - d.px / 2, d.px, d.px * 1.35);
    }
    g.restore();
  }
  g.globalAlpha = 1;

  // the request flies from the field to its galaxy, and a ring closes around it
  const from = { x: 60, y: 404 };
  const bend = { x: (from.x + goal.cx) / 2 - 70, y: Math.min(from.y, goal.cy) - 10 };
  const along = (k) => [(1 - k) * (1 - k) * from.x + 2 * k * (1 - k) * bend.x + k * k * goal.cx, (1 - k) * (1 - k) * from.y + 2 * k * (1 - k) * bend.y + k * k * goal.cy];
  if (u > 2.2 && u < 3.2) {
    for (let k = 0; k < 14; k++) {
      const v = fly - k * 0.022;
      if (v <= 0) break;
      const [x, y] = along(v);
      g.fillStyle = alpha(goal.color, (1 - k / 14) * (1 - smooth(2.95, 3.2, u)));
      g.beginPath();
      g.arc(x, y, 4.2 - k * 0.24, 0, Math.PI * 2);
      g.fill();
    }
  }
  if (lit > 0) {
    g.strokeStyle = alpha(goal.color, lit);
    g.lineWidth = 2.5;
    g.beginPath();
    g.arc(goal.cx, goal.cy, 55 + (1 - smooth(2.75, 3.15, u)) * 10, 0, Math.PI * 2);
    g.stroke();
    g.globalAlpha = lit;
    label(g, F, T('찾은 스킬', 'Skill found'), 22, 358, SOFT, 14, 600);
    g.font = F(600, 14);
    const lead = g.measureText(T('찾은 스킬', 'Skill found')).width;
    label(g, F, T(ask.skillKo, ask.skillEn), 34 + lead, 358, goal.color, 20, 800);
    g.textAlign = 'right';
    label(g, F, T(goal.ko, goal.en), w - 22, 358, SOFT, 14, 600);
    g.textAlign = 'left';
    g.globalAlpha = 1;
  }

  // the field, with the request being typed
  rrect(g, 14, 382, w - 28, 62, 31);
  g.fillStyle = '#141925';
  g.fill();
  g.strokeStyle = u < 2.3 ? '#5f8dff' : 'rgba(214,224,255,0.26)';
  g.lineWidth = 2;
  g.stroke();
  const chars = Array.from(T(ask.ko, ask.en));
  const typed = chars.slice(0, Math.floor(clamp((u - 0.25) / 1.7, 0, 1) * chars.length)).join('');
  g.globalAlpha = out;
  label(g, F, typed, 40, 414, INK, 19, 600);
  g.font = F(600, 19);
  if (u < 2.3 && Math.floor(t * 2.4) % 2 === 0) {
    g.fillStyle = INK;
    g.fillRect(43 + g.measureText(typed).width, 403, 2, 22);
  }
  g.globalAlpha = 1;
  rrect(g, w - 138, 391, 114, 44, 22);
  g.fillStyle = u > 2.05 && u < 2.3 ? '#cdd6e6' : '#f1f4f9';
  g.fill();
  g.textAlign = 'center';
  label(g, F, T('스킬 찾기', 'Find a skill'), w - 81, 414, '#0d1420', 15, 800);
  g.textAlign = 'left';
}

// ------------------------------------------------------------------ fallback
function generic(g, w, h, t, { tone }) {
  for (let k = 0; k < 12; k++) {
    const v = 0.3 + 0.6 * Math.abs(Math.sin(t * 1.4 + k * 0.7));
    rrect(g, 30 + k * 42, h - 40 - v * (h - 120), 26, v * (h - 120), 6);
    g.fillStyle = alpha(tone, 0.25 + v * 0.6);
    g.fill();
  }
}

const SCENES = {
  'log-entry-com-study': comms,
  'entry-data-quality-guard': quality,
  'log-entry-f1': radio,
  'log-entry-fco-liveboost': load,
  'log-entry-fco-trait': trait,
  'log-entry-neis': dupes,
  'log-entry-skill-collection': universe
};
