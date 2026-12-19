// Artwork for the car's livery, after a top-down photo of the team's 2026 car: the charging bull and
// the sun, the "Red Bull" wordmark and the partners' marks (ORACLE, VISA, TAG Heuer, Gate, Rokt,
// Ford) as they sit on the car. All of it is drawn here as paths and type, no image files; it is a
// fan's likeness on an unofficial portfolio, not the marks' artwork. Each function draws centred on
// (cx, cy) in the canvas's current transform, so a caller places, turns and sizes it.

export const LIV_RED = '#d8232f';
export const LIV_YELLOW = '#fcc419';
const TAG_GREEN = '#0f9b4f';
const TAG_RED = '#d42a2f';
const FORD_BLUE = '#1c3c8c';
const SCRIPT = '"Segoe Script", "Snell Roundhand", "Brush Script MT", cursive';

/**
 * The charging bull in a 200 x 100 box about the origin: head down at +x, horns forward, the front
 * legs tucked under, the hind legs thrown back, the back toward -y. The tail is drawn separately.
 */
function bullBody(g) {
  g.beginPath();
  g.moveTo(-45, -26);
  g.bezierCurveTo(-30, -24, -15, -26, -2, -31);
  g.bezierCurveTo(10, -37, 22, -42, 34, -41);
  g.bezierCurveTo(46, -40, 56, -30, 62, -18);
  // the horn, sweeping forward from the top of the lowered head
  g.lineTo(68, -14);
  g.bezierCurveTo(80, -18, 92, -22, 100, -28);
  g.bezierCurveTo(95, -16, 86, -8, 78, -4);
  // brow, face and muzzle
  g.bezierCurveTo(84, 4, 88, 14, 89, 22);
  g.bezierCurveTo(90, 28, 85, 30, 79, 28);
  g.bezierCurveTo(72, 25, 66, 20, 60, 20);
  g.bezierCurveTo(56, 24, 52, 26, 50, 28);
  // near front leg, folded forward
  g.bezierCurveTo(58, 30, 66, 33, 72, 37);
  g.bezierCurveTo(78, 41, 86, 42, 93, 43);
  g.lineTo(90, 49);
  g.bezierCurveTo(82, 49, 75, 48, 68, 45);
  g.bezierCurveTo(60, 41, 52, 39, 45, 40);
  // far front leg, tucked under the chest
  g.bezierCurveTo(48, 44, 51, 48, 49, 50);
  g.lineTo(40, 50);
  g.bezierCurveTo(37, 46, 33, 42, 26, 38);
  // belly
  g.bezierCurveTo(12, 34, -8, 33, -24, 28);
  // hind leg thrown back to the hoof, and up its back edge to the rump
  g.bezierCurveTo(-36, 30, -48, 34, -60, 36);
  g.bezierCurveTo(-72, 38, -84, 40, -93, 40);
  g.lineTo(-99, 47);
  g.bezierCurveTo(-86, 49, -72, 47, -62, 42);
  g.bezierCurveTo(-70, 34, -72, 24, -68, 12);
  g.bezierCurveTo(-64, -4, -56, -18, -45, -26);
  g.closePath();
}
function bullTail(g) {
  g.beginPath();
  g.moveTo(-47, -26);
  g.bezierCurveTo(-58, -36, -62, -44, -52, -48);
}

/** The bull, w wide, facing +x (flip: facing -x). With outline, a keyline of that colour round it. */
export function drawBull(g, cx, cy, w, { fill = LIV_RED, outline = null, line = 0.035, flip = false } = {}) {
  const s = w / 200;
  g.save();
  g.translate(cx, cy);
  g.scale(flip ? -s : s, s);
  g.lineJoin = 'round';
  g.lineCap = 'round';
  const tail = 5;
  const ol = (line * 200) / 1;
  if (outline) {
    g.strokeStyle = outline;
    g.lineWidth = ol * 2;
    bullBody(g);
    g.stroke();
    g.lineWidth = tail + ol * 2;
    bullTail(g);
    g.stroke();
    g.beginPath();
    g.ellipse(-50, -49, 7 + ol, 4 + ol, -0.3, 0, Math.PI * 2);
    g.fillStyle = outline;
    g.fill();
  }
  g.fillStyle = fill;
  g.strokeStyle = fill;
  bullBody(g);
  g.fill();
  g.lineWidth = tail;
  bullTail(g);
  g.stroke();
  g.beginPath();
  g.ellipse(-50, -49, 7, 4, -0.3, 0, Math.PI * 2);
  g.fill();
  // the muscle lines over the shoulder and the haunch, in the keyline's colour
  if (outline) {
    g.strokeStyle = outline;
    g.lineWidth = 1.6;
    g.beginPath();
    g.moveTo(22, -30);
    g.bezierCurveTo(30, -18, 34, -6, 30, 8);
    g.moveTo(-40, -16);
    g.bezierCurveTo(-34, -6, -32, 4, -36, 14);
    g.stroke();
  }
  g.restore();
}

