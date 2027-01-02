import React from 'react';
import { useLanguage } from '../../../context/LanguageContext';

/**
 * The control of a thing that tells something in steps. Scrolling runs through it, and pressing a step goes
 * there. The bar of the step at hand fills as the visitor scrolls (Walk writes to `data-bar`).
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
 * The words beside a thing in a room, which are laid out alike everywhere: what it is called, its steps if it has more than one, the
 * one at hand with what it shows on the thing, and where to go from there. `said` replaces a step's sentences
 * where the thing itself has something to say.
 */
export default function Shows({ id, here, onFocus, style, turn, onTurn, title, text, steps, said = [], actions, children }) {
  const { t } = useLanguage();
  return (
    <section className={`ld-stop ld-stop--${id}${here ? ' is-here' : ''}`} style={style} onFocus={onFocus} aria-labelledby={`ld-${id}-title`}>
      <div className="ld-words ld-show">
        <header className="ld-show-head">
          <h2 className="ld-title" id={`ld-${id}-title`}>
            {t(...title)}
          </h2>
          {text && <p className="ld-text">{t(...text)}</p>}
        </header>
        {steps.length > 1 && <Steps steps={steps} step={turn} onStep={onTurn} />}
        <div className="ld-show-foot">
          {/* all three lie in one place, so that what is under them never moves */}
          <div className="ld-says">
            {steps.map((s, i) => (
              <p key={s.key} className={i === turn ? 'is-on' : ''}>
                {said[i] ?? (
                  <>
                    {t(...s.text)} {s.here && <span className="ld-here">{t(...s.here)}</span>}
                  </>
                )}
              </p>
            ))}
          </div>
          <div className="ld-actions">{actions}</div>
        </div>
      </div>
      {children}
    </section>
  );
}
