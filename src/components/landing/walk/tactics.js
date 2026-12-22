// What the tactics board knows: where the magnets start for each set, which formation they stand in, when
// the proposed trait would fire, and whether the board would pass as a match record. The board is 960 by
// 1440; the pitch on it runs from (70, 87) to (890, 1353), and red attacks upwards.

export const BOARD = { w: 960, h: 1440 };
export const PITCH = { x0: 70, y0: 87, x1: 890, y1: 1353 };
const GOAL = { x: 480, y: 87 };

/** Red's places, number 1 to 11. */
const SHAPES = {
  '4-2-3-1': [[480, 1290], [792, 1085], [592, 1120], [368, 1120], [168, 1085], [372, 925], [762, 760], [588, 925], [480, 575], [480, 770], [198, 760]],
  '4-3-3': [[480, 1290], [792, 1085], [592, 1120], [368, 1120], [168, 1085], [480, 940], [768, 640], [690, 900], [480, 585], [270, 900], [192, 640]],
  '4-2-2-2': [[480, 1290], [792, 1085], [592, 1120], [368, 1120], [168, 1085], [380, 935], [728, 765], [580, 935], [385, 580], [232, 765], [575, 580]],
  '3-5-2': [[480, 1290], [812, 860], [700, 1120], [480, 1135], [260, 1120], [480, 915], [570, 600], [645, 885], [390, 600], [315, 885], [148, 860]],
  '4-4-2': [[480, 1290], [792, 1085], [592, 1120], [368, 1120], [168, 1085], [380, 880], [770, 850], [580, 880], [390, 590], [570, 590], [190, 850]]
};
export const FORMATIONS = Object.keys(SHAPES);
/** Navy's, defending the top goal in two banks of four. */
const NAVY = [[480, 152], [178, 330], [378, 305], [582, 305], [782, 330], [378, 478], [182, 500], [582, 478], [402, 668], [560, 690], [778, 500]];

const named = (team, places) => Object.fromEntries(places.map(([x, y], i) => [`${team}${i + 1}`, { x, y }]));

export const SETS = {
  shape: (name = '4-2-3-1') => ({ ...named('r', SHAPES[name]), ...named('b', NAVY), ball: { x: 480, y: 720 } }),
  // the striker holds the ball up with his back to goal, and the man behind him runs on
  linker: () => ({
    ...named('r', [[480, 1290], [800, 900], [600, 1060], [360, 1060], [160, 900], [560, 830], [806, 560], [420, 640], [486, 452], [680, 560], [160, 560]]),
    ...named('b', [[480, 152], [190, 372], [330, 338], [462, 366], [776, 380], [330, 520], [196, 640], [560, 590], [440, 800], [620, 740], [740, 680]]),
    ball: { x: 456, y: 672 }
  }),
  // a record with three mistakes in it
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

/** The runner ends his run this far on, towards the goal. */
const RUN = 250;
/**
 * The proposed trait, as it was submitted: the striker's body faces within 60 degrees of straight away from
 * the goal he attacks, and the ball leaves behind him. He looks at whoever plays him the ball.
 */
export function linkerOf(at) {
  const from = at.r8;
  const nine = at.r9;
  const ten = at.r10;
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

/** The record's own summary line, which the board is checked against. */
export const RECORD_SAYS = '4-3-3';
/** Four of the Data Quality Guard's questions, asked of the board. */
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
  return {
    whole: { ok: !missing.length, missing },
    valid: { ok: inside(at.ball) },
    match: { ok: stands === RECORD_SAYS, stands },
    agree: { ok: !pair, pair }
  };
}
