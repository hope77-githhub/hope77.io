import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useLanguage } from '../../../context/LanguageContext';
import { useTheme, useThemeGate } from '../../../context/ThemeContext';
import { DIVE, LOW, createWalk, shapeOf } from './walkEngine';
import { fills, floorsAt, planIn } from './plan';
import { createHours } from './hours';
import { HALL } from './tours';
import { shareOf } from './sunPath';
import PlanButton from './PlanButton';
import { startsInStudio } from '../../world/buildFilms';

const SCROLL_KEYS = new Set(['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ']);
/** The scrolling has to rest this long before the walk carries on by itself, and this long once a finger lets go. */
const REST_MS = 80;
const LIFT_MS = 34;
/** The way into the dark, and the way into a thing (they match .ld-veil and .is-in). */
const LEAVE_MS = 260;
const ENTER_MS = 340;
/** How long it takes to walk in at a door, in seconds. */
const WALK_IN = 1.9;
/** Places further apart than this go over into each other: walked past at speed, the flat would only turn round and round. */
const FAR = 1.6;
/** The home is fetched this long after a room that was entered straight from outside is there. */
const HALL_MS = 2500;
/** And the film of the evening this long after the floor plan is there. */
const SKY_MS = 600;

/**
 * A walk through the home or through one of its rooms (see tours.js). There is one control for all of it, the
 * scrolling: it walks the camera from one place to the next, and at a place it goes through what there is to tell.
 *
 * What is seen is a film of rendered pictures (see walkEngine). What is on the screens, the boards and the
 * walls is live, and stays where it hangs while the camera moves. When `tour` changes the walk stays: the
 * film of the home goes over into that of the room behind the door.
 *
 * `startAt` and `onPlace` are how far down the tour the visitor is, in screens. With `walkIn` he is at the
 * door, and goes in. `onBack` is called when he comes back to the first place of a tour that has one before it.
 * `planAsked` changes when the floor plan is asked for from outside, and `onPlan` asks for it from a room.
 * `onAtPlan` hears whether it is the floor plan that is on show.
 * `children` gets what a stop needs to know, and returns the stops.
 */
