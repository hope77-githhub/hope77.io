import React from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import Shows from './Shows';

/** How a project that was made over looked before, in a frame across from how it is now: a picture for every step (data/versions.js). */
export default function ThenStop({ surface, stop, near, still, turn, ...words }) {
  const { t } = useLanguage();
  return (
    <Shows turn={turn} {...words}>
      <div className="ld-surf ld-then" ref={surface('then', { stop })}>
        {words.steps.map((s, i) => (
          <img key={s.key} className={i === turn ? 'is-on' : ''} src={s.picture} alt={i === turn ? t(...s.text) : ''} loading="lazy" decoding="async" draggable="false" />
        ))}
      </div>
    </Shows>
  );
}
