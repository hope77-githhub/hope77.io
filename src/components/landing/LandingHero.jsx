import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useLayoutEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useLanguage } from '../../context/LanguageContext';
import { PROFILE } from '../../data/profileData';
import { PROJECT_WORLDS, projectCard } from '../../data/projects';
import RaceStart from './RaceStart';
import ShootOut from './ShootOut';
import { warmPitStop } from '../world/pitFilms';
import stageWide from '../../assets/images/landing/stage-wide.webp';
import stageTall from '../../assets/images/landing/stage-tall.webp';

const TARGET_CARDS = PROJECT_WORLDS.football.map(projectCard);
const SCROLL_KEYS = new Set(['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ']);

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Part 1. One round thing in the middle of the screen, half tyre and half football, cut along a slanted
 * seam that follows the pointer. Scrolling rolls it home and draws back to show where each half belongs:
 * car #77 on a start straight, and a ball in front of a goal, as five lights come on over each. The
 * pictures were rendered ahead of time (see stage/stageEngine).
 *
 * From here the visitor either takes the start, which leads through a pit stop into the 3D garage (RaceStart), or takes a shot
 * at the project screens hung in the goal (ShootOut). Both play on this same stage.
 */
const LandingHero = forwardRef(function LandingHero({ canEnterGarage, onEnterGarage, onOpenProject }, ref) {
  const { t, lang } = useLanguage();
  const stageRef = useRef(null);
  const glRef = useRef(null);
  const copyRef = useRef(null);
  const engineRef = useRef(null);
  const calls = useRef({}); // what the engine calls back, set by whichever game is on
  const still = useMemo(reducedMotion, []);
  const playable = !still;
  const [live, setLive] = useState(false); // the stage is drawn; until then its first picture stands in
  const [failed, setFailed] = useState(false);
  const [mode, setMode] = useState('tour'); // 'tour', 'race' or 'shoot'
  const modeRef = useRef(mode);
  modeRef.current = mode;

  // ---------------------------------------------------------------- the stage
  useEffect(() => {
    if (!playable) return undefined;
    let gone = false;
    let engine = null;
    const start = () =>
      import('./stage/stageEngine')
        .then(({ createStage }) => {
          if (gone) return null;
          return createStage({
            container: glRef.current,
            targets: TARGET_CARDS,
            lang,
            callbacks: {
              onLights: (n) => calls.current.onLights?.(n),
              onLightsOut: () => calls.current.onLightsOut?.(),
              onSpeed: (kmh) => calls.current.onSpeed?.(kmh),
              onLaunched: () => calls.current.onLaunched?.(),
              onShot: (shot) => calls.current.onShot?.(shot)
            }
          });
        })
        .then((made) => {
          if (!made) return;
          engine = made;
          if (gone) {
            engine.dispose();
            return;
          }
          engineRef.current = engine;
          if (import.meta.env.DEV) window.__stage = engine;
          engine.setScroll(progress.current);
          engine.begin();
          setLive(true);
        })
        .catch((err) => {
          console.error(err);
          if (!gone) setFailed(true);
        });
    // the words and the picture first
    let timer = 0;
    const raf = requestAnimationFrame(() => {
      timer = setTimeout(start, 60);
    });
    return () => {
      gone = true;
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      engine?.dispose();
      engineRef.current = null;
    };
    // created once per visit to the page
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    engineRef.current?.setLanguage(lang);
  }, [lang, live]);

  // ---------------------------------------------------------------- scrolling
  const progress = useRef(0);
  useLayoutEffect(() => {
    // with only the still picture there is nothing to scrub through: the page just scrolls on
    if (!playable) return undefined;
    const stage = stageRef.current;
    const mm = gsap.matchMedia();
    mm.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        const q = gsap.utils.selector(copyRef.current);
        const line = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: stage,
            start: 'top top',
            end: '+=170%',
            pin: true,
            scrub: true,
            onUpdate: (self) => {
              // the last of the pin holds the finished picture still
              progress.current = Math.min(1, self.progress / 0.9);
              engineRef.current?.setScroll(progress.current);
            }
          }
        });
        line
          .to(q('.ld-hero-intro'), { autoAlpha: 0, y: -24, duration: 0.2 }, 0.04)
          .to(q('.ld-half--race .ld-half-name'), { autoAlpha: 0, x: -36, duration: 0.18 }, 0.24)
          .to(q('.ld-half--ball .ld-half-name'), { autoAlpha: 0, x: 36, duration: 0.18 }, 0.24)
          .fromTo(q('.ld-half-how'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.16 }, 0.62)
          .to({}, { duration: 0.001 }, 0.999);
      },
      stage
    );
    return () => mm.revert();
  }, [playable]);

  // ---------------------------------------------------------------- the seam follows the pointer
  const drag = useRef(null);
  const share = (e) => {
    const r = stageRef.current.getBoundingClientRect();
    return (e.clientX - r.left) / r.width;
  };
  const onMove = (e) => {
    const engine = engineRef.current;
    if (!engine || mode !== 'tour') return;
    if (e.pointerType === 'mouse') {
      engine.setPointer(share(e) * 2 - 1);
    } else if (drag.current === e.pointerId) {
      engine.holdSeam(share(e));
    }
  };
  const onDown = (e) => {
    if (mode !== 'tour' || e.pointerType === 'mouse' || drag.current != null) return;
    if (e.target.closest('button, a')) return;
    drag.current = e.pointerId;
  };
  const onUp = (e) => {
    if (drag.current !== e.pointerId) return;
    drag.current = null;
    engineRef.current?.holdSeam(null);
  };
  const lean = (x) => () => engineRef.current?.setPointer(x);

  // ---------------------------------------------------------------- the two games
  const enter = useCallback(
    (next) => {
      if (!playable || failed || (next === 'race' && !canEnterGarage)) {
        if (next === 'race' && canEnterGarage) onEnterGarage();
        else document.getElementById(next === 'race' ? 'race' : 'football')?.scrollIntoView({ block: 'start' });
        return;
      }
      if (next === 'race') {
        // the garage and the pit stop in front of it are fetched while the lights come on
        import('../world/garageEngine').catch(() => {});
        warmPitStop();
      }
      const r = stageRef.current.getBoundingClientRect();
      if (Math.abs(r.top) > 2) window.scrollTo({ top: 0, behavior: 'instant' });
      setMode(next);
    },
    [playable, failed, canEnterGarage, onEnterGarage]
  );
  useImperativeHandle(ref, () => ({ race: () => enter('race'), shoot: () => enter('shoot') }), [enter]);

  const leave = useCallback(() => {
    engineRef.current?.leave();
    calls.current = {};
    setMode('tour');
  }, []);

  // the stage enters the mode once it is drawn: a visitor can press the button before that
  useEffect(() => {
    const engine = engineRef.current;
    if (!live || !engine) return;
    if (mode === 'race') engine.enterRace();
    if (mode === 'shoot') engine.enterShoot();
  }, [mode, live]);
  useEffect(() => {
    if (failed && mode !== 'tour') enter(mode);
  }, [failed, mode, enter]);

  // the page stays put while a game is on, and Escape ends it
  useEffect(() => {
    if (mode === 'tour') return undefined;
    const hold = (e) => {
      if (!e.target.closest?.('.ld-shot-card')) e.preventDefault();
    };
    const key = (e) => {
      if (e.key === 'Escape') leave();
      else if (SCROLL_KEYS.has(e.key) && !e.target.closest?.('button, a, .ld-shot-card')) e.preventDefault();
    };
    window.addEventListener('wheel', hold, { passive: false });
    window.addEventListener('touchmove', hold, { passive: false });
    window.addEventListener('keydown', key);
    return () => {
      window.removeEventListener('wheel', hold);
      window.removeEventListener('touchmove', hold);
      window.removeEventListener('keydown', key);
    };
  }, [mode, leave]);

  const raceButton = useRef(null);
  const shootButton = useRef(null);
  const wasMode = useRef(mode);
  useEffect(() => {
    // back from a game: the keyboard returns to the button that started it
    if (mode === 'tour' && wasMode.current !== 'tour') {
      (wasMode.current === 'race' ? raceButton : shootButton).current?.focus({ preventScroll: true });
    }
    wasMode.current = mode;
  }, [mode]);

  const toWork = () => {
    document.getElementById('work')?.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
  };

  const raceLabel = canEnterGarage
    ? still
      ? t('3D 개러지 들어가기', 'Enter the 3D garage')
      : t('3D 개러지로 출발', 'Race to the 3D garage')
    : t('레이스 프로젝트 보기', 'See the racing project');
  const canRace = playable && canEnterGarage;
  const ballLabel = playable ? t('슛해서 프로젝트 열기', 'Shoot to open a project') : t('축구 프로젝트 보기', 'See the football projects');

  return (
    <section className={`ld-hero is-${mode}${live ? ' is-live' : ''}`} aria-labelledby="ld-hero-name">
      <div
        className="ld-hero-stage"
        ref={stageRef}
        onPointerMove={onMove}
        onPointerDown={onDown}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onPointerLeave={() => mode === 'tour' && engineRef.current?.setPointer(0)}
      >
        <div className="ld-view">
          <picture>
            <source media="(max-aspect-ratio: 4/5)" srcSet={stageTall} width="1080" height="2280" />
            <img
              className="ld-view-still"
              src={stageWide}
              width="2560"
              height="1440"
              alt={t(
                '화면 가운데의 둥근 물체. 왼쪽 절반은 #77 레이스카의 타이어이고, 오른쪽 절반은 잔디 위의 축구공입니다.',
                'One round object in the middle: its left half is the tyre of race car #77, its right half a football on grass.'
              )}
              fetchpriority="high"
            />
          </picture>
          <div className="ld-view-gl" ref={glRef} aria-hidden="true" />
          <div className="ld-view-shade" aria-hidden="true" />
        </div>

        <div className="ld-hero-copy" ref={copyRef} {...(mode !== 'tour' ? { inert: '' } : {})}>
          {/* the name is in the top bar, so the page's heading is for screen readers only */}
          <h1 className="ld-sr" id="ld-hero-name">
            {t(PROFILE.nameKo, PROFILE.nameEn)}
          </h1>

          <div className="ld-hero-intro">
            <p className="ld-hero-lede">
              {t('반복되는 수작업은 도구로 바꾸고, 결과는 데이터로 확인합니다.', 'I turn repetitive manual work into tools, and check the results with data.')}
            </p>
            <p className="ld-hero-now">
              <strong>{t(PROFILE.currentKo, PROFILE.currentEn)}</strong>
              <span>{t('2025.11 – 현재', 'Nov 2025 – present')}</span>
            </p>
            <button type="button" className="ld-link" onClick={toWork}>
              {t('프로젝트 바로 보기', 'Go to the projects')}
            </button>
          </div>

          <div className="ld-half ld-half--race" onPointerEnter={lean(-1)} onFocus={lean(-1)} onBlur={lean(0)}>
            <p className="ld-half-line">
              <span className="ld-half-name">{t('반은 레이스', 'Half racing')}</span>
              {canRace && <span className="ld-half-how">{t('빨간불 다섯 개가 모두 꺼지면 출발합니다.', 'Go when all five red lights are out.')}</span>}
            </p>
            <button type="button" ref={raceButton} className="ld-btn ld-btn--primary" onClick={() => enter('race')}>
              {raceLabel}
            </button>
          </div>

          <div className="ld-half ld-half--ball" onPointerEnter={lean(1)} onFocus={lean(1)} onBlur={lean(0)}>
            <p className="ld-half-line">
              <span className="ld-half-name">{t('반은 축구', 'Half football')}</span>
              {playable && <span className="ld-half-how">{t('맞힌 화면의 프로젝트가 열립니다.', 'Hit a screen and its project opens.')}</span>}
            </p>
            <button type="button" ref={shootButton} className="ld-btn ld-btn--light" onClick={() => enter('shoot')}>
              {ballLabel}
            </button>
          </div>

          <p className="ld-hero-note">
            {t('Red Bull Racing 팬으로서 만든 비공식 작업이며, 팀과는 관계가 없습니다.', 'An unofficial fan tribute to Red Bull Racing, not affiliated with the team.')}
          </p>
        </div>

        {mode === 'race' && <RaceStart engine={live ? engineRef.current : null} calls={calls} onDone={onEnterGarage} onBack={leave} />}
        {mode === 'shoot' && (
          <ShootOut engine={live ? engineRef.current : null} calls={calls} cards={TARGET_CARDS} onOpenProject={onOpenProject} onBack={leave} />
        )}
      </div>
    </section>
  );
});

export default LandingHero;
