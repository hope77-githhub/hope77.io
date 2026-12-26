// The director of the tactics board. Each of the three football projects shows its three steps on it with the
// board's own things: the magnets, the ball, the marker, strips stuck on it and a laser line.
//   linker  the proposed trait: everyone stands, the coach draws the conditions, the move is played
//   boost   BoostLab: a line-up with its ratings, then the predictions, then what was announced
//   record  the Data Validation Tool: a goal as it was recorded, a laser line that goes over that record once
//           for each criterion, and what came of it
// Everything on the board is a value in `scene`, and every act starts from the values as they are, so any of
// them can be broken off at any moment by the next one or by a hand on a magnet.
import gsap from 'gsap';
import { BOOSTS, BOOST_LINES, BOOST_ORDER, CHECKS, CORNER, HEADER, IDS, PITCH, SETS, atFeet, checkRecord, keep, linkerOf, nearestNavy, shotOf } from './tactics';

const copy = (at) => Object.fromEntries(IDS.map((id) => [id, { x: at[id].x, y: at[id].y }]));
const far = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
/** Above and below the pitch, where the laser line turns round. */
const LASER = [PITCH.y0 - 72, PITCH.y1 + 34];
const SWEEP = 0.62;
const DRAWN = { pass: 1, run: 1, zone: 1, heel: 1 };
const BLANK = { pass: 0, run: 0, zone: 0, heel: 0, shot: 0 };

/** The trait's move from where the magnets stand: who does what, and where they all end up. */
function moveOf(start) {
  const plan = linkerOf(start);
  const { nine, to } = plan;
  // the centre-back steps up tight behind him as the pass comes
  const back = nearestNavy(start, nine);
  const tight = far(start[back], nine) < 170 && start[back].y < nine.y;
  const goalside = { x: nine.x + (start[back].x - nine.x) * 0.9, y: nine.y - 62 };
  const shot = shotOf(to);
  const end = copy(start);
  if (tight) end[back] = goalside;
  if (plan.on) Object.assign(end, { r10: keep(to.x, to.y), ball: { ...shot.to }, b1: { ...shot.keeper } });
  // no trait, no help: the nearest defender has it
  else end.ball = tight ? keep(goalside.x + 34, goalside.y - 30) : keep(start[back].x + 34, start[back].y + 30);
  return { plan, back, tight, end, trap: keep(nine.x, nine.y + 46), onTo: keep(to.x, to.y - 42) };
}

/**
 * @param {object} opts
 * @param {boolean} opts.still        nothing travels: an act goes straight to its end
 * @param {string} opts.tab           the project whose board this is
 * @param {() => void} opts.onFrame   the scene has changed
 */
