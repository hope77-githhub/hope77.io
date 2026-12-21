import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLanguage } from '../../context/LanguageContext';
import { PROFILE, CERTIFICATIONS } from '../../data/profileData';
import { HISTORY_DATA } from '../../data/historyData';
import { PROJECT_CARDS } from '../../data/projects';
import { STATIONS } from './garageData';
import WorldPanel, { PANEL_EXIT_MS } from './WorldPanel';
import ProjectDive, { DIVE_EXIT_MS, DIVE_FADE_MS } from './ProjectDive';
import { toneOf } from './projectScreens';
import stillWide from '../../assets/images/landing/garage-wide.webp';
import stillTall from '../../assets/images/landing/garage-tall.webp';

const PROJECT_IDS = new Set(PROJECT_CARDS.map((p) => p.id));
const PANEL_KINDS = new Set(['profile', 'career', 'certs', 'principles', 'paddock']);
// The sections bar names every place in the garage, so nothing has to be found by turning the camera.
// Same order as the 2D page: who I am, what I did, then the rest. The pit wall stand is left out: the
// top bar's Pit Wall button opens the same console on every page.
const SECTION_ORDER = ['profile', 'career', 'projects', 'certs', 'principles', 'paddock'];
const SECTIONS = SECTION_ORDER.map((id) => STATIONS.find((s) => s.id === id)).filter(Boolean);
const CAREER = (HISTORY_DATA.career || []).map(({ orgKo, orgEn, period }) => ({ orgKo, orgEn, period }));
// how long the clicked thing moves before its panel opens over it
const REACT_MS = 720;
// how long the way out of the tunnel takes (matches .cw-loading.is-open in world.css)
const TUNNEL_EXIT_MS = 760;
const pad2 = (n) => String(n).padStart(2, '0');
// how long the frame rate is watched, and where a dismissed suggestion is remembered for the visit
const SLOW_SAMPLE_MS = 4000;
const SLOW_KEY = 'hope77.slowHint';

