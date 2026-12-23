import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { REPLAYS } from '../../../data/replays';
import { indexOf } from './stops';
import wallFilm from '../../../assets/video/replay/wall.mp4';
import useReplay from './useReplay';
import Words from './Words';

/** Seconds from the first moment, before it and after. */
const signed = (n) => `${n < -0.004 ? '−' : n > 0.004 ? '+' : ''}${Math.abs(n).toFixed(2)}`;

/** Play, one picture back and on, the length of the clip with its moments, and the cameras. */
function Desk({ clip, replay }) {
  const { t } = useLanguage();
  const { cam, frame, playing, last, play, pause, show, step, choose } = replay;
  const secs = clip.times ? signed(clip.times[frame]) : (frame / clip.fps).toFixed(2);
  const real = clip.times && Math.round((clip.times[Math.min(last, frame + 1)] - clip.times[Math.min(last, frame + 1) - 1]) * clip.fps * 100);
  return (
    <div className="ld-desk">
      <div className="ld-desk-keys">
        <button type="button" onClick={() => step(-1)} disabled={frame === 0} aria-label={t('한 장면 뒤로', 'One picture back')}>
          <i className="fas fa-backward-step" aria-hidden="true" />
        </button>
        <button type="button" className="ld-desk-play" onClick={playing ? pause : play} aria-label={playing ? t('멈춤', 'Pause') : t('재생', 'Play')}>
          <i className={`fas ${playing ? 'fa-pause' : 'fa-play'}`} aria-hidden="true" />
        </button>
        <button type="button" onClick={() => step(1)} disabled={frame === last} aria-label={t('한 장면 앞으로', 'One picture on')}>
          <i className="fas fa-forward-step" aria-hidden="true" />
        </button>
      </div>
      <div className="ld-desk-line" style={{ '--at': frame / last }}>
        <input
          type="range"
          min="0"
          max={last}
          value={frame}
          onChange={(e) => show(Number(e.target.value))}
          aria-label={t('리플레이 위치', 'Place in the replay')}
          aria-valuetext={t(`${secs}초`, `${secs} seconds`)}
        />
        {clip.marks.map((m) => (
          <button key={m.frame} type="button" className={`ld-desk-mark${m.frame === frame ? ' is-on' : ''}${m.frame === last ? ' is-end' : ''}`} style={{ '--to': m.frame / last }} onClick={() => show(m.frame)}>
            {t(m.ko, m.en)}
          </button>
        ))}
      </div>
      <p className="ld-desk-clock" aria-hidden="true">
        <b>{t(`${secs}초`, `${secs} s`)}</b>
        {real ? <span>{t(`실제 속도의 ${real}%`, `${real}% of real speed`)}</span> : null}
      </p>
      {clip.cams.length > 1 && (
        <div className="ld-desk-cams" role="group" aria-label={t('카메라', 'Camera')}>
          {clip.cams.map((c, i) => (
            <button key={c.id} type="button" className={cam === i ? 'is-on' : ''} aria-pressed={cam === i} onClick={() => choose(i)}>
              {t(c.ko, c.en)}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/** The picture itself, and what is drawn on it while it rests at one of its moments. */
function Picture({ clip, replay, tall, picked, onPick, children }) {
  const { t } = useLanguage();
  const { films, hear, view, cam, frame, playing, play, pause } = replay;
  const id = clip.cams[cam].id;
  const mark = !playing && view === cam ? clip.marks.find((m) => m.frame === frame && m.draw) : null;
  const drawing = mark?.draw(id, tall);
  return (
    <div className="ld-scr ld-scr--review">
      {/* the picture is a large button for a hand; the keyboard has the one on the desk */}
      <div className="ld-film" onClick={playing ? pause : play}>
        <img src={clip.poster} alt={t(clip.altKo, clip.altEn)} loading="lazy" decoding="async" />
        {clip.cams.map((c, i) => (
          <video key={c.id} ref={(el) => (films.current[i] = el)} className={view === i ? 'is-on' : ''} src={c.src} muted playsInline preload="none" disablePictureInPicture tabIndex={-1} aria-hidden="true" {...hear(i)} />
        ))}
      </div>
      {drawing && (
        <div className="ld-judge" key={`${mark.frame}${id}`} aria-hidden="true">
          <svg viewBox="0 0 1600 900" preserveAspectRatio="none">
            {drawing.shapes.map((s, i) => (
              <path key={i} className={`is-${s.kind}`} d={s.d} />
            ))}
            {drawing.tags.map((g) => g.lead && <path key={g.kind} className={`is-lead is-lead-${g.kind}`} d={g.lead} />)}
          </svg>
          {mark.draw.cut?.[id] && <img src={mark.draw.cut[id]} alt="" />}
          {drawing.tags.map(
            (g) =>
              !g.man && (
                <span key={g.kind} className={`is-${g.kind}`} style={{ left: `${g.at[0] / 16}%`, top: `${g.at[1] / 9}%`, '--in': `${g.at[0] / -16}%` }}>
                  {t(g.ko, g.en)}
                </span>
              )
          )}
        </div>
      )}
      {drawing?.tags.some((g) => g.man) && (
        <div className="ld-men" key={`men${mark.frame}`} role="group" aria-label={t('선수', 'Players')}>
          {drawing.tags.map((g) => (
            <button key={g.key} type="button" className={`is-${g.tone}${picked === g.man ? ' is-on' : ''}`} aria-pressed={picked === g.man} style={{ left: `${g.at[0] / 16}%`, top: `${g.at[1] / 9}%` }} onClick={() => onPick(picked === g.man ? null : g.man)}>
              <span className="ld-sr">{t(`${g.man}번 `, `Number ${g.man} `)}</span>
              <b>{t(g.ko, g.en)}</b>
              {g.moreKo && <span className="ld-men-more">{t(g.moreKo, g.moreEn)}</span>}
            </button>
          ))}
        </div>
      )}
      <p className="ld-film-note">{t(clip.noteKo, clip.noteEn)}</p>
      {children}
    </div>
  );
}

/** One clip: its picture on the review screen, and its words beside it. */
function Clip({ clip, choice, tall, surface, near, still, onOpenProject, ...words }) {
  const { t } = useLanguage();
  const replay = useReplay(clip, { near, here: words.here, still });
  const { frame } = replay;
  const first = clip.marks[0];
  const passed = clip.marks.filter((m) => frame >= m.frame).at(-1); // the moment on show, or the last one gone by
  const [far, setFar] = useState(still ? 0 : -1); // the furthest moment reached: what was found there stays found
  if (passed && clip.marks.indexOf(passed) > far) setFar(clip.marks.indexOf(passed));
  const [picked, setPicked] = useState(null); // the player pressed, by his number
  const told = passed && picked && clip.tell?.(picked, passed !== first);
  const score = (passed || first)?.score;

  return (
    <Words
      id="review"
      {...words}
      title={t(clip.titleKo, clip.titleEn)}
      before={
        <>
          {tall && <Desk clip={clip} replay={replay} />}
          {choice}
        </>
      }
      surfaces={
        <div className="ld-surf" ref={surface('review', { stop: indexOf('review') })}>
          <Picture clip={clip} replay={replay} tall={tall} picked={picked} onPick={setPicked}>
            {!tall && <Desk clip={clip} replay={replay} />}
          </Picture>
        </div>
      }
    >
      <p className="ld-words-text">{t(clip.textKo, clip.textEn)}</p>
      {score && (
        <p className={`ld-formation${passed ? '' : ' is-waiting'}`}>
          <b>{t(`${score.of}명 중 ${score.n}명`, `${score.n} of ${score.of}`)}</b>
          <span>{t(score.ko, score.en)}</span>
        </p>
      )}
      <p className="ld-try ld-try--two" role="status">
        {told ? t(told.ko, told.en) : passed ? t(passed.sayKo, passed.sayEn) : first?.hold ? t(`${first.ko} 순간에 멈춥니다.`, `It stops at the ${first.en.toLowerCase()}.`) : ''}
      </p>
      {clip.checks && (
        <ul className="ld-checks">
          {clip.checks.map((c) => (
            <li key={c.key} className={`is-${c.key} ${far < (c.mark ?? 0) ? 'is-waiting' : c.bad ? 'is-bad' : 'is-ok'}`}>
              <b>{t(c.ko, c.en)}</b>
              <span>{far < (c.mark ?? 0) && c.bad ? t('확인 전입니다.', 'Not checked yet.') : t(c.textKo, c.textEn)}</span>
            </li>
          ))}
        </ul>
      )}
      <div className="ld-actions">
        <button type="button" className="ld-btn ld-btn--light" onClick={() => onOpenProject(clip.projectId)}>
          {t('프로젝트 자세히 보기', 'Open the project')}
        </button>
      </div>
    </Words>
  );
}

/**
 * The review screen on the wall, with the three football projects: each is a clip made in 3D that stops at the
 * moment that counts and shows in the picture what is being judged. See data/replays for what it can play.
 */
export default function ReviewStop(props) {
  const { t } = useLanguage();
  const [at, setAt] = useState(0);
  const choice = REPLAYS.length > 1 && (
    <div className="ld-tabs" role="group" aria-label={t('축구 프로젝트', 'Football projects')}>
      {REPLAYS.map((c, i) => (
        <button key={c.id} type="button" className={at === i ? 'is-on' : ''} aria-pressed={at === i} onClick={() => setAt(i)}>
          {t(c.tabKo, c.tabEn)}
        </button>
      ))}
    </div>
  );
  return <Clip key={REPLAYS[at].id} clip={REPLAYS[at]} choice={choice} {...props} />;
}

/**
 * The same screen as it is seen from the door: a small film of the first clip runs on it, over and over, so that
 * it is plain from the first picture what the screen is for. It is fetched once the room is up.
 */
export function WallScreen({ here, ready, surface }) {
  const film = useRef(null);
  const [wanted, setWanted] = useState(false);
  useEffect(() => {
    if (ready && here && !navigator.connection?.saveData) setWanted(true);
  }, [ready, here]);
  useEffect(() => {
    const v = film.current;
    if (!v || !wanted) return;
    if (here) v.play().catch(() => {});
    else v.pause();
  }, [here, wanted]);
  return (
    <div className="ld-surf ld-far" ref={surface('review-far', { stop: 0, on: 'review' })} aria-hidden="true">
      {wanted && <video ref={film} src={wallFilm} muted loop playsInline disablePictureInPicture tabIndex={-1} onPlaying={(e) => e.currentTarget.classList.add('is-on')} />}
    </div>
  );
}
