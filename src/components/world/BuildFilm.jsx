import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { buildFilms, buildSeen, rememberBuild } from './buildFilms';

/** How long the last picture takes to give way to the live garage (matches .cw-build.is-leaving). */
const LEAVE_MS = 460;
/** The live garage starts drawing this long before the film ends, so its first frames are not seen. */
const WARM_UP_S = 0.7;
/** A film that has not started after this long is not waited for: the still picture stands in. */
const PATIENCE_MS = 2500;
/** Building the garage waits for the first moving picture, but not longer than this. */
const ROLLING_BY_MS = 900;
/** A film the browser has stopped halfway must not keep the visitor out for longer than this. */
const STUCK_MS = 1500;

/** Resolves once the film's own picture is on the screen, so swapping two films never shows a gap. */
const onScreen = (film) =>
  new Promise((done) => {
    if (film.requestVideoFrameCallback) film.requestVideoFrameCallback(() => done());
    else requestAnimationFrame(() => requestAnimationFrame(() => done()));
  });

/**
 * What the visitor sees while the garage is built: car #77 is put together out of its parts. The finished car
 * stands there until the garage is ready; then the lens draws back from it, and the film ends in the garage's
 * own first picture.
 *
 * @param {boolean} ready       the garage can be shown
 * @param {boolean} still       no films: a photograph of the car, then the garage (reduced motion)
 * @param {boolean} direct      the garage opens somewhere else than in front of the car, so the lens does not draw back
 * @param {Function} onRolling  the first picture is up, so the page may now be held up by building the garage
 * @param {Function} onWarmUp   the garage is about to be seen and should start drawing
 * @param {Function} onDone     nothing of this is left on the screen
 */
export default function BuildFilm({ ready, still = false, direct = false, onRolling, onWarmUp, onDone }) {
  const { t } = useLanguage();
  const { theme } = useTheme();
  const films = useMemo(buildFilms, []);
  const seen = useMemo(buildSeen, []);
  const short = direct || seen;
  const [shown, setShown] = useState(null); // the film on the screen: 'build', 'hold', 'out', or none yet
  const [leaving, setLeaving] = useState(false);
  // by night or by day, until the lane comes into view
  const light = useRef(theme);
  if (shown !== 'out') light.current = theme;
  const els = useRef({});
  const state = useRef({ ready, shown: null, left: false, warmed: false });
  state.current.ready = ready;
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
    rememberBuild();
    setLeaving(true);
    setTimeout(() => calls.current.onDone?.(), still ? 0 : LEAVE_MS);
  }, [still, warmUp]);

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
    if (before && before !== name) els.current[before]?.pause();
    return true;
  }, []);

  // Building the garage holds the page up for seconds on a slow computer, and a film cannot start in that time.
  // One that already runs keeps running, so the building begins once the first film is on the screen.
  useEffect(() => {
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
  }, [shown, still]);

  /** On from the finished car: back to where the live garage begins. */
  const release = useCallback(async () => {
    if (state.current.left || state.current.releasing) return;
    if (direct) {
      leave();
      return;
    }
    state.current.releasing = true;
    if (!(await play('out'))) leave();
  }, [direct, leave, play]);

  // ---------------------------------------------------------------- the order of the films
  useEffect(() => {
    if (still) return undefined;
    const { build } = els.current;
    const first = short ? 'hold' : 'build';
    let gone = false;
    const next = async () => {
      if (gone) return;
      if (!state.current.ready) await play('hold');
      if (!gone && state.current.ready) release();
    };
    build?.addEventListener('ended', next);
    play(first).then((ok) => {
      if (gone) return;
      if (!ok) state.current.failed = true;
      if (state.current.ready && (!ok || short)) release();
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
      build?.removeEventListener('ended', next);
    };
  }, [still, short, play, release, leave]);

  useEffect(() => {
    if (!ready) return;
    if (still) leave();
    else if (state.current.shown === 'hold') release();
    else if (state.current.failed && !state.current.shown) leave();
  }, [ready, still, release, leave]);

  // ---------------------------------------------------------------- the end of the last film
  useEffect(() => {
    if (shown !== 'out') return undefined;
    let raf = 0;
    let stuck = 0;
    let was = -1;
    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      const film = els.current.out;
      if (!film) return;
      const at = film.currentTime;
      const left = (film.duration || 2.1) - at;
      if (left < WARM_UP_S) warmUp();
      if (left < 0.06 || film.ended) leave();
      if (at !== was) stuck = now;
      else if (now - stuck > STUCK_MS) leave();
      was = at;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [shown, leave, warmUp]);

  const film = (name, src, extra = {}) => (
    <video
      ref={(el) => {
        els.current[name] = el;
        if (el) el.muted = true;
      }}
      className={`cw-film${shown === name ? ' is-on' : ''}`}
      src={src}
      muted
      playsInline
      preload="auto"
      disablePictureInPicture
      tabIndex={-1}
      {...extra}
    />
  );
  // the car is finished, or stands still, and the garage is not there yet
  const waits = !ready && (still || shown === 'hold');

  return (
    <div className={`cw-build${leaving ? ' is-leaving' : ''}${still ? ' is-still' : ''}${!still && !short ? ' is-studio' : ''}`}>
      <div className="cw-build-picture" aria-hidden="true">
        <img src={still || short ? films.stand : films.first} alt="" fetchpriority="high" />
        {!still && (
          <>
            {!direct && film('out', films.out[light.current])}
            {film('hold', films.hold, { loop: true })}
            {!short && film('build', films.build)}
          </>
        )}
      </div>
      {ready && shown === 'build' && !leaving && (
        <button type="button" className="cw-btn cw-skip" onClick={leave}>
          {t('건너뛰기', 'Skip')}
        </button>
      )}
      <p className={`cw-build-say${waits ? ' is-on' : ''}`} role="status">
        {ready ? t('개러지가 준비됐습니다.', 'The garage is ready.') : t('개러지 준비 중입니다.', 'Building the garage.')}
      </p>
    </div>
  );
}
