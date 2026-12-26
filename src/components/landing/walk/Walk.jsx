import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useLayoutEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useLanguage } from '../../../context/LanguageContext';
import { useTheme, useThemeGate } from '../../../context/ThemeContext';
import { PROFILE } from '../../../data/profileData';
import { warmPitStop } from '../../world/pitFilms';
import { LOW, createWalk, shapeOf } from './walkEngine';
import { LAST, LENGTH, STEPS, STOPS, indexOf, screensTo, standAt, turnOf } from './stops';
import { show } from './showTexts';
import HeroStop from './HeroStop';
import TelemetryStop from './TelemetryStop';
import BoardStop from './BoardStop';
import VoiceStop from './VoiceStop';
import LaptopStop from './LaptopStop';
import WindowStop from './WindowStop';
import roomWide from '../../../assets/images/landing/room-wide.webp';
import roomTall from '../../../assets/images/landing/room-tall.webp';
import roomWideDay from '../../../assets/images/landing/room-wide-day.webp';
import roomTallDay from '../../../assets/images/landing/room-tall-day.webp';

const SCROLL_KEYS = new Set(['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ']);
/** The scrolling has to rest this long before the walk carries on by itself, and this long once a finger lets go. */
const REST_MS = 80;
const LIFT_MS = 34;
/** The room's way into the dark, and the way into a screen (they match .ld-veil and .is-entering). */
const LEAVE_MS = 260;
const ENTER_MS = 340;
/** What the visitor can press in the first picture, and where it leads. */
const LEADS_TO = { low: 'telemetry', high: 'telemetry', order: 'telemetry', board: 'board', voice: 'voice', laptop: 'laptop' };

/** The room's menu: the whole of it, every project by name, the garage, and the way to write. */
const MENU = [
  ...STOPS.flatMap((s, i) => (s.shows ? s.shows.map((id, k) => ({ key: id, stop: i, turn: k * STEPS.length, name: show(id).label })) : [{ key: s.id, stop: i, turn: 0, name: [s.ko, s.en] }])),
  { key: 'lead', stop: LAST + 1, turn: 0, name: ['연락', 'Contact'] }
];

/**
 * The home page's walk: one room beside the garage, at night in the black version of the site and by day in
 * the white one. There is one control for all of it, the scrolling. It walks the camera up to a thing, takes
 * the projects on that thing from what was in the way to how it was worked out to the result, and walks on;
 * going back shows the whole room again. The last stop is the glass in front of the garage, where the visitor calls car #77 in for its pit
 * stop, which leads inside. Opening a project goes on into the thing it is on.
 *
 * The room is a film of rendered pictures (see walkEngine). What is on its screens and on the board is
 * live, and stays where it hangs while the camera moves.
 *
 * `startAt` and `onPlace` are how far down the walk the visitor is, in screens.
 */