/** Two bulls charging at each other under the sun, r the sun's radius; the pair is 3.4 r wide. */
export function drawBullsAndSun(g, cx, cy, r, { red = LIV_RED, yellow = LIV_YELLOW, outline = null } = {}) {
  g.save();
  g.fillStyle = yellow;
  g.beginPath();
  g.arc(cx, cy - r * 0.18, r, 0, Math.PI * 2);
  g.fill();
  const w = r * 2.05;
  drawBull(g, cx - w * 0.45, cy + r * 0.3, w, { fill: red, outline });
  drawBull(g, cx + w * 0.45, cy + r * 0.3, w, { fill: red, outline, flip: true });
  g.restore();
}

/** The wordmark, px tall, in the heaviest cut of the given family. */
export function drawWordmark(g, cx, cy, px, color, font, { text = 'Red Bull', outline = null, width = 1 } = {}) {
  g.save();
  g.translate(cx, cy);
  g.scale(width, 1);
  g.font = `900 ${px}px ${font}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.letterSpacing = `${-px * 0.03}px`;
  if (outline) {
    g.lineJoin = 'round';
    g.lineWidth = px * 0.16;
    g.strokeStyle = outline;
    g.strokeText(text, 0, px * 0.04);
  }
  g.fillStyle = color;
  g.fillText(text, 0, px * 0.04);
  g.restore();
}

/** The full logo, bulls and sun over the wordmark, w wide. */
export function drawTeamLogo(g, cx, cy, w, font, { red = LIV_RED, yellow = LIV_YELLOW, outline = null } = {}) {
  const r = w / 3.9;
  drawBullsAndSun(g, cx, cy - w * 0.1, r, { red, yellow, outline });
  drawWordmark(g, cx, cy + w * 0.24, w * 0.2, red, font, { outline, width: 1.05 });
}

/** The watch maker's shield, h tall: green over red, white keyline, point down. */
export function drawTag(g, cx, cy, h, font) {
  const w = h * 0.86;
  const shield = (k) => {
    const x = w / 2 - k;
    const t = -h / 2 + k;
    g.beginPath();
    g.moveTo(-x, t);
    g.lineTo(x, t);
    g.lineTo(x, h * 0.14 - k * 0.4);
    g.lineTo(0, h / 2 - k * 1.3);
    g.lineTo(-x, h * 0.14 - k * 0.4);
    g.closePath();
  };
  g.save();
  g.translate(cx, cy);
  g.fillStyle = '#ffffff';
  shield(0);
  g.fill();
  shield(h * 0.05);
  g.save();
  g.clip();
  g.fillStyle = TAG_GREEN;
  g.fillRect(-w, -h, w * 2, h * 0.98);
  g.fillStyle = TAG_RED;
  g.fillRect(-w, h * 0.0, w * 2, h);
  g.restore();
  g.fillStyle = '#ffffff';
  g.fillRect(-w / 2, -h * 0.02, w, h * 0.03);
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = `800 ${h * 0.3}px ${font}`;
  g.letterSpacing = `${h * 0.02}px`;
  g.fillText('TAG', 0, -h * 0.22);
  g.font = `italic 700 ${h * 0.2}px ${font}`;
  g.letterSpacing = '0px';
  g.fillText('Heuer', 0, h * 0.15);
  g.restore();
}

/** The title partner's name, px tall, wide and spaced. */
export function drawOracle(g, cx, cy, px, color, font) {
  g.save();
  g.translate(cx, cy);
  g.scale(1.12, 1);
  g.font = `600 ${px}px ${font}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.letterSpacing = `${px * 0.16}px`;
  g.fillStyle = color;
  g.fillText('ORACLE', px * 0.08, px * 0.04);
  g.restore();
}

export function drawVisa(g, cx, cy, px, color, font) {
  g.save();
  g.font = `italic 900 ${px}px ${font}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.letterSpacing = `${px * 0.02}px`;
  g.fillStyle = color;
  g.fillText('VISA', cx, cy + px * 0.04);
  g.restore();
}

export function drawRokt(g, cx, cy, px, color, font) {
  g.save();
  g.font = `800 ${px}px ${font}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = color;
  g.fillText('Rokt', cx, cy + px * 0.04);
  g.restore();
}

/** The exchange's mark, px tall: a ring open at the top right with a square set in the gap, and its name. */
export function drawGate(g, cx, cy, px, color, font) {
  g.save();
  g.font = `700 ${px}px ${font}`;
  g.textBaseline = 'middle';
  g.textAlign = 'left';
  const r = px * 0.52;
  const gap = px * 0.22;
  const tw = g.measureText('Gate').width;
  const x0 = cx - (r * 2 + gap + tw) / 2;
  const icx = x0 + r;
  g.fillStyle = color;
  g.beginPath();
  g.arc(icx, cy, r, 0, Math.PI * 1.5);
  g.lineTo(icx, cy - r * 0.48);
  g.arc(icx, cy, r * 0.48, Math.PI * 1.5, 0, true);
  g.closePath();
  g.fill();
  g.fillRect(icx, cy - r * 0.48, r * 0.48, r * 0.48);
  g.fillText('Gate', x0 + r * 2 + gap, cy + px * 0.04);
  g.restore();
}

