import React, { useEffect, useState } from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { PROFILE } from '../../../data/profileData';
import { COUNTS } from '../../../utils/tally';
import PlanPanel from './PlanPanel';
import Tally from './Tally';

/** In front of the building: who he is and what he does in the sky over it, and the way in. While the film leads in (`entering`) there is only the way past it. */
export default function HeroStop({ here, onFocus, style, entering, goesIn, onStopped, onDesk, onGoIn }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false); // how the visits and likes add up, beside the picture
  useEffect(() => onStopped(open && entering), [open, entering, onStopped]);
  return (
    <section className={`ld-stop ld-stop--hero${here ? ' is-here' : ''}${open ? ' is-open' : ''}${entering ? ' is-entering' : ''}${entering && goesIn && !open ? ' goes-in' : ''}`} style={style} onFocus={onFocus} aria-label={t('메인', 'Main')}>
      <div className="ld-words ld-over">
        <p className="ld-who">
          <strong>{t(PROFILE.nameKo, PROFILE.nameEn)}</strong>
          <span>{t(PROFILE.doesKo, PROFILE.doesEn)}</span>
        </p>
        <p className="ld-lede">{t('반복되는 수작업은 도구로 바꾸고, 결과는 데이터로 확인합니다.', 'I turn repetitive manual work into tools, and check the results with data.')}</p>
        <p className="ld-text">
          <strong>{t(PROFILE.currentKo, PROFILE.currentEn)}</strong> {t('2025.11 – 현재', 'Nov 2025 – present')}
        </p>
        {COUNTS && <Tally open={open} onOpen={() => setOpen(true)} />}
      </div>
      <div className="ld-actions ld-enter">
        {!entering && (
          <button type="button" className="ld-btn ld-btn--light" onClick={onGoIn}>
            {t('들어가기', 'Go in')}
          </button>
        )}
        <button type="button" className="ld-btn ld-btn--quiet" onClick={onDesk}>
          {t('안내 데스크로 바로 가기', 'Straight to the desk')}
        </button>
      </div>
      {open && (
        <div className="ld-aside">
          <PlanPanel room="tally" onClose={() => setOpen(false)} />
        </div>
      )}
    </section>
  );
}
