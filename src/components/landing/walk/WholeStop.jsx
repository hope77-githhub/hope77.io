import React from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { show } from './showTexts';

/** A label near the window's edge hangs to the inside of its place. */
const sideOf = (x, width) => (x < 84 ? ' is-left' : x > width - 84 ? ' is-right' : '');

/** Just inside the door: the whole room, what the project is, and names on the two things to walk up to. */
export default function WholeStop({ project, here, onFocus, style, pins, width, spots, onGo, onOpen }) {
  const { t } = useLanguage();
  const p = show(project);
  return (
    <section className={`ld-stop ld-stop--whole${here ? ' is-here' : ''}`} style={style} onFocus={onFocus} aria-labelledby="ld-whole-title">
      <div className="ld-words">
        <h2 className="ld-title" id="ld-whole-title">
          {t(...p.name)}
        </h2>
        <p className="ld-text">{t(...p.text)}</p>
        <div className="ld-actions">
          <button type="button" className="ld-btn ld-btn--light" onClick={() => onGo(spots[0].stop)}>
            {t('직접 해 보기', 'Try it')}
          </button>
          <button type="button" className="ld-btn ld-btn--quiet" onClick={() => onOpen(project)}>
            {t('프로젝트 페이지', 'Project page')}
          </button>
        </div>
      </div>
      {pins && (
        <div className="ld-pins">
          {spots
            .filter((s) => pins[s.id])
            .map((s) => (
              <div key={s.id} className={`ld-pin${sideOf(pins[s.id][0], width)}`} style={{ transform: `translate(${Math.round(pins[s.id][0])}px, max(${Math.round(pins[s.id][1])}px, var(--ld-pin-top)))` }}>
                <div className="ld-pin-tag">
                  <button type="button" onClick={() => onGo(s.stop)}>
                    {t(...s.name)}
                  </button>
                </div>
              </div>
            ))}
        </div>
      )}
    </section>
  );
}