/** The engine partner's name in script, px tall. */
export function drawScriptName(g, cx, cy, px, color, text = 'Ford') {
  g.save();
  g.font = `italic 700 ${px}px ${SCRIPT}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = color;
  g.fillText(text, cx, cy + px * 0.05);
  g.restore();
}

/** The engine partner's oval, w wide: blue, a white keyline, the name in white script. */
export function drawFordOval(g, cx, cy, w) {
  g.save();
  g.fillStyle = '#ffffff';
  g.beginPath();
  g.ellipse(cx, cy, w / 2, w * 0.21, 0, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = FORD_BLUE;
  g.beginPath();
  g.ellipse(cx, cy, w / 2 - w * 0.04, w * 0.21 - w * 0.04, 0, 0, Math.PI * 2);
  g.fill();
  g.restore();
  drawScriptName(g, cx, cy, w * 0.3, '#ffffff');
}

// Digits on a 4 x 5 grid of square blocks, as the car's number is set
const BLOCK_DIGITS = {
  0: ['####', '#..#', '#..#', '#..#', '####'],
  1: ['.##.', '..#.', '..#.', '..#.', '.###'],
  2: ['####', '...#', '####', '#...', '####'],
  3: ['####', '...#', '.###', '...#', '####'],
  4: ['#..#', '#..#', '####', '...#', '...#'],
  5: ['####', '#...', '####', '...#', '####'],
  6: ['####', '#...', '####', '#..#', '####'],
  7: ['####', '...#', '..##', '..#.', '..#.'],
  8: ['####', '#..#', '####', '#..#', '####'],
  9: ['####', '#..#', '####', '...#', '####']
};

/** The race number in square blocks, h tall, filled and keylined. */
export function drawBlockNumber(g, text, cx, cy, h, { fill = LIV_RED, outline = '#ffffff' } = {}) {
  const b = h / 5;
  const gapD = b * 0.7;
  const width = text.length * 4 * b + (text.length - 1) * gapD;
  const blocks = [];
  [...text].forEach((ch, i) => {
    const rows = BLOCK_DIGITS[ch] || BLOCK_DIGITS[0];
    const x0 = cx - width / 2 + i * (4 * b + gapD);
    rows.forEach((row, ry) => [...row].forEach((c, rx) => c === '#' && blocks.push([x0 + rx * b, cy - h / 2 + ry * b])));
  });
  g.save();
  if (outline) {
    g.fillStyle = outline;
    const o = b * 0.22;
    for (const [x, y] of blocks) g.fillRect(x - o, y - o, b + o * 2, b + o * 2);
  }
  g.fillStyle = fill;
  for (const [x, y] of blocks) g.fillRect(x - 0.5, y - 0.5, b + 1, b + 1);
  g.restore();
}

/**
 * The small figure painted on top of the airbox: a pale green block head in profile looking toward
 * +x, two dark eyes and a dark beak at the front. s is its size; the top of the head toward -y.
 */
export function drawAirboxFigure(g, cx, cy, s) {
  const p = s / 10;
  const cells = [
    '..######..',
    '.########.',
    '##########',
    '##########',
    '##########',
    '##########',
    '##########',
    '.#########',
    '..#######.',
    '...####...'
  ];
  g.save();
  g.translate(cx - s / 2, cy - s / 2);
  g.fillStyle = '#1a1b1f';
  cells.forEach((row, y) => [...row].forEach((c, x) => c === '#' && g.fillRect(x * p - p * 0.25, y * p - p * 0.25, p * 1.5, p * 1.5)));
  g.fillStyle = '#b6e394';
  cells.forEach((row, y) => [...row].forEach((c, x) => c === '#' && g.fillRect(x * p - 0.5, y * p - 0.5, p + 1, p + 1)));
  g.fillStyle = '#1a1b1f';
  // eyes, and the beak pointing ahead
  g.fillRect(5.2 * p, 4 * p, p * 1.1, p * 0.8);
  g.fillRect(7.8 * p, 4 * p, p * 1.1, p * 0.8);
  g.beginPath();
  g.moveTo(10 * p, 4.6 * p);
  g.lineTo(11.4 * p, 5.4 * p);
  g.lineTo(10 * p, 6.2 * p);
  g.closePath();
  g.fill();
  g.fillRect(7.2 * p, 6.2 * p, p * 0.5, p * 1.6);
  g.restore();
}
