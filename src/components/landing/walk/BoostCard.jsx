import React, { useEffect, useState } from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { BOOSTS } from './tactics';

/** The one of the line-up who was the likeliest to rise. */
const ONE = BOOSTS.r9;
const FACES = [
  { name: ['발표 전', 'Before'], up: 0 },
  { name: ['예측', 'Predicted'], up: ONE.up },
  { name: ['발표', 'Announced'], up: ONE.got }
];
/** Each face stands so long, in ms. */
const STANDS = 2600;

/** The large card in BoostLab's room: what a player is worth, what was predicted for him, and what was announced, over and over. Once the visitor is `past` it, it is dark. */
export default function BoostCard({ on, past, still }) {
  const { t } = useLanguage();
  const [face, setFace] = useState(1);
  useEffect(() => {
    if (!on || still) return undefined;
    const timer = setInterval(() => setFace((f) => (f + 1) % FACES.length), STANDS);
    return () => clearInterval(timer);
  }, [on, still]);
  const { name, up } = FACES[face];
  return (
    <div className={`ld-card is-at-${face}${past ? ' is-past' : ''}`} aria-hidden="true">
      <p className="ld-card-top">
        <span>{t(...name)}</span>
        <b key={up}>{ONE.was + up}</b>
      </p>
      <svg className="ld-card-man" viewBox="0 0 100 100">
        <ellipse cx="50" cy="27" rx="21" ry="25" />
        <path d="M4 100C4 70 22 58 50 58s46 12 46 42Z" />
      </svg>
      <p className="ld-card-up">
        <i />
        <b key={up}>+{up || ONE.up}</b>
      </p>
      <p className="ld-card-odds">
        <span>{t('오를 확률', 'Chance to rise')}</span>
        <b>{ONE.odds}%</b>
      </p>
      <div className="ld-card-bar">
        <i style={{ '--odds': ONE.odds / 100 }} />
      </div>
      <p className="ld-card-hit">{t('적중', 'Hit')}</p>
    </div>
  );
}
