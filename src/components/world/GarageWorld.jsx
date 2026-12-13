import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { PROFILE, CERTIFICATIONS } from '../../data/profileData';
import { HISTORY_DATA } from '../../data/historyData';
import { PROJECT_CARDS } from '../../data/projects';
import { STATIONS } from './garageData';
import WorldPanel, { PANEL_EXIT_MS } from './WorldPanel';
import avatar from '../../assets/images/profile/jahoon-jang-avatar.jpeg';

const PROJECT_IDS = new Set(PROJECT_CARDS.map((p) => p.id));
const PANEL_KINDS = new Set(['profile', 'career', 'certs', 'principles', 'paddock']);
const CAREER = (HISTORY_DATA.career || []).map(({ orgKo, orgEn, period }) => ({ orgKo, orgEn, period }));
// how long the clicked thing moves before its panel opens over it
const REACT_MS = 720;

const VIEWS = [
  { id: 'pitlane', icon: 'fas fa-road', ko: '피트레인', en: 'Pit lane', title: ['피트레인에서 본 개러지', 'The garage from the pit lane'] },
  { id: 'inside', icon: 'fas fa-warehouse', ko: '개러지 안', en: 'Inside', title: ['개러지 안쪽에서 본 모습', 'From the back of the garage'] },
  { id: 'top', icon: 'fas fa-binoculars', ko: '위에서', en: 'Above', title: ['위에서 내려다본 모습', 'Looking down from above'] }
];