const Walk = forwardRef(function Walk({ canEnterGarage, onEnterGarage, onCallCar, onOpenProject, onOpenList, startAt = 0, onPlace }, ref) {
  const { t, lang } = useLanguage();
  const { theme } = useTheme();
  const day = theme === 'light';
  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const engineRef = useRef(null);
  const hung = useRef(new Map());
  const still = useMemo(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches, []);
  const [stand, setStand] = useState(() => standAt(startAt)); // the stop come to last, and the step it is at
  const at = useRef(stand.at);
  const [here, setHere] = useState(Math.round(stand.at)); // the stop the words belong to, or null on the way between two
  const [near, setNear] = useState(Math.round(stand.at)); // the closest stop, for the menu
  const [ready, setReady] = useState(false);
  const [layout, setLayout] = useState(null); // where each stop's words may stand
  const [leaving, setLeaving] = useState(null); // 'out' to the pit lane, or 'in' to a project
  const themeRef = useRef(theme);
  themeRef.current = theme;

  // ---------------------------------------------------------------- the room
  useEffect(() => {
    const engine = createWalk({
      stage: stageRef.current,
      canvas: canvasRef.current,
      theme: themeRef.current,
      still,
      onPlace: setLayout,
      onReady: () => setReady(true)
    });
    engineRef.current = engine;
    if (import.meta.env.DEV) window.__walk = engine;
    hung.current.forEach(({ el, how }, name) => engine.hang(name, el, how));
    engine.walkTo(at.current, true);
    return () => {
      engine.dispose();
      engineRef.current = null;
    };
  }, [still]);

  // the page changes its colours once the room can be seen in them, and then both change together
  useThemeGate((next) => engineRef.current?.prepare(next));
  useLayoutEffect(() => engineRef.current?.show(theme), [theme]);

  /** Puts an element on one of the room's surfaces: <div ref={surface('board', ...)} /> */
  const surface = useMemo(() => {
    const made = {};
    return (name, how) => {
      made[name] ??= (el) => {
        if (!el) hung.current.delete(name);
        else {
          hung.current.set(name, { el, how });
          engineRef.current?.hang(name, el, how);
        }
      };
      return made[name];
    };
  }, []);

  // ---------------------------------------------------------------- scrolling is walking
  const travel = useRef(null); // the walking that nobody's hand does: its tween, and the stop and step it is bound for
  const screen = () => stageRef.current.clientHeight;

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
      if (!rootRef.current) return;
      const down = -rootRef.current.getBoundingClientRect().top / screen();
      const s = standAt(down);
      at.current = s.at;
      onPlace?.(Math.max(0, down));
      engineRef.current?.walkTo(s.at, jump === true);
      fill(s.stop, s.part);
      const i = Math.round(s.at);
      // while it walks by itself, only the place it is bound for has anything to say
      const to = travel.current?.to;
      const now = to && to.stop <= LAST ? to : s;
      setStand((was) => (was.stop === now.stop && was.turn === now.turn ? was : { stop: now.stop, turn: now.turn }));
      setNear(to ? to.stop : down > LENGTH + 0.4 ? LAST + 1 : i);
      setHere(Math.abs(s.at - i) < 0.27 && (!to || to.stop === i) ? i : null);
    },
    [onPlace]
  );
  useEffect(() => {
    bars.current = STOPS.map((s) => ({ part: null, els: s.shows ? [...rootRef.current.querySelectorAll(`.ld-stop--${s.id} [data-bar]`)] : [] }));
    read(true); // a reloaded page may already stand further down
    const onScroll = () => read();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [read]);

  /** The step stop i shows. Those the walk only passes on its own way stay as they were. */
  const shown = useRef([]);
  const turnAt = (i) => {
    const to = travel.current?.to;
    if (to && to.stop !== i && shown.current[i] != null) return shown.current[i];
    shown.current[i] = turnOf(stand, i);
    return shown.current[i];
  };
  const turnHere = near <= LAST ? turnAt(near) : 0;
  const menuAt = MENU.findLastIndex((m) => m.stop === near && m.turn <= turnHere);

  // where the menu is wider than the window, the place the visitor is at stays in sight
  const menuRef = useRef(null);
  useEffect(() => {
    const nav = menuRef.current;
    const on = nav.children[menuAt];
    if (!on || nav.scrollWidth <= nav.clientWidth) return;
    nav.scrollTo({ left: on.offsetLeft + on.offsetWidth / 2 - nav.clientWidth / 2, behavior: still ? 'instant' : 'smooth' });
  }, [menuAt, lang, still]);

  const halt = useCallback(() => {
    // let go of as well: a killed tween still calls itself active until its time is up
    travel.current?.tween.kill();
    travel.current = null;
  }, []);
  /** Walks to a stop, and there to one of its steps. */
  const goTo = useCallback(
    (stop, turn = 0, { jump = false, speed = 0 } = {}) => {
      halt();
      const top = window.scrollY + rootRef.current.getBoundingClientRect().top;
      const y = stop > LAST ? top + (LENGTH + 1) * screen() : top + screensTo(stop, turn) * screen();
      if (jump || still) {
        window.scrollTo({ top: y, behavior: 'instant' });
        read(true);
        return;
      }
      const from = { y: window.scrollY };
      const far = Math.abs(y - from.y);
      const pace = speed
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
  // a hand on the wheel, the glass or the keys takes over at once
  useEffect(() => {
    const key = (e) => SCROLL_KEYS.has(e.key) && halt();
    window.addEventListener('wheel', halt, { passive: true });
    window.addEventListener('touchstart', halt, { passive: true });
    window.addEventListener('keydown', key);
    return () => {
      halt();
      window.removeEventListener('wheel', halt);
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
      const gone = at.current - i;
      if (gone < 0.004 || gone > 0.996) return;
      const how = { speed: Math.max(speed, screen() * 0.8) };
      if (onward) goTo(i + 1, 0, how);
      else goTo(i, STOPS[i].turns - 1, how);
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

  // coming back from a project: straight to the place it was opened from
  useLayoutEffect(() => {
    if (!startAt) return;
    window.scrollTo({ top: window.scrollY + rootRef.current.getBoundingClientRect().top + startAt * screen(), behavior: 'instant' });
    read(true);
    // once, when the page opens
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // stepping back shows the whole room
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape' || leaving || e.defaultPrevented || near === 0 || near > LAST) return;
      if (e.target.matches?.('input:not([type="range"]), textarea')) e.target.blur();
      else goTo(0);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goTo, leaving, near]);

  /** The keyboard moves on to something at another stop: walk there first. */
  const follow = (i) => (e) => {
    if (leaving || i === Math.round(at.current) || !e.target.matches(':focus-visible')) return;
    goTo(i, i < at.current ? STOPS[i].turns - 1 : 0, { jump: true });
  };

  // in the first picture the things themselves lead on, as well as their labels
  const pointedAt = (e) => {
    if (here !== 0 || leaving || e.target.closest('button, a, input')) return null;
    const r = stageRef.current.getBoundingClientRect();
    return LEADS_TO[engineRef.current?.surfaceAt(e.clientX - r.left, e.clientY - r.top)] || null;
  };
  const onMove = (e) => {
    if (e.pointerType === 'mouse') stageRef.current.style.cursor = pointedAt(e) ? 'pointer' : '';
  };
  const onClick = (e) => {
    const to = pointedAt(e);
    if (to) goTo(indexOf(to));
  };

  // ---------------------------------------------------------------- out to the pit lane, and into a project
  const leaveTimer = useRef(0);
  useEffect(() => () => clearTimeout(leaveTimer.current), []);
  const leave = useCallback(
    (how, then, ms) => {
      halt();
      if (still) {
        then();
        return;
      }
      setLeaving(how);
      clearTimeout(leaveTimer.current);
      leaveTimer.current = setTimeout(then, ms);
    },
    [halt, still]
  );
  /** The room goes dark, and the pit lane comes up out of that (see world/PitCall). */
  const callCar = useCallback(() => {
    warmPitStop();
    leave('out', onCallCar, LEAVE_MS);
  }, [leave, onCallCar]);
  /** Going closer still: the thing comes up to the visitor, and its project opens. */
  const open = useCallback((project) => leave('in', () => onOpenProject(project), ENTER_MS), [leave, onOpenProject]);

  useImperativeHandle(ref, () => ({ goTo }), [goTo]);

  // ---------------------------------------------------------------- what is on the stage
  const shape = layout?.shape || shapeOf(window.innerWidth, window.innerHeight);
  const low = shape === 'wide' && (layout?.h || window.innerHeight) <= LOW;
  /** What every stop gets: whether the visitor is there, and the room its words have. */
  const stop = (id) => {
    const i = indexOf(id);
    const spot = layout?.spots[i];
    return {
      here: here === i,
      near: Math.abs(near - i) <= 1,
      onFocus: follow(i),
      style: spot ? { '--ld-left': `${Math.round(spot.left)}px`, '--ld-right': `${Math.round(spot.right)}px`, '--ld-floor': `${Math.round(spot.floor)}px` } : undefined
    };
  };
  const project = (id) => {
    const i = indexOf(id);
    return { ...stop(id), surface, still, turn: turnAt(i), onTurn: (turn) => goTo(i, turn), onOpen: open };
  };
  const spot = layout?.spots[stand.stop];
  const into = spot && { '--ld-into': `${Math.round((spot.left + Math.min(spot.right, layout.w)) / 2)}px ${Math.round(spot.floor * 0.56)}px` };

  return (
    <section className={`ld-walk is-${shape}${low ? ' is-low' : ''}${ready ? ' is-live' : ''}${leaving ? ` is-leaving is-${leaving}` : ''}`} ref={rootRef} style={{ '--ld-length': LENGTH }} aria-labelledby="ld-name">
      <div className="ld-room" ref={stageRef} style={into} onPointerMove={onMove} onClick={onClick}>
        <picture>
          <source media="(max-aspect-ratio: 13/10)" srcSet={day ? roomTallDay : roomTall} width="900" height="1500" />
          <img
            className="ld-room-still"
            src={day ? roomWideDay : roomWide}
            width="1920"
            height="893"
            alt={`${day ? t('낮의 분석실. ', 'By day. ') : t('밤의 분석실. ', 'By night. ')}${t(
              '왼쪽 벽에 전술 보드, 가운데 책상에 모니터 세 대, 오른쪽에 노트북과 음성 분석 자리가 있고, 유리창 너머로 레이스카 #77이 선 개러지가 보입니다.',
              'An analysis room: a tactics board on the left wall, three monitors on the desk, a laptop and a voice desk on the right, and through the glass a garage with race car #77.'
            )}`}
            fetchpriority="high"
          />
        </picture>
        <canvas className="ld-room-film" ref={canvasRef} aria-hidden="true" />
        <div className={`ld-room-shade is-at-${here == null ? 'none' : STOPS[here].id}`} style={here == null ? undefined : stop(STOPS[here].id).style} aria-hidden="true" />

        {/* the name is in the top bar, so the page's heading is for screen readers only */}
        <h1 className="ld-sr" id="ld-name">
          {t(PROFILE.nameKo, PROFILE.nameEn)}
        </h1>

        <div className="ld-stops" {...(leaving ? { inert: '' } : {})}>
          <HeroStop {...stop('hero')} pins={layout?.pins} width={layout?.w} onGo={goTo} />
          <TelemetryStop {...project('telemetry')} />
          <BoardStop {...project('board')} ahead={near < indexOf('board')} />
          <VoiceStop {...project('voice')} />
          <LaptopStop {...project('laptop')} />
          <WindowStop {...stop('window')} canEnterGarage={canEnterGarage} still={still} onWarm={warmPitStop} onCallCar={callCar} onEnter={onEnterGarage} onOpenList={onOpenList} />

          <nav className="ld-menu" ref={menuRef} aria-label={t('분석실 안에서 이동', 'Move around the room')}>
            {MENU.map((m, i) => (
              <button key={m.key} type="button" className={menuAt === i ? 'is-on' : ''} aria-current={menuAt === i ? 'location' : undefined} onClick={() => goTo(m.stop, m.turn)}>
                {t(...m.name)}
              </button>
            ))}
          </nav>
        </div>

        <div className="ld-veil" aria-hidden="true" />
      </div>
    </section>
  );
});

export default Walk;
