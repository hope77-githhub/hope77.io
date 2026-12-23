import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import PitCall from './PitCall';
import { GREEN_AT, STANDS_AT, pitFilms, pitStopSeen, rememberPitStop } from './pitFilms';

/** How long the last picture takes to give way to the live garage (matches .cw-pit.is-leaving). */
const LEAVE_MS = 460;
/** The live garage starts drawing this long before the film ends, so its first frames are not seen. */
const WARM_UP_S = 0.7;
/** A film that has not started after this long is not waited for: the still picture stands in. */
const PATIENCE_MS = 2500;
/** Building the garage waits for the first moving picture, but not longer than this. */
const ROLLING_BY_MS = 900;

/** The clock's wheels of ten digits: how long each takes to go round, tens first. */
const WHEELS_MS = [100000, 10000, 1000];
const DIGITS = Array.from({ length: 10 }, (_, i) => <span key={i}>{i}</span>);

/** Resolves once the film's own picture is on the screen, so swapping two films never shows a gap. */
const onScreen = (film) =>
  new Promise((done) => {
    if (film.requestVideoFrameCallback) film.requestVideoFrameCallback(() => done());
    else requestAnimationFrame(() => requestAnimationFrame(() => done()));
  });

/**
 * What the visitor sees while the garage is built: car #77's pit stop. It comes in, a wheel is changed,
 * and it stands on the red light until the garage is ready; then the light turns green and the car leaves,
 * uncovering the garage. The clock counts how long the car has really been standing.
 *
 * @param {boolean} ready       the garage can be shown
 * @param {boolean} still       no films: a photograph of the stop, then the garage (reduced motion)
 * @param {boolean} direct      the garage opens somewhere else than the pit lane, so the car does not leave
 * @param {boolean} call        the visitor calls the car in: a timing game on the first film (see PitCall)
 * @param {Function} onBack     out of that game, back to where the visitor came from
 * @param {Function} onRolling  the first picture is up, so the page may now be held up by building the garage
 * @param {Function} onWarmUp   the garage is about to be seen and should start drawing
 * @param {Function} onDone     nothing of this is left on the screen
 */
