import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';

const BEST_KEY = 'hope77.start';
/** With nobody at the button, the car goes by itself this long after the lights. */
const PATIENCE_MS = 2600;
const FADE_MS = 260;

export const readBest = () => {
  try {
    const v = Number(window.localStorage.getItem(BEST_KEY));
    return v > 0 ? v : null;
  } catch {
    return null;
  }
};
const secs = (ms) => (ms / 1000).toFixed(3);

/**
 * The start: five red lights come on one after another, then go out after a random wait. How quickly the
 * visitor presses is their reaction time, and the press sends the car off down the straight and into the
 * 3D garage. Pressing too early starts the count again.
 */
export default function RaceStart({ engine, calls, onDone, onBack }) {
  const { t } = useLanguage();
  const [phase, setPhase] = useState('wait'); // 'wait', 'early', 'go' or 'launch'
  const [time, setTime] = useState(null);
  const [best, setBest] = useState(readBest);
  const [record, setRecord] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const speedRef = useRef(null);
  const goRef = useRef(null);
  const timers = useRef([]);
  const phaseRef = useRef(phase);
  phaseRef.current = phase;

  const done = useRef(onDone);
  done.current = onDone;

  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms));
  const finish = useCallback(() => {
    setLeaving(true);
    later(() => done.current(), FADE_MS);
  }, []);

  useEffect(() => {
    calls.current = {
      onLights: (n) => {
        if (n === 1) setPhase('wait');
      },
      onLightsOut: () => {
        setPhase('go');
        later(() => {
          if (phaseRef.current !== 'go') return;
          engine?.launch();
          setPhase('launch');
        }, PATIENCE_MS);
      },
      onSpeed: (kmh) => {
        if (speedRef.current) speedRef.current.textContent = String(Math.round(kmh));
      },
      onLaunched: finish
    };
    goRef.current?.focus({ preventScroll: true });
    const all = timers.current;
    return () => all.forEach(clearTimeout);
  }, [engine, calls, finish]);

  const press = useCallback(
    (stamp) => {
      const hit = engine?.press(stamp);
      if (!hit) return;
      if (hit.kind === 'early') {
        setPhase('early');
        return;
      }
      const ms = Math.round(hit.ms);
      setTime(ms);
      setPhase('launch');
      const was = readBest();
      if (!was || ms < was) {
        setRecord(Boolean(was));
        setBest(ms);
        try {
          window.localStorage.setItem(BEST_KEY, String(ms));
        } catch {
          // private mode: the time is shown, not kept
        }
      }
    },
    [engine]
  );

  // anywhere on the screen, the space bar or Enter
  useEffect(() => {
    const down = (e) => {
      if (!e.target.closest?.('[data-exit], header')) press(e.timeStamp);
    };
    const key = (e) => {
      if (e.repeat || (e.key !== ' ' && e.key !== 'Enter') || e.target.closest?.('[data-exit], header')) return;
      e.preventDefault();
      press(e.timeStamp);
    };
    window.addEventListener('pointerdown', down);
    window.addEventListener('keydown', key);
    return () => {
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('keydown', key);
    };
  }, [press]);

  const said = {
    wait: t('빨간불 다섯 개가 모두 꺼지는 순간 누르세요.', 'Press the moment all five red lights go out.'),
    early: t('불이 꺼지기 전에 눌렀습니다. 처음부터 다시 켭니다.', 'That was before the lights went out. They start again.'),
    go: t('지금 누르세요!', 'Now!'),
    launch: time == null ? t('차가 먼저 출발했습니다.', 'The car went without you.') : null
  }[phase];

  return (
    <div className={`ld-game ld-race is-${phase}${leaving ? ' is-leaving' : ''}`}>
      <div className="ld-game-bar">
        <button type="button" className="ld-btn ld-btn--quiet ld-btn--small" data-exit onClick={onBack}>
          {t('돌아가기', 'Back')}
        </button>
        <button type="button" className="ld-btn ld-btn--quiet ld-btn--small" data-exit onClick={finish}>
          {t('기다리지 않고 들어가기', 'Skip to the garage')}
        </button>
      </div>

      <div className="ld-game-say" role="status">
        {!engine && <p className="ld-game-line">{t('트랙을 준비하고 있습니다.', 'Getting the track ready.')}</p>}
        {engine && said && (
          <p className="ld-game-line" key={phase}>
            {said}
          </p>
        )}
        {phase === 'launch' && time != null && (
          <p className="ld-race-time">
            <b>{t(`${secs(time)}초`, `${secs(time)} s`)}</b>
            <span>
              {record ? t('내 기록을 새로 세웠습니다.', 'A new personal best.') : best === time ? t('첫 기록입니다.', 'Your first time.') : t(`내 최고 기록은 ${secs(best)}초입니다.`, `Your best is ${secs(best)} s.`)}
            </span>
          </p>
        )}
      </div>

      {phase === 'launch' ? (
        <p className="ld-race-speed" aria-hidden="true">
          <b ref={speedRef}>0</b> km/h
        </p>
      ) : (
        <button type="button" ref={goRef} className="ld-race-go">
          {t('출발', 'Go')}
        </button>
      )}
      <div className="ld-game-veil" aria-hidden="true" />
    </div>
  );
}