/** True when the browser can draw WebGL (checked once, before the 3D page is chosen). */
export function canUseWebGL() {
  try {
    const c = document.createElement('canvas');
    return Boolean(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch {
    return false;
  }
}

/**
 * The overview as one 3D room: the #77 team garage at Shanghai. The screens on the data wall are the
 * projects; the helmet, the run-plan board, the trophy cabinet, the radio headset, the sim rig and the
 * pit wall stand open the rest of the portfolio. Everything moves when it is clicked.
 */
export default function GarageWorld({ onOpenProject, onOpenList, onOpenPitWall, focusProjectId, paused = false }) {
  const { t, lang } = useLanguage();
  const hostRef = useRef(null);
  const engineRef = useRef(null);
  const labelEls = useRef(new Map());
  const labelRefCache = useRef({});
  const hud = useRef({});

  const [status, setStatus] = useState('loading');
  const [hoverId, setHoverId] = useState(null);
  const [selectedId, setSelectedId] = useState(focusProjectId && PROJECT_IDS.has(focusProjectId) ? focusProjectId : null);
  const [station, setStation] = useState(null); // the thing that was clicked and is now showing itself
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

  // ---------------------------------------------------------------- panels
  const openPanel = useCallback((kind) => {
    clearTimeout(closeTimer.current);
    setPanelClosing(false);
    setPanel(kind);
  }, []);

  const closePanel = useCallback(() => {
    clearTimeout(closeTimer.current);
    clearTimeout(openTimer.current);
    setPanelClosing(true);
    setStation(null);
    engineRef.current?.focus(null);
    closeTimer.current = setTimeout(() => {
      setPanel(null);
      setPanelClosing(false);
    }, PANEL_EXIT_MS);
  }, []);

  useEffect(
    () => () => {
      clearTimeout(closeTimer.current);
      clearTimeout(openTimer.current);
    },
    []
  );

  // ---------------------------------------------------------------- selection
  const selectProject = useCallback((id) => {
    clearTimeout(openTimer.current);
    setStation(null);
    setSelectedId(id);
    engineRef.current?.focus(id);
  }, []);

  const clearProject = useCallback(() => {
    setSelectedId(null);
    engineRef.current?.focus(null);
  }, []);

  /** The thing moves first (the camera goes to it), then its panel opens. */
  const showStation = useCallback(
    (id, then) => {
      clearTimeout(openTimer.current);
      setSelectedId(null);
      setStation(id);
      engineRef.current?.focus(id);
      openTimer.current = setTimeout(then, reducedMotion ? 0 : REACT_MS);
    },
    [reducedMotion]
  );

  const activate = useCallback(
    (id) => {
      if (!id) return;
      if (PROJECT_IDS.has(id)) {
        if (panel) closePanel();
        selectProject(id);
      } else if (id === 'car') {
        engineRef.current?.fireUp();
      } else if (id === 'pitwall') {
        showStation('pitwall', () => onOpenPitWall?.());
      } else if (PANEL_KINDS.has(id)) {
        showStation(id, () => openPanel(id));
      }
    },
    [panel, closePanel, selectProject, showStation, onOpenPitWall, openPanel]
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
        if (disposed || !hostRef.current) return;
        engine = createGarageEngine({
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
        engineRef.current = engine;
        if (import.meta.env.DEV) window.__garage = engine;
        labelEls.current.forEach((el, id) => engine.bindLabel(id, el));
        engine.bindHud(hud.current);
        if (focusProjectId && PROJECT_IDS.has(focusProjectId)) {
          engine.skipIntro();
          engine.focus(focusProjectId, { instant: true });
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

  useEffect(() => {
    engineRef.current?.setPaused(paused);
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
    engineRef.current?.setHighlight({ hover: hoverId, selected: station || selectedId });
  }, [hoverId, selectedId, station, status]);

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
    if (next === view) return;
    setSelectedId(null);
    setStation(null);
    engineRef.current?.setView(next);
    setView(next);
  };

  // ---------------------------------------------------------------- keyboard
  const selectedIndex = PROJECT_CARDS.findIndex((p) => p.id === selectedId);
  const step = useCallback(
    (dir) => {
      const base = selectedIndex === -1 ? (dir > 0 ? -1 : 0) : selectedIndex;
      const next = PROJECT_CARDS[(base + dir + PROJECT_CARDS.length) % PROJECT_CARDS.length];
      selectProject(next.id);
    },
    [selectedIndex, selectProject]
  );

  useEffect(() => {
    const onKey = (e) => {
      if (paused) return;
      if (e.key === 'Escape') {
        if (panel) closePanel();
        else if (selectedId) clearProject();
        else if (station) {
          clearTimeout(openTimer.current);
          setStation(null);
          engineRef.current?.focus(null);
        }
        return;
      }
      if (panel) return;
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  // ---------------------------------------------------------------- render helpers
  const title = (p) => (lang === 'en' ? p.titleEn : p.titleKo);
  const unit = (p) => (lang === 'en' ? p.statUnitEn : p.statUnitKo);
  const selected = selectedIndex === -1 ? null : PROJECT_CARDS[selectedIndex];
  const tag = (id, extra = '') =>
    `cw-tag ${extra}${id === hoverId ? ' is-hover' : ''}${id === station || id === selectedId ? ' is-active' : ''}`;
  const hoverProps = (id) => ({
    onMouseEnter: () => setHoverId(id),
    onMouseLeave: () => setHoverId(null),
    onFocus: () => setHoverId(id),
    onBlur: () => setHoverId(null)
  });

  return (
    <div
      className={`cw-root cw-garage${status === 'ready' ? ' is-ready' : ''}${selected ? ' has-selection' : ''}${station ? ' has-station' : ''}${panel && !panelClosing ? ' has-panel' : ''}`}
    >
      <div className="cw-canvas" ref={hostRef} aria-hidden="true" />
      <div className="cw-vignette" aria-hidden="true" />

      {/* Labels that follow the screens and the things in the garage */}
      <div className="cw-labels">
        {PROJECT_CARDS.map((p) => (
          <div className="cw-pin cw-pin--screen" key={p.id} ref={labelRef(p.id)}>
            <button
              type="button"
              className={tag(p.id, 'cw-tag--sector')}
              onClick={() => activate(p.id)}
              {...hoverProps(p.id)}
              aria-pressed={p.id === selectedId}
              aria-label={`${t('프로젝트', 'Project')} ${p.rank} · ${title(p)}`}
            >
              <span className="cw-tag-num">{p.rank}</span>
            </button>
          </div>
        ))}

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

      <div className="cw-top">
        {/* Driver card: who this is */}
        <aside className="cw-glass cw-driver" aria-labelledby="cw-name">
          <div className="cw-driver-head">
            <img className="cw-driver-avatar" src={avatar} alt="" width="44" height="44" />
            <div>
              <span className="cw-eyebrow">DRIVER #77 · {PROFILE.handle}</span>
              <h1 className="cw-driver-name" id="cw-name">
                {lang === 'en' ? PROFILE.nameEn : PROFILE.nameKo}
                <small>{lang === 'en' ? PROFILE.nameKo : PROFILE.nameEn}</small>
              </h1>
            </div>
          </div>
          <p className="cw-driver-role">{t(PROFILE.roleKo, PROFILE.roleEn)}</p>
          <p className="cw-driver-now">
            <i className="fas fa-briefcase" aria-hidden="true"></i>
            <span>{t(PROFILE.currentKo, PROFILE.currentEn)}</span>
            <span className="cw-dim">
              {PROFILE.currentSince} {t('현재', 'present')}
            </span>
          </p>
          <p className="cw-driver-intro">{t(PROFILE.introKo, PROFILE.introEn)}</p>
          <div className="cw-driver-actions">
            <button type="button" className="cw-btn cw-btn--primary" onClick={() => activate('profile')}>
              {t('프로필 보기', 'View Profile')}
            </button>
            <button type="button" className="cw-btn" onClick={() => activate('career')}>
              {t('경력 · 연구 이력', 'Career & Research')}
            </button>
          </div>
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
        </aside>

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
          <button
            type="button"
            className="cw-chip"
            onClick={onOpenList}
            aria-label={t('목록으로 보기', 'List view')}
            title={t('목록으로 보기', 'List view')}
          >
            <i className="fas fa-list" aria-hidden="true"></i>
            <span>{t('목록으로 보기', 'List View')}</span>
          </button>
        </div>
      </div>

      <div className="cw-bottom">
        {/* Project card: the selected screen, or how to explore */}
        <section className="cw-glass cw-project" aria-label={t('프로젝트', 'Projects')}>
          <div className="cw-strip" role="group" aria-label={t('프로젝트 화면 선택', 'Choose a project screen')}>
            <span className="cw-eyebrow">SCREENS</span>
            {PROJECT_CARDS.map((p) => (
              <button
                key={p.id}
                type="button"
                className={`cw-strip-btn${p.id === selectedId ? ' is-active' : ''}`}
                onClick={() => selectProject(p.id)}
                title={title(p)}
                aria-label={`${t('프로젝트', 'Project')} ${p.rank} · ${title(p)}`}
                aria-pressed={p.id === selectedId}
              >
                {p.rank}
              </button>
            ))}
          </div>

          {selected ? (
            <div className="cw-project-body" key={selected.id}>
              <div className="cw-project-top">
                <span className="cw-eyebrow">
                  SCREEN {selected.rank} / {PROJECT_CARDS.length}
                </span>
                <span className={`cw-status cw-status--${selected.statusType}`}>{t(selected.statusKo, selected.statusEn)}</span>
                <button type="button" className="cw-icon-btn" onClick={clearProject} aria-label={t('닫기', 'Close')}>
                  <i className="fas fa-xmark" aria-hidden="true"></i>
                </button>
              </div>
              <h2 className="cw-project-title">{title(selected)}</h2>
              <p className="cw-project-summary">{t(selected.summaryKo, selected.summaryEn)}</p>
              {selected.statValue && (
                <div className="cw-project-stat">
                  <span className="cw-project-stat-value">
                    {selected.statValue}
                    <small>{unit(selected)}</small>
                  </span>
                  <span className="cw-project-stat-label">{t(selected.statLabelKo, selected.statLabelEn)}</span>
                </div>
              )}
              <div className="cw-project-actions">
                <button type="button" className="cw-btn cw-btn--primary" onClick={() => onOpenProject(selected.id)}>
                  {t('프로젝트 열기', 'Open Project')}
                  <i className="fas fa-arrow-right" aria-hidden="true"></i>
                </button>
                <span className="cw-dim cw-project-period">{t(selected.periodKo, selected.periodEn)}</span>
                <button type="button" className="cw-icon-btn" onClick={() => step(-1)} aria-label={t('이전 프로젝트', 'Previous project')}>
                  <i className="fas fa-chevron-left" aria-hidden="true"></i>
                </button>
                <button type="button" className="cw-icon-btn" onClick={() => step(1)} aria-label={t('다음 프로젝트', 'Next project')}>
                  <i className="fas fa-chevron-right" aria-hidden="true"></i>
                </button>
              </div>
            </div>
          ) : (
            <p className="cw-hint">
              {t(
                '#77 팀 개러지입니다. 뒤쪽 화면 6개가 제 프로젝트이고, 헬멧·보드·트로피장·헤드셋·시뮬레이터·피트월은 누르면 움직이면서 열립니다.',
                "The #77 team garage. The six screens at the back are my projects; the helmet, board, trophy cabinet, headset, sim rig and pit wall move when you click them, then open."
              )}
              <span className="cw-dim">
                {touch
                  ? t('차를 누르면 시동이 걸립니다 · 한 손가락 회전 · 두 손가락 확대·이동', 'Tap the car to fire it up · one finger to rotate · two to zoom and move')
                  : t('차를 누르면 시동이 걸립니다 · 드래그 회전 · 휠 확대 · 오른쪽 드래그 이동', 'Click the car to fire it up · drag to rotate · scroll to zoom · right-drag to move')}
              </span>
              <span className="cw-dim cw-fan">
                {t('Red Bull Racing 팬으로서 만든 비공식 작업이며, 팀과는 관계가 없습니다.', 'An unofficial fan tribute, not affiliated with Red Bull Racing.')}
              </span>
            </p>
          )}
        </section>

        {/* Garage telemetry: the engine, and the next tyre set warming by the wall */}
        <div className="cw-glass cw-hud">
          <div className="cw-hud-head" aria-hidden="true">
            <span className="cw-live" />
            <span>GARAGE</span>
            <span className="cw-dim">#77 · FP1</span>
          </div>
          <div className="cw-hud-main" aria-hidden="true">
            <div className="cw-hud-speed">
              <b ref={hudRef('rpm')}>0</b>
              <small>rpm</small>
            </div>
            <div className="cw-hud-gear">
              <small>ENGINE</small>
              <b className="cw-hud-engine" ref={hudRef('engine')} data-on="0">
                OFF
              </b>
            </div>
          </div>
          <div className="cw-hud-bars" aria-hidden="true">
            <div className="cw-bar cw-bar--rpm">
              <span>RPM</span>
              <i>
                <em ref={hudRef('rpmBar')} />
              </i>
            </div>
          </div>
          <div className="cw-hud-tyres" aria-hidden="true">
            <span className="cw-dim">{t('다음 세트 · 워머', 'NEXT SET · WARMERS')}</span>
            <div className="cw-tyre-grid">
              <span>
                FL <b ref={hudRef('tFL')}>80.0°</b>
              </span>
              <span>
                FR <b ref={hudRef('tFR')}>80.0°</b>
              </span>
              <span>
                RL <b ref={hudRef('tRL')}>80.0°</b>
              </span>
              <span>
                RR <b ref={hudRef('tRR')}>80.0°</b>
              </span>
            </div>
          </div>
          <div className="cw-hud-rows" aria-hidden="true">
            <span>
              SESSION <b ref={hudRef('clock')}>60:00</b>
            </span>
            <span>
              AIR <b>22°C</b>
            </span>
            <span>
              TRACK <b>31°C</b>
            </span>
          </div>
          <button type="button" className="cw-btn cw-hud-fire" onClick={() => activate('car')}>
            <i className="fas fa-power-off" aria-hidden="true"></i>
            {t('시동 걸기', 'Fire up')}
          </button>
        </div>
      </div>

      {status !== 'ready' && (
        <div className="cw-loading" role="status">
          {status === 'error' ? (
            <div className="cw-loading-box">
              <p>{t('이 브라우저에서는 3D 화면을 열 수 없습니다.', 'This browser could not open the 3D view.')}</p>
              <button type="button" className="cw-btn cw-btn--primary" onClick={onOpenList}>
                {t('목록으로 보기', 'List View')}
              </button>
            </div>
          ) : (
            <div className="cw-loading-box">
              <span className="cw-lights" aria-hidden="true">
                <i /> <i /> <i /> <i /> <i />
              </span>
              <p>{t('개러지 불을 켜는 중', 'Switching on the garage lights')}</p>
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
            closePanel();
            selectProject(id || PROJECT_CARDS[0].id);
          }}
        />
      )}
    </div>
  );
}