export default function PitStop({ ready, still = false, direct = false, call = false, onBack, onRolling, onWarmUp, onDone, onOpenList }) {
  const { t } = useLanguage();
  const films = useMemo(pitFilms, []);
  const game = call && !still && !direct;
  const [calling, setCalling] = useState(game); // the crew has not been sent in yet
  const [moving, setMoving] = useState(game); // the car has not come to rest yet
  const [skipped, setSkipped] = useState(false);
  const seen = useMemo(pitStopSeen, []);
  const short = direct || skipped || (!game && seen);
  const [shown, setShown] = useState(null); // the film on the screen: 'stop', 'hold', 'go', or none yet
  const [leaving, setLeaving] = useState(false);
  const els = useRef({});
  const clockRef = useRef(null);
  const speedRef = useRef(null);
  const state = useRef({ ready, shown: null, left: false, warmed: false, standing: 0 });
  state.current.ready = ready;
  const clock = useRef({ wheels: null, since: 0 });
  const calls = useRef({});
  calls.current = { onRolling, onWarmUp, onDone };

  const warmUp = useCallback(() => {
    if (state.current.warmed) return;
    state.current.warmed = true;
    calls.current.onWarmUp?.();
  }, []);

  const leave = useCallback(() => {
    if (state.current.left) return;
    state.current.left = true;
    warmUp();
    rememberPitStop();
    setLeaving(true);
    setTimeout(() => calls.current.onDone?.(), still ? 0 : LEAVE_MS);
  }, [still, warmUp]);

  /** Building the garage holds the page up, so the clock's wheels are turned by the compositor, not by a frame loop. */
  const startClock = useCallback((delay) => {
    if (clock.current.wheels || !clockRef.current) return;
    clock.current.since = performance.now() + delay;
    clock.current.wheels = [...clockRef.current.querySelectorAll('i')].map((wheel, i) =>
      wheel.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-100%)' }], {
        duration: WHEELS_MS[i],
        delay,
        easing: 'steps(10)',
        iterations: Infinity
      })
    );
  }, []);

  const play = useCallback(async (name) => {
    const film = els.current[name];
    if (!film || state.current.left) return false;
    try {
      film.currentTime = 0;
      await film.play();
      await onScreen(film);
    } catch {
      return false; // the browser would not play it (saving power or data)
    }
    if (state.current.left) return false;
    const before = state.current.shown;
    state.current.shown = name;
    setShown(name);
    if (name !== 'go') startClock(name === 'stop' ? Math.max(0, STANDS_AT - film.currentTime) * 1000 : 0);
    if (before && before !== name) els.current[before]?.pause();
    return true;
  }, [startClock]);

  // Building the garage holds the page up for seconds on a slow computer, and a film cannot start in that time.
  // One that already runs keeps running, so the building begins once the first film is on the screen; in the game,
  // once the crew is at work, so that nothing holds up the visitor's press.
  useEffect(() => {
    if (calling) return undefined;
    const roll = () => calls.current.onRolling?.();
    if (!shown) {
      const late = setTimeout(roll, still ? 120 : ROLLING_BY_MS);
      return () => clearTimeout(late);
    }
    let timer = 0;
    const raf = requestAnimationFrame(() => {
      timer = setTimeout(roll, 0);
    });
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [shown, still, calling]);

  /** On from the red light: away if the garage is ready, or wait here. */
  const release = useCallback(async () => {
    if (state.current.left || state.current.releasing) return;
    if (direct) {
      leave();
      return;
    }
    state.current.releasing = true;
    if (!(await play('go'))) leave();
  }, [direct, leave, play]);

  // ---------------------------------------------------------------- the order of the films
  useEffect(() => {
    if (still || calling) return undefined;
    const stop = els.current.stop;
    const first = short ? 'hold' : 'stop';
    let gone = false;
    const next = async () => {
      if (gone) return;
      if (state.current.ready) release();
      else await play('hold');
      if (!gone && state.current.ready) release();
    };
    stop?.addEventListener('ended', next);
    // after the game the film is running already
    const runs = state.current.shown === first ? Promise.resolve(true) : play(first);
    runs.then((ok) => {
      if (!gone && !ok) state.current.failed = true;
      if (!gone && state.current.ready && (!ok || short)) release();
    });
    const late = setTimeout(() => {
      if (state.current.shown || gone) return;
      state.current.failed = true;
      els.current[first]?.pause();
      if (state.current.ready) leave();
    }, PATIENCE_MS);
    return () => {
      gone = true;
      clearTimeout(late);
      stop?.removeEventListener('ended', next);
    };
  }, [still, calling, short, play, release, leave]);

  useEffect(() => {
    if (!ready) return;
    if (still) leave();
    else if (state.current.shown === 'hold') release();
    else if (state.current.failed && !state.current.shown) leave();
  }, [ready, still, release, leave]);

  // ---------------------------------------------------------------- the clock, and the end of the last film
  useEffect(() => {
    if (still) return undefined;
    let raf = 0;
    let stopped = false;
    let stuck = 0;
    let was = -1;
    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      const s = state.current;
      const { go } = els.current;
      const { wheels, since } = clock.current;
      if (wheels && !stopped && now - since >= WHEELS_MS[1]) clockRef.current?.classList.add('is-long');
      // the film goes a moment before this loop is told to stop
      if (s.shown === 'go' && go) {
        const at = go.currentTime;
        if (at >= GREEN_AT && !stopped) {
          stopped = true;
          wheels?.forEach((wheel) => wheel.pause());
        }
        const left = (go.duration || 2.2) - at;
        if (left < WARM_UP_S) warmUp();
        if (left < 0.06 || go.ended) leave();
        // a film the browser has stopped halfway must not keep the visitor out
        if (at !== was) stuck = now;
        else if (stuck && now - stuck > 1500) leave();
        was = at;
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [still, leave, warmUp]);

  const film = (name, extra = {}) => (
    <video
      ref={(el) => {
        els.current[name] = el;
        if (el) el.muted = true;
      }}
      className={`cw-film${shown === name ? ' is-on' : ''}`}
      src={films[name]}
      muted
      playsInline
      preload="auto"
      disablePictureInPicture
      tabIndex={-1}
      {...extra}
    />
  );

  const callFilm = useCallback(() => els.current.stop, []);
  const callStart = useCallback(() => play('stop'), [play]);

  return (
    <div className={`cw-pit${game ? ' is-call' : ''}${calling ? ' is-calling' : ''}${leaving ? ' is-leaving' : ''}${still ? ' is-still' : ''}`}>
      <div className="cw-pit-picture" aria-hidden="true">
        <img src={still || short ? films.stand : films.first} alt="" fetchpriority="high" />
        {!still && (
          <>
            {!direct && film('go')}
            {film('hold', { loop: true })}
            {!short && film('stop')}
          </>
        )}
      </div>

      <div className="cw-pit-bar">
        {!still && (
          <p className={`cw-pit-clock${moving ? ' is-moving' : ''}`} aria-hidden="true">
            <b>#77</b>
            {moving && (
              <span className="cw-pit-speed">
                <strong ref={speedRef}>80</strong> km/h
              </span>
            )}
            <span>{t('정지', 'Stopped')}</span>
            <strong ref={clockRef}>
              <i>{DIGITS}</i>
              <i>{DIGITS}</i>.<i>{DIGITS}</i>
            </strong>
            <span>{t('초', 's')}</span>
          </p>
        )}
        {!calling && (
          <p className="cw-pit-say" role="status">
            {ready ? t('개러지가 준비됐습니다.', 'The garage is ready.') : t('개러지 준비 중입니다.', 'Building the garage.')}
          </p>
        )}
        <div className="cw-pit-ways">
          {ready && !still && (
            <button type="button" className="cw-btn" onClick={leave}>
              {t('바로 들어가기', 'Go straight in')}
            </button>
          )}
          <button type="button" className="cw-loading-2d" onClick={onOpenList}>
            {t('가벼운 2D 화면으로 보기', 'Use the light 2D view instead')}
          </button>
        </div>
      </div>

      {game && shown !== 'go' && (
        <PitCall
          film={callFilm}
          start={callStart}
          speedRef={speedRef}
          onStands={() => setMoving(false)}
          onCalled={() => setCalling(false)}
          onSkip={() => {
            setSkipped(true);
            setMoving(false);
            setCalling(false);
          }}
          onBack={onBack}
        />
      )}
    </div>
  );
}
