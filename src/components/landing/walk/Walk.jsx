import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useLanguage } from '../../../context/LanguageContext';
import { useTheme, useThemeGate } from '../../../context/ThemeContext';
import { LOW, shapeOf } from './shape';
import { createStride } from './stride';
import { DESK, HALL, PACE } from './tours';
import EntryFilm from './EntryFilm';
import { canFilm, filmSeen, seeFilm } from './entry';
import PlanButton from './PlanButton';
import QualityButton from './QualityButton';
import { FITS_ON } from '../house/deskPlan';
import { choose, chosen, inPictures } from '../house/quality';
import { closeBoot, openBoot, skipBoot, tellBoot } from '../boot';
import { startsInStudio } from '../../world/buildFilms';

/** When the page was scrolled by its bar or by something other than the hand, it has to rest this long before he goes on to a place by himself. */
const REST_MS = 160;
/** So many screens a second he walks to a place that was pressed, and to one further off than so many he is taken. */
const STEPS_ON = 0.72;
const TOO_LONG = 3.7;
/** The way into the dark, and the way into a thing (they match .ld-veil and .is-in). */
const LEAVE_MS = 260;
const ENTER_MS = 340;
/** How long it takes to walk in at a room's door, in seconds. */
const WALK_IN = 1.9;
/** In front of the building: a hand that scrolls so far, in pixels, goes in, or is through with the film. No word of it for so long, in ms, and it begins anew. */
const GO_IN = 24;
const THROUGH = 260;
const ANEW = 220;
/** Inside there is nothing before the desk. */
const inward = (of, at) => (of === HALL ? Math.max(DESK, at) : at);
/** He sets off and comes to a halt in the first and the last fifth of such a way, and walks evenly in between. */
const evenly = (t) => (t < 0.2 ? (t * t) / 0.32 : t > 0.8 ? 1 - ((1 - t) * (1 - t)) / 0.32 : (t - 0.1) / 0.8);
/** To a place further off than the next one he is taken straight, along the walks of the building, and does not stop at those between. */
const FAR = 1.01;
/** A hand that has moved this far, in pixels, looks around and does not press. */
const DRAG = 6;

/**
 * A walk through the building or through one of its rooms (see tours.js). There is one control for all of it, the
 * scrolling: it walks the visitor from one place to the next, as fast as the hand turns but never faster than a walk (see
 * stride.js), and at a place it goes through what there is to tell.
 * A drag to the side, or the arrow keys left and right, turn his head.
 *
 * What is seen is drawn live (see house/houseEngine.js). What is on the screens, the boards and the walls is part of the
 * page, and stays where it hangs while he moves. When `tour` changes the walk stays: he goes over into the other place.
 *
 * `startAt` and `onPlace` are how far down the tour the visitor is, in screens. With `walkIn` he is at the
 * door, and goes in. `onBack` is called when he comes back to the first place of a tour that has one before it.
 * `planAsked` changes when the front of the building, or the desk in its hall (`planAsked.at`), is asked for from outside, and `onDesk` asks for the desk from a room.
 * `onAtPlan` hears whether it is the front that is on show.
 * While another page is read the building stays as it is, unseen and at rest (`away`); `visit` changes when he comes back.
 * `children` gets what a stop needs to know, and returns the stops.
 */
