import { useCallback, useEffect, useRef, useState } from 'react';

/** Starts the download of a film that was left alone until now. */
const fetchFilm = (v) => {
  if (v.preload === 'auto') return;
  v.preload = 'auto';
  if (v.readyState < 1) v.load();
};

/**
 * Plays one clip that was filmed by several cameras. Every camera is a film of its own; the one on show leads,
 * and another takes over at the same picture. A film is stepped through by seeking, one seek at a time: a
 * slider that moves faster than the film can follow only ever waits for its latest place.
 *
 * @param {object} clip      see data/replays
 * @param {boolean} near     close enough to fetch the films
 * @param {boolean} here     the visitor stands at the screen: it plays by itself the first time
 * @param {boolean} still    no motion that was not asked for: rests at the first mark instead
 */
export default function useReplay(clip, { near, here, still }) {
  const films = useRef([]);
  const want = useRef(null); // the picture that is being sought, and one that came in after it
  const next = useRef(null);
  const from = useRef(-1); // playing began here: the mark there does not stop it again
  const started = useRef(false);
  const first = clip.marks[0]?.frame ?? 0;
  const [cam, setCam] = useState(0);
  const [view, setView] = useState(-1); // the camera on show: the chosen one, once its picture is there
  const [frame, setFrame] = useState(still ? first : 0);
  const [playing, setPlaying] = useState(false);
  const now = useRef({ cam: 0, frame, playing: false });
  now.current = { cam, frame, playing };
  const last = clip.frames - 1;

  const film = (i = now.current.cam) => films.current[i];
  const timeOf = useCallback((f) => (f + 0.5) / clip.fps, [clip]);

  const seek = useCallback(
    (f, i) => {
      const v = film(i);
      if (!v) return;
      if (v.readyState < 1) {
        want.current = f; // taken up when the film knows its length
        fetchFilm(v);
        return;
      }
      if (v.seeking) {
        next.current = f;
        return;
      }
      if (Math.abs(v.currentTime - timeOf(f)) > 0.004) v.currentTime = timeOf(f);
    },
    [timeOf]
  );

  const pause = useCallback(() => {
    film()?.pause();
    setPlaying(false);
  }, []);

  /** Rests at one picture. */
  const show = useCallback(
    (f) => {
      const to = Math.max(0, Math.min(last, f));
      started.current = true;
      pause();
      now.current.frame = to;
      setFrame(to);
      seek(to);
    },
    [last, pause, seek]
  );
  const step = useCallback((by) => show(now.current.frame + by), [show]);

  const play = useCallback(() => {
    started.current = true;
    const v = film();
    if (!v) return;
    let at = now.current.frame;
    if (at >= last) {
      at = 0;
      now.current.frame = 0;
      setFrame(0);
    }
    from.current = at;
    next.current = null;
    if (v.readyState < 1) want.current = at;
    else if (Math.abs(v.currentTime - timeOf(at)) > 0.02) v.currentTime = timeOf(at);
    setPlaying(true);
    v.play().catch((err) => {
      // turned off again before it began, or not allowed to play by itself
      if (err?.name !== 'AbortError') setPlaying(false);
    });
  }, [last, timeOf]);

  /** Another camera, at the same picture. */
  const choose = useCallback(
    (i) => {
      const was = now.current;
      if (i === was.cam) return;
      const v = film(i);
      film()?.pause();
      now.current.cam = i;
      setCam(i);
      fetchFilm(v);
      next.current = null;
      if (v.readyState < 1) want.current = was.frame;
      else if (v.seeking || Math.abs(v.currentTime - timeOf(was.frame)) > 0.004) v.currentTime = timeOf(was.frame);
      else setView(i);
      if (was.playing) {
        from.current = was.frame;
        v.play().catch(() => {});
      }
    },
    [timeOf]
  );

  // what the films say
  const hear = (i) => ({
    onLoadedMetadata: (e) => {
      const f = i === now.current.cam && want.current != null ? want.current : now.current.frame;
      if (i === now.current.cam) want.current = null;
      e.currentTarget.currentTime = timeOf(f);
    },
    onSeeked: () => {
      if (i !== now.current.cam) return;
      setView(i);
      if (next.current == null) return;
      const f = next.current;
      next.current = null;
      seek(f);
    },
    onEnded: () => {
      if (i !== now.current.cam) return;
      setPlaying(false);
      setFrame(last);
    }
  });

  // while it plays: which picture is on, and stopping at a mark
  useEffect(() => {
    if (!playing) return undefined;
    let raf = 0;
    const look = () => {
      raf = requestAnimationFrame(look);
      const v = film();
      if (!v || v.seeking || v.readyState < 2) return;
      const f = Math.min(last, Math.floor(v.currentTime * clip.fps + 0.02));
      const mark = clip.marks.find((m) => m.hold && m.frame > from.current && m.frame <= f);
      if (mark) {
        show(mark.frame);
        return;
      }
      if (f !== now.current.frame) setFrame(f);
    };
    raf = requestAnimationFrame(look);
    return () => cancelAnimationFrame(raf);
  }, [playing, clip, last, show]);

  // fetched on the way there: the first camera at once, the others after it
  useEffect(() => {
    if (!near || navigator.connection?.saveData) return;
    const v = films.current[0];
    if (v) fetchFilm(v);
  }, [near, clip]);
  const lead = view >= 0;
  useEffect(() => {
    if (!here || !lead || navigator.connection?.saveData) return;
    films.current.forEach((v) => v && fetchFilm(v));
  }, [here, lead]);

  useEffect(() => {
    if (!here) {
      pause();
      return;
    }
    if (!started.current && !still) play();
  }, [here, still, play, pause]);

  return { films, hear, view, cam, frame, playing, last, play, pause, show, step, choose };
}
