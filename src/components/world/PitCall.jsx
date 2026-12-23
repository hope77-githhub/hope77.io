import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { STANDS_AT, bestCall, keepCall } from './pitFilms';

/** The words stand this long before the car comes in, so they can be read. */
const READ_MS = 1900;
/** A film that cannot run after this long is not waited for: the pit stop goes on without the game. */
const READY_BY_MS = 9000;
/** Not called yet: the film waits here, on the standing car, and goes on by itself after a while. */
const WAITS_AT = 1.76;
const WAITS_MS = 2200;
/** From here on the film shows the wheel (seconds into it). */
const WHEEL_AT = 1.9;
/** The speed on the screen: the pit lane's limit, and when the car starts to brake for its box. */
const LIMIT_KMH = 80;
const BRAKES_AT = 0.3;
/** This near to the moment counts as the moment itself. */
const SPOT_ON_MS = 50;

const speedAt = (at) => Math.round(LIMIT_KMH * Math.min(1, Math.max(0, (STANDS_AT - at) / (STANDS_AT - BRAKES_AT))));
const secs = (ms) => (Math.abs(ms) / 1000).toFixed(3);

/**
 * The timing game in the pit stop: car #77 comes down the pit lane, and the visitor sends the crew in at the
 * moment it stands. It is played on the film itself. Pressed late, the car really has to wait for its crew;
 * then the wheel is changed and the garage follows, without a cut.
 *
 * @param {Function} film      gives the film's element
 * @param {Function} start     puts the film on the screen from its beginning; resolves to whether it runs
 * @param {object} speedRef    where the car's speed is written
 * @param {Function} onStands  the car has come to rest
 * @param {Function} onCalled  the crew is at work: the rest of the pit stop goes on by itself
 * @param {Function} onSkip    no game: straight on to the garage
 * @param {Function} onBack    back to where the visitor came from
 */
