import React, { useState } from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { REPLAYS } from '../../../data/replays';
import { indexOf } from './stops';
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
          <button key={m.frame} type="button" className={`ld-desk-mark${m.frame === frame ? ' is-on' : ''}`} style={{ '--to': m.frame / last }} onClick={() => show(m.frame)}>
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
function Picture({ clip, replay, tall, children }) {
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
          {drawing.tags.map((g) => (
            <span key={g.kind} className={`is-${g.kind}`} style={{ left: `${g.at[0] / 16}%`, top: `${g.at[1] / 9}%`, '--in': `${g.at[0] / -16}%` }}>
              {t(g.ko, g.en)}
            </span>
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
  const [seen, setSeen] = useState(still); // the first moment has been reached once: the list stays ticked
  const first = clip.marks[0];
  if (!seen && first && frame >= first.frame) setSeen(true);
  const passed = clip.marks.filter((m) => frame >= m.frame).at(-1); // the moment on show, or the last one gone by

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
          <Picture clip={clip} replay={replay} tall={tall}>
            {!tall && <Desk clip={clip} replay={replay} />}
          </Picture>
        </div>
      }
    >
      <p className="ld-words-text">{t(clip.textKo, clip.textEn)}</p>
      <p className="ld-try ld-try--two" role="status">
        {passed ? t(passed.sayKo, passed.sayEn) : first?.hold ? t(`${first.ko} 순간에 멈춥니다.`, `It stops at the ${first.en.toLowerCase()}.`) : ''}
      </p>
      {clip.checks && (
        <ul className="ld-checks">
          {clip.checks.map((c) => (
            <li key={c.key} className={`is-${c.key} ${seen ? 'is-ok' : 'is-waiting'}`}>
              <b>{t(c.ko, c.en)}</b>
              <span>{t(c.textKo, c.textEn)}</span>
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
 * The review screen on its stand: a clip in slow motion, from several cameras, that stops at the moment that
 * counts and shows on the grass what is being judged. See data/replays for what it can play.
 */
export default function ReviewStop(props) {
  const { t } = useLanguage();
  const [at, setAt] = useState(0);
  const choice = REPLAYS.length > 1 && (
    <div className="ld-tabs" role="group" aria-label={t('리플레이 고르기', 'Choose a replay')}>
      {REPLAYS.map((c, i) => (
        <button key={c.id} type="button" className={at === i ? 'is-on' : ''} aria-pressed={at === i} onClick={() => setAt(i)}>
          {t(c.tabKo, c.tabEn)}
        </button>
      ))}
    </div>
  );
  return <Clip key={REPLAYS[at].id} clip={REPLAYS[at]} choice={choice} {...props} />;
}
