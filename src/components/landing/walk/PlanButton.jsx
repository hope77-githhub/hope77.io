import React from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { SMALL } from './plan';
import { ROOMS } from './tours';
import { show } from './showTexts';

const COLOUR = Object.fromEntries(ROOMS.map((r) => [r.key, show(r.project).colour]));

/** The way back to the floor plan, from everywhere: the flat drawn small, with the place the visitor is at lit up. */
export default function PlanButton({ room, className = '', ...rest }) {
  const { t } = useLanguage();
  return (
    <button type="button" className={`ld-plan ${className}`} {...rest}>
      <svg viewBox={SMALL.box.join(' ')} aria-hidden="true">
        {Object.entries(SMALL.rooms).map(([k, [x, y, width, height]]) => (
          <rect key={k} {...{ x, y, width, height }} className={k === room ? 'is-on' : ''} style={k === room && COLOUR[k] ? { '--ld-door': COLOUR[k] } : undefined} />
        ))}
      </svg>
      {t('평면도', 'Floor plan')}
    </button>
  );
}
