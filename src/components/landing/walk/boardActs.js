// The director of the tactics board. Each of the three football projects has an act of its own, played with
// the board's own things: the magnets, the ball, the marker, strips stuck on it and a laser line.
//   linker  the proposed trait: the pass in, the heel behind his back, the runner's shot
//   boost   BoostLab: a line-up gets its Live Boost predictions, and then the announcement tells which held
//   record  the Data Quality Checker: a goal from a corner as it was recorded, and then a laser line that goes
//           over that record four times, once for each criterion
// Everything on the board is a value in `scene`, and every act starts from the values as they are, so any of
// them can be broken off at any moment by the next one or by a hand on a magnet.
import gsap from 'gsap';
import { BOOSTS, BOOST_LINES, BOOST_ORDER, CHECKS, CORNER, HEADER, IDS, PITCH, SETS, atFeet, checkRecord, keep, linkerOf, nearestNavy, shotOf } from './tactics';

const copy = (at) => Object.fromEntries(IDS.map((id) => [id, { x: at[id].x, y: at[id].y }]));
const far = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
/** Above and below the pitch, where the laser line turns round. */
const LASER = [PITCH.y0 - 72, PITCH.y1 + 34];
const SWEEP = 0.78;

/**
 * @param {object} opts
 * @param {boolean} opts.still        nothing travels: an act goes straight to its telling moment, if it has one, and to its end
 * @param {() => void} opts.onFrame   the scene has changed
 */
