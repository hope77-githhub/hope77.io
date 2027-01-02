import React, { useMemo, useRef, useState } from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { show } from './showTexts';
import Shows from './Shows';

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

/** Pictures of it, pinned to the board one at a time. */
function Shots({ shots }) {
  const { t, lang } = useLanguage();
  const [at, setAt] = useState(0);
  const shot = shots[at];
  const title = t(shot.titleKo, shot.titleEn).replace(/^\d+\.\s*/, '');
  return (
    <>
      <figure className="ld-pinned">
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
 * The board on a room's wall, with what came of the project: what was measured, and pictures of it if there are any. How it was
 * made is told on the project's own page. It is written on the board of the rendered room, whose colour shows through.
 */
export default function WallStop({ project, surface, stop, turn, actions, ...words }) {
  const { t } = useLanguage();
  const { study } = show(project).card;
  const { result, made } = study.story;
  const shots = useMemo(() => study.sections.flatMap((s) => s.screenshots || []), [study]);
  const steps = [
    { key: 'result', name: ['결과', 'The result'], text: [result.headlineKo, result.headlineEn] },
    shots.length > 0 && { key: 'shots', name: ['화면', 'Screens'], text: [made.headlineKo, made.headlineEn] }
  ].filter(Boolean);
  const face = (i, kind) => ({ className: `ld-face ld-face--${kind}${turn === i ? ' is-on' : ''}` });
  return (
    <Shows title={['결과', 'The result']} steps={steps} turn={turn} actions={actions} {...words}>
      <div className="ld-surf ld-wall" ref={surface('wall', { stop })} role="group" aria-label={t('벽 보드', 'The board on the wall')}>
        <div {...face(0, 'result')}>
          <Result result={result} />
        </div>
        {shots.length > 0 && (
          <div {...face(1, 'shots')}>
            <Shots shots={shots} />
          </div>
        )}
      </div>
    </Shows>
  );
}
