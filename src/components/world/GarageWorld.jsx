import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { CERTIFICATIONS } from '../../data/profileData';
import { HISTORY_DATA } from '../../data/historyData';
import { PROJECT_CARDS } from '../../data/projects';
import PitStop from './PitStop';

const PROJECT_IDS = new Set(PROJECT_CARDS.map((p) => p.id));
const CAREER = HISTORY_DATA.career.map(({ orgKo, orgEn, period }) => ({ orgKo, orgEn, period }));
// how long the frame rate is watched, and where a dismissed suggestion is remembered for the visit
const SLOW_SAMPLE_MS = 4000;
const SLOW_KEY = 'hope77.slowHint';

/** The set places to look from. The last one is the wall of project screens. */
const VIEWS = [
  { id: 'pitlane', ko: '피트레인', en: 'Pit lane' },
  { id: 'inside', ko: '개러지 안', en: 'Inside' },
  { id: 'top', ko: '위에서', en: 'Above' },
  { id: 'projects', ko: '프로젝트 화면', en: 'Project screens' }
];

/**
 * True when the browser can draw the 3D garage (checked once, before the 3D page is chosen): with WebGPU,
 * or else WebGL 2, which the renderer falls back to.
 */
export function canUseWebGL() {
  try {
    const c = document.createElement('canvas');
    return Boolean(navigator.gpu || (window.WebGL2RenderingContext && c.getContext('webgl2')));
  } catch {
    return false;
  }
}

/**
 * The garage behind the glass at the end of the hall, in 3D: car #77, and the wall of screens where every project
 * plays. It works as the room does: step back for the whole of it, come close to one thing, and go into a
 * screen to open its project. The car fires up when it is pressed.
 */