export default function PitCall({ film, start, speedRef, onStands, onCalled, onSkip, onBack }) {
  const { t } = useLanguage();
  const [phase, setPhase] = useState('wait'); // 'wait', 'in', 'late', 'called' or 'skipped'
  const [result, setResult] = useState(null); // { ms, best, record } or { missed }
  const goRef = useRef(null);
  const now = useRef({ phase: 'wait', stopAt: 0, standing: false, over: false, timer: 0 });
  const calls = useRef({});
  calls.current = { film, start, onStands, onCalled, onSkip, onBack };

  const enter = useCallback((next) => {
    now.current.phase = next;
    setPhase(next);
  }, []);

  const skip = useCallback(() => {
    if (now.current.over) return;
    now.current.over = true;
    clearTimeout(now.current.timer);
    enter('skipped');
    calls.current.onSkip();
  }, [enter]);

  /** The crew goes to work: at once if the car stands, or as soon as it does. */
  const work = useCallback(() => {
    const s = now.current;
    if (s.over || !s.standing) return;
    s.over = true;
    clearTimeout(s.timer);
    const el = calls.current.film();
    if (el?.paused) {
      // the browser will not go on with the film: do without it
      el.play().catch(() => calls.current.onSkip());
    }
    calls.current.onCalled();
  }, []);

  const press = useCallback(
    (stamp) => {
      const s = now.current;
      if ((s.phase !== 'in' && s.phase !== 'late') || !s.stopAt) return;
      const ms = Math.round(stamp - s.stopAt);
      const was = bestCall();
      const off = Math.abs(ms);
      if (was == null || off < was) keepCall(off);
      setResult({ ms, best: was == null ? off : Math.min(was, off), first: was == null, record: was != null && off < was });
      enter('called');
      work();
    },
    [enter, work]
  );

  // ---------------------------------------------------------------- the film, picture by picture
  useEffect(() => {
    const s = now.current;
    const el = calls.current.film();
    let gone = false;
    let handle = 0;
    let timer = 0;
    const byFrame = Boolean(el?.requestVideoFrameCallback);

    const see = (seenAt, at) => {
      if (s.over || (s.phase !== 'in' && s.phase !== 'called')) return;
      if (speedRef.current) speedRef.current.textContent = String(speedAt(at));
      if (at < STANDS_AT) {
        // when the car will stand, by the clock that the press is measured with; evened out over the pictures
        const guess = seenAt + (STANDS_AT - at) * 1000;
        s.stopAt = s.stopAt ? s.stopAt + (guess - s.stopAt) * 0.25 : guess;
        return;
      }
      if (!s.standing) {
        s.standing = true;
        calls.current.onStands();
      }
      if (s.phase === 'called') work();
      else if (at >= WHEEL_AT) miss(); // the window was hidden meanwhile
      else if (at >= WAITS_AT) {
        el.pause();
        enter('late');
        s.timer = setTimeout(miss, WAITS_MS);
      }
    };
    const miss = () => {
      if (gone || s.over) return;
      setResult({ missed: true });
      enter('called');
      work();
    };
    const next = () => {
      if (gone || s.over) return;
      handle = byFrame
        ? el.requestVideoFrameCallback((_, meta) => {
            see(meta.expectedDisplayTime, meta.mediaTime);
            next();
          })
        : requestAnimationFrame((at) => {
            see(at, el.currentTime);
            next();
          });
    };

    // A phone fetches a film only once it is played: run it for a moment, out of sight, to know that it can.
    const read = new Promise((done) => {
      timer = setTimeout(done, READ_MS);
    });
    const late = setTimeout(() => !gone && s.phase === 'wait' && skip(), READY_BY_MS);
    const able = el ? el.play().then(() => el.pause()) : Promise.reject(new Error('no film'));
    Promise.all([able, read])
      .then(() => {
        if (gone || s.over) return undefined;
        enter('in');
        next();
        return calls.current.start().then((ok) => {
          if (!ok && !gone) skip();
        });
      })
      .catch(() => !gone && skip());

    return () => {
      gone = true;
      clearTimeout(timer);
      clearTimeout(late);
      clearTimeout(s.timer);
      if (byFrame) el.cancelVideoFrameCallback(handle);
      else cancelAnimationFrame(handle);
    };
  }, [enter, skip, work, speedRef]);

  // ---------------------------------------------------------------- anywhere on the screen, the space bar or Enter
  const playing = phase === 'wait' || phase === 'in' || phase === 'late';
  useEffect(() => {
    if (!playing) return undefined;
    goRef.current?.focus({ preventScroll: true });
    const covered = () => document.querySelector('.log-stream-overlay'); // the Pit Wall is open over it
    const elsewhere = (e) => e.target.closest?.('[data-exit], header');
    const down = (e) => !covered() && !elsewhere(e) && press(e.timeStamp);
    const key = (e) => {
      if (covered()) return;
      if (e.key === 'Escape') calls.current.onBack();
      else if (!elsewhere(e) && (e.key === ' ' || e.key === 'Enter') && !e.repeat) {
        e.preventDefault();
        press(e.timeStamp);
      }
    };
    window.addEventListener('pointerdown', down);
    window.addEventListener('keydown', key);
    return () => {
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('keydown', key);
    };
  }, [playing, press]);

  if (phase === 'skipped') return null;

  const verdict = () => {
    const { ms, best, first, record } = result;
    const how =
      Math.abs(ms) <= SPOT_ON_MS
        ? t('차가 멈춘 바로 그 순간입니다.', 'Right as the car stopped.')
        : ms < 0
          ? t('빨랐습니다. 차가 아직 움직이고 있었습니다.', 'Early. The car was still moving.')
          : t('늦었습니다. 차가 크루를 기다렸습니다.', 'Late. The car waited for its crew.');
    const mark = first
      ? t('첫 기록입니다.', 'Your first time.')
      : record
        ? t('내 기록을 새로 세웠습니다.', 'A new personal best.')
        : t(`내 최고 기록은 ${secs(best)}초 차이입니다.`, `Your best is ${secs(best)} s off.`);
    return (
      <p className="cw-call-result">
        <b>{t(`${secs(ms)}초 차이`, `${secs(ms)} s off`)}</b>
        <span>{how}</span>
        <span>{mark}</span>
      </p>
    );
  };

  return (
    <div className={`cw-call is-${phase}`}>
      {playing && (
        <div className="cw-call-bar">
          <button type="button" className="cw-btn" data-exit onClick={onBack}>
            {t('돌아가기', 'Back')}
          </button>
          <button type="button" className="cw-btn" data-exit onClick={skip}>
            {t('바로 들어가기', 'Go straight in')}
          </button>
        </div>
      )}

      <div className="cw-call-say" role="status">
        {(phase === 'wait' || phase === 'in') && (
          <p className="cw-call-line">{t('#77이 들어옵니다. 차가 멈추는 순간 누르세요.', '#77 is coming in. Press the moment it stops.')}</p>
        )}
        {phase === 'late' && <p className="cw-call-line">{t('차가 섰습니다. 지금 누르세요.', 'The car stands. Press now.')}</p>}
        {result && (result.missed ? <p className="cw-call-line">{t('크루가 먼저 시작했습니다.', 'The crew started without you.')}</p> : verdict())}
      </div>

      {playing && (
        <button type="button" ref={goRef} className="cw-call-go" onClick={(e) => press(e.timeStamp)}>
          {t('지금', 'Now')}
        </button>
      )}
    </div>
  );
}
