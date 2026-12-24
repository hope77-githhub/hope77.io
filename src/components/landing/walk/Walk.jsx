import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useLayoutEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useLanguage } from '../../../context/LanguageContext';
import { useTheme, useThemeGate } from '../../../context/ThemeContext';
import { PROFILE } from '../../../data/profileData';
import { warmPitStop } from '../../world/pitFilms';
import { createWalk, shapeOf } from './walkEngine';
import { LAST, LENGTH, STOPS, indexOf, placeAt, screensTo } from './stops';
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
/** The room's way into the dark (matches .ld-veil). */
const LEAVE_MS = 260;
/** What the visitor can press in the first picture, and where it leads. */
const LEADS_TO = { low: 'telemetry', high: 'telemetry', order: 'telemetry', board: 'board', voice: 'voice', laptop: 'laptop' };

/**
 * The home page's walk: one room beside the garage, at night in the black version of the site and by day in
 * the white one. Scrolling walks the camera from thing to
 * thing, and each of them works: the monitors show a lap, the tactics board's magnets move, the laptop
 * counts and finds skills. The last stop is the glass in front of the garage, where the
 * visitor calls car #77 in for its pit stop, which leads inside.
 *
 * The room is a film of rendered pictures (see walkEngine). What is on its screens and on the board is
 * live, and stays where it hangs while the camera moves.
 */
const Walk = forwardRef(function Walk({ canEnterGarage, onEnterGarage, onCallCar, onOpenProject, onOpenRecord, startAt = 0, onStop }, ref) {
  const { t, lang } = useLanguage();
  const { theme } = useTheme();
  const day = theme === 'light';
  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const engineRef = useRef(null);
  const hung = useRef(new Map());
  const still = useMemo(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches, []);
  const [here, setHere] = useState(startAt); // the stop the words belong to, or null on the way between two
  const [near, setNear] = useState(startAt); // the closest stop, for the menu
  const [ready, setReady] = useState(false);
  const [layout, setLayout] = useState(null); // where each stop's words may stand
  const [leaving, setLeaving] = useState(false); // on the way to the pit lane
  const at = useRef(startAt);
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
  const screen = () => stageRef.current.clientHeight;
  const read = useCallback(
    (jump = false) => {
      if (!rootRef.current) return;
      const top = -rootRef.current.getBoundingClientRect().top;
      const place = placeAt(Math.max(0, top) / screen());
      at.current = place;
      engineRef.current?.walkTo(place, jump === true);
      const i = Math.round(place);
      setNear(top > LENGTH * screen() + screen() * 0.4 ? LAST + 1 : i);
      setHere(Math.abs(place - i) < 0.27 ? i : null);
    },
    []
  );
  useEffect(() => {
    read(true); // a reloaded page may already stand further down
    const onScroll = () => read();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [read]);
  useEffect(() => {
    if (here != null) onStop?.(here);
  }, [here, onStop]);

  // where the menu is wider than the window, the stop the visitor is at stays in sight
  const stepsRef = useRef(null);
  useEffect(() => {
    const nav = stepsRef.current;
    const on = nav.children[near];
    if (!on || nav.scrollWidth <= nav.clientWidth) return;
    nav.scrollTo({ left: on.offsetLeft + on.offsetWidth / 2 - nav.clientWidth / 2, behavior: still ? 'instant' : 'smooth' });
  }, [near, lang, still]);

  const travel = useRef(null); // the walking that nobody's hand does: towards a stop, on its own
  const halt = useCallback(() => {
    // let go of as well: a killed tween still calls itself active until its time is up
    travel.current?.kill();
    travel.current = null;
  }, []);
  const goTo = useCallback(
    (i, jump = false, speed = 0) => {
      halt();
      const top = window.scrollY + rootRef.current.getBoundingClientRect().top;
      const y = i > LAST ? top + LENGTH * screen() + screen() : top + screensTo(i) * screen();
      if (jump || still) {
        window.scrollTo({ top: y, behavior: 'instant' });
        read(true);
        return;
      }
      const from = { y: window.scrollY };
      const far = Math.abs(y - from.y);
      travel.current = gsap.to(from, {
        y,
        // carrying on from a scroll, it leaves about as fast as that was, and only slows down
        ...(speed ? { duration: gsap.utils.clamp(0.7, 1.7, (3 * far) / speed), ease: 'power2.out' } : { duration: gsap.utils.clamp(0.7, 2.4, 0.55 + (far / screen()) * 0.36), ease: 'power2.inOut' }),
        onUpdate: () => window.scrollTo({ top: from.y, behavior: 'instant' })
      });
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
      if (held || travel.current?.isActive()) return;
      const i = Math.floor(at.current);
      const gone = at.current - i;
      if (gone < 0.004 || gone > 0.996) return;
      goTo(onward ? i + 1 : i, false, Math.max(speed, screen() * 0.8));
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
    if (startAt > 0) goTo(startAt, true);
    // once, when the page opens
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** The keyboard moves on to something at another stop: walk there first. */
  const follow = (i) => (e) => {
    if (leaving || i === Math.round(at.current) || !e.target.matches(':focus-visible')) return;
    goTo(i, true);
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

  // ---------------------------------------------------------------- out to the pit lane
  const leaveTimer = useRef(0);
  useEffect(() => () => clearTimeout(leaveTimer.current), []);
  /** The room goes dark, and the pit lane comes up out of that (see world/PitCall). */
  const callCar = useCallback(() => {
    warmPitStop();
    halt();
    setLeaving(true);
    clearTimeout(leaveTimer.current);
    leaveTimer.current = setTimeout(onCallCar, LEAVE_MS);
  }, [halt, onCallCar]);

  useImperativeHandle(ref, () => ({ goTo }), [goTo]);

  // ---------------------------------------------------------------- what is on the stage
  const shape = layout?.shape || shapeOf(window.innerWidth, window.innerHeight);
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

  return (
    <section className={`ld-walk is-${shape}${ready ? ' is-live' : ''}${leaving ? ' is-leaving' : ''}`} ref={rootRef} style={{ '--ld-length': LENGTH }} aria-labelledby="ld-name">
      <div className="ld-room" ref={stageRef} onPointerMove={onMove} onClick={onClick}>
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
          <HeroStop {...stop('hero')} pins={layout?.pins} width={layout?.w} onGo={(id) => goTo(indexOf(id))} />
          <TelemetryStop {...stop('telemetry')} surface={surface} still={still} onOpenProject={onOpenProject} />
          <BoardStop {...stop('board')} surface={surface} still={still} onOpenProject={onOpenProject} />
          <VoiceStop {...stop('voice')} surface={surface} onOpenProject={onOpenProject} />
          <LaptopStop {...stop('laptop')} surface={surface} onOpenProject={onOpenProject} />
          <WindowStop {...stop('window')} canEnterGarage={canEnterGarage} still={still} onWarm={warmPitStop} onCallCar={callCar} onEnter={onEnterGarage} onRecord={onOpenRecord} />

          <nav className="ld-steps" ref={stepsRef} aria-label={t('분석실 안에서 이동', 'Move around the room')}>
            {STOPS.map((s, i) => (
              <button key={s.id} type="button" className={near === i ? 'is-on' : ''} aria-current={near === i ? 'step' : undefined} onClick={() => goTo(i)}>
                {t(s.ko, s.en)}
              </button>
            ))}
            <button type="button" onClick={() => goTo(LAST + 1)}>
              {t('연락', 'Contact')}
            </button>
          </nav>
        </div>

        <div className="ld-veil" aria-hidden="true" />
      </div>
    </section>
  );
});

export default Walk;
