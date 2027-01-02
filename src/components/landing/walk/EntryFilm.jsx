import React, { useEffect, useRef, useState } from 'react';
import { AWAKE, GOES_IN, filmFor, filmShape } from './entry';

/** A film that has not begun after so long is not waited for, and one that stands still for so long is over, in ms. */
const PATIENCE = 6000;
const STUCK = 5000;
/** The page is open for so long, in ms, before it moves: the sentence in the sky is to be read first. */
const READ = 2200;
/** It begins with so much of it in hand, in seconds, so that it does not stop on the way, or with as much as the browser fetches of a film that stands still (Chrome: 2 MB); and with so much the page may be held up by putting up the building. */
const SETS_OFF = 2.5;
const AHEAD = 5;
/** Safari does not say how much it has of a film that stands still: that it will last is believed after so long, in ms. */
const BELIEVED = 1200;
/** The front gives way to the building, or comes back over it, in so many ms (.ld-front). */
const GOES = 480;

/** Resolves once the film's own picture is on the screen, so that none is missing between the still picture and the film. */
const onScreen = (film) =>
  new Promise((done) => {
    if (film.requestVideoFrameCallback) film.requestVideoFrameCallback(() => done());
    else requestAnimationFrame(() => requestAnimationFrame(done));
  });
const inHand = ({ buffered, currentTime, duration }, secs) => buffered.length > 0 && buffered.end(buffered.length - 1) >= Math.min(duration - 0.1, currentTime + secs);

/**
 * What lies over the building while one is in front of it: the front as a picture, and the film that leads in. It goes when one is inside.
 *
 * @param {string} at             'front' one stands in front of the building; 'way' the film leads in; 'held' he is in, but the building is not there yet; or 'in'
 * @param {boolean} waits         it stands still for a while (something lies open over it)
 * @param {boolean} deep          it has gone down into the park: no words stand in the sky any more
 * @param {Function} still        (shape, theme) => the picture of the front
 * @param {Function} onSet        it is about to begin
 * @param {Function} onRolling    the film is on the screen and will last
 * @param {Function} onIn         it goes down into the park now
 * @param {Function} onAwake      the building is about to be seen
 * @param {Function} onEnd        (how) the film is over: 'played', or it could not be shown, as it came too slowly ('late') or the browser would not play it unasked ('refused')
 */
export default function EntryFilm({ at, waits, deep, theme, still, onSet, onRolling, onIn, onAwake, onEnd }) {
  const on = at !== 'in';
  const plays = at === 'way';
  const ref = useRef(null);
  const [there, setThere] = useState(on); // it stays until it has faded
  const [film, setFilm] = useState(null); // { src, wide, take }
  const takes = useRef(0); // every showing has an element of its own
  const [shown, setShown] = useState(false); // the film is over the still picture
  const first = useRef(true);
  const calls = useRef({});
  calls.current = { onSet, onRolling, onIn, onAwake, onEnd };

  useEffect(() => {
    if (on) {
      setThere(true);
      return undefined;
    }
    first.current = false;
    const gone = setTimeout(() => {
      setThere(false);
      setFilm(null);
      setShown(false);
    }, GOES);
    return () => clearTimeout(gone);
  }, [on]);

  // when it turns from day to night on the way, it sets off anew in the other light: what is written over it has changed its colour
  useEffect(() => {
    if (!plays) return;
    setShown(false);
    const shape = filmShape();
    const src = filmFor(shape, theme);
    if (src) {
      setFilm({ src, wide: shape === 'wide', take: (takes.current += 1) });
      calls.current.onSet();
    } else calls.current.onEnd('late');
  }, [plays, theme]);

  // back in front of it: the first picture again
  useEffect(() => {
    if (at === 'front') setShown(false);
  }, [at]);

  const waiting = useRef(waits);
  waiting.current = waits;
  useEffect(() => {
    const el = ref.current;
    if (!film || !plays || !el) return undefined;
    let raf = 0;
    let over = false;
    const end = (how) => {
      if (over) return;
      over = true;
      cancelAnimationFrame(raf);
      if (how !== 'played') setFilm(null);
      calls.current.onEnd(how);
    };
    const told = {};
    const once = (what) => {
      if (told[what]) return;
      told[what] = true;
      calls.current[what]();
    };
    let loads = false;
    let lasts = 0; // since when the browser says that it will last
    let began = 0;
    let moved = performance.now(); // when it last went on
    let was = -1;
    let before = performance.now();
    let waited = 0; // without the time the page was away, or something lay open over it
    const look = (now) => {
      if (over) return;
      raf = requestAnimationFrame(look);
      if (!waiting.current) waited += Math.min(now - before, 200);
      before = now;
      const t = el.currentTime;
      if (t !== was || waiting.current || document.hidden) moved = now;
      was = t;
      if (!began) {
        if (el.readyState < 4 || !loads) lasts = 0;
        else lasts ||= now;
        if (waiting.current) return;
        if (waited > PATIENCE) end('late');
        else if (loads && now > READ && ((lasts && (inHand(el, SETS_OFF) || el.networkState === el.NETWORK_IDLE || now - lasts > BELIEVED)) || inHand(el, AHEAD))) {
          began = moved = now;
          el.play()
            .then(() => onScreen(el))
            .then(
              () => !over && setShown(true),
              // stopped before it had begun, it begins once more
              (err) => (err?.name === 'AbortError' ? (began = 0) : end('refused'))
            );
        }
        return;
      }
      if (inHand(el, AHEAD) || (!el.buffered.length && t > 1)) once('onRolling');
      if (t > GOES_IN) once('onIn');
      if (el.duration - t < AWAKE) once('onAwake');
      if (el.ended || now - moved > STUCK) end('played');
      // the page was away, or the browser has stopped it
      else if (el.paused && !waiting.current && !document.hidden) el.play().catch(() => {});
    };
    raf = requestAnimationFrame(look);
    el.currentTime = 0;
    // some browsers fetch nothing of a film before it is asked to play
    el.play().then(
      () => {
        if (over) return;
        el.pause();
        loads = true;
      },
      () => end('refused')
    );
    return () => {
      over = true;
      cancelAnimationFrame(raf);
      el.pause();
    };
  }, [film, plays]);
  // one that is not seen any more is not fetched any further either
  useEffect(() => {
    const el = ref.current;
    if (!film || !el) return undefined;
    return () => {
      el.removeAttribute('src');
      el.load();
    };
  }, [film]);
  useEffect(() => {
    if (waits) ref.current?.pause();
  }, [waits]);

  if (!on && !there) return null;
  return (
    <div className={`ld-front${on ? '' : ' is-off'}${first.current ? '' : ' is-again'}${deep ? ' is-deep' : ''}`} aria-hidden="true">
      <picture>
        <source media="(max-aspect-ratio: 13/10)" srcSet={still('tall', theme)} />
        <img className="ld-room-still" src={still('wide', theme)} alt="" fetchpriority="high" decoding="sync" draggable="false" />
      </picture>
      {film && <video key={film.take} ref={ref} className={`ld-front-film${film.wide ? ' is-wide' : ''}${shown ? ' is-on' : ''}`} src={film.src} muted playsInline preload="auto" disablePictureInPicture disableRemotePlayback tabIndex={-1} />}
    </div>
  );
}
