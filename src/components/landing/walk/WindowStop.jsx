import React, { useEffect, useState } from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { bestCall } from '../../world/pitFilms';
import Words from './Words';

/** The glass in front of the garage: car #77's pit stop leads inside, or the door does at once. */
export default function WindowStop({ canEnterGarage, still, near, onWarm, onCallCar, onEnter, onRecord, ...words }) {
  const { t } = useLanguage();
  const [best, setBest] = useState(null);
  // back at the glass after a pit stop: the time may be new
  useEffect(() => {
    if (words.here) setBest(bestCall());
  }, [words.here]);

  return (
    <Words id="window" {...words} title={t('유리 너머는 개러지입니다', 'Behind the glass is the garage')}>
      <p className="ld-words-text">
        {canEnterGarage
          ? still
            ? t('#77 차 둘레를 돌면서 프로젝트 화면을 직접 볼 수 있는 3D 공간입니다.', 'A 3D space: walk around car #77 and look at the projects on its walls.')
            : t('#77을 피트로 부르세요. 차가 멈추는 순간에 맞춰 누르면 타이어를 갈고 3D 개러지로 이어집니다.', 'Call #77 into the pits. Press the moment it stops: the wheel is changed, and the 3D garage follows.')
          : t('이 브라우저에서는 3D 개러지를 열 수 없습니다. 같은 내용을 2D 화면에서 볼 수 있습니다.', 'This browser cannot open the 3D garage. The 2D view has the same content.')}
      </p>
      {best != null && canEnterGarage && !still && <p className="ld-try">{t(`내 최고 기록은 ${(best / 1000).toFixed(3)}초 차이입니다.`, `Your best is ${(best / 1000).toFixed(3)} s off.`)}</p>}
      <div className="ld-actions">
        {canEnterGarage && !still && (
          <button type="button" className="ld-btn ld-btn--primary" onPointerEnter={onWarm} onFocus={onWarm} onClick={onCallCar}>
            {t('#77 피트로 부르기', 'Call #77 in')}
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
