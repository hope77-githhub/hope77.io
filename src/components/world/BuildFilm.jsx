import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { buildFilms, buildSeen, rememberBuild, stopWarming } from './buildFilms';

/** How long the last picture takes to give way to the live garage (matches .cw-build.is-leaving). */
const LEAVE_MS = 460;
/** The live garage starts drawing this long before the film ends, so its first frames are not seen. */
const WARM_UP_S = 0.7;
/** A film that has not started after this long is not waited for: the still picture stands in. */
const PATIENCE_MS = 3000;
/** Building the garage waits until this much of the first film is there, but not longer than ROLLING_BY_MS. */
const AHEAD_S = 8;
const ROLLING_BY_MS = 7000;
/** A film the browser has stopped halfway must not keep the visitor out for longer than this. */
const STUCK_MS = 1500;

/** Whether enough of the film has arrived to play on while nothing more comes in. */
const lasts = (film) => {
  const { buffered, currentTime, duration } = film;
  return buffered.length > 0 && buffered.end(buffered.length - 1) >= Math.min(duration - 0.1, currentTime + AHEAD_S);
};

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
 * @param {Function} onRolling  the film plays and lasts, so the page may now be held up by building the garage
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
  const [fed, setFed] = useState(false); // the first film has what it needs, so the others may load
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

  useLayoutEffect(stopWarming, []);

  // Building the garage holds the page up for seconds, and nothing more of a film arrives in that time. So the
  // building begins once the first film is on the screen and has enough in hand to play on through it.
  useEffect(() => {
    const roll = () => {
      setFed(true);
      calls.current.onRolling?.();
    };
    if (still) {
      const soon = setTimeout(roll, 120);
      return () => clearTimeout(soon);
    }
    const from = performance.now();
    const look = setInterval(() => {
      const { failed, left, shown: on } = state.current;
      const film = els.current[short ? 'hold' : 'build'];
      if (!failed && !left && !(on && film && lasts(film)) && performance.now() - from < ROLLING_BY_MS) return;
      clearInterval(look);
      roll();
    }, 60);
    return () => clearInterval(look);
  }, [still, short]);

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

  // ---------------------------------------------------------------- a film that stands still, and the end of the last one
  useEffect(() => {
    if (!shown) return undefined;
    let raf = 0;
    let before = performance.now();
    let stood = 0; // for how long the picture has not moved, leaving out the time the page itself was held up
    let pushed = false;
    let was = -1;
    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      const film = els.current[shown];
      if (!film) return;
      const at = film.currentTime;
      stood = at === was && !film.ended ? stood + Math.min(now - before, 100) : 0;
      before = now;
      was = at;
      if (shown === 'out') {
        const left = (film.duration || 2.1) - at;
        if (left < WARM_UP_S) warmUp();
        if (left < 0.06 || film.ended) leave();
      }
      if (stood <= STUCK_MS) return;
      if (shown !== 'out' && !pushed) {
        // start it again from where it stands
        pushed = true;
        stood = 0;
        film.currentTime = at;
        film.play().catch(() => {});
      } else if (state.current.ready) leave();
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
      preload={fed || name === (short ? 'hold' : 'build') ? 'auto' : 'none'}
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
