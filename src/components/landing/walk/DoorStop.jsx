import React, { useCallback, useEffect } from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { show } from './showTexts';

/** The visitor stands at the door this long before the room behind it is fetched. */
const DWELL_MS = 350;

/** In front of a door: whose room it is, in one sentence, and the way in. */
export default function DoorStop({ room, here, onFocus, style, warm, onEnter }) {
  const { t } = useLanguage();
  const p = show(room.project);
  const fetchRoom = useCallback(() => warm(room), [warm, room]);
  useEffect(() => {
    if (!here) return undefined;
    const timer = setTimeout(fetchRoom, DWELL_MS);
    return () => clearTimeout(timer);
  }, [here, fetchRoom]);
  return (
    <section className={`ld-stop ld-stop--door${here ? ' is-here' : ''}`} style={style} onFocus={onFocus} aria-labelledby={`ld-door-${room.key}`}>
      <div className="ld-words">
        <h2 className="ld-title" id={`ld-door-${room.key}`}>
          {t(...p.name)}
        </h2>
        <p className="ld-text">{t(...p.text)}</p>
        <button type="button" className="ld-btn ld-btn--light" onPointerEnter={fetchRoom} onFocus={fetchRoom} onClick={() => onEnter(room.project)}>
          {t('들어가기', 'Go in')}
        </button>
      </div>
    </section>
  );
}
