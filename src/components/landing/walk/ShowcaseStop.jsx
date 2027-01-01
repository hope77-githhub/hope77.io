import React from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import Shows from './Shows';

/** Text with **strong** parts in it, without the stars. */
const bare = (s) => s.replace(/\*\*/g, '');

/**
 * The large screen in the room of a project that has nothing made for it yet: its picture, the way the work goes through it,
 * and what was measured. All of it is in the project's own file (data/cases), so a new project needs nothing else.
 */
export default function ShowcaseStop({ project, card, surface, stop, near, still, turn, ...words }) {
  const { t, lang } = useLanguage();
  const { study } = card;
  const { made, result } = study.story;
  const shot = (study.sections || []).flatMap((s) => s.screenshots || (s.video ? [{ src: s.video.poster }] : []))[0];
  const picture = (shot && ((lang === 'en' && shot.srcEn) || shot.src)) || (card.cover?.type === 'image' ? card.cover.src : null);
  const face = (i, kind) => `ld-face ld-case ld-case--${kind}${turn === i ? ' is-on' : ''}`;
  return (
    <Shows turn={turn} {...words}>
      <div className="ld-surf" ref={surface('main', { stop })}>
        <div className="ld-scr ld-scr--case">
          <div className={face(0, 'cover')}>
            {picture ? <img src={picture} alt="" decoding="async" /> : card.cover?.icon && <i className={card.cover.icon} aria-hidden="true"></i>}
            <p>{t(card.titleKo, card.titleEn)}</p>
          </div>
          <ol className={face(1, 'flow')}>
            {(made.flow || made.does).map((f) => (
              <li key={f.titleKo}>{t(f.titleKo, f.titleEn)}</li>
            ))}
          </ol>
          <dl className={face(2, 'result')}>
            {(result.metrics || []).slice(0, 4).map((m) => (
              <div key={m.labelKo}>
                <dd>{bare(t(m.valueKo, m.valueEn))}</dd>
                <dt>{t(m.labelKo, m.labelEn)}</dt>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Shows>
  );
}