export default function GarageWorld({ onOpenProject, onOpenList, onBackHome, focusProjectId, callCar = false }) {
  const { t, lang } = useLanguage();
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  themeRef.current = theme;
  const hostRef = useRef(null);
  const rootRef = useRef(null);
  const topRef = useRef(null);
  const engineRef = useRef(null);
  const labelEls = useRef(new Map());
  const labelRefCache = useRef({});

  // back from a project's page: the garage opens on the wall of screens
  const returning = Boolean(focusProjectId && PROJECT_IDS.has(focusProjectId));
  const [status, setStatus] = useState('loading');
  // the pit stop in front of the garage while it is built, and whether the garage draws behind it yet
  const [pitStop, setPitStop] = useState(true);
  const [drawing, setDrawing] = useState(false);
  // settled once the pit stop is moving on the screen: only then is the garage built
  const rolling = useRef(null);
  if (!rolling.current) {
    let settle;
    const wait = new Promise((done) => {
      settle = done;
    });
    rolling.current = { wait, settle };
  }
  const [hoverId, setHoverId] = useState(null);
  const [view, setView] = useState(returning ? 'projects' : 'pitlane'); // null once the reader has turned the camera
  const [diving, setDiving] = useState(false); // the camera is on its way into a screen
  // the computer draws the garage too slowly: suggest the list (once a visit)
  const [slow, setSlow] = useState(false);
  const touch = useMemo(() => window.matchMedia('(pointer: coarse)').matches, []);
  const reducedMotion = useMemo(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches, []);
  const atWall = view === 'projects';

  // The world fills the window and does not scroll
  useEffect(() => {
    document.documentElement.classList.add('is-world');
    return () => document.documentElement.classList.remove('is-world');
  }, []);

  // ---------------------------------------------------------------- moving around
  const look = useCallback((next) => {
    if (next === 'projects') engineRef.current?.focus('projects');
    else engineRef.current?.setView(next);
    setHoverId(null);
    setView(next);
  }, []);

  /** The camera flies into the project's screen; when the screen fills the window, the project's page opens. */
  const activate = useCallback(
    (id) => {
      const engine = engineRef.current;
      if (!engine || diving) return;
      if (id === 'car') engine.fireUp();
      else if (id === 'projects') look('projects');
      else if (PROJECT_IDS.has(id)) {
        setDiving(true);
        engine.enterScreen(id, { onArrive: () => onOpenProject(id) });
      }
    },
    [diving, look, onOpenProject]
  );

  // The engine is created once; it calls back through this ref so it always sees fresh state
  const activateRef = useRef(activate);
  activateRef.current = activate;

  // ---------------------------------------------------------------- engine
  useEffect(() => {
    let disposed = false;
    let engine = null;
    Promise.all([import('./garageEngine'), rolling.current.wait])
      .then(([{ createGarageEngine }]) => {
        if (disposed || !hostRef.current) return null;
        // the renderer starts up and the shaders are built before the garage is shown
        return createGarageEngine({
          container: hostRef.current,
          projects: PROJECT_CARDS,
          career: CAREER,
          certs: CERTIFICATIONS,
          reducedMotion,
          lang,
          theme: themeRef.current,
          callbacks: {
            onHover: setHoverId,
            onSelect: (id) => activateRef.current(id),
            // a drag leaves the set views
            onViewChange: setView
          }
        });
      })
      .then((made) => {
        if (!made) return;
        engine = made;
        if (disposed) {
          engine.dispose();
          return;
        }
        engineRef.current = engine;
        engine.setTheme(themeRef.current); // it may have been changed while the garage was being built
        if (import.meta.env.DEV) window.__garage = engine;
        labelEls.current.forEach((el, id) => engine.bindLabel(id, el));
        if (returning) engine.focus('projects', { instant: true });
        setStatus('ready');
      })
      .catch((err) => {
        console.error(err);
        if (!disposed) setStatus('error');
      });
    return () => {
      disposed = true;
      engine?.dispose();
      engineRef.current = null;
    };
    // created once per visit to the page
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    engineRef.current?.setPaused(!drawing);
  }, [drawing, status]);

  // A few seconds after the garage is up, count how fast the browser can draw it. If most frames are slow,
  // the list is offered. Hidden tabs draw nothing, so the count stops when the tab is hidden.
  useEffect(() => {
    if (status !== 'ready' || pitStop || slow) return undefined;
    try {
      if (window.sessionStorage.getItem(SLOW_KEY)) return undefined;
    } catch {
      // no storage: ask at most once while the page is open
    }
    let raf = 0;
    let prev = 0;
    let started = 0;
    const gaps = [];
    const stopCount = () => cancelAnimationFrame(raf);
    const onHide = () => {
      if (document.visibilityState !== 'visible') stopCount();
    };
    const count = (now) => {
      if (prev) gaps.push(now - prev);
      prev = now;
      if (now - started < SLOW_SAMPLE_MS) {
        raf = requestAnimationFrame(count);
        return;
      }
      gaps.sort((a, b) => a - b);
      const median = gaps[gaps.length >> 1] || 0;
      const janky = gaps.filter((g) => g > 50).length / Math.max(1, gaps.length);
      if (median > 40 || janky > 0.25) setSlow(true);
    };
    const wait = setTimeout(() => {
      if (document.visibilityState !== 'visible') return;
      started = performance.now();
      raf = requestAnimationFrame(count);
    }, 2500);
    document.addEventListener('visibilitychange', onHide);
    return () => {
      clearTimeout(wait);
      stopCount();
      document.removeEventListener('visibilitychange', onHide);
    };
  }, [status, pitStop, slow]);

  const dismissSlow = () => {
    setSlow(false);
    try {
      window.sessionStorage.setItem(SLOW_KEY, '1');
    } catch {
      // nothing to remember it in
    }
  };

  useEffect(() => {
    engineRef.current?.setLanguage(lang);
  }, [lang, status]);
  // the garage by day in the white version of the site
  useEffect(() => {
    engineRef.current?.setTheme(theme);
  }, [theme]);

  useEffect(() => {
    engineRef.current?.setHighlight({ hover: hoverId });
  }, [hoverId, status]);

  // the labels in the room keep out from behind the top bar and the buttons under it
  useEffect(() => {
    const root = rootRef.current;
    const top = topRef.current;
    if (!root || !top) return undefined;
    const bars = [document.querySelector('.ui-topbar'), ...top.children].filter(Boolean);
    const update = () => {
      const o = root.getBoundingClientRect();
      engineRef.current?.setLabelBlocks(
        bars.map((el) => {
          const r = el.getBoundingClientRect();
          return { left: r.left - o.left, right: r.right - o.left, top: r.top - o.top, bottom: r.bottom - o.top };
        })
      );
    };
    update();
    const ro = new ResizeObserver(update);
    [root, ...bars].forEach((el) => ro.observe(el));
    return () => ro.disconnect();
  }, [status]);

  const labelRef = (id) => {
    if (!labelRefCache.current[id]) {
      labelRefCache.current[id] = (el) => {
        if (el) labelEls.current.set(id, el);
        else labelEls.current.delete(id);
        engineRef.current?.bindLabel(id, el);
      };
    }
    return labelRefCache.current[id];
  };

  // Escape steps back, as in the room: from the wall to the whole garage, from there to the room
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape' || pitStop || diving) return;
      if (view === 'pitlane') onBackHome();
      else look('pitlane');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  // ---------------------------------------------------------------- render
  const hoverProps = (id) => ({
    onMouseEnter: () => setHoverId(id),
    onMouseLeave: () => setHoverId(null),
    onFocus: () => setHoverId(id),
    onBlur: () => setHoverId(null)
  });
  const pin = (id, words) => (
    <div className={`cw-pin cw-pin--${id}`} ref={labelRef(id)}>
      <button type="button" className={`cw-tag${hoverId === id ? ' is-hover' : ''}`} onClick={() => activate(id)} {...hoverProps(id)}>
        {words}
      </button>
    </div>
  );

  return (
    <div ref={rootRef} className={`cw-root${status === 'ready' ? ' is-ready' : ''}${atWall ? ' is-wall' : ''}${diving ? ' is-diving' : ''}`}>
      <h1 className="cw-sr">{t('#77 개러지', 'Garage #77')}</h1>
      <div className="cw-canvas" ref={hostRef} aria-hidden="true" />
      <div className="cw-vignette" aria-hidden="true" />

      {/* The two things to press, named where they stand */}
      <div className="cw-labels" inert={atWall || diving ? '' : undefined}>
        {pin('car', t('#77 시동 걸기', 'Fire up #77'))}
        {pin('projects', t('프로젝트 화면', 'Project screens'))}
      </div>

      <div className="cw-top" ref={topRef} inert={diving ? '' : undefined}>
        <button type="button" className="cw-btn" onClick={onBackHome}>
          {t('복도로 돌아가기', 'Back to the hallway')}
        </button>
        <div className="cw-seg" role="group" aria-label={t('보는 자리', 'Where to look from')}>
          {VIEWS.map((v) => (
            <button key={v.id} type="button" className={view === v.id ? 'is-on' : ''} onClick={() => look(v.id)} aria-pressed={view === v.id}>
              {t(v.ko, v.en)}
            </button>
          ))}
        </div>
      </div>

      {atWall ? (
        <nav className="cw-names" aria-label={t('프로젝트', 'Projects')} inert={diving ? '' : undefined}>
          {PROJECT_CARDS.map((p) => (
            <button key={p.id} type="button" className={hoverId === p.id ? 'is-hover' : ''} onClick={() => activate(p.id)} {...hoverProps(p.id)}>
              {t(p.titleKo, p.titleEn)}
            </button>
          ))}
        </nav>
      ) : (
        <div className="cw-foot">
          <p>
            {touch
              ? t('한 손가락으로 돌리고, 두 손가락으로 다가갑니다.', 'One finger turns the view, two bring you closer.')
              : t('끌어서 돌리고, 휠로 다가갑니다.', 'Drag to turn the view, scroll to come closer.')}
          </p>
          <p>{t('Red Bull Racing 팬으로서 만든 비공식 작업이며, 팀과는 관계가 없습니다.', 'An unofficial fan tribute, not affiliated with Red Bull Racing.')}</p>
        </div>
      )}

      {status === 'error' && (
        <div className="cw-error" role="alert">
          <p>{t('이 브라우저에서는 개러지를 열 수 없습니다.', 'This browser could not open the garage.')}</p>
          <button type="button" className="cw-btn cw-btn--primary" onClick={onOpenList}>
            {t('프로젝트 목록 보기', 'See the project list')}
          </button>
        </div>
      )}
      {pitStop && status !== 'error' && (
        <PitStop
          ready={status === 'ready'}
          still={reducedMotion}
          direct={returning}
          call={callCar}
          onBack={onBackHome}
          onRolling={rolling.current.settle}
          onWarmUp={() => setDrawing(true)}
          onDone={() => setPitStop(false)}
          onOpenList={onOpenList}
        />
      )}

      {slow && !diving && (
        <div className="cw-slow" role="status">
          <p>{t('개러지가 끊겨 보이면 목록에서 같은 프로젝트를 볼 수 있습니다.', 'If the garage stutters, the list has the same projects.')}</p>
          <button type="button" className="cw-btn cw-btn--primary" onClick={onOpenList}>
            {t('목록 보기', 'See the list')}
          </button>
          <button type="button" className="cw-btn" onClick={dismissSlow}>
            {t('닫기', 'Close')}
          </button>
        </div>
      )}
    </div>
  );
}
