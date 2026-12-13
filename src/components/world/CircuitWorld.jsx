import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { PROFILE } from '../../data/profileData';
import { PROJECT_CARDS } from '../../data/projects';
import { SECTOR_STARTS, STATIONS } from './circuitData';
import WorldPanel, { PANEL_EXIT_MS } from './WorldPanel';
import avatar from '../../assets/images/profile/jahoon-jang-avatar.jpeg';

// One timing sector per project, in PROJECT_ORDER (PROJECT_CARDS is already sorted).
// Each sector starts at a bridge over the track whose board shows the project's name.
const SECTORS = PROJECT_CARDS.map((p, i) => ({
  id: p.id,
  rank: p.rank,
  u: SECTOR_STARTS[i] ?? i / PROJECT_CARDS.length,
  label: { ko: p.titleKo, en: p.titleEn }
}));
const SECTOR_IDS = new Set(SECTORS.map((s) => s.id));
const PANEL_KINDS = new Set(['profile', 'career', 'certs', 'principles', 'paddock']);

const VIEWS = [
  { id: 'tv', icon: 'fas fa-tv', ko: '중계', en: 'Broadcast', title: ['중계 화면: 트랙 카메라와 헬기', 'Broadcast: track-side cameras and the helicopter'] },
  { id: 'onboard', icon: 'fas fa-video', ko: '온보드', en: 'Onboard', title: ['온보드 카메라', 'Onboard camera'] },
  { id: 'map', icon: 'fas fa-map', ko: '지도', en: 'Map', title: ['자유 시점 지도', 'Free map view'] }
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
 * The overview as one 3D space: Shanghai International Circuit, with a bridge over the track per project and
 * buildings by the pits for the rest of the portfolio. The old card pages open as panels.
 */
export default function CircuitWorld({ onOpenProject, onOpenList, onOpenPitWall, focusProjectId, paused = false }) {
  const { t, lang } = useLanguage();
  const hostRef = useRef(null);
  const engineRef = useRef(null);
  const labelEls = useRef(new Map());
  const labelRefCache = useRef({});
  const hud = useRef({});

  const [status, setStatus] = useState('loading');
  const [hoverId, setHoverId] = useState(null);
  const [selectedId, setSelectedId] = useState(focusProjectId && SECTOR_IDS.has(focusProjectId) ? focusProjectId : null);
  const [panel, setPanel] = useState(null);
  const [panelClosing, setPanelClosing] = useState(false);
  const touch = useMemo(() => typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches, []);
  const reducedMotion = useMemo(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    []
  );
  // 'tv' (the broadcast), 'onboard' or 'map'; with reduced motion the camera stays still on the map
  const [mode, setMode] = useState(reducedMotion ? 'map' : 'tv');
  const [dataLayer, setDataLayer] = useState(false);
  const [sectorIdx, setSectorIdx] = useState(0);
  const [map, setMap] = useState(null);
  const [caption, setCaption] = useState({ idx: 0, on: false });
  const closeTimer = useRef(null);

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
    setPanelClosing(true);
    closeTimer.current = setTimeout(() => {
      setPanel(null);
      setPanelClosing(false);
    }, PANEL_EXIT_MS);
  }, []);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  // ---------------------------------------------------------------- selection
  const selectProject = useCallback((id) => {
    setSelectedId(id);
    engineRef.current?.focus(id);
  }, []);

  const clearProject = useCallback(() => {
    setSelectedId(null);
    engineRef.current?.focus(null);
  }, []);

  const activate = useCallback(
    (id) => {
      if (!id) return;
      if (SECTOR_IDS.has(id)) {
        if (panel) closePanel();
        selectProject(id);
      } else if (id === 'pitwall') {
        onOpenPitWall?.();
      } else if (id === 'driver') {
        openPanel('profile');
      } else if (PANEL_KINDS.has(id)) {
        openPanel(id);
      }
    },
    [panel, closePanel, selectProject, onOpenPitWall, openPanel]
  );

  // The engine is created once; it calls back through this ref so it always sees fresh state
  const activateRef = useRef(activate);
  activateRef.current = activate;

  // ---------------------------------------------------------------- engine
  useEffect(() => {
    let disposed = false;
    let engine = null;
    import('./circuitEngine')
      .then(({ createCircuitEngine }) => {
        if (disposed || !hostRef.current) return;
        engine = createCircuitEngine({
          container: hostRef.current,
          sectors: SECTORS,
          reducedMotion,
          intro: !focusProjectId,
          lang,
          callbacks: {
            onHover: setHoverId,
            onSelect: (id) => activateRef.current(id),
            onSectorChange: setSectorIdx,
            // a drag during the broadcast hands the camera to the reader
            onViewChange: setMode
          }
        });
        engineRef.current = engine;
        if (import.meta.env.DEV) window.__circuit = engine;
        labelEls.current.forEach((el, id) => engine.bindLabel(id, el));
        const m = engine.getMap();
        hud.current.map = m;
        engine.bindHud(hud.current);
        setMap(m);
        if (focusProjectId && SECTOR_IDS.has(focusProjectId)) {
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
  }, [paused, status]);

  useEffect(() => {
    engineRef.current?.setLanguage(lang);
  }, [lang, status]);

  useEffect(() => {
    engineRef.current?.setDataLayer(dataLayer);
  }, [dataLayer, status]);

  useEffect(() => {
    const station = panel && panel !== 'profile' ? panel : null;
    engineRef.current?.setHighlight({ hover: hoverId, selected: selectedId || station });
  }, [hoverId, selectedId, panel, status]);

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
    if (next === mode) return;
    setSelectedId(null);
    engineRef.current?.setMode(next);
    setMode(next);
  };

  // Broadcast caption: when #77 passes under a project's bridge, name that project for a few seconds
  const lastSector = useRef(sectorIdx);
  useEffect(() => {
    const passed = sectorIdx === (lastSector.current + 1) % PROJECT_CARDS.length; // not the first report on the grid
    lastSector.current = sectorIdx;
    if (!passed || mode !== 'tv' || selectedId || status !== 'ready') return undefined;
    setCaption({ idx: sectorIdx, on: true });
    const timer = setTimeout(() => setCaption((c) => ({ ...c, on: false })), 5200);
    return () => clearTimeout(timer);
    // only a new sector shows the caption
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sectorIdx]);
  useEffect(() => {
    if (mode !== 'tv' || selectedId) setCaption((c) => (c.on ? { ...c, on: false } : c));
  }, [mode, selectedId]);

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
        else if (mode === 'onboard') changeView('tv');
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
  const liveSector = PROJECT_CARDS[sectorIdx];

  return (
    <div
      className={`cw-root${status === 'ready' ? ' is-ready' : ''} is-${mode}${selected ? ' has-selection' : ''}`}
    >
      <div className="cw-canvas" ref={hostRef} aria-hidden="true" />
      <div className="cw-vignette" aria-hidden="true" />

      {/* Labels that follow the gates and buildings */}
      <div className="cw-labels">
        {PROJECT_CARDS.map((p) => {
          const on = p.id === selectedId;
          return (
            <div className="cw-pin" key={p.id} ref={labelRef(p.id)}>
              <button
                type="button"
                className={`cw-tag cw-tag--sector${p.id === hoverId ? ' is-hover' : ''}${on ? ' is-active' : ''}`}
                onClick={() => activate(p.id)}
                onMouseEnter={() => setHoverId(p.id)}
                onMouseLeave={() => setHoverId(null)}
                onFocus={() => setHoverId(p.id)}
                onBlur={() => setHoverId(null)}
                aria-pressed={on}
                aria-label={`${t('섹터', 'Sector')} ${p.rank} · ${title(p)}`}
              >
                <span className="cw-tag-num">{p.rank}</span>
                <span className="cw-tag-text">
                  <span className="cw-tag-name">{title(p)}</span>
                  <span className="cw-tag-stat">
                    {p.statValue} {unit(p)}
                  </span>
                </span>
              </button>
            </div>
          );
        })}

        {STATIONS.map((st) => (
          <div className="cw-pin" key={st.id} ref={labelRef(st.id)}>
            <button
              type="button"
              className={`cw-tag cw-tag--station${st.id === hoverId ? ' is-hover' : ''}${st.id === panel ? ' is-active' : ''}`}
              onClick={() => activate(st.id)}
              onMouseEnter={() => setHoverId(st.id)}
              onMouseLeave={() => setHoverId(null)}
              onFocus={() => setHoverId(st.id)}
              onBlur={() => setHoverId(null)}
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

        <div className="cw-pin cw-pin--driver" ref={labelRef('driver')}>
          <button
            type="button"
            className={`cw-tag cw-tag--driver${hoverId === 'driver' ? ' is-hover' : ''}`}
            onClick={() => activate('driver')}
            aria-label={t('드라이버 #77 · 프로필 열기', 'Driver #77 · open profile')}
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
          <button type="button" className="cw-btn cw-btn--primary" onClick={() => openPanel('profile')}>
            {t('프로필 보기', 'View Profile')}
          </button>
          <button type="button" className="cw-btn" onClick={() => openPanel('career')}>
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
              className={`cw-seg-btn${mode === v.id ? ' is-on' : ''}`}
              onClick={() => changeView(v.id)}
              aria-pressed={mode === v.id}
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
          className={`cw-chip${dataLayer ? ' is-on' : ''}`}
          onClick={() => setDataLayer((on) => !on)}
          aria-pressed={dataLayer}
          aria-label={t('데이터 레이어: 레이싱 라인과 속도', 'Data layer: racing line and speed')}
          title={t('데이터 레이어: 레이싱 라인과 속도', 'Data layer: racing line and speed')}
        >
          <i className="fas fa-chart-line" aria-hidden="true"></i>
          <span>{t('데이터 레이어', 'Data Layer')}</span>
        </button>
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

      {/* Broadcast caption for the project the car just passed */}
      <div className={`cw-caption${caption.on ? ' is-on' : ''}`} aria-hidden={!caption.on}>
        <span className="cw-caption-rank">{PROJECT_CARDS[caption.idx].rank}</span>
        <div className="cw-caption-text">
          <span className="cw-caption-eyebrow">
            SECTOR {PROJECT_CARDS[caption.idx].rank} · {t('프로젝트', 'PROJECT')}
          </span>
          <strong>{title(PROJECT_CARDS[caption.idx])}</strong>
        </div>
        <button
          type="button"
          className="cw-caption-btn"
          tabIndex={caption.on ? 0 : -1}
          onClick={() => selectProject(PROJECT_CARDS[caption.idx].id)}
        >
          {t('보기', 'View')}
          <i className="fas fa-arrow-right" aria-hidden="true"></i>
        </button>
      </div>

      <div className="cw-bottom">
      {/* Project card: the selected sector, or how to explore */}
      <section className="cw-glass cw-project" aria-label={t('프로젝트', 'Projects')}>
        <div className="cw-strip" role="group" aria-label={t('섹터 선택', 'Choose a sector')}>
          <span className="cw-eyebrow">SECTORS</span>
          {PROJECT_CARDS.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`cw-strip-btn${p.id === selectedId ? ' is-active' : ''}`}
              onClick={() => selectProject(p.id)}
              title={title(p)}
              aria-label={`${t('섹터', 'Sector')} ${p.rank} · ${title(p)}`}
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
                SECTOR {selected.rank} / {PROJECT_CARDS.length}
              </span>
              <span className={`cw-status cw-status--${selected.statusType}`}>
                {t(selected.statusKo, selected.statusEn)}
              </span>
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
              <button type="button" className="cw-icon-btn" onClick={() => step(-1)} aria-label={t('이전 섹터', 'Previous sector')}>
                <i className="fas fa-chevron-left" aria-hidden="true"></i>
              </button>
              <button type="button" className="cw-icon-btn" onClick={() => step(1)} aria-label={t('다음 섹터', 'Next sector')}>
                <i className="fas fa-chevron-right" aria-hidden="true"></i>
              </button>
            </div>
          </div>
        ) : (
          <p className="cw-hint">
            {mode === 'map'
              ? t(
                  '상하이 서킷 위 다리 6개가 제 프로젝트입니다. 다리나 번호를 눌러 둘러보세요.',
                  'The six bridges over the Shanghai circuit are my projects. Click a bridge or a number to look around.'
                )
              : t(
                  '상하이 인터내셔널 서킷을 달리는 #77의 중계 화면입니다. 번호를 누르면 프로젝트 다리로 이동합니다.',
                  "A live feed of #77 lapping the Shanghai International Circuit. Pick a number to fly to that project's bridge."
                )}
            <span className="cw-dim">
              {mode === 'tv'
                ? t('화면을 드래그하면 자유 시점으로 바뀝니다', 'Drag the view to look around freely')
                : mode === 'onboard'
                  ? t('위의 중계 · 지도 버튼으로 시점을 바꿀 수 있습니다', 'Switch back with the Broadcast or Map buttons above')
                  : touch
                    ? t('한 손가락 회전 · 두 손가락 확대·이동', 'One finger to rotate · two to zoom and move')
                    : t('드래그 회전 · 휠 확대 · 오른쪽 드래그 이동', 'Drag to rotate · scroll to zoom · right-drag to move')}
            </span>
          </p>
        )}
      </section>

      {/* Live telemetry of car #77 */}
      <div className="cw-glass cw-hud" aria-hidden="true">
        <div className="cw-hud-head">
          <span className="cw-live" />
          <span>TELEMETRY</span>
          <span className="cw-dim">#77</span>
        </div>
        <div className="cw-hud-main">
          <div className="cw-hud-speed">
            <b ref={hudRef('speed')}>0</b>
            <small>km/h</small>
          </div>
          <div className="cw-hud-gear">
            <small>GEAR</small>
            <b ref={hudRef('gear')}>N</b>
          </div>
        </div>
        <div className="cw-hud-bars">
          <div className="cw-bar">
            <span>THR</span>
            <i>
              <em ref={hudRef('throttle')} />
            </i>
          </div>
          <div className="cw-bar cw-bar--brake">
            <span>BRK</span>
            <i>
              <em ref={hudRef('brake')} />
            </i>
          </div>
        </div>
        <div className="cw-hud-rows">
          <span>
            LAP <b ref={hudRef('lap')}>1</b>
          </span>
          <span>
            TIME <b ref={hudRef('lapTime')}>-:--.---</b>
          </span>
          <span>
            BEST <b ref={hudRef('best')}>-:--.---</b>
          </span>
        </div>
        <div className="cw-hud-foot">
          {map && (
            <svg className="cw-map" viewBox={`0 0 ${map.width} ${map.height}`}>
              <path d={map.d} />
              {map.ticks.map(([x, y], k) => (
                <circle key={k} className={k === sectorIdx ? 'is-live' : ''} cx={x} cy={y} r="1.8" />
              ))}
              <circle className="cw-map-car" ref={hudRef('mapCar')} r="2.6" cx="-10" cy="-10" />
            </svg>
          )}
          <div className="cw-hud-sector">
            <span className="cw-dim">SECTOR {sectorIdx + 1}</span>
            <span>{liveSector ? title(liveSector) : ''}</span>
            <span className="cw-hud-corner" ref={hudRef('corner')} />
          </div>
        </div>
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
              <p>{t('서킷을 불러오는 중', 'Loading the circuit')}</p>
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
