// What the tactics board knows: where the magnets start for each project, when the proposed trait would
// fire, what was predicted for each player and what came of it, and whether the board would pass as a match
// record. The board is 960 by 1440; the pitch on it runs from (70, 87) to (890, 1353), and red attacks upwards.

export const BOARD = { w: 960, h: 1440 };
export const PITCH = { x0: 70, y0: 87, x1: 890, y1: 1353 };
const GOAL = { x: 480, y: 87 };
const EDGE = 26;
/** The nearest place to (x, y) where a magnet still holds. */
export const keep = (x, y) => ({ x: Math.max(EDGE, Math.min(BOARD.w - EDGE, x)), y: Math.max(EDGE, Math.min(BOARD.h - EDGE, y)) });

const numbers = Array.from({ length: 11 }, (_, i) => i + 1);
export const IDS = [...numbers.map((n) => `b${n}`), ...numbers.map((n) => `r${n}`), 'ball'];

/** Red's places, number 1 to 11. */
const SHAPES = {
  '4-2-3-1': [[480, 1290], [792, 1085], [592, 1120], [368, 1120], [168, 1085], [372, 925], [762, 760], [588, 925], [480, 575], [480, 770], [198, 760]],
  '4-3-3': [[480, 1290], [792, 1085], [592, 1120], [368, 1120], [168, 1085], [480, 940], [768, 640], [690, 900], [480, 585], [270, 900], [192, 640]]
};
/** Navy's, defending the top goal in two banks of four. */
const NAVY = [[480, 152], [178, 330], [378, 305], [582, 305], [782, 330], [378, 478], [182, 500], [582, 478], [402, 668], [560, 690], [778, 500]];

const named = (team, places) => Object.fromEntries(places.map(([x, y], i) => [`${team}${i + 1}`, { x, y }]));

/** In the trait's set the ball waits at the passer's feet. */
export const atFeet = (p) => keep(p.x + 36, p.y + 32);

export const SETS = {
  // the striker holds the ball up with his back to goal, and the man behind him runs on
  linker: () => ({
    ...named('r', [[480, 1290], [800, 900], [600, 1060], [360, 1060], [160, 900], [560, 830], [806, 560], [420, 640], [486, 452], [680, 560], [160, 560]]),
    ...named('b', [[480, 152], [190, 372], [330, 338], [462, 366], [776, 380], [330, 520], [196, 640], [560, 590], [440, 800], [620, 740], [740, 680]]),
    ball: { x: 456, y: 672 }
  }),
  // red in their line-up, navy and the ball out of the way of what is stuck under each of them
  boost: () => ({ ...named('r', SHAPES['4-2-3-1']), ...named('b', NAVY), b9: { x: 290, y: 612 }, b10: { x: 670, y: 612 }, ball: { x: 604, y: 720 } }),
  // a record as it should be, and the same one with four mistakes in it
  clean: () => ({ ...named('r', SHAPES['4-3-3']), ...named('b', NAVY), ball: { x: 480, y: 720 } }),
  record: () => ({
    ...named('r', SHAPES['4-3-3']),
    r7: { x: 914, y: 760 },
    ...named('b', NAVY),
    b9: { x: 676, y: 868 },
    ball: { x: 400, y: 38 }
  })
};

const inside = (p) => p.x >= PITCH.x0 && p.x <= PITCH.x1 && p.y >= PITCH.y0 && p.y <= PITCH.y1;
const team = (at, t) => Object.entries(at).filter(([id]) => id[0] === t && id !== 'ball');

/** The lines red's ten outfield players stand in, from the back: "4-2-3-1". */
export function formationOf(at) {
  const out = team(at, 'r').filter(([, p]) => inside(p)).map(([, p]) => p.y).sort((a, b) => b - a);
  out.shift(); // the one nearest their own goal keeps it
  if (out.length < 2) return '';
  const lines = [1];
  for (let i = 1; i < out.length; i++) {
    if (out[i - 1] - out[i] > 70) lines.push(1);
    else lines[lines.length - 1] += 1;
  }
  return lines.length > 5 ? '' : lines.join('-');
}
/** The same lines as rows of magnets, each from left to right, to be drawn on the board. */
export function rowsOf(at) {
  const out = team(at, 'r').map(([, p]) => p).filter(inside).sort((a, b) => b.y - a.y).slice(1);
  const rows = [];
  out.forEach((p, i) => (i && out[i - 1].y - p.y <= 70 ? rows[rows.length - 1].push(p) : rows.push([p])));
  return rows.map((row) => row.sort((a, b) => a.x - b.x));
}

/** The runner ends his run this far on, towards the goal. */
const RUN = 250;
/**
 * The proposed trait, as it was submitted: the striker's body faces within 60 degrees of straight away from
 * the goal he attacks, and the ball leaves behind him. He looks at whoever plays him the ball.
 */