export function createDirector({ still, onFrame }) {
  const scene = {
    tab: 'linker',
    at: SETS.linker(),
    busy: false, // an act is running
    pop: null, // the magnet that is being pointed out
    // the trait
    draw: { pass: 1, run: 1, zone: 1, heel: 1, shot: 0 }, // how much of each line stands on the board
    fired: false,
    shot: false,
    play: null, // null, 'on' (running), 'yes' or 'no'
    plan: null, // what the lines show while the magnets are away from where they were drawn for
    // BoostLab: so many of the team have their prediction, and so many the announcement
    tagged: 0,
    told: 0,
    // the checker: whether the goal is down in the record, and how many criteria are through
    goal: false,
    step: 0,
    laser: LASER[0],
    lit: false,
    passed: false
  };
  let act = null;
  let home = null; // where the running act leaves the magnets
  let seen = false; // the first act, which waits for the visitor to come
  let held = null; // the magnet in the visitor's hand

  // ------------------------------------------------------------------ the tools of every act
  /** Breaks off whatever runs and starts anew. Told whether the magnets were on the move. */
  const begin = (build) => {
    const moving = Boolean(act?.isActive());
    act?.kill();
    scene.busy = true;
    scene.pop = null;
    const line = gsap.timeline({
      onUpdate: onFrame,
      onComplete: () => {
        act = null;
        home = null;
        scene.busy = false;
        scene.pop = null;
        onFrame();
        approve();
      }
    });
    act = line;
    build(line, moving);
    if (!line.duration()) line.to({}, { duration: 0.01 });
    if (still && line.labels.telling) line.seek('telling', false);
    else if (still) line.progress(1);
    onFrame();
  };
  /** At a moment of the act, not something that travels. */
  const cue = (line, when, change) => line.call(() => Object.assign(scene, change), null, when);
  /**
   * Slides the magnets to where they belong. The one with the longest way leaves first and they all arrive
   * together, so it reads as one move. Returns when they have.
   */
  const slide = (line, to, { when = 0, moving = false, except = null, secs = [0.4, 0.78] } = {}) => {
    const stays = (id) => id === except || (id === 'ball' && except === 'r8' && scene.tab === 'linker');
    const ways = IDS.filter((id) => !stays(id) && far(scene.at[id], to[id]) > 0.5).map((id) => [id, far(scene.at[id], to[id])]);
    if (!ways.length) return when;
    const longest = Math.max(...ways.map(([, d]) => d));
    const lasts = (d) => gsap.utils.clamp(secs[0], secs[1], secs[0] + d / 1500);
    const end = when + lasts(longest);
    for (const [id, d] of ways) {
      const takes = lasts(d);
      // broken off on the way, a magnet carries on at once instead of stopping first
      line.to(scene.at[id], { x: to[id].x, y: to[id].y, duration: takes, ease: moving ? 'power2.out' : 'power2.inOut' }, moving ? when : end - takes);
    }
    return end;
  };
  const rest = {
    linker: () => {
      Object.assign(scene.draw, { pass: 1, run: 1, zone: 1, heel: 1 });
      Object.assign(scene, { plan: null, fired: false, shot: false, play: scene.play === 'on' ? null : scene.play });
    },
    boost: () => Object.assign(scene, { tagged: BOOST_ORDER.length, told: scene.told ? BOOST_ORDER.length : 0 }),
    record: () => Object.assign(scene, { goal: true, step: CHECKS.length, lit: false })
  };
  /** Ends the act early: its marks are all there at once, and the magnets go where they were bound for. */
  const settle = (except = null, secs = [0.25, 0.5]) => {
    if (!act) return;
    const to = home;
    if (to && except) to[except] = { ...scene.at[except] };
    begin((line, moving) => {
      rest[scene.tab]();
      home = to;
      if (!to) return;
      const end = slide(line, to, { moving, except, secs });
      if (scene.tab !== 'linker') return;
      // the lines are for where everyone is going, until they are there
      scene.plan = linkerOf(to);
      if (except === 'r8') follow(line, Math.max(0.3, end));
      cue(line, end, { plan: null });
    });
  };
  /** The ball comes back to the passer's feet, wherever the hand takes him meanwhile. */
  const follow = (line, secs) => {
    const { ball } = scene.at;
    const from = { ...ball };
    const way = { k: 0 };
    line.to(way, {
      k: 1,
      duration: secs,
      ease: 'power2.out',
      onUpdate: () => {
        const to = atFeet(scene.at.r8);
        Object.assign(ball, { x: from.x + (to.x - from.x) * way.k, y: from.y + (to.y - from.y) * way.k });
      }
    }, 0);
  };

  // ------------------------------------------------------------------ the trait
  const plays = (line, when) => {
    const { at, draw } = scene;
    const start = home;
    // worked out when the magnets stand, from where they stand
    const plan = linkerOf(start);
    const got = keep(plan.nine.x, plan.nine.y + 46);
    line.call(() => Object.assign(scene, { play: 'on', plan, fired: false, shot: false }), null, when);
    line.set(draw, { shot: 0 }, when);
    // the centre-back steps up tight behind him as the pass comes
    const back = nearestNavy(start, plan.nine);
    const tight = far(start[back], plan.nine) < 170 && start[back].y < plan.nine.y;
    const goalside = { x: plan.nine.x + (start[back].x - plan.nine.x) * 0.9, y: plan.nine.y - 62 };
    if (tight) line.to(at[back], { ...goalside, duration: 0.5, ease: 'power2.out' }, when + 0.08);
    line.to(at.ball, { ...got, duration: 0.46, ease: 'power1.out' }, when + 0.05);
    const touch = when + 0.5;
    if (plan.on) {
      const shot = shotOf(plan.to);
      const arrives = touch + 0.56;
      line.to(at.r10, { ...keep(plan.to.x, plan.to.y), duration: arrives - when - 0.04, ease: 'power1.in' }, when + 0.08);
      cue(line, touch, { fired: true, pop: 'r9' });
      line.to(at.ball, { ...keep(plan.to.x, plan.to.y - 42), duration: 0.52, ease: 'power2.out' }, touch + 0.02);
      cue(line, touch + 0.2, { pop: null });
      // he hits it first time
      cue(line, arrives, { shot: true, pop: 'r10' });
      line.to(draw, { shot: 1, duration: 0.2, ease: 'power2.out' }, arrives);
      line.to(at.ball, { x: shot.to.x, y: shot.to.y, duration: 0.3, ease: 'power1.out' }, arrives + 0.04);
      line.to(at.b1, { ...shot.keeper, duration: 0.42, ease: 'power2.out' }, arrives - 0.1);
      cue(line, arrives + 0.34, { play: 'yes', pop: null });
      line.addLabel('telling', arrives + 0.36);
      when = arrives + 1.75;
    } else {
      // no trait, no help: the nearest defender has it
      const lost = tight ? keep(goalside.x + 34, goalside.y - 30) : keep(start[back].x + 34, start[back].y + 30);
      line.to(at.ball, { ...lost, duration: 0.5, ease: 'power2.out' }, touch + 0.12);
      cue(line, touch + 0.55, { play: 'no' });
      line.addLabel('telling', touch + 0.64);
      when = touch + 1.7;
    }
    // and back to where they stood, for the visitor to try a place of his own
    cue(line, when, { fired: false, shot: false });
    let end = when;
    for (const id of IDS) {
      if (![back, 'r10', 'ball', 'b1'].includes(id)) continue;
      line.to(at[id], { x: start[id].x, y: start[id].y, duration: still ? 0.01 : 0.7, ease: 'power2.inOut' }, when);
      end = when + 0.7;
    }
    cue(line, end, { plan: null });
  };
  const enter = {
    linker: (line, stand, again) => {
      const blank = { pass: 0, run: 0, zone: 0, heel: 0, shot: 0 };
      if (again) line.to(scene.draw, { ...blank, duration: 0.16, ease: 'power2.out' }, 0);
      else Object.assign(scene.draw, blank);
      Object.assign(scene, { plan: null, fired: false, shot: false, play: null });
      // the coach draws it first, each line as the last one is nearly done
      line.to(scene.draw, { pass: 1, duration: 0.3, ease: 'power1.inOut' }, stand - 0.1);
      line.to(scene.draw, { zone: 1, duration: 0.42, ease: 'power2.out' }, stand + 0.14);
      line.to(scene.draw, { run: 1, duration: 0.36, ease: 'power1.inOut' }, stand + 0.4);
      line.to(scene.draw, { heel: 1, duration: 0.24, ease: 'power2.out' }, stand + 0.62);
      plays(line, stand + 1.25);
    },
    boost: (line, stand) => {
      Object.assign(scene, { tagged: 0, told: 0 });
      const tagged = lineByLine(line, stand - 0.06, 'tagged');
      line.addLabel('telling', tagged + 0.1);
      lineByLine(line, tagged + 1.15, 'told');
    },
    record: (line, stand) => {
      Object.assign(scene, { goal: false, step: 0, lit: false, passed: false, laser: LASER[0] });
      // the move as the record has it: the corner, a header by nobody, and a goal
      line.to(scene.at.ball, { ...HEADER, duration: 0.5, ease: 'power1.out' }, stand + 0.12);
      line.to(scene.at.ball, { ...home.ball, duration: 0.3, ease: 'power2.out' }, stand + 0.6);
      cue(line, stand + 0.8, { goal: true });
      stand += 1.45;
      cue(line, stand - 0.05, { lit: true });
      CHECKS.forEach((_, i) => {
        const from = stand + 0.1 + i * (SWEEP + 0.14);
        line.fromTo(scene, { laser: LASER[i % 2] }, { laser: LASER[(i + 1) % 2], duration: SWEEP, ease: 'sine.inOut', immediateRender: false }, from);
        cue(line, from + SWEEP, { step: i + 1 });
      });
      cue(line, stand + 0.2 + CHECKS.length * (SWEEP + 0.14), { lit: false });
    }
  };
  /** Counts through the team, quick within a line and with a breath between two. */
  const lineByLine = (line, when, what) => {
    let n = 0;
    for (const row of BOOST_LINES) {
      for (const id of row) {
        n += 1;
        // a magnet is lifted for a prediction, and again for a rating that did go up
        const lifts = what === 'tagged' ? BOOSTS[id] : BOOSTS[id]?.got > 0;
        cue(line, when, { [what]: n, pop: lifts ? id : null });
        when += 0.055;
      }
      when += 0.09;
    }
    cue(line, when + 0.08, { pop: null });
    return when;
  };
  /** One last time over a record with nothing wrong in it. */
  const confirm = (line, when) => {
    cue(line, when, { lit: true });
    line.fromTo(scene, { laser: LASER[0] }, { laser: LASER[1], duration: SWEEP, ease: 'sine.inOut', immediateRender: false }, when);
    cue(line, when + SWEEP, { lit: false, passed: true });
  };
  /** A record that has just been put right by hand is gone over once more. */
  const approve = () => {
    if (scene.tab !== 'record' || act || held || scene.passed) return;
    if (Object.values(checkRecord(scene.at)).every((c) => c.ok)) begin((line) => confirm(line, 0.1));
  };
  const start = (again = false) =>
    begin((line, moving) => {
      seen = true;
      home = SETS[scene.tab]();
      // even with nothing to move, the last act's marks need a moment to go
      const first = scene.tab === 'record' ? { ...home, ball: CORNER } : home;
      enter[scene.tab](line, Math.max(0.32, slide(line, first, { moving })), again);
    });

  return {
    scene,
    /** The visitor stands at the board: the first act begins, once. */
    arrive: () => {
      if (seen) return;
      if (scene.tab !== 'linker') {
        start();
        return;
      }
      // the lines are on the board already: the pass can go in as soon as everyone stands
      const from = home || copy(scene.at);
      begin((line, moving) => {
        seen = true;
        rest.linker();
        home = from;
        plays(line, Math.max(0.8, slide(line, home, { moving })));
      });
    },
    /** He walks on: nothing is left half done. An act that had not come to its end is played when he is back. */
    depart: () => {
      if (!act) return;
      settle(null, [0.4, 0.75]);
      seen = false;
    },
    choose: (tab) => {
      const again = scene.tab === tab;
      scene.tab = tab;
      held = null;
      start(again);
    },
    /** Everything back to where this project's set begins, with all its marks. */
    reset: () => {
      seen = true;
      begin((line, moving) => {
        scene.play = null;
        scene.told = 0;
        scene.passed = false;
        rest[scene.tab]();
        home = SETS[scene.tab]();
        slide(line, home, { moving });
      });
    },
    /** The trait played from where the magnets stand now. */
    play: () => {
      seen = true;
      const from = home || copy(scene.at);
      from.ball = atFeet(from.r8);
      begin((line, moving) => {
        rest.linker();
        scene.play = null;
        home = from;
        plays(line, slide(line, home, { moving, secs: [0.2, 0.36] }));
      });
    },
    /** The announcement, or back to the predictions. */
    tell: (real) => {
      seen = true;
      const to = home;
      begin((line, moving) => {
        home = to;
        if (to) slide(line, to, { moving, secs: [0.25, 0.5] });
        scene.tagged = BOOST_ORDER.length;
        scene.told = 0;
        if (real) lineByLine(line, 0.12, 'told');
      });
    },
    /** What is wrong is put right one thing after the other, and the record is gone over once more. */
    mend: () => {
      seen = true;
      begin((line, moving) => {
        rest.record();
        home = SETS.clean();
        const found = checkRecord(scene.at);
        const first = Object.entries({ whole: 'r9', valid: 'r7', match: 'ball', agree: 'b5' }).filter(([k]) => !found[k].ok).map(([, id]) => id);
        const queue = [...first, ...IDS.filter((id) => !first.includes(id))].filter((id) => far(scene.at[id], home[id]) > 0.5);
        let when = 0.05;
        let end = when;
        for (const id of queue) {
          const takes = gsap.utils.clamp(0.42, 0.7, 0.4 + far(scene.at[id], home[id]) / 1500);
          line.to(scene.at[id], { x: home[id].x, y: home[id].y, duration: takes, ease: moving ? 'power2.out' : 'power2.inOut' }, when);
          end = Math.max(end, when + takes);
          if (first.includes(id)) when += 0.34;
        }
        confirm(line, end + 0.12);
      });
    },
    /** A hand on a magnet: the act gives way, and what it had moved goes home around the hand. */
    grab: (id) => {
      seen = true;
      held = id;
      settle(id);
    },
    /** A magnet moved by hand. */
    move: (id, x, y) => {
      seen = true;
      Object.assign(scene.at[id], keep(x, y));
      if (home) home[id] = { ...scene.at[id] };
      if (scene.tab === 'linker') {
        if (id === 'r8' && !act) Object.assign(scene.at.ball, atFeet(scene.at.r8));
        if (home) scene.plan = linkerOf(home);
        scene.play = null;
      }
      scene.passed = false;
      onFrame();
    },
    /** Let go of. */
    drop: () => {
      held = null;
      approve();
    },
    dispose: () => {
      act?.kill();
      act = null;
      home = null;
      seen = false;
      scene.busy = false;
    }
  };
}

/** Whether criterion number k has been put to a place this far down the board: the line has gone over it. */
export function goneOver({ step, lit, laser }, k, y) {
  if (step !== k) return step > k;
  return lit && (k % 2 ? laser <= y : laser >= y);
}
