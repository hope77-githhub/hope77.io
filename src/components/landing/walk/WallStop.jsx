import React, { useMemo, useRef, useState } from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { show } from './showTexts';
import Shows from './Shows';

/** Text with **strong** parts in it. */
const Rich = ({ children }) => children.split('**').map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));

/** Back and forth through a few things on the board. */
function Pager({ at, of, onGo, name, box }) {
  const { t } = useLanguage();
  return (
    <div className="ld-pager" ref={box} role="group" aria-label={name}>
      <button type="button" disabled={at === 0} onClick={() => onGo(at - 1)}>
        {t('이전', 'Previous')}
      </button>
      <span aria-live="polite">
        {at + 1} / {of}
      </span>
      <button type="button" disabled={at === of - 1} onClick={() => onGo(at + 1)}>
        {t('다음', 'Next')}
      </button>
    </div>
  );
}

/**
 * How it was worked out, turn by turn: one is open, and the others wait behind their first line. Pressing the
 * open one folds it, unless the board is so small that it shows one turn at a time.
 */
function Path({ name, turns }) {
  const { t } = useLanguage();
  const [at, setAt] = useState(0);
  const [folded, setFolded] = useState(false);
  const pager = useRef(null);
  const go = (i) => {
    setFolded(i === at && !folded && pager.current.offsetParent === null);
    setAt(i);
  };
  return (
    <>
      <h3>{t(...name)}</h3>
      <ol className="ld-path">
        {turns.map((turn, i) => (
          <li key={turn.titleKo} className={i !== at ? '' : folded ? 'is-at' : 'is-at is-open'}>
            <button type="button" aria-expanded={i === at && !folded} onClick={() => go(i)}>
              {t(turn.titleKo, turn.titleEn)}
            </button>
            <p>
              <Rich>{t(turn.textKo, turn.textEn)}</Rich>
            </p>
          </li>
        ))}
      </ol>
      <Pager at={at} of={turns.length} onGo={go} name={t(...name)} box={pager} />
    </>
  );
}

/** What was made: the way the work goes through it, and the three things it does. */
function Made({ made }) {
  const { t } = useLanguage();
  return (
    <>
      <h3>{t('만든 것', 'What I made')}</h3>
      {made.flow && (
        <ol className="ld-flow" aria-label={t('처리 순서', 'How the work goes through it')}>
          {made.flow.map((f) => (
            <li key={f.titleKo}>{t(f.titleKo, f.titleEn)}</li>
          ))}
        </ol>
      )}
      <dl className="ld-does">
        {made.does.map((d) => (
          <div key={d.titleKo}>
            <dt>{t(d.titleKo, d.titleEn)}</dt>
            <dd>{t(d.textKo, d.textEn)}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

/** Pictures of it, pinned to the board one at a time. */
function Shots({ shots }) {
  const { t, lang } = useLanguage();
  const [at, setAt] = useState(0);
  const shot = shots[at];
  const title = t(shot.titleKo, shot.titleEn).replace(/^\d+\.\s*/, '');
  return (
    <>
      <figure className="ld-photo">
        <button type="button" onClick={() => setAt((at + 1) % shots.length)} aria-label={t(`${title}. 누르면 다음 화면`, `${title}. Press for the next one`)}>
          <img key={shot.src} src={(lang === 'en' && shot.srcEn) || shot.src} alt="" decoding="async" />
        </button>
        <figcaption>{title}</figcaption>
      </figure>
      <Pager at={at} of={shots.length} onGo={setAt} name={t('화면', 'Screens')} />
    </>
  );
}

/** What came of it, in what was measured. */
function Result({ result }) {
  const { t } = useLanguage();
  return (
    <>
      <h3>{t('결과', 'The result')}</h3>
      <dl className="ld-counts">
        {result.metrics.map((m) => (
          <div key={m.labelKo}>
            <dt>{t(m.labelKo, m.labelEn)}</dt>
            <dd>
              <b>{t(m.valueKo, m.valueEn)}</b>
              {m.noteKo && <span>{t(m.noteKo, m.noteEn)}</span>}
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
}

/**
 * The board on a room's wall, where the project is laid out in full: how it was worked out, what was made, and
 * its pictures or what was measured. It is written on the board of the rendered room, whose colour shows through.
 */
export default function WallStop({ project, surface, stop, turn, actions, ...words }) {
  const { t } = useLanguage();
  const p = show(project);
  const { study } = p.card;
  const { story } = study;
  const shots = useMemo(() => study.sections.flatMap((s) => s.screenshots || []), [study]);
  const steps = [
    { key: 'path', name: p.steps[1].name, text: [story.start.headlineKo, story.start.headlineEn], here: ['보드에서 하나씩 열어 볼 수 있습니다.', 'Open them one by one on the board.'] },
    { key: 'made', name: ['만든 것', 'What I made'], text: [story.made.headlineKo, story.made.headlineEn] },
    shots.length
      ? { key: 'shots', name: ['화면', 'Screens'], text: [story.result.headlineKo, story.result.headlineEn], here: ['사진을 누르면 다음 화면이 나옵니다.', 'Press the picture for the next one.'] }
      : { key: 'result', name: ['결과', 'The result'], text: [story.result.headlineKo, story.result.headlineEn] }
  ];
  const face = (i, kind) => ({ className: `ld-face ld-face--${kind}${turn === i ? ' is-on' : ''}` });
  return (
    <Shows title={['만든 과정', 'How it was made']} steps={steps} turn={turn} actions={actions} {...words}>
      <div className="ld-surf ld-wall" ref={surface('wall', { stop })} role="group" aria-label={t('벽 보드', 'The board on the wall')}>
        <div {...face(0, 'path')}>
          <Path name={p.steps[1].name} turns={story.fix.turns} />
        </div>
        <div {...face(1, 'made')}>
          <Made made={story.made} />
        </div>
        <div {...face(2, shots.length ? 'shots' : 'result')}>{shots.length ? <Shots shots={shots} /> : <Result result={story.result} />}</div>
      </div>
    </Shows>
  );
}
