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
  // up for a corner from the right
  corner: [[480, 1290], [720, 860], [724, 334], [310, 140], [250, 860], [470, 690], [866, 111], [650, 566], [490, 236], [522, 398], [236, 650]]
};
/** Navy's, defending the top goal in two banks of four. */
const NAVY = [[480, 152], [178, 330], [378, 305], [582, 305], [782, 330], [378, 478], [182, 500], [582, 478], [402, 668], [560, 690], [778, 500]];
/** And defending the corner, with ten: number 5 was sent off. */
const NAVY_CORNER = [[424, 138], [706, 224], [638, 302], [366, 334], [34, 560], [616, 440], [592, 212], [352, 546], [500, 830], [776, 500], [136, 556]];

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
  // the record of a goal from a corner as it should be, and the same one with four mistakes in it: nobody is
  // down as the scorer, the corner was taken off the pitch, the ball is not in the goal, and the man sent off plays on
  clean: () => ({ ...named('r', SHAPES.corner), ...named('b', NAVY_CORNER), ball: { x: 508, y: 62 } }),
  record: () => ({
    ...named('r', SHAPES.corner),
    r7: { x: 912, y: 112 },
    r9: { x: 922, y: 700 },
    ...named('b', NAVY_CORNER),
    b5: { x: 178, y: 430 },
    ball: { x: 520, y: 132 }
  })
};
/** Where the ball is before the corner is taken, and where the header is made. */
export const CORNER = { x: 876, y: 156 };
export const HEADER = { x: 490, y: 236 };

const inside = (p) => p.x >= PITCH.x0 && p.x <= PITCH.x1 && p.y >= PITCH.y0 && p.y <= PITCH.y1;
const team = (at, t) => Object.entries(at).filter(([id]) => id[0] === t && id !== 'ball');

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

/** The Data Quality Checker's four criteria, in the order it goes through them. */
export const CHECKS = ['whole', 'valid', 'match', 'agree'];
/** A place on the pitch as the record writes it, from 0 to 1. What lies outside never rounds back to 0 or 1. */
const unit = (v, a, b) => {
  const n = (v - a) / (b - a);
  return n < 0 ? Math.min(n, -0.01) : n > 1 ? Math.max(n, 1.01) : n;
};
/**
 * The four criteria, asked of the board: is there a scorer where the header was made, was the corner taken on
 * the pitch, is the ball in the goal the record has, and is the man sent off by one side's record gone from the other's.
 */
export function checkRecord(at) {
  const near = (p) => Math.hypot(p.x - HEADER.x, p.y - HEADER.y);
  const [scorer] = team(at, 'r').filter(([, p]) => near(p) < 60).sort((a, b) => near(a[1]) - near(b[1]));
  const x = unit(at.r7.x, PITCH.x0, PITCH.x1);
  const y = unit(at.r7.y, PITCH.y0, PITCH.y1);
  const across = x < 0 || x > 1; // over a touchline
  return {
    whole: { ok: Boolean(scorer), scorer: scorer?.[0] },
    valid: { ok: inside(at.r7), axis: across ? 'x' : 'y', value: (across ? x : y).toFixed(2) },
    match: { ok: at.ball.y < PITCH.y0 && Math.abs(at.ball.x - GOAL.x) < 82 },
    agree: { ok: !inside(at.b5) }
  };
}
