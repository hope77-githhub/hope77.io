import React, { useEffect, useState } from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { readBest } from '../RaceStart';
import Words from './Words';

/** The glass in front of the garage: the start lights lead in through a pit stop, or the door does at once. */
export default function WindowStop({ canEnterGarage, still, near, onStart, onEnter, onRecord, ...words }) {
  const { t } = useLanguage();
  const [best, setBest] = useState(null);
  // back at the glass after a start: the time may be new
  useEffect(() => {
    if (words.here) setBest(readBest());
  }, [words.here]);

  return (
    <Words id="window" {...words} title={t('유리 너머는 개러지입니다', 'Behind the glass is the garage')}>
      <p className="ld-words-text">
        {canEnterGarage
          ? still
            ? t('#77 차 둘레를 돌면서 프로젝트 화면을 직접 볼 수 있는 3D 공간입니다.', 'A 3D space: walk around car #77 and look at the projects on its walls.')
            : t('빨간불 다섯 개가 꺼지면 출발해서, 피트 스톱을 거쳐 3D 개러지로 들어갑니다.', 'Five red lights go out, you launch, and a pit stop takes you into the 3D garage.')
          : t('이 브라우저에서는 3D 개러지를 열 수 없습니다. 같은 내용을 2D 화면에서 볼 수 있습니다.', 'This browser cannot open the 3D garage. The 2D view has the same content.')}
      </p>
      {best && canEnterGarage && !still && <p className="ld-try">{t(`내 최고 반응 시간은 ${(best / 1000).toFixed(3)}초입니다.`, `Your best reaction is ${(best / 1000).toFixed(3)} s.`)}</p>}
      <div className="ld-actions">
        {canEnterGarage && !still && (
          <button type="button" className="ld-btn ld-btn--primary" onClick={onStart}>
            <span className="ld-lamps" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
              <i />
            </span>
            {t('출발 신호 받기', 'Take the start')}
          </button>
        )}
        {canEnterGarage && (
          <button type="button" className={`ld-btn ${still ? 'ld-btn--primary' : 'ld-btn--quiet'}`} onClick={onEnter}>
            {t('바로 들어가기', 'Go straight in')}
          </button>
        )}
        <button type="button" className="ld-link" onClick={onRecord}>
          {t('2D로 보기', 'See it in 2D')}
        </button>
      </div>
      <p className="ld-small">
        {t('Red Bull Racing 팬으로서 만든 비공식 작업이며, 팀과는 관계가 없습니다.', 'An unofficial fan tribute to Red Bull Racing, not affiliated with the team.')}
      </p>
    </Words>
  );
}