export function linkerOf(at) {
  const [from, nine, ten] = [at.r8, at.r9, at.r10].map((p) => ({ x: p.x, y: p.y })); // as they are now, whatever moves later
  const gx = GOAL.x - ten.x;
  const gy = GOAL.y + 120 - ten.y;
  const far = Math.max(1, Math.hypot(gx, gy));
  const k = Math.min(RUN, far) / far;
  const to = { x: ten.x + gx * k, y: ten.y + gy * k };
  const fx = from.x - nine.x;
  const fy = from.y - nine.y;
  const turned = Math.abs(Math.atan2(fx, fy)) * (180 / Math.PI); // from straight down the board
  const behind = (to.x - nine.x) * fx + (to.y - nine.y) * fy < 0;
  const back = turned <= 60;
  return { from, nine, ten, to, turned, back, behind, on: back && behind };
}

/** Where the play ends up when the trait fires: the shot goes in on the side the keeper leaves. */
export function shotOf(to) {
  const side = to.x < GOAL.x ? -1 : 1;
  return { from: to, to: { x: GOAL.x - 4 + side * 27, y: 74 }, keeper: { x: GOAL.x - side * 40, y: 160 } };
}
/** The defender nearest to a place. */
export const nearestNavy = (at, p) => team(at, 'b').reduce((best, [id, q]) => (Math.hypot(q.x - p.x, q.y - p.y) < Math.hypot(at[best].x - p.x, at[best].y - p.y) ? id : best), 'b1');

/**
 * What BoostLab said about a line-up before Nexon's announcement and what came of it: Liverpool's first
 * eleven in the round of 16, as the project's own screens show it. `was` is the rating before, `up` the
 * predicted change and `low` to `high` its range, `odds` the chance to rise in percent, `got` the announced
 * change. A prediction held when the announcement fell in the range. Number 2 had none.
 */
const said = (was, up, [low, high], odds, got) => ({ was, up, low, high, odds, got, hit: got >= low && got <= high });
export const BOOSTS = {
  r1: said(104, 1, [0, 1], 70, 1),
  r2: null,
  r3: said(111, 1, [1, 2], 76, 1),
  r4: said(117, 1, [1, 2], 74, 1),
  r5: said(103, 0, [0, 1], 47, 0),
  r6: said(112, 2, [1, 2], 90, 1),
  r7: said(112, 1, [0, 1], 70, 1),
  r8: said(112, 2, [1, 2], 89, 0),
  r9: said(112, 2, [2, 3], 98, 3),
  r10: said(119, 1, [1, 2], 88, 0),
  r11: said(117, 2, [1, 2], 90, 0)
};
/** The order the team is gone through, line by line from the back. */
export const BOOST_LINES = [['r1'], ['r5', 'r4', 'r3', 'r2'], ['r6', 'r8'], ['r11', 'r10', 'r7'], ['r9']];
export const BOOST_ORDER = BOOST_LINES.flat();
/** Of the whole round, substitutes and second leg included. */
export const BOOST_ROUND = { hit: 10, of: 13 };

/** The record's own summary line, which the board is checked against. */
export const RECORD_SAYS = '4-3-3';
/** The Data Quality Guard's four criteria, in the order it goes through them. */
export const CHECKS = ['whole', 'valid', 'match', 'agree'];
/** A place on the pitch as the record writes it, from 0 to 1. What lies outside never rounds back to 0 or 1. */
const unit = (v, a, b) => {
  const n = (v - a) / (b - a);
  return n < 0 ? Math.min(n, -0.01) : n > 1 ? Math.max(n, 1.01) : n;
};
/** The four criteria, asked of the board. */
export function checkRecord(at) {
  const missing = ['r', 'b'].flatMap((t) => team(at, t).filter(([, p]) => !inside(p)).map(([id]) => id));
  const all = Object.entries(at).filter(([id]) => id !== 'ball');
  let pair = null;
  for (let i = 0; i < all.length && !pair; i++) {
    for (let j = i + 1; j < all.length; j++) {
      if (Math.hypot(all[i][1].x - all[j][1].x, all[i][1].y - all[j][1].y) < 52) {
        pair = [all[i][0], all[j][0]];
        break;
      }
    }
  }
  const stands = formationOf(at);
  const x = unit(at.ball.x, PITCH.x0, PITCH.x1);
  const y = unit(at.ball.y, PITCH.y0, PITCH.y1);
  const across = x < 0 || x > 1; // over a touchline
  return {
    whole: { ok: !missing.length, missing },
    valid: { ok: inside(at.ball), axis: across ? 'x' : 'y', value: (across ? x : y).toFixed(2) },
    match: { ok: stands === RECORD_SAYS, stands },
    agree: { ok: !pair, pair }
  };
}
