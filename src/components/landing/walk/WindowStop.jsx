import React, { useEffect, useState } from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { bestCall, warmPitStop } from '../../world/pitFilms';

/** The glass in front of the garage: car #77's pit stop leads inside, or the door does at once. */
export default function WindowStop({ here, onFocus, style, canEnterGarage, still, onCallCar, onEnter, onOpenList }) {
  const { t } = useLanguage();
  const [best, setBest] = useState(null);
  // back at the glass after a pit stop: the time may be new
  useEffect(() => {
    if (here) setBest(bestCall());
  }, [here]);
  const calls = canEnterGarage && !still;

  return (
    <section className={`ld-stop ld-stop--window${here ? ' is-here' : ''}`} style={style} onFocus={onFocus} aria-labelledby="ld-window-title">
      <div className="ld-words">
        <h2 className="ld-title" id="ld-window-title">
          {t('유리 너머는 개러지입니다', 'Behind the glass is the garage')}
        </h2>
        <p className="ld-text">
          {calls
            ? t('#77을 피트로 부르세요. 차가 멈추는 순간에 맞춰 누르면 타이어를 갈고 3D 개러지로 이어집니다.', 'Call #77 into the pits. Press the moment it stops: the wheel is changed, and the 3D garage follows.')
            : canEnterGarage
              ? t('#77 차 둘레를 돌면서 프로젝트 화면을 직접 볼 수 있는 3D 공간입니다.', 'A 3D space: walk around car #77 and look at the projects on its walls.')
              : t('이 브라우저에서는 3D 개러지를 열 수 없습니다. 프로젝트는 목록에서도 볼 수 있습니다.', 'This browser cannot open the 3D garage. The projects are in the list as well.')}
          {best != null && calls && t(` 내 최고 기록은 ${(best / 1000).toFixed(3)}초 차이입니다.`, ` Your best is ${(best / 1000).toFixed(3)} s off.`)}
        </p>
        <div className="ld-actions">
          {calls && (
            <button type="button" className="ld-btn ld-btn--light" onPointerEnter={warmPitStop} onFocus={warmPitStop} onClick={onCallCar}>
              {t('#77 피트로 부르기', 'Call #77 in')}
            </button>
          )}
          {canEnterGarage ? (
            <button type="button" className={`ld-btn ${calls ? 'ld-btn--quiet' : 'ld-btn--light'}`} onClick={onEnter}>
              {t('바로 들어가기', 'Go straight in')}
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
