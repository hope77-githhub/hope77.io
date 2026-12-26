import React from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { STEPS, STOPS, indexOf } from './stops';
import { show } from './showTexts';

/**
 * The one control of the room: what was in the way, how it was worked out, the result. Scrolling runs through
 * it, and pressing a step goes there. The bar of the step at hand fills as the visitor scrolls (Walk writes to
 * `data-bar`).
 */
function Steps({ steps, step, onStep }) {
  const { t } = useLanguage();
  return (
    <ol className="ld-steps">
      {steps.map((s, i) => (
        <li key={s.key}>
          <button type="button" className={i === step ? 'is-on' : i < step ? 'is-done' : ''} aria-current={i === step ? 'step' : undefined} onClick={() => onStep(i)}>
            <span className="ld-steps-bar" aria-hidden="true">
              <i data-bar={i} />
            </span>
            {t(...s.name)}
          </button>
        </li>
      ))}
    </ol>
  );
}

/**
 * The words of a stop, which are laid out alike at every one of them: the project's name and what it is, the
 * three steps of its story, the one at hand with what it shows here, and the way into the project. Several projects on one thing lie in
 * one place, and take turns. `said` replaces a step's sentences where the thing itself has something to say.
 */
export default function Shows({ id, here, onFocus, style, turn, onTurn, onOpen, said = {}, children }) {
  const { t } = useLanguage();
  const { shows } = STOPS[indexOf(id)];
  const at = Math.floor(turn / STEPS.length);
  const step = turn % STEPS.length;
  return (
    <section className={`ld-stop ld-stop--${id}${here ? ' is-here' : ''}`} style={style} onFocus={onFocus} aria-labelledby={`ld-${shows[at]}`}>
      <div className="ld-words ld-shows">
        {shows.map((project, k) => {
          const p = show(project);
          const on = k === at;
          const now = on ? step : k < at ? STEPS.length - 1 : 0;
          return (
            <article key={project} className={`ld-show${on ? ' is-on' : ''}`} data-show={project} {...(on ? {} : { inert: '' })}>
              <header className="ld-show-head">
                <h2 className="ld-title" id={`ld-${project}`}>
                  {t(...p.name)}
                </h2>
                <p className="ld-text">{t(...p.text)}</p>
              </header>
              <Steps steps={p.steps} step={now} onStep={(i) => onTurn(k * STEPS.length + i)} />
              <div className="ld-show-foot">
                {/* all three lie in one place, so that the button under them never moves */}
                <div className="ld-says">
                  {p.steps.map((s, i) => (
                    <p key={s.key} className={i === now ? 'is-on' : ''}>
                      {said[project]?.[i] ?? (
                        <>
                          {t(...s.text)} {s.here && <span className="ld-here">{t(...s.here)}</span>}
                        </>
                      )}
                    </p>
                  ))}
                </div>
                <button type="button" className="ld-btn ld-btn--light" onClick={() => onOpen(project)}>
                  {t('프로젝트 자세히 보기', 'Open the project')}
                </button>
              </div>
            </article>
          );
        })}
      </div>
      {children}
    </section>
  );
}