export default function Walk({ away = false, visit = 0, tour, startAt = 0, walkIn = false, isHere, onPlace, onBack, onDesk, planAsked, onAtPlan, onDoor, heading, alt, children }) {
  const { t, lang } = useLanguage();
  const { theme, sun } = useTheme();
  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const engineRef = useRef(null);
  const hung = useRef(new Map());
  const tags = useRef(new Map()); // what hangs over the things one can walk to, by name
  const still = useMemo(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches, []);
  const [quality, setQuality] = useState(chosen); // how finely the building is to be drawn, and how finely it is
  const [drawn, setDrawn] = useState(null);
  const leftBehind = useRef(null); // the last picture at the level before, until there is one at the new level
  const [inside, setInside] = useState(tour);
  const [visited, setVisited] = useState(visit);
  let [stand, setStand] = useState(() => tour.standAt(startAt)); // the stop come to last, and the step it is at
  const at = useRef(stand.at);
  let [here, setHere] = useState(Math.round(stand.at)); // the stop the words belong to, or null on the way between two
  let [near, setNear] = useState(Math.round(stand.at)); // the closest stop, or the one he is bound for
  const [ready, setReady] = useState(false);
  let [failed, setFailed] = useState(false); // the pictures did not arrive
  let [layout, setLayout] = useState(null); // where each stop's words may stand
  let [leaving, setLeaving] = useState(null); // 'out' into the dark, or 'in' to a project
  const [moved, setMoved] = useState(null); // from one tour to another: 'door' where both show the same room, 'dark' elsewhere
  // in front of the building, and on the way in, which is a film: see EntryFilm.jsx
  const [films, setFilms] = useState(canFilm);
  let [entering, setEntering] = useState(() => (films && !filmSeen() && tour === HALL && near < DESK ? 'first' : null)); // the film is on: by itself ('first'), or asked for ('asked')
  const [goesIn, setGoesIn] = useState(false); // and is down in the park
  const [stopped, setStopped] = useState(false); // while something is open over it
  const [fallen, setFallen] = useState(false); // the building could not be drawn live: photographs of it instead
  const pictures = fallen || inPictures(quality);
  const [looked, setLooked] = useState(false); // whether he has looked around yet: until then the page says that one can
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
  // well, since a stop of the old tour may not exist in the new one. And so it does when he comes back from another page
  const back = visited !== visit;
  if (inside !== tour || back) {
    const begin = tour.standAt(startAt);
    const first = Math.round(begin.at);
    // the home in front of a door and the room behind it begin with the same picture, so nothing has to go dark in between
    const door = !back && ((inside.key === 'hall' && here === tour.door) || (tour.key === 'hall' && first === inside.door && near === 0));
    setMoved(door ? 'door' : 'dark');
    setInside(tour);
    setVisited(visit);
    setStand((stand = begin));
    setHere((here = walkIn ? null : first));
    setNear((near = first));
    if (inside !== tour) setLayout((layout = null));
    setLeaving((leaving = null));
    setEntering((entering = back && films && !filmSeen() && tour === HALL && first < DESK ? 'first' : null));
    // where the building never opened, no other room of it will
    if (engineRef.current) setFailed((failed = false));
    shown.current = [];
  }

  const outside = tour === HALL && near < DESK;
  const outsideRef = useRef(outside || away); // nobody sees the building
  outsideRef.current = outside || away;
  /** What lies over the building: the front, the film that leads in, its last picture until there is something behind it, or nothing. */
  const front = outside ? (entering ? 'way' : 'front') : tour === HALL && !ready && !moved && !leftBehind.current ? 'held' : 'in';

  // ---------------------------------------------------------------- the pictures
  const share = useRef(0); // how much of the building is there
  const [mayBuild, setMayBuild] = useState(!entering); // putting it up holds the page up for moments, and waits until the film has enough in hand
  useEffect(() => {
    if (outsideRef.current) skipBoot();
    if (!mayBuild) return undefined;
    let mine = null;
    let gone = false;
    const fail = (err) => {
      if (gone) return;
      if (err) console.error(err);
      if (!pictures) {
        setFallen(true);
        return;
      }
      setFailed(true);
      closeBoot();
    };
    share.current = 0;
    if (!outsideRef.current) openBoot(langRef.current);
    (pictures ? import('../house/housePhotos').then((m) => m.createPhotos) : import('../house/houseEngine').then((m) => m.createHouse))
      .then((create) =>
        gone
          ? null
          : create({
              stage: stageRef.current,
              canvas: canvasRef.current,
              tour: tourRef.current,
              theme: themeRef.current,
              sun: sunRef.current,
              lang: langRef.current,
              still,
              quality,
              onPlace: setLayout,
              onLoad: (part) => {
                share.current = part;
                tellBoot(part);
              },
              onReady: (level) => {
                setReady(true);
                setFailed(false);
                setDrawn(level);
                leftBehind.current?.();
                leftBehind.current = null;
                closeBoot({ even: true });
              },
              onFail: fail
            })
      )
      .then((engine) => {
        if (!engine) return;
        if (gone) {
          engine.dispose();
          return;
        }
        mine = engine;
        engineRef.current = engine;
        if (import.meta.env.DEV || window.location.search.includes('walk')) window.__walk = Object.assign(engine, { goTo: (...to) => goToRef.current(...to) });
        // what has changed while it was on its way
        engine.enter(tourRef.current, inward(tourRef.current, at.current));
        engine.show(themeRef.current);
        engine.rest(outsideRef.current);
        hung.current.forEach(({ el, how }, name) => engine.hang(name, el, how));
        tags.current.forEach((el, name) => engine.label(name, el));
        engine.walkTo(inward(tourRef.current, at.current), true);
      })
      .catch(fail);
    return () => {
      gone = true;
      mine?.dispose();
      engineRef.current = null;
      closeBoot({ now: true });
    };
  }, [still, quality, pictures, mayBuild]);
  // in before it is there: the loading window lies over the last picture of the film
  useEffect(() => {
    if (away) closeBoot({ now: true });
    if (outside || away || ready || failed || !mayBuild) return;
    openBoot(langRef.current);
    tellBoot(share.current);
  }, [outside, away, ready, failed, mayBuild]);
  // as long as one is outside it is not seen, and is not drawn
  useEffect(() => {
    engineRef.current?.rest(outside || away);
    if (outside || away) return;
    seeFilm();
    setEntering(null);
    setMayBuild(true);
  }, [outside, away]);
  const pickQuality = (level) => {
    choose(level);
    if (level === quality) return;
    setFallen(false);
    // the house is put up anew at the other level; until it stands its last picture stays
    leftBehind.current ??= engineRef.current?.leaveBehind() || null;
    setReady(false);
    setQuality(level);
  };

  // the page changes its colours once the place can be seen in them, and then both change together
  useThemeGate((next) => engineRef.current?.prepare(next));
  useLayoutEffect(() => engineRef.current?.show(theme), [theme]);
  useLayoutEffect(() => engineRef.current?.sunTo(sun), [sun]);
  const langRef = useRef(lang);
  useEffect(() => {
    langRef.current = lang;
    engineRef.current?.write(lang);
  }, [lang]);

  /** Fetches another tour ahead of the visitor, to be entered at one of its stops. */
  const warm = useCallback((of) => engineRef.current?.warm(of), []);
  const retry = () => {
    setFailed(false);
    openBoot(lang);
    if (engineRef.current) engineRef.current.retry();
    else window.location.reload();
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

  /** Gives an element the place of its thing in the picture, for as long as that is in sight: <div ref={label('r0')} /> */
  const label = useMemo(() => {
    const made = {};
    return (name) => (made[name] ??= (el) => {
      if (el) tags.current.set(name, el);
      else tags.current.delete(name);
      engineRef.current?.label(name, el);
    });
  }, []);

  // ---------------------------------------------------------------- scrolling is walking
  const leaveTimer = useRef(0);
  const waits = useRef(false); // to walk in, until there is something to see
  const travel = useRef(null); // the walking that nobody's hand does: its tween, and the stop and step it is bound for
  const further = useRef(false); // whether the visitor has left the first place, so that coming back to it leads out
  const gone = useRef(false); // out of the room already, while the page still follows
  const pin = useRef(null); // the place at a door that what is left of a turn of the wheel does not lead away from
  const stride = useRef(null); // the walking that follows the hand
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
      // the browser may round where the page is; he walks to the fraction
      const y = stride.current?.walks() ? stride.current.at() : window.scrollY;
      const down = (y - topOf()) / screen();
      const s = of.standAt(down);
      at.current = s.at;
      onPlace?.(Math.max(0, down));
      // in front of the building nobody sees it: it stays as it was until he is in
      if (of !== HALL || Math.round(s.at) >= DESK) engineRef.current?.walkTo(inward(of, s.at), jump);
      fill(s.stop, s.part);
      const i = Math.round(s.at);
      // while it walks by itself, only the place it is bound for has anything to say
      const to = travel.current?.to;
      const now = to || s;
      setStand((was) => (was.stop === now.stop && was.turn === now.turn ? was : { stop: now.stop, turn: now.turn }));
      setNear(to ? to.stop : i);
      setHere(of.heard(s.at, i) && (!to || to.stop === i) ? i : null);
      // back at the door from inside: out of the room
      if (s.at > 0.02) further.current = true;
      else if (s.at === 0 && further.current && !(to && to.stop > 0)) {
        further.current = false;
        gone.current = Boolean(onBackRef.current);
        onBackRef.current?.();
      }
    },
    [onPlace, isHere]
  );
  useEffect(() => {
    bars.current = tour.stops.map((s) => ({ part: null, els: s.steps ? [...rootRef.current.querySelectorAll(`.ld-stop--${s.id} [data-bar]`)] : [] }));
    read(true); // a reloaded page may already stand further down
  }, [tour, read]);
  useEffect(() => {
    const onScroll = () => {
      const s = stride.current;
      if (s?.walks()) {
        if (Math.abs(window.scrollY - s.at()) < 2) return; // his own steps
        s.stop(); // the page's bar was taken hold of
      }
      // taken to another part of the building at once, he does not run there through the walls
      const far = !travel.current && Math.abs(tourRef.current.standAt((window.scrollY - topOf()) / screen()).at - at.current) > 0.6;
      read(far);
    };
    const onResize = () => read();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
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
    stride.current?.stop();
  }, []);
  /** Walks to a stop, and there to one of its steps. */
  const goTo = useCallback(
    (stop, turn = 0, { jump = false, leap: asked = false, speed = 0, secs = 0 } = {}) => {
      halt();
      const of = tourRef.current;
      if (!stop && onBackRef.current) further.current = true; // asked for, a room's door leads out from anywhere
      const y = topOf() + of.screensTo(stop, turn) * screen();
      const far = Math.abs(y - window.scrollY);
      // in front of the building there is no walking: the film leads in, and the way back is a cut
      const cut = jump || still || (of === HALL && (stop < DESK || at.current < DESK));
      const leap = !cut && of === HALL && (asked || Math.abs(at.current - stop) > FAR || far / screen() > TOO_LONG);
      if (cut || leap) {
        window.scrollTo({ top: y, behavior: 'instant' });
        read(leap ? 'leap' : true);
        return;
      }
      const from = { y: window.scrollY };
      const pace = secs
        ? { duration: secs, ease: 'power1.inOut' }
        : speed
          ? // carrying on from a scroll, it leaves about as fast as that was, and only slows down
            { duration: gsap.utils.clamp(0.7, 2.6, (3 * far) / speed), ease: 'power2.out' }
          : Math.abs(at.current - stop) < 0.004
            ? { duration: 0.5, ease: 'power3.out' } // from one step to another
            : { duration: Math.max(0.7, 0.6 + far / screen() / STEPS_ON), ease: evenly };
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
  /** In, past the film or what is left of it. */
  const through = () => {
    setEntering(null);
    setMayBuild(true);
    goTo(DESK);
    // what is left of the hand's turn does not lead on from there
    pin.current = { y: window.scrollY, last: performance.now(), until: performance.now() + 1200 };
  };
  const goIn = () => {
    if (!films) {
      through();
      return;
    }
    setEntering('asked');
  };
  // a slow line must not keep the building waiting for the film for ever
  useEffect(() => {
    if (mayBuild || away) return undefined;
    const timer = setTimeout(() => setMayBuild(true), 7000);
    return () => clearTimeout(timer);
  }, [mayBuild, away]);
  // the hand walks him: the wheel, a finger on the glass, or the arrow keys up and down
  const mayWalk = useRef(null);
  const stroke = useRef({ last: 0, from: 0, sum: 0, done: false }); // one turn of the hand: where he was when it began, and how far it has gone
  mayWalk.current = (by) => {
    if (!isHere()) return null;
    if (leaving) return false;
    const now = performance.now();
    const s = stroke.current;
    if (by == null || now - s.last > ANEW) Object.assign(s, { from: at.current, sum: 0, done: false });
    s.last = now;
    if (by) s.sum = s.sum * by < 0 ? by : s.sum + by;
    if (outside) {
      if (by && !s.done && s.sum > (entering ? THROUGH : GO_IN)) {
        s.done = true;
        if (entering) through();
        else goIn();
      }
      return false;
    }
    if (tour === HALL && by < 0 && Math.abs(s.from - DESK) < 0.004 && Math.abs(at.current - DESK) < 0.004) {
      // back from the desk: out in front
      if (!s.done && s.sum < -GO_IN) {
        s.done = true;
        goTo(0);
      }
      return false;
    }
    if (!pin.current) return true;
    if (now < pin.current.until && now - pin.current.last < 140) {
      pin.current.last = now;
      return false;
    }
    pin.current = null;
    return true;
  };
  useEffect(() => {
    if (still) return undefined; // the page scrolls as any other, and shows one place after another
    const top = topOf;
    const walker = createStride({
      screen,
      range: () => [top() + (tourRef.current === HALL ? HALL.startOf(DESK) * screen() : 0), top() + tourRef.current.length * screen()],
      pace: PACE,
      onStep: (y) => {
        window.scrollTo({ top: y, behavior: 'instant' });
        read();
      },
      onRest: (y, onward) => {
        const of = tourRef.current;
        const to = of.bound(of.standAt((y - top()) / screen()).at, onward);
        return to == null ? null : top() + of.screensTo(to, onward ? 0 : of.stops[to].turns - 1) * screen();
      },
      // stopped right on a room's doorstep, where there is nothing to read
      onStand: () => at.current < 0.004 && onBackRef.current && !waits.current && !further.current && !gone.current && goToRef.current(1)
    });
    stride.current = walker;
    const deaf = walker.listen(rootRef.current, {
      may: (by) => mayWalk.current(by),
      onHand: () => {
        travel.current?.tween.kill();
        travel.current = null;
      },
      onFinger: () => {
        if (!hand.current?.drags) hand.current = null;
      }
    });
    return () => {
      deaf();
      stride.current = null;
    };
  }, [read, still]);
  useEffect(() => halt, [halt]);
  // moved by the page's own bar, and left between two places: he goes on to one that is near
  useEffect(() => {
    if (still) return undefined;
    let timer = 0;
    let last = window.scrollY;
    let onward = true;
    const settle = () => {
      if (!isHere() || travel.current || stride.current?.walks()) return;
      const to = tourRef.current.bound(at.current, onward);
      if (to != null) goToRef.current(to, onward ? 0 : tourRef.current.stops[to].turns - 1);
    };
    const onScroll = () => {
      const y = window.scrollY;
      if (y !== last) onward = y > last;
      last = y;
      clearTimeout(timer);
      if (!stride.current?.walks()) timer = setTimeout(settle, REST_MS);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, [still, isHere]);
  // another page is being read: he stands where he is
  useLayoutEffect(() => {
    if (away) halt();
  }, [away, halt]);

  // a tour begins at its place: where a project was opened from, at a door of the home, or at the door of a room
  const came = useRef(null); // the tour he is in, and since which visit
  useEffect(() => {
    if ((!ready && !failed) || !waits.current) return;
    waits.current = false;
    // without pictures there is no walk to see: straight to where there is something to read
    goToRef.current(1, 0, failed ? { jump: true } : { secs: WALK_IN });
    // only when this changes: entering another tour is not yet having its pictures
  }, [ready, failed]);
  useLayoutEffect(() => {
    const first = !came.current;
    const same = came.current?.tour === tour;
    const outOfSight = !first && came.current.visit !== visit; // he comes from another page, and not along the ways of the building
    came.current = { tour, visit };
    further.current = false;
    gone.current = false;
    if (first && !startAt) return;
    halt();
    clearTimeout(leaveTimer.current);
    const y = topOf() + startAt * screen();
    window.scrollTo({ top: y, behavior: 'instant' });
    pin.current = !first && !walkIn ? { y, last: performance.now(), until: performance.now() + 1200 } : null;
    const place = tour.standAt(startAt).at;
    const seen = !first && (same ? ready : engineRef.current?.enter(tour, inward(tour, place), outOfSight) === true);
    if (!first) {
      setReady(seen);
      // what was pressed is gone with the place it was in: the keyboard goes on from here
      stageRef.current.focus({ preventScroll: true });
    }
    read(true);
    waits.current = walkIn && !seen && !failed;
    if (walkIn && (seen || failed)) goTo(1, 0, seen ? { secs: WALK_IN } : { jump: true });
    // once for every tour, when it is entered, and when he comes back to it
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tour, visit]);

  // back to the desk, from wherever in the building he is
  const toDesk = () => {
    if (tour === HALL) goTo(DESK);
    else onDesk();
  };
  const asked = useRef(planAsked);
  useEffect(() => {
    if (asked.current === planAsked) return;
    asked.current = planAsked;
    // out of a room the home is entered there already
    const to = planAsked.at === 'desk' ? DESK : 0;
    if (tour === HALL && at.current !== to) goTo(to);
  }, [planAsked, tour, goTo]);
  const atPlan = tour === HALL && near === 0;
  useEffect(() => onAtPlan?.(atPlan), [atPlan, onAtPlan]);
  const atDesk = tour === HALL && near === DESK;
  // stepping back shows the whole of a room again, then the desk, and then the front of the building; left and right turn the head
  useEffect(() => {
    if (away) return undefined;
    const onKey = (e) => {
      if (!outside && (e.key === 'ArrowLeft' || e.key === 'ArrowRight') && !e.defaultPrevented && !e.altKey && !e.metaKey && !e.ctrlKey && !e.target.closest?.('input, textarea, [role="slider"], [contenteditable]')) {
        engineRef.current?.nudge(e.key === 'ArrowLeft' ? -1 : 1);
        setLooked(true);
        return;
      }
      const page = { PageDown: 1, PageUp: -1, ' ': e.shiftKey ? -1 : 1 }[e.key];
      if (page && !still && !leaving && isHere() && !e.defaultPrevented && !e.altKey && !e.metaKey && !e.ctrlKey && !e.target.closest?.('button, a, input, textarea, select, [role], [contenteditable]')) {
        // a page further is the next place
        e.preventDefault();
        if (outside) {
          if (page > 0 && !e.repeat) (entering ? through : goIn)();
          return;
        }
        const to = page > 0 ? Math.floor(at.current + 0.004) + 1 : Math.ceil(at.current - 0.004) - 1;
        if (to >= 0 && to <= tour.last) goTo(to);
        return;
      }
      if (e.key !== 'Escape' || leaving || e.defaultPrevented) return;
      if (outside) {
        if (entering) through();
        return;
      }
      if (e.target.matches?.('input:not([type="range"]), textarea')) e.target.blur();
      else if (tour !== HALL && near > 1) goTo(1);
      else if (atDesk) goTo(0);
      else toDesk();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  /** The keyboard moves on to something at another stop: walk there first. */
  const follow = (i) => (e) => {
    if (leaving || i === Math.round(at.current) || !e.target.matches(':focus-visible')) return;
    goTo(i, i < at.current ? tour.stops[i].turns - 1 : 0, { jump: true });
  };

  // what is in the picture leads on as its label does, and a drag looks around
  const [over, setOver] = useState(null); // the stop of the thing that is pointed at
  const hand = useRef(null); // the finger or mouse button that is down: where it went down, and whether it drags
  const offHand = (e) => leaving || e.target.closest('button, a, input, textarea, .ld-surf, .ld-panel, .ld-sheet, .ld-quality');
  const placeOn = (e) => {
    const r = stageRef.current.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top, r.width, r.height];
  };
  const pointedAt = (e) => {
    if (outside || here == null || offHand(e)) return null;
    const thing = engineRef.current?.thingAt(...placeOn(e));
    return thing?.door || (thing && (tour === HALL || here === 1)) ? thing : null;
  };
  const onDown = (e) => {
    if (outside || e.button || !e.isPrimary || offHand(e)) return;
    hand.current = { id: e.pointerId, x: e.clientX, y: e.clientY, drags: false };
  };
  const onMove = (e) => {
    const h = hand.current;
    if (h && e.pointerId === h.id) {
      const [dx, dy] = [e.clientX - h.x, e.clientY - h.y];
      // a finger that goes up or down scrolls, and only one that goes sideways looks around
      if (!h.drags && Math.hypot(dx, dy) > DRAG && (e.pointerType === 'mouse' || Math.abs(dx) > Math.abs(dy))) {
        h.drags = true;
        stageRef.current.setPointerCapture(h.id);
        stageRef.current.classList.add('is-looking');
        engineRef.current?.grab();
        setLooked(true);
      }
      if (h.drags) engineRef.current?.turnBy(dx, e.pointerType === 'mouse' ? dy : 0);
      return;
    }
    if (e.pointerType !== 'mouse') return;
    const [x, y, w, tall] = placeOn(e);
    engineRef.current?.leanTo((x / w) * 2 - 1, (y / tall) * 2 - 1);
    const thing = pointedAt(e);
    stageRef.current.style.cursor = thing || (outside && !entering && !offHand(e)) ? 'pointer' : '';
    setOver(thing?.stop ?? null);
  };
  const dragged = useRef(0);
  const onUp = (e) => {
    const h = hand.current;
    if (!h || e.pointerId !== h.id) return;
    hand.current = null;
    if (!h.drags) return;
    dragged.current = performance.now();
    stageRef.current.classList.remove('is-looking');
    engineRef.current?.letGo();
  };
  const onClick = (e) => {
    if (performance.now() - dragged.current < 60) return; // the end of a look around is no press
    if (outside) {
      if (!entering && !offHand(e)) goIn();
      return;
    }
    const thing = pointedAt(e);
    if (thing?.door) onDoor?.(thing.door, { ...room, at: here });
    else if (thing) goTo(thing.stop);
  };

  // ---------------------------------------------------------------- out into the dark, and into a project
  useEffect(() => () => clearTimeout(leaveTimer.current), []);
  const leave = useCallback(
    (how, then) => {
      halt();
      if (still) {
        then();
        return;
      }
      setLeaving(how);
      clearTimeout(leaveTimer.current);
      leaveTimer.current = setTimeout(then, how === 'in' ? ENTER_MS : LEAVE_MS);
    },
    [halt, still]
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
  const point = useCallback((id) => engineRef.current?.point(id), []);
  const room = { stop, telling, goTo, goIn, through, entering: Boolean(entering), goesIn, onStopped: setStopped, toDesk, leave, warm, still, over, label, surface, point, onBoard: !low && !failed && FITS_ON(shape), at: here };
  const spot = place?.spots[stand.stop];
  const into = spot && { '--ld-into': `${Math.round((spot.left + Math.min(spot.right, place.w)) / 2)}px ${Math.round(spot.floor * 0.56)}px` };
  const kind = here == null ? 'none' : tour.stops[here].kind;

  return (
    <section
      className={`ld-walk is-${shape} is-in-${tour.key}${pictures ? ' is-pictures' : ''}${front === 'in' ? '' : ' is-covered'}${low ? ' is-low' : ''}${ready ? ' is-live' : ''}${moved && !ready && !failed ? ` is-waiting is-${moved}` : ''}${leaving ? ` is-leaving is-${leaving}` : ''}${leaving === 'out' && startsInStudio() ? ' is-studio' : ''}${failed ? ' is-failed' : ''}`}
      ref={rootRef}
      style={{ '--ld-length': tour.length }}
      aria-labelledby="ld-name"
    >
      <div className="ld-room" ref={stageRef} style={into} tabIndex={-1} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp} onClick={onClick}>
        <canvas className="ld-room-film" key={quality} ref={canvasRef} role="img" aria-label={alt} />
        {tour === HALL && !(away && entering) && (
          <EntryFilm
            at={front}
            waits={stopped}
            deep={front !== 'front' && goesIn}
            theme={theme}
            still={tour.still}
            onSet={() => setGoesIn(false)}
            onRolling={() => setMayBuild(true)}
            onIn={() => setGoesIn(true)}
            onAwake={() => {
              engineRef.current?.walkTo(DESK, true);
              engineRef.current?.rest(false);
            }}
            onEnd={(how) => {
              if (how === 'late') setFilms(false); // the line is too slow for it
              if (how === 'played' || entering === 'asked') through();
              else {
                // it would not begin by itself: the front stands still, with the way in
                setEntering(null);
                setMayBuild(true);
              }
            }}
          />
        )}
        <div className={`ld-room-shade is-at-${kind}`} style={here == null ? undefined : stop(tour.stops[here].id).style} aria-hidden="true" />

        {/* the name is in the top bar, so the page's heading is for screen readers only */}
        <h1 className="ld-sr" id="ld-name">
          {heading}
        </h1>

        <div className="ld-stops" key={tour.key} {...(leaving ? { inert: '' } : {})}>
          <PlanButton className={`ld-back is-at-${tour.stops[near].kind}${atPlan || atDesk ? ' is-gone' : ''}`} name={['안내 데스크', 'Information desk']} room={tour === HALL ? tour.stops[near].id : tour.key} {...(atPlan || atDesk ? { inert: '' } : {})} onClick={toDesk} />
          {/* on a phone the sentence in the sky needs its place */}
          {(atPlan ? shape === 'wide' && !entering : true) && <QualityButton level={quality} drawn={drawn} onPick={pickQuality} />}
          {children(room)}
          {!looked && ready && !pictures && (kind === 'desk' || kind === 'living' || kind === 'door') && <p className="ld-hint">{t('스크롤하면 걷고, 옆으로 끌면 둘러봅니다', 'Scroll to walk, drag to look around')}</p>}
        </div>

        <div className="ld-veil" aria-hidden="true" />
        {moved && !ready && !failed && (
          <p className="ld-wait" role="status">
            {t('방을 불러오는 중', 'Loading the room')}
          </p>
        )}
        {failed && (
          <p className="ld-wait is-failed" role="status">
            {t('3D 건물을 열지 못했습니다. 글과 안내는 그대로 쓸 수 있습니다.', 'The 3D building did not open. Everything there is to read works all the same.')}
            <button type="button" onClick={retry}>
              {t('다시 시도', 'Try again')}
            </button>
          </p>
        )}
      </div>
    </section>
  );
}
