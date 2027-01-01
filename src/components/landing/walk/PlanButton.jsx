import React from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { ROOMS } from './tours';
import { show } from './showTexts';

const COLOUR = Object.fromEntries(ROOMS.map((r) => [r.key, show(r.project).colour]));
/** The building seen from the side: the villa, a low gallery with its lantern for every project, and the garage. */
const ROOMS_ON_IT = ROOMS.map((r) => r.key);
const [VILLA, STEP, WIDE] = [13, 7, 6];
const gallery = (i) => {
  const x = VILLA + 1 + i * STEP;
  return `M${x} 15V9H${x + 1.5}V7H${x + WIDE - 1.5}V9H${x + WIDE}V15Z`;
};
const LENGTH = VILLA + 1 + ROOMS.length * STEP;

/** The way back, from everywhere: the building drawn small, with the house the visitor is in lit up. `name` is where it leads: to the front, or to the desk. */
export default function PlanButton({ room, name = ['메인', 'Main'], className = '', ...rest }) {
  const { t } = useLanguage();
  const on = (k) => (k === room ? { className: 'is-on', style: COLOUR[k] ? { '--ld-door': COLOUR[k] } : undefined } : {});
  return (
    <button type="button" className={`ld-plan ${className}`} {...rest}>
      <svg viewBox={`0 0 ${LENGTH + 7} 16`} style={{ '--ld-long': LENGTH + 7 }} aria-hidden="true">
        <path d="M0 15V7L3.4 2.4H9.6L13 7V15Z" {...on(room === 'living' ? 'living' : 'hero')} />
        {ROOMS_ON_IT.map((k, i) => (
          <path key={k} d={gallery(i)} {...on(k)} />
        ))}
        <path d={`M${LENGTH} 15V8H${LENGTH + 7}V15Z`} {...on('window')} />
      </svg>
      {t(...name)}
    </button>
  );
}
