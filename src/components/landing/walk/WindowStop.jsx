import React from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { useTheme } from '../../../context/ThemeContext';
import { warmBuild } from '../../world/buildFilms';

/** The glass in front of the garage, and the way in. */
export default function WindowStop({ here, onFocus, style, canEnterGarage, onEnter, onOpenList }) {
  const { t } = useLanguage();
  const { theme } = useTheme();
  const warm = () => warmBuild(theme);

  return (
    <section className={`ld-stop ld-stop--window${here ? ' is-here' : ''}`} style={style} onFocus={onFocus} aria-labelledby="ld-window-title">
      <div className="ld-words">
        <h2 className="ld-title" id="ld-window-title">
          {t('#77 개러지', 'Garage #77')}
        </h2>
        {!canEnterGarage && <p className="ld-text">{t('이 브라우저에서는 3D 개러지를 열 수 없습니다.', 'This browser cannot open the 3D garage.')}</p>}
        <div className="ld-actions">
          {canEnterGarage ? (
            <button type="button" className="ld-btn ld-btn--light" onPointerEnter={warm} onFocus={warm} onClick={onEnter}>
              {t('들어가기', 'Go in')}
            </button>
          ) : (
            <button type="button" className="ld-btn ld-btn--light" onClick={onOpenList}>
              {t('프로젝트 목록 보기', 'See the project list')}
            </button>
          )}
        </div>
        <p className="ld-note">
          {t('Red Bull Racing 팬으로서 만든 비공식 작업이며, 팀과는 관계가 없습니다.', 'An unofficial fan tribute to Red Bull Racing, not affiliated with the team.')}
        </p>
      </div>
    </section>
  );
}
