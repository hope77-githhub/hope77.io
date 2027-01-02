import React, { useState } from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { PROFILE } from '../../../data/profileData';
import PlanPanel from './PlanPanel';

const ABOUT = [
  { id: 'living', name: ['경력', 'Career'] },
  { id: 'kitchen', name: ['자격증', 'Certificates'] },
  { id: 'bath', name: ['소개', 'About'] }
];

/** In the lobby: who he is, with the career on the shelf, the certificates in their frames and the portrait. `asked` is what was pressed in the picture. */
export default function LivingStop({ here, onFocus, style, asked, onOpenCareer }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(null);
  const [was, setWas] = useState(asked);
  if (was !== asked) {
    setWas(asked);
    if (asked) setOpen(asked.id);
  }
  return (
    <section className={`ld-stop ld-stop--living${here ? ' is-here' : ''}`} style={style} onFocus={onFocus} aria-labelledby="ld-living-title">
      <div className={`ld-words${open ? ' is-open' : ''}`}>
        <h2 className="ld-title" id="ld-living-title">
          {t(PROFILE.nameKo, PROFILE.nameEn)}
        </h2>
        <p className="ld-text">{t(PROFILE.introKo, PROFILE.introEn)}</p>
        <div className="ld-actions">
          {ABOUT.map((a) => (
            <button key={a.id} type="button" className="ld-btn ld-btn--quiet" onClick={() => setOpen(a.id)}>
              {t(...a.name)}
            </button>
          ))}
        </div>
        {open && <PlanPanel room={open} onClose={() => setOpen(null)} onOpenCareer={onOpenCareer} />}
      </div>
    </section>
  );
}