export function createDirector({ still, tab: own, onFrame }) {
  const scene = {
    tab: own,
    step: 0,
    at: SETS[own](),
    pop: null, // the magnet that is being pointed out
    // the trait
    survey: 0, // how many of its two notes are up
    draw: { ...BLANK }, // how much of each line stands on the board
    judged: false, // the strips with the conditions
    fired: false,
    shot: false,
    play: null, // null, 'yes' or 'no'
    plan: null, // what the lines show while the magnets are away from where they were drawn for
    // BoostLab: so many of the team have their rating up, so many their prediction, and so many the announcement
    rated: 0,
    tagged: 0,
    told: 0,
    // the checker: whether the goal is down in the record, and how many criteria are through
    goal: false,
    checked: 0,
    laser: LASER[0],
    lit: false,
    verdict: false,
    passed: false
  };
  let act = null;
  let base = SETS[own](); // where this project's magnets stand, as the set has them or as a hand left them
  let home = null; // where the running act leaves the magnets
  let idle = true; // nobody is at the board: everyone stands in his place, and nothing is said yet
  let held = null; // the magnet in the visitor's hand

  // ------------------------------------------------------------------ the tools of every act
  /** Breaks off whatever runs and starts anew. Told whether the magnets were on the move. */
  const begin = (build) => {
    const moving = Boolean(act?.isActive());
    act?.kill();
    scene.pop = null;
    const line = gsap.timeline({
      onUpdate: onFrame,
      onComplete: () => {
        act = null;
        home = null;
        scene.pop = null;
        onFrame();
        approve();
      }
    });
    act = line;
    build(line, moving);
    if (!line.duration()) line.to({}, { duration: 0.01 });
    if (still) line.progress(1);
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
  /** Counts through the team, quick within a line and with a breath between two. */
  const lineByLine = (line, when, what) => {
    let n = 0;
    for (const row of BOOST_LINES) {
      for (const id of row) {
        n += 1;
        // a magnet is lifted for a prediction, and again for a rating that did go up
        const lifts = what === 'told' ? BOOSTS[id]?.got > 0 : what === 'tagged' && BOOSTS[id];
        cue(line, when, { [what]: n, pop: lifts ? id : null });
        when += 0.05;
      }
      when += 0.07;
    }
    cue(line, when + 0.08, { pop: null });
  };
  /** One last time over a record with nothing wrong in it. */
  const confirm = (line, when) => {
    cue(line, when, { lit: true });
    line.fromTo(scene, { laser: LASER[0] }, { laser: LASER[1], duration: SWEEP, ease: 'sine.inOut', immediateRender: false }, when);
    cue(line, when + SWEEP, { lit: false, passed: true });
  };
  /** A record that has just been put right by hand is gone over once more. */
  const approve = () => {
    if (idle || scene.tab !== 'record' || scene.step !== 2 || act || held || scene.passed) return;
    if (Object.values(checkRecord(scene.at)).every((c) => c.ok)) begin((line) => confirm(line, 0.1));
  };

  // ------------------------------------------------------------------ the steps
  const ALL = BOOST_ORDER.length;
  /** What a step leaves on the board, apart from the magnets. */
  const marks = {
    linker: (s) => {
      Object.assign(scene.draw, s ? { ...DRAWN, shot: 0 } : BLANK);
      Object.assign(scene, { survey: s ? 0 : 2, judged: s === 1, fired: false, shot: false, play: null, plan: null });
      if (s < 2) return;
      const { plan } = moveOf(base);
      scene.draw.shot = plan.on ? 1 : 0;
      Object.assign(scene, { plan, fired: plan.on, shot: plan.on, play: plan.on ? 'yes' : 'no' });
    },
    boost: (s) => Object.assign(scene, { rated: ALL, tagged: s > 0 ? ALL : 0, told: s > 1 ? ALL : 0 }),
    record: (s) => Object.assign(scene, { goal: true, checked: s > 0 ? CHECKS.length : 0, verdict: s > 1, lit: false })
  };
  /** Where the magnets stand once a step is through. */
  const standOf = (tab, s) => (tab === 'linker' && s === 2 ? moveOf(base).end : base);

  /** What happens at a step, from the moment everyone stands where the step before left them. */
  const acts = {
    linker: [
      (line, when) => {
        line.to(scene.draw, { ...BLANK, duration: 0.16, ease: 'power2.out' }, 0);
        cue(line, 0, { judged: false, fired: false, shot: false, play: null, plan: null });
        cue(line, when, { survey: 1 });
        cue(line, when + 0.16, { survey: 2 });
      },
      (line, when) => {
        cue(line, 0, { survey: 0 });
        // the coach draws it, each line as the last one is nearly done
        line.to(scene.draw, { pass: 1, duration: 0.26, ease: 'power1.inOut' }, when);
        line.to(scene.draw, { zone: 1, duration: 0.36, ease: 'power2.out' }, when + 0.2);
        line.to(scene.draw, { run: 1, duration: 0.3, ease: 'power1.inOut' }, when + 0.4);
        line.to(scene.draw, { heel: 1, duration: 0.2, ease: 'power2.out' }, when + 0.58);
        cue(line, when + 0.66, { judged: true });
      },
      (line, when) => {
        // worked out when the magnets stand, from where they stand
        const { at, draw } = scene;
        const { plan, back, tight, end, trap, onTo } = moveOf(base);
        home = end;
        cue(line, when, { plan, judged: false, fired: false, shot: false, play: null });
        if (tight) line.to(at[back], { ...end[back], duration: 0.5, ease: 'power2.out' }, when + 0.08);
        line.to(at.ball, { ...trap, duration: 0.46, ease: 'power1.out' }, when + 0.05);
        const touch = when + 0.5;
        if (!plan.on) {
          line.to(at.ball, { ...end.ball, duration: 0.5, ease: 'power2.out' }, touch + 0.12);
          cue(line, touch + 0.55, { play: 'no' });
          return;
        }
        const arrives = touch + 0.56;
        line.to(at.r10, { ...end.r10, duration: arrives - when - 0.04, ease: 'power1.in' }, when + 0.08);
        cue(line, touch, { fired: true, pop: 'r9' });
        line.to(at.ball, { ...onTo, duration: 0.52, ease: 'power2.out' }, touch + 0.02);
        cue(line, touch + 0.2, { pop: null });
        // he hits it first time
        cue(line, arrives, { shot: true, pop: 'r10' });
        line.to(draw, { shot: 1, duration: 0.2, ease: 'power2.out' }, arrives);
        line.to(at.ball, { ...end.ball, duration: 0.3, ease: 'power1.out' }, arrives + 0.04);
        line.to(at.b1, { ...end.b1, duration: 0.42, ease: 'power2.out' }, arrives - 0.1);
        cue(line, arrives + 0.34, { play: 'yes', pop: null });
      }
    ],
    boost: [
      (line, when) => lineByLine(line, when, 'rated'),
      (line, when) => lineByLine(line, when, 'tagged'),
      (line, when) => lineByLine(line, when, 'told')
    ],
    record: [
      (line, when) => {
        // the move as the record has it: the corner, a header by nobody, and a goal
        line.to(scene.at.ball, { ...HEADER, duration: 0.5, ease: 'power1.out' }, when + 0.06);
        line.to(scene.at.ball, { ...base.ball, duration: 0.3, ease: 'power2.out' }, when + 0.54);
        cue(line, when + 0.74, { goal: true });
      },
      (line, when) => {
        cue(line, when, { lit: true });
        CHECKS.forEach((_, i) => {
          const from = when + 0.1 + i * (SWEEP + 0.08);
          line.fromTo(scene, { laser: LASER[i % 2] }, { laser: LASER[(i + 1) % 2], duration: SWEEP, ease: 'sine.inOut', immediateRender: false }, from);
          cue(line, from + SWEEP, { checked: i + 1 });
        });
        cue(line, when + 0.16 + CHECKS.length * (SWEEP + 0.08), { lit: false });
      },
      (line, when) => cue(line, when, { verdict: true })
    ]
  };

  /** Ends the act early: its marks are all there at once, and the magnets go where they were bound for. */
  const settle = (secs) => {
    if (!act) return;
    begin((line, moving) => {
      marks[scene.tab](scene.step);
      home = standOf(scene.tab, scene.step);
      slide(line, home, { moving, secs });
    });
  };

  return {
    scene,
    /** The visitor stands at the board, at this step of this project. */
    go: (tab, step) => {
      const { tab: wasTab, step: was } = scene;
      if (!idle && tab === wasTab && step === was) return;
      const anew = idle || tab !== wasTab;
      idle = false;
      held = null;
      begin((line, moving) => {
        scene.tab = tab;
        scene.step = step;
        // a project that is come to, or gone back to its beginning, starts from its own set
        if (anew || !step) base = SETS[tab]();
        if (!anew && step < was) {
          // a step back takes the marks away; nothing is played again
          marks[tab](step);
          if (tab === 'record') scene.passed = false;
          home = standOf(tab, step);
          slide(line, home, { moving, secs: [0.25, 0.5] });
          return;
        }
        if (anew && !step) {
          Object.assign(scene, { rated: 0, tagged: 0, told: 0, goal: false, checked: 0, verdict: false, passed: false, lit: false, laser: LASER[0] });
        } else marks[tab](step - 1);
        if (anew) scene.passed = false;
        home = standOf(tab, Math.max(0, step - 1));
        const first = tab === 'record' && !step ? { ...home, ball: CORNER } : home;
        const stood = slide(line, first, { moving });
        acts[tab][step](line, Math.max(anew ? 0.3 : 0.04, stood));
      });
    },
    /** He is somewhere else: nothing is left half done. `ahead` when he has yet to come, or is back at the door. */
    depart: (ahead) => {
      held = null;
      if (!ahead) {
        settle([0.4, 0.75]);
        return;
      }
      if (idle) return;
      idle = true;
      begin((line, moving) => {
        Object.assign(scene, { step: 0, survey: 0, judged: false, fired: false, shot: false, play: null, plan: null });
        Object.assign(scene, { rated: 0, tagged: 0, told: 0, goal: false, checked: 0, verdict: false, passed: false, lit: false });
        Object.assign(scene.draw, BLANK);
        base = SETS[own]();
        home = base;
        slide(line, home, { moving });
      });
    },
    /** A hand on a magnet: the act gives way, and what it had moved goes home around the hand. */
    grab: (id) => {
      held = id;
      const played = scene.tab === 'linker' && scene.step === 2;
      if (!act && !played) return;
      begin((line, moving) => {
        marks[scene.tab](played ? 1 : scene.step);
        if (played) scene.judged = false;
        base[id] = { ...scene.at[id] };
        if (played && id !== 'ball') base.ball = atFeet(base.r8);
        home = base;
        const end = slide(line, home, { moving: true, except: id, secs: [0.25, 0.5] });
        if (scene.tab !== 'linker') return;
        // the lines are for where everyone is going, until they are there
        scene.plan = linkerOf(base);
        if (id === 'r8') follow(line, Math.max(0.3, end));
        cue(line, end, { plan: null });
      });
    },
    /** A magnet moved by hand. */
    move: (id, x, y) => {
      Object.assign(scene.at[id], keep(x, y));
      base[id] = { ...scene.at[id] };
      if (scene.tab === 'linker') {
        if (id === 'r8') {
          base.ball = atFeet(base.r8);
          if (!act) Object.assign(scene.at.ball, base.ball);
        }
        if (scene.plan) scene.plan = linkerOf(base);
      }
      scene.passed = false;
      onFrame();
    },
    /** Let go of: a move is played anew from there, and a record gone over once more. */
    drop: () => {
      held = null;
      if (scene.tab === 'linker' && scene.step === 2) {
        begin((line, moving) => {
          marks.linker(1);
          scene.judged = false;
          home = base;
          acts.linker[2](line, slide(line, home, { moving, secs: [0.2, 0.36] }));
        });
      } else approve();
    },
    dispose: () => {
      act?.kill();
      act = null;
      home = null;
    }
  };
}

/** Whether criterion number k has been put to a place this far down the board: the line has gone over it. */
export function goneOver({ checked, lit, laser }, k, y) {
  if (checked !== k) return checked > k;
  return lit && (k % 2 ? laser <= y : laser >= y);
}