export default function Walk({ tour, startAt = 0, walkIn = false, isHere, onPlace, onBack, onPlan, planAsked = 0, onAtPlan, onDoor, heading, alt, children }) {
  const { t } = useLanguage();
  const { theme, sun } = useTheme();
  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const engineRef = useRef(null);
  const skyRef = useRef(null);
  const hours = useRef(null); // the film of the evening, and of the morning, over the floor plan
  const hung = useRef(new Map());
  const planRef = useRef(null); // where the floor plan lies on the stage
  const still = useMemo(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches, []);
  const [inside, setInside] = useState(tour);
  let [stand, setStand] = useState(() => tour.standAt(startAt)); // the stop come to last, and the step it is at
  const at = useRef(stand.at);
  let [here, setHere] = useState(Math.round(stand.at)); // the stop the words belong to, or null on the way between two
  let [near, setNear] = useState(Math.round(stand.at)); // the closest stop, or the one he is bound for
  const [ready, setReady] = useState(false);
  let [failed, setFailed] = useState(false); // the pictures did not arrive
  let [layout, setLayout] = useState(null); // where each stop's words may stand
  const [floors, setFloors] = useState(null); // where every room of the floor plan lies on the stage
  let [leaving, setLeaving] = useState(null); // 'out' into the dark, 'in' to a project, or 'down' from the floor plan into a room
  const [moved, setMoved] = useState(null); // from one tour to another: 'door' where both show the same doorway, 'plan' down from the floor plan, 'dark' elsewhere
  let [rising, setRising] = useState(false); // from a room back up to the floor plan, whose names wait for it to come to rest
  const shown = useRef([]); // the step each stop shows
  const themeRef = useRef(theme);
  themeRef.current = theme;
  const sunRef = useRef(sun);
  sunRef.current = sun;
  const tourRef = useRef(tour);
  tourRef.current = tour;
  const onBackRef = useRef(onBack);
  onBackRef.current = onBack;

  // another tour: everything begins at the place it is entered at. This pass goes on with the new places as
  // well, since a stop of the old tour may not exist in the new one
  if (inside !== tour) {
    const begin = tour.standAt(startAt);
    const first = Math.round(begin.at);
    // the home in front of a door and the room behind it begin with the same picture, so nothing has to go dark in between
    const door = (inside.key === 'hall' && here === tour.door) || (tour.key === 'hall' && first === inside.door && near === 0);
    setMoved(door ? 'door' : leaving === 'down' ? 'plan' : 'dark');
    setInside(tour);
    setStand((stand = begin));
    setHere((here = walkIn ? null : first));
    setNear((near = first));
    setLayout((layout = null));
    setLeaving((leaving = null));
    setFailed((failed = false));
    setRising((rising = !still && tour === HALL && first === 0));
    shown.current = [];
  }

  // ---------------------------------------------------------------- the pictures
  // the floor plan fills what the words leave free of the stage
  useLayoutEffect(() => {
    const stage = stageRef.current;
    const words = stage.querySelector('.ld-stop--hero .ld-words');
    if (!words) return undefined;
    const fit = () => {
      const css = getComputedStyle(stage);
      const px = (name) => parseFloat(css.getPropertyValue(name)) || 0;
      const form = shapeOf(stage.clientWidth, stage.clientHeight);
      const box = planIn(stage, words, form, { bar: px('--ui-topbar-h'), nav: px('--ld-nav') });
      if (planRef.current && Object.keys(box).every((k) => Math.abs(box[k] - planRef.current[k]) < 0.5)) return;
      planRef.current = box;
      for (const [k, v] of Object.entries(box)) stage.style.setProperty(`--ld-plan-${k}`, `${v.toFixed(1)}px`);
      engineRef.current?.frame(box);
      setFloors({ ...floorsAt(box, form), shape: form });
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(stage);
    ro.observe(words);
    return () => ro.disconnect();
  }, [tour]);
  useEffect(() => {
    const engine = createWalk({
      stage: stageRef.current,
      canvas: canvasRef.current,
      tour: tourRef.current,
      theme: themeRef.current,
      sun: sunRef.current,
      still,
      plan: planRef.current,
      hour: () => hours.current?.now() ?? null,
      onPlace: setLayout,
      onReady: () => {
        setReady(true);
        setFailed(false);
      },
      onRisen: () => setRising(false),
      onFail: () => {
        setFailed(true);
        setRising(false);
      }
    });
    engineRef.current = engine;
    if (import.meta.env.DEV) window.__walk = Object.assign(engine, { goTo: (...to) => goToRef.current(...to) });
    hung.current.forEach(({ el, how }, name) => engine.hang(name, el, how));
    engine.walkTo(at.current, true);
    return () => {
      engine.dispose();
      engineRef.current = null;
    };
  }, [still]);

  // the page changes its colours once the place can be seen in them, and then both change together
  useThemeGate(async (next) => {
    const there = engineRef.current?.prepare(next);
    // over the floor plan the sun goes down, or comes up
    const { clientWidth: w, clientHeight: h } = stageRef.current;
    const plan = planRef.current;
    const seen = !still && ready && !leaving && tour === HALL && at.current < 0.02 && !document.hidden && plan && fills(plan, shapeOf(w, h), w, h);
    if (seen && (await hours.current.play(shapeOf(w, h), next, shareOf(sunRef.current)))) return undefined;
    return there;
  });
  useLayoutEffect(() => {
    if (!hours.current?.covers()) engineRef.current?.show(theme);
  }, [theme]);
  useLayoutEffect(() => engineRef.current?.sunTo(sun), [sun]);
  useEffect(() => {
    const films = createHours(skyRef.current, async () => {
      await engineRef.current?.prepare(themeRef.current);
      await engineRef.current?.planted(themeRef.current);
      engineRef.current?.show(themeRef.current);
    }, () => engineRef.current?.moves());
    hours.current = films;
    return () => {
      hours.current = null;
      films.dispose();
    };
  }, []);
  /** Whoever moves on does not wait for the evening. */
  const cutHours = useCallback(() => {
    if (!hours.current?.covers()) return;
    hours.current.stop();
    engineRef.current?.show(themeRef.current);
  }, []);

  /** Fetches another tour ahead of the visitor, to be entered at one of its stops. */
  const warm = useCallback((of, stop = 0) => {
    if (!navigator.connection?.saveData) engineRef.current?.warm(of, stop).catch(() => {});
  }, []);
  const retry = () => {
    setFailed(false);
    engineRef.current.retry();
  };

  /** Puts an element on one of the room's surfaces: <div ref={surface('board', ...)} /> */
  const surface = useMemo(() => {
    const made = {};
    return (name, how) => {
      made[name] ??= (el) => {
        if (!el) {
          engineRef.current?.unhang(name, hung.current.get(name)?.el);
          hung.current.delete(name);
        } else {
          hung.current.set(name, { el, how });
          engineRef.current?.hang(name, el, how);
        }
      };
      return made[name];
    };
    // every room hangs its own things
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tour]);

  // ---------------------------------------------------------------- scrolling is walking
  const leaveTimer = useRef(0);
  const waits = useRef(false); // to walk in, until there is something to see
  const travel = useRef(null); // the walking that nobody's hand does: its tween, and the stop and step it is bound for
  const further = useRef(false); // whether the visitor has left the first place, so that coming back to it leads out
  const gone = useRef(false); // out of the room already, while the page still follows
  const pin = useRef(null); // the place at a door that what is left of a turn of the wheel does not lead away from
  const screen = () => stageRef.current.clientHeight;
  const topOf = () => window.scrollY + rootRef.current.getBoundingClientRect().top;

  /** The bars over the steps fill with the scrolling, straight on the page: no picture of React's in between. */
  const bars = useRef([]);
  const fill = (stop, part) => {
    bars.current.forEach((b, i) => {
      const now = i < stop ? 1 : i > stop ? 0 : part;
      if (b.part === now) return;
      b.part = now;
      b.els.forEach((el, n) => {
        el.style.transform = `scaleX(${Math.max(0, Math.min(1, now * b.els.length - n)).toFixed(3)})`;
      });
    });
  };

  const read = useCallback(
    (jump = false) => {
      // on the way to another page the scroll goes to its top, which is no walking
      if (!rootRef.current || !isHere()) return;
      const of = tourRef.current;
      const down = -rootRef.current.getBoundingClientRect().top / screen();
      const s = of.standAt(down);
      at.current = s.at;
      if (s.at > 0.02) cutHours();
      onPlace?.(Math.max(0, down));
      engineRef.current?.walkTo(s.at, jump);
      fill(s.stop, s.part);
      const i = Math.round(s.at);
      // while it walks by itself, only the place it is bound for has anything to say
      const to = travel.current?.to;
      const now = to || s;
      setStand((was) => (was.stop === now.stop && was.turn === now.turn ? was : { stop: now.stop, turn: now.turn }));
      setNear(to ? to.stop : i);
      setHere(Math.abs(s.at - i) < 0.27 && (!to || to.stop === i) ? i : null);
      // back at the door from inside: out of the room
      if (s.at > 0.02) further.current = true;
      else if (s.at === 0 && further.current && !(to && to.stop > 0)) {
        further.current = false;
        gone.current = Boolean(onBackRef.current);
        onBackRef.current?.();
      }
    },
    [onPlace, isHere, cutHours]
  );
  useEffect(() => {
    bars.current = tour.stops.map((s) => ({ part: null, els: s.steps ? [...rootRef.current.querySelectorAll(`.ld-stop--${s.id} [data-bar]`)] : [] }));
    read(true); // a reloaded page may already stand further down
  }, [tour, read]);
  useEffect(() => {
    const onScroll = () => read();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [read]);

  /** The step stop i shows. Those the walk only passes on its own way stay as they were. */
  const turnAt = (i) => {
    const to = travel.current?.to;
    if (to && to.stop !== i && shown.current[i] != null) return shown.current[i];
    shown.current[i] = tour.turnOf(stand, i);
    return shown.current[i];
  };

  const halt = useCallback(() => {
    // let go of as well: a killed tween still calls itself active until its time is up
    travel.current?.tween.kill();
    travel.current = null;
  }, []);
  /** Walks to a stop, and there to one of its steps. */
  const goTo = useCallback(
    (stop, turn = 0, { jump = false, speed = 0, secs = 0 } = {}) => {
      halt();
      const of = tourRef.current;
      if (!stop && onBackRef.current) further.current = true; // asked for, a room's door leads out from anywhere
      const y = topOf() + of.screensTo(stop, turn) * screen();
      const leap = !jump && !still && of === HALL && Math.abs(at.current - stop) > FAR;
      if (jump || still || leap) {
        window.scrollTo({ top: y, behavior: 'instant' });
        read(leap ? 'leap' : true);
        return;
      }
      const from = { y: window.scrollY };
      const far = Math.abs(y - from.y);
      const pace = secs
        ? { duration: secs, ease: 'power1.inOut' }
        : speed
          ? // carrying on from a scroll, it leaves about as fast as that was, and only slows down
            { duration: gsap.utils.clamp(0.7, 1.7, (3 * far) / speed), ease: 'power2.out' }
          : Math.abs(at.current - stop) < 0.004
            ? { duration: 0.5, ease: 'power3.out' } // from one step to another
            : { duration: gsap.utils.clamp(0.7, 2.4, 0.55 + (far / screen()) * 0.3), ease: 'power2.inOut' };
      const tween = gsap.to(from, {
        y,
        ...pace,
        onUpdate: () => window.scrollTo({ top: from.y, behavior: 'instant' }),
        onComplete: () => {
          travel.current = null;
          read();
        }
      });
      travel.current = { tween, to: { stop, turn } };
      read(); // it answers at once
    },
    [read, still, halt]
  );
  const goToRef = useRef(goTo);
  goToRef.current = goTo;
  // a hand on the wheel, the glass or the keys takes over at once
  useEffect(() => {
    const key = (e) => SCROLL_KEYS.has(e.key) && halt();
    const wheel = () => {
      halt();
      const now = performance.now();
      if (pin.current && now < pin.current.until && now - pin.current.last < 140) {
        pin.current.last = now;
        window.scrollTo({ top: pin.current.y, behavior: 'instant' });
      } else pin.current = null;
    };
    window.addEventListener('wheel', wheel, { passive: true });
    window.addEventListener('touchstart', halt, { passive: true });
    window.addEventListener('keydown', key);
    return () => {
      halt();
      window.removeEventListener('wheel', wheel);
      window.removeEventListener('touchstart', halt);
      window.removeEventListener('keydown', key);
    };
  }, [halt]);
  // let go of on the way between two stops, the walk carries on to the next one in the same direction
  useEffect(() => {
    if (still) return undefined;
    let timer = 0;
    let last = window.scrollY;
    let onward = true;
    let speed = 0; // of the scrolling, in pixels a second, a little evened out
    let then = 0;
    let held = false;
    const settle = () => {
      if (held || travel.current) return;
      const i = Math.floor(at.current);
      const part = at.current - i;
      // stopped right on a room's doorstep, where there is nothing to read
      if (at.current < 0.004 && onBackRef.current && !waits.current && !further.current && !gone.current) goTo(1);
      if (part < 0.004 || part > 0.996) return;
      const how = { speed: Math.max(speed, screen() * 0.8) };
      if (onward) goTo(i + 1, 0, how);
      else goTo(i, tourRef.current.stops[i].turns - 1, how);
    };
    let touched = false;
    const wait = () => {
      clearTimeout(timer);
      timer = setTimeout(settle, touched ? LIFT_MS : REST_MS);
    };
    const onScroll = () => {
      const y = window.scrollY;
      const now = performance.now();
      if (y !== last) {
        onward = y > last;
        const secs = (now - then) / 1000;
        speed = secs > 0.2 ? 0 : speed + (Math.abs(y - last) / Math.max(secs, 0.004) - speed) * 0.2;
      }
      last = y;
      then = now;
      wait();
    };
    const hold = () => {
      held = true;
      touched = true;
    };
    const release = () => {
      held = false;
      wait();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    const roll = () => {
      touched = false;
      wait();
    };
    window.addEventListener('wheel', roll, { passive: true });
    window.addEventListener('touchstart', hold, { passive: true });
    window.addEventListener('touchend', release, { passive: true });
    window.addEventListener('touchcancel', release, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('wheel', roll);
      window.removeEventListener('touchstart', hold);
      window.removeEventListener('touchend', release);
      window.removeEventListener('touchcancel', release);
    };
  }, [goTo, still]);

  // a tour begins at its place: where a project was opened from, at a door of the home, or at the door of a room
  const came = useRef(false);
  useEffect(() => {
    if ((!ready && !failed) || !waits.current) return;
    waits.current = false;
    // without pictures there is no walk to see: straight to where there is something to read
    goToRef.current(1, 0, failed ? { jump: true } : { secs: WALK_IN });
    // only when this changes: entering another tour is not yet having its pictures
  }, [ready, failed]);
  // whoever came straight into a room goes out of it next, most likely
  useEffect(() => {
    if (!ready || tour === HALL) return undefined;
    const timer = setTimeout(() => warm(HALL), HALL_MS);
    return () => clearTimeout(timer);
  }, [ready, tour, theme, warm]);
  const before = useRef(tour.key); // the tour the visitor was on until now
  useLayoutEffect(() => {
    const first = !came.current;
    came.current = true;
    const from = before.current;
    before.current = tour.key;
    further.current = false;
    gone.current = false;
    if (first && !startAt) return;
    halt();
    cutHours();
    clearTimeout(leaveTimer.current);
    const y = topOf() + startAt * screen();
    window.scrollTo({ top: y, behavior: 'instant' });
    pin.current = !first && !walkIn ? { y, last: performance.now(), until: performance.now() + 1200 } : null;
    const place = tour.standAt(startAt).at;
    const seen = !first && engineRef.current?.enter(tour, place, !still && tour === HALL && Math.round(place) === 0 ? from : null) === true;
    if (!first) {
      setReady(seen);
      // what was pressed is gone with the place it was in: the keyboard goes on from here
      stageRef.current.focus({ preventScroll: true });
    }
    read(true);
    waits.current = walkIn && !seen;
    if (walkIn && seen) goTo(1, 0, { secs: WALK_IN });
    // once for every tour, when it is entered
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tour]);

  // back to the floor plan: up from the hall, or out of the room
  const toPlan = () => {
    if (tour === HALL) goTo(0);
    else onPlan();
  };
  const asked = useRef(planAsked);
  useEffect(() => {
    if (asked.current === planAsked) return;
    asked.current = planAsked;
    // out of a room the home is entered at its plan already
    if (tour === HALL && at.current > 0) goTo(0);
  }, [planAsked, tour, goTo]);
  const atPlan = tour === HALL && near === 0;
  useEffect(() => onAtPlan?.(atPlan), [atPlan, onAtPlan]);
  // on the plan, the film of the evening or the morning is fetched before it is asked for
  useEffect(() => {
    if (!ready || !atPlan || still || !floors || navigator.connection?.saveData) return undefined;
    let gone = false;
    // after the walk's own pictures: on a slow line they would hold each other up
    const timer = setTimeout(async () => {
      await engineRef.current?.arrived();
      if (!gone) hours.current?.warm(floors.shape, theme === 'dark' ? 'light' : 'dark');
    }, SKY_MS);
    return () => {
      gone = true;
      clearTimeout(timer);
    };
  }, [ready, atPlan, still, floors, theme]);

  // stepping back shows the whole of a room again, and then the floor plan
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape' || leaving || e.defaultPrevented || atPlan) return;
      if (e.target.matches?.('input:not([type="range"]), textarea')) e.target.blur();
      else if (tour !== HALL && near > 1) goTo(1);
      else toPlan();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  /** The keyboard moves on to something at another stop: walk there first. */
  const follow = (i) => (e) => {
    if (leaving || i === Math.round(at.current) || !e.target.matches(':focus-visible')) return;
    goTo(i, i < at.current ? tour.stops[i].turns - 1 : 0, { jump: true });
  };

  // the doors in the picture lead on, and in the whole of a room the things in it, as well as their labels
  const [over, setOver] = useState(null); // the stop of the thing that is pointed at
  const pointedAt = (e) => {
    if (here == null || leaving || e.target.closest('button, a, input, .ld-flat')) return null;
    const r = stageRef.current.getBoundingClientRect();
    const thing = engineRef.current?.thingAt(e.clientX - r.left, e.clientY - r.top);
    return thing?.door || (thing && here === 1 && tour !== HALL) ? thing : null;
  };
  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const thing = pointedAt(e);
    stageRef.current.style.cursor = thing ? 'pointer' : '';
    setOver(thing?.stop ?? null);
  };
  const onClick = (e) => {
    const thing = pointedAt(e);
    if (thing?.door) onDoor?.(thing.door, { ...room, at: here });
    else if (thing) goTo(thing.stop);
  };

  // ---------------------------------------------------------------- out into the dark, and into a project
  useEffect(() => () => clearTimeout(leaveTimer.current), []);
  const leave = useCallback(
    (how, then) => {
      halt();
      cutHours();
      if (still) {
        then();
        return;
      }
      setLeaving(how);
      clearTimeout(leaveTimer.current);
      leaveTimer.current = setTimeout(then, how === 'in' ? ENTER_MS : LEAVE_MS);
    },
    [halt, still, cutHours]
  );
  /** From the floor plan down to the door of a room, and in; without a room, into the garage. */
  const dive = useCallback(
    (into, then) => {
      halt();
      cutHours();
      if (into) warm(into);
      if (still) {
        then();
        return;
      }
      setLeaving(into ? 'down' : 'garage');
      engineRef.current?.dive(into ? into.key : 'window');
      clearTimeout(leaveTimer.current);
      leaveTimer.current = setTimeout(then, DIVE);
    },
    [halt, still, warm, cutHours]
  );

  // ---------------------------------------------------------------- what is on the stage
  const place = layout?.tour === tour.key ? layout : null;
  const shape = place?.shape || shapeOf(window.innerWidth, window.innerHeight);
  const low = shape === 'wide' && (place?.h || window.innerHeight) <= LOW;
  /** What every stop gets: whether the visitor is there, the room its words have, and the labels in its picture. */
  const stop = (id) => {
    const i = tour.indexOf(id);
    const spot = place?.spots[i];
    return {
      here: here === i,
      near: Math.abs(near - i) <= 1,
      onFocus: follow(i),
      pins: place?.pins[i],
      width: place?.w,
      style: spot ? { '--ld-left': `${Math.round(spot.left)}px`, '--ld-right': `${Math.round(spot.right)}px`, '--ld-floor': `${Math.round(spot.floor)}px`, '--ld-wall': `${Math.round(spot.wall)}px` } : undefined
    };
  };
  /** And one that tells something in steps, on a thing that works. */
  const telling = (id) => {
    const i = tour.indexOf(id);
    return { ...stop(id), id, stop: i, surface, still, ahead: near < i, turn: turnAt(i), onTurn: (turn) => goTo(i, turn) };
  };
  const room = { stop, telling, goTo, leave, dive, warm, still, floors, over };
  const spot = place?.spots[stand.stop];
  const into = spot && { '--ld-into': `${Math.round((spot.left + Math.min(spot.right, place.w)) / 2)}px ${Math.round(spot.floor * 0.56)}px` };
  const kind = here == null ? 'none' : tour.stops[here].kind;

  return (
    <section
      className={`ld-walk is-${shape} is-in-${tour.key}${low ? ' is-low' : ''}${ready ? ' is-live' : ''}${moved && !ready && !failed ? ` is-waiting is-${moved}` : ''}${leaving ? ` is-leaving is-${leaving}` : ''}${(leaving === 'garage' || leaving === 'out') && startsInStudio() ? ' is-studio' : ''}${rising ? ' is-rising' : ''}`}
      ref={rootRef}
      style={{ '--ld-length': tour.length }}
      aria-labelledby="ld-name"
    >
      <div className="ld-room" ref={stageRef} style={into} tabIndex={-1} onPointerMove={onMove} onClick={onClick}>
        {(!moved || failed) && (
          <picture>
            <source media="(max-aspect-ratio: 13/10)" srcSet={tour.still('tall', theme, sun)} />
            <img className="ld-room-still" src={tour.still('wide', theme, sun)} alt="" fetchpriority="high" decoding="sync" />
          </picture>
        )}
        <canvas className="ld-room-film" ref={canvasRef} role="img" aria-label={alt} />
        <div className="ld-room-sky" ref={skyRef} aria-hidden="true" />
        <div className={`ld-room-shade is-at-${kind}`} style={here == null ? undefined : stop(tour.stops[here].id).style} aria-hidden="true" />

        {/* the name is in the top bar, so the page's heading is for screen readers only */}
        <h1 className="ld-sr" id="ld-name">
          {heading}
        </h1>

        <div className="ld-stops" key={tour.key} {...(leaving ? { inert: '' } : {})}>
          <PlanButton className={`ld-back is-at-${tour.stops[near].kind}${atPlan ? ' is-gone' : ''}`} room={tour === HALL ? tour.stops[near].id : tour.key} {...(atPlan ? { inert: '' } : {})} onPointerEnter={() => warm(HALL)} onFocus={() => warm(HALL)} onClick={toPlan} />
          {children(room)}
        </div>

        <div className="ld-veil" aria-hidden="true" />
        {moved && !ready && !failed && (
          <p className="ld-wait" role="status">
            {t('방을 불러오는 중', 'Loading the room')}
          </p>
        )}
        {failed && (
          <p className="ld-wait is-failed" role="status">
            {t('그림을 불러오지 못했습니다.', 'The pictures did not load.')}
            <button type="button" onClick={retry}>
              {t('다시 시도', 'Try again')}
            </button>
          </p>
        )}
      </div>
    </section>
  );
}