const VIEWS = [
  { id: 'pitlane', icon: 'fas fa-road', ko: '피트레인', en: 'Pit lane', title: ['피트레인에서 본 개러지', 'The garage from the pit lane'] },
  { id: 'inside', icon: 'fas fa-warehouse', ko: '개러지 안', en: 'Inside', title: ['개러지 안쪽에서 본 모습', 'From the back of the garage'] },
  { id: 'top', icon: 'fas fa-binoculars', ko: '위에서', en: 'Above', title: ['위에서 내려다본 모습', 'Looking down from above'] }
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
 * The overview as one 3D room: the #77 team garage at Shanghai. The six screens on the back wall are the
 * projects, each playing a small animation of what it does: the Projects button takes the camera to the
 * wall, and a screen (or its row in the list) flies the camera into it, where the project opens. The
 * helmet, the run-plan board, the trophy cabinet, the radio headset, the sim rig and the pit wall stand
 * open the rest of the portfolio. Everything moves when it is clicked.
 */
export default function GarageWorld({ onOpenProject, onOpenList, onOpenPitWall, focusProjectId, paused = false }) {
  const { t, lang } = useLanguage();
  const hostRef = useRef(null);
  const rootRef = useRef(null);
  const topRef = useRef(null);
  const engineRef = useRef(null);
  const labelEls = useRef(new Map());
  const labelRefCache = useRef({});
  const hud = useRef({});

  // back from a project's page: the garage opens on the wall of screens
  const returning = Boolean(focusProjectId && PROJECT_IDS.has(focusProjectId));
  const [status, setStatus] = useState('loading');
  // the pit tunnel shown while the garage is built; once it is ready the view bursts out of its end
  const [tunnel, setTunnel] = useState(true);
  const [hoverId, setHoverId] = useState(null);
  const [station, setStation] = useState(null); // the thing that was clicked and is now showing itself
  // the projects: looking at the wall, flying into a screen, inside one
  const [projectsOpen, setProjectsOpen] = useState(returning);
  const [recentId, setRecentId] = useState(returning ? focusProjectId : null);
  const [diving, setDiving] = useState(null);
  const [diveId, setDiveId] = useState(null);
  const [diveLeaving, setDiveLeaving] = useState(false);
  const diveTimers = useRef([]);
  // the computer draws the garage too slowly: suggest the 2D view (once a visit)
  const [slow, setSlow] = useState(false);
  const [panel, setPanel] = useState(null);
  const [panelClosing, setPanelClosing] = useState(false);
  const [view, setView] = useState('pitlane');
  const touch = useMemo(() => typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches, []);
  const reducedMotion = useMemo(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    []
  );
  const closeTimer = useRef(null);
  const openTimer = useRef(null);

  // The world fills the window and does not scroll
  useEffect(() => {
    document.documentElement.classList.add('is-world');
    return () => document.documentElement.classList.remove('is-world');
  }, []);

  useEffect(() => {
    if (status !== 'ready') return undefined;
    const out = setTimeout(() => setTunnel(false), reducedMotion ? 0 : TUNNEL_EXIT_MS);
    return () => clearTimeout(out);
  }, [status, reducedMotion]);

  // ---------------------------------------------------------------- panels
  const openPanel = useCallback((kind) => {
    clearTimeout(closeTimer.current);
    setPanelClosing(false);
    setPanel(kind);
  }, []);

  /** Takes the panel away without moving the camera (something else is about to move it). */
  const hidePanel = useCallback(() => {
    clearTimeout(closeTimer.current);
    clearTimeout(openTimer.current);
    setPanelClosing(true);
    closeTimer.current = setTimeout(() => {
      setPanel(null);
      setPanelClosing(false);
    }, PANEL_EXIT_MS);
  }, []);

  const closePanel = useCallback(() => {
    hidePanel();
    setStation(null);
    engineRef.current?.focus(null);
  }, [hidePanel]);

  useEffect(
    () => () => {
      clearTimeout(closeTimer.current);
      clearTimeout(openTimer.current);
      diveTimers.current.forEach(clearTimeout);
    },
    []
  );

  // ---------------------------------------------------------------- projects
  /** The camera goes to the wall of screens, and the list of projects comes up under it. */
  const openProjects = useCallback(() => {
    clearTimeout(openTimer.current);
    if (panel) hidePanel();
    setStation(null);
    setProjectsOpen(true);
    engineRef.current?.focus('projects');
  }, [panel, hidePanel]);

  const closeProjects = useCallback(() => {
    setProjectsOpen(false);
    setHoverId(null);
    engineRef.current?.focus(null);
  }, []);

  /** The camera flies into the project's screen; when the screen fills the window, the project opens in it. */
  const diveInto = useCallback(
    (id) => {
      const engine = engineRef.current;
      if (!engine || !PROJECT_IDS.has(id) || diving || diveId) return;
      clearTimeout(openTimer.current);
      if (panel) hidePanel();
      setStation(null);
      setProjectsOpen(true);
      setRecentId(id);
      setHoverId(null);
      setDiving(id);
      engine.enterScreen(id, {
        onArrive: () => {
          setDiving(null);
          setDiveId(id);
        }
      });
    },
    [diving, diveId, panel, hidePanel]
  );

  /** Out of the screen: the picture grows back to the screen, the view fades into the garage, the camera pulls back. */
  const surface = useCallback(() => {
    if (!diveId || diveLeaving) return;
    setDiveLeaving(true);
    const wait = reducedMotion ? 0 : DIVE_EXIT_MS;
    diveTimers.current.push(setTimeout(() => engineRef.current?.leaveScreen(), wait));
    diveTimers.current.push(
      setTimeout(() => {
        setDiveId(null);
        setDiveLeaving(false);
      }, wait + (reducedMotion ? 0 : DIVE_FADE_MS))
    );
  }, [diveId, diveLeaving, reducedMotion]);

  /** The next or previous project, without leaving: the camera moves to that screen behind the view. */
  const diveStep = useCallback(
    (dir) => {
      if (!diveId || diveLeaving) return;
      const i = PROJECT_CARDS.findIndex((p) => p.id === diveId);
      const next = PROJECT_CARDS[(i + dir + PROJECT_CARDS.length) % PROJECT_CARDS.length];
      setDiveId(next.id);
      setRecentId(next.id);
      engineRef.current?.enterScreen(next.id, { instant: true });
    },
    [diveId, diveLeaving]
  );

  /** The thing moves first (the camera goes to it), then its panel opens. */
  const showStation = useCallback(
    (id, then) => {
      clearTimeout(openTimer.current);
      setProjectsOpen(false);
      setStation(id);
      engineRef.current?.focus(id);
      openTimer.current = setTimeout(then, reducedMotion ? 0 : REACT_MS);
    },
    [reducedMotion]
  );

  const activate = useCallback(
    (id) => {
      if (!id || diving || diveId) return;
      if (PROJECT_IDS.has(id)) {
        diveInto(id);
      } else if (id === 'projects') {
        openProjects();
      } else if (id === 'car') {
        engineRef.current?.fireUp();
      } else if (id === 'pitwall') {
        showStation('pitwall', () => onOpenPitWall?.());
      } else if (PANEL_KINDS.has(id)) {
        showStation(id, () => openPanel(id));
      }
    },
    [diving, diveId, diveInto, openProjects, showStation, onOpenPitWall, openPanel]
  );

  // The engine is created once; it calls back through this ref so it always sees fresh state
  const activateRef = useRef(activate);
  activateRef.current = activate;

  // ---------------------------------------------------------------- engine
  useEffect(() => {
    let disposed = false;
    let engine = null;
    import('./garageEngine')
      .then(({ createGarageEngine }) => {
        if (disposed || !hostRef.current) return null;
        // the renderer starts up and the shaders are built before the garage is shown
        return createGarageEngine({
          container: hostRef.current,
          projects: PROJECT_CARDS,
          career: CAREER,
          certs: CERTIFICATIONS,
          reducedMotion,
          intro: !focusProjectId,
          lang,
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
        if (import.meta.env.DEV) window.__garage = engine;
        labelEls.current.forEach((el, id) => engine.bindLabel(id, el));
        engine.bindHud(hud.current);
        if (returning) {
          engine.skipIntro();
          engine.focus('projects', { instant: true });
        }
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

  // while a project fills the window, the garage behind it does not need to be drawn
  const covered = Boolean(diveId) && !diveLeaving;
  useEffect(() => {
    engineRef.current?.setPaused(paused || covered);
  }, [paused, covered, status]);

  // A few seconds after the garage is up, count how fast the browser can draw it. If most frames are slow,
  // the 2D view is offered. Hidden tabs draw nothing, so the count stops when the tab is hidden.
  useEffect(() => {
    if (status !== 'ready' || paused || slow) return undefined;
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
  }, [status, paused, slow]);

  const dismissSlow = () => {
    setSlow(false);
    try {
      window.sessionStorage.setItem(SLOW_KEY, '1');
    } catch {
      // nothing to remember it in
    }
  };

  // nothing behind the project view can be reached with the keyboard while it is open
  useEffect(() => {
    if (rootRef.current) rootRef.current.inert = Boolean(diveId);
  }, [diveId]);

  useEffect(() => {
    // back from the Pit Wall console: the camera returns to the garage
    if (!paused && station === 'pitwall') {
      setStation(null);
      engineRef.current?.focus(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paused, status]);

  useEffect(() => {
    engineRef.current?.setLanguage(lang);
  }, [lang, status]);

  useEffect(() => {
    engineRef.current?.setHighlight({ hover: hoverId, selected: station });
  }, [hoverId, station, status]);

  // the panel covers the right of the window: the picture slides so the thing stays in view
  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      const open = panel && !panelClosing && w >= 1100;
      engineRef.current?.setInset(open ? Math.min(980, w - 24) + 12 : 0);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [panel, panelClosing, status]);

  // the labels in the room keep out from behind the top bar, the sections bar and the view switch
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
  const hudRef = (key) => (el) => {
    hud.current[key] = el;
  };

  const changeView = (next) => {
    if (next === view && !projectsOpen) return;
    setProjectsOpen(false);
    setStation(null);
    engineRef.current?.setView(next);
    setView(next);
  };

  // ---------------------------------------------------------------- keyboard
  useEffect(() => {
    const onKey = (e) => {
      if (paused) return;
      if (diveId) {
        if (e.key === 'Escape') surface();
        else if (e.key === 'ArrowRight') diveStep(1);
        else if (e.key === 'ArrowLeft') diveStep(-1);
        return;
      }
      if (diving || e.key !== 'Escape') return;
      if (panel) closePanel();
      else if (projectsOpen) closeProjects();
      else if (station) {
        clearTimeout(openTimer.current);
        setStation(null);
        engineRef.current?.focus(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  // ---------------------------------------------------------------- render helpers
  const title = (p) => (lang === 'en' ? p.titleEn : p.titleKo);
  const tag = (id, extra = '') => `cw-tag ${extra}${id === hoverId ? ' is-hover' : ''}${id === station ? ' is-active' : ''}`;
  const diveProject = diveId ? PROJECT_CARDS.find((p) => p.id === diveId) : null;
  const hoverProps = (id) => ({
    onMouseEnter: () => setHoverId(id),
    onMouseLeave: () => setHoverId(null),
    onFocus: () => setHoverId(id),
    onBlur: () => setHoverId(null)
  });

  return (
    <div
      ref={rootRef}
      className={`cw-root cw-garage${status === 'ready' ? ' is-ready' : ''}${station ? ' has-station' : ''}${panel && !panelClosing ? ' has-panel' : ''}${projectsOpen ? ' is-projects' : ''}${diving || diveId ? ' is-diving' : ''}`}
    >
      <div className="cw-canvas" ref={hostRef} aria-hidden="true" />
      <div className="cw-vignette" aria-hidden="true" />

      {/* Labels that follow the screens and the things in the garage */}
      <div className="cw-labels">
        {STATIONS.map((st) => (
          <div className="cw-pin" key={st.id} ref={labelRef(st.id)}>
            <button
              type="button"
              className={tag(st.id, 'cw-tag--station')}
              onClick={() => activate(st.id)}
              {...hoverProps(st.id)}
              aria-label={t(st.labelKo, st.labelEn)}
            >
              <span className="cw-tag-icon">
                <i className={st.icon} aria-hidden="true"></i>
              </span>
              <span className="cw-tag-text">
                <span className="cw-tag-code">{st.tag}</span>
                <span className="cw-tag-name">{t(st.labelKo, st.labelEn)}</span>
              </span>
            </button>
          </div>
        ))}

        <div className="cw-pin cw-pin--driver" ref={labelRef('car')}>
          <button
            type="button"
            className={tag('car', 'cw-tag--driver')}
            onClick={() => activate('car')}
            {...hoverProps('car')}
            aria-label={t('#77 시동 걸기', 'Fire up #77')}
          >
            #77
          </button>
        </div>
      </div>

      <div className="cw-top" ref={topRef}>
        {/* Every section by name: the same places the labels in the room point at */}
        <nav className="cw-glass cw-sections" aria-label={t('개러지 구역', 'Garage sections')}>
          {SECTIONS.map((s) => {
            const on = s.id === 'projects' ? projectsOpen : station === s.id;
            return (
              <button
                key={s.id}
                type="button"
                className={`cw-section${on ? ' is-on' : ''}${hoverId === s.id ? ' is-hover' : ''}`}
                onClick={() => (s.id === 'projects' && projectsOpen ? closeProjects() : activate(s.id))}
                aria-pressed={on}
                {...hoverProps(s.id)}
              >
                <i className={s.icon} aria-hidden="true"></i>
                <span>{t(s.labelKo, s.labelEn)}</span>
                {s.id === 'projects' && <b className="cw-section-count">{PROJECT_CARDS.length}</b>}
              </button>
            );
          })}
        </nav>

        {/* View controls */}
        <div className="cw-controls">
          <div className="cw-seg" role="group" aria-label={t('시점', 'View')}>
            {VIEWS.map((v) => (
              <button
                key={v.id}
                type="button"
                className={`cw-seg-btn${view === v.id ? ' is-on' : ''}`}
                onClick={() => changeView(v.id)}
                aria-pressed={view === v.id}
                aria-label={t(v.ko, v.en)}
                title={t(v.title[0], v.title[1])}
              >
                <i className={v.icon} aria-hidden="true"></i>
                <span>{t(v.ko, v.en)}</span>
              </button>
            ))}
          </div>
          {/* phones: the top bar has no room for the 2D / 3D switch, so it sits here */}
          <button
            type="button"
            className="cw-chip cw-2d-chip"
            onClick={onOpenList}
            aria-label={t('가벼운 2D 화면으로 보기', 'Switch to the light 2D view')}
            title={t('가벼운 2D 화면으로 보기', 'Switch to the light 2D view')}
          >
            <b className="cw-2d-mark" aria-hidden="true">
              2D
            </b>
          </button>
        </div>
      </div>

      <div className="cw-bottom">
        {projectsOpen ? (
          /* The projects: one row per screen on the wall */
          <nav className="cw-glass cw-dock" aria-label={t('프로젝트', 'Projects')}>
            <div className="cw-dock-head">
              <button type="button" className="cw-dock-back" onClick={closeProjects}>
                <i className="fas fa-arrow-left" aria-hidden="true"></i>
                {t('개러지로', 'Garage')}
              </button>
              <span className="cw-eyebrow">PROJECTS · {PROJECT_CARDS.length}</span>
              <span className="cw-dim cw-dock-tip">
                {touch
                  ? t('화면이나 아래 목록을 누르면 그 화면 안으로 들어갑니다', 'Tap a screen or a row to go into it')
                  : t('화면이나 아래 목록을 누르면 그 화면 안으로 들어갑니다', 'Click a screen or a row to go into it')}
              </span>
            </div>
            <ol className="cw-dock-list">
              {PROJECT_CARDS.map((p, i) => (
                <li key={p.id} style={{ '--i': i, '--tone': toneOf(p.id) }}>
                  <button
                    type="button"
                    className={`cw-dock-item${hoverId === p.id ? ' is-hover' : ''}${recentId === p.id ? ' is-recent' : ''}`}
                    onClick={() => diveInto(p.id)}
                    {...hoverProps(p.id)}
                  >
                    <span className="cw-dock-num">{pad2(p.rank)}</span>
                    <span className="cw-dock-text">
                      <span className="cw-dock-title">{title(p)}</span>
                      <span className="cw-dock-meta">
                        {t(p.statusKo, p.statusEn)} · {t(p.periodKo, p.periodEn)}
                      </span>
                    </span>
                    <i className="fas fa-arrow-right cw-dock-go" aria-hidden="true"></i>
                  </button>
                </li>
              ))}
            </ol>
          </nav>
        ) : (
          /* Driver card, set low like a broadcast caption so it covers floor, not the things in the room.
             The photo and the name are in the top bar, so the card starts with what the driver does. */
          <aside className="cw-glass cw-driver" aria-labelledby="cw-name">
            <h1 className="cw-sr" id="cw-name">
              {t(PROFILE.nameKo, PROFILE.nameEn)}
            </h1>
            <span className="cw-eyebrow">DRIVER #77</span>
            <p className="cw-driver-role">{t(PROFILE.roleKo, PROFILE.roleEn)}</p>
            <p className="cw-driver-now">
              <i className="fas fa-briefcase" aria-hidden="true"></i>
              <span>{t(PROFILE.currentKo, PROFILE.currentEn)}</span>
              <span className="cw-dim">
                {PROFILE.currentSince} {t('현재', 'present')}
              </span>
            </p>
            <p className="cw-driver-intro">{t(PROFILE.introKo, PROFILE.introEn)}</p>
            <div className="cw-driver-links">
              <a href={`mailto:${PROFILE.email}`}>
                <i className="fas fa-envelope" aria-hidden="true"></i>
                <span>{PROFILE.email}</span>
              </a>
              <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
                <i className="fab fa-github" aria-hidden="true"></i>
                <span>GitHub</span>
              </a>
            </div>
            <p className="cw-driver-foot">
              <span className="cw-driver-how">
                {touch
                  ? t('한 손가락 회전 · 두 손가락 확대·이동 · 차를 누르면 시동', 'One finger to rotate · two to zoom and move · tap the car to fire it up')
                  : t('드래그 회전 · 휠 확대 · 오른쪽 드래그 이동 · 차를 누르면 시동', 'Drag to rotate · scroll to zoom · right-drag to move · click the car to fire it up')}
              </span>
              <span className="cw-fan">
                {t('Red Bull Racing 팬으로서 만든 비공식 작업이며, 팀과는 관계가 없습니다.', 'An unofficial fan tribute, not affiliated with Red Bull Racing.')}
              </span>
            </p>
          </aside>
        )}

        {/* The engine: one line, the rpm and a button to fire it up */}
        <div className="cw-glass cw-hud" hidden={projectsOpen}>
          <span className="cw-live" aria-hidden="true" />
          <div className="cw-hud-speed" aria-hidden="true">
            <b ref={hudRef('rpm')}>0</b>
            <small>rpm</small>
          </div>
          <b className="cw-hud-engine" ref={hudRef('engine')} data-on="0" aria-hidden="true">
            OFF
          </b>
          <button type="button" className="cw-btn cw-hud-fire" onClick={() => activate('car')}>
            <i className="fas fa-power-off" aria-hidden="true"></i>
            {t('시동 걸기', 'Fire up')}
          </button>
          <i className="cw-hud-rpm" aria-hidden="true">
            <em ref={hudRef('rpmBar')} />
          </i>
        </div>
      </div>

      {tunnel && (
        <div
          className={`cw-loading${status === 'ready' ? ' is-open' : ''}`}
          role="status"
          style={{ '--cw-still-wide': `url(${stillWide})`, '--cw-still-tall': `url(${stillTall})` }}
        >
          {status !== 'error' && (
            <div className="cw-run" aria-hidden="true">
              <div className="cw-run-side cw-run-side--left">
                <i />
              </div>
              <div className="cw-run-side cw-run-side--right">
                <i />
              </div>
              <div className="cw-run-deck cw-run-deck--floor">
                <i />
              </div>
              <div className="cw-run-deck cw-run-deck--roof">
                <i />
              </div>
              <div className="cw-run-door" />
            </div>
          )}
          {status === 'error' ? (
            <div className="cw-loading-box">
              <p>{t('이 브라우저에서는 3D 화면을 열 수 없습니다.', 'This browser could not open the 3D view.')}</p>
              <button type="button" className="cw-btn cw-btn--primary" onClick={onOpenList}>
                {t('2D 화면으로 보기', 'Open the 2D view')}
              </button>
            </div>
          ) : (
            <div className="cw-loading-box cw-loading-box--run">
              <p>{t('개러지로 들어가는 중', 'Driving into the garage')}</p>
              <button type="button" className="cw-loading-2d" onClick={onOpenList}>
                {t('가벼운 2D 화면으로 보기', 'Use the light 2D view instead')}
              </button>
            </div>
          )}
        </div>
      )}

      {panel && (
        <WorldPanel
          kind={panel}
          closing={panelClosing}
          onClose={closePanel}
          onOpenPanel={openPanel}
          onOpenProject={onOpenProject}
          onShowProjects={(id) => {
            hidePanel();
            setStation(null);
            if (id) diveInto(id);
            else openProjects();
          }}
        />
      )}

      {slow && (
        <div className="cw-glass cw-slow" role="status">
          <i className="fas fa-gauge-high" aria-hidden="true"></i>
          <p>
            {t('화면이 끊겨 보이나요?', 'Is the 3D view stuttering?')}
            <span className="cw-dim"> {t('가벼운 2D 화면으로 같은 내용을 볼 수 있습니다.', 'The light 2D view has the same content.')}</span>
          </p>
          <button type="button" className="cw-btn cw-btn--primary" onClick={onOpenList}>
            {t('2D로 보기', 'Use 2D')}
          </button>
          <button type="button" className="cw-icon-btn" onClick={dismissSlow} aria-label={t('닫기', 'Close')}>
            <i className="fas fa-xmark" aria-hidden="true"></i>
          </button>
        </div>
      )}

      {/* while the camera flies into a screen, nothing else takes a click */}
      {diving && <div className="cw-blocker" aria-hidden="true" />}

      {diveProject &&
        createPortal(
          <ProjectDive
            project={diveProject}
            leaving={diveLeaving}
            reducedMotion={reducedMotion}
            onClose={surface}
            onStep={diveStep}
            onOpenFull={(id) => onOpenProject(id)}
          />,
          document.body
        )}
    </div>
  );
}
