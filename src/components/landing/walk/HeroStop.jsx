import React from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { PROFILE } from '../../../data/profileData';

/** The labels on the things in the first picture. They lead there, like the things themselves. */
const PINS = [
  { id: 'board', ko: '전술 보드', en: 'Tactics board', subKo: '축구 프로젝트 3개', subEn: 'Football projects' },
  { id: 'telemetry', ko: '텔레메트리', en: 'Telemetry', subKo: 'F1 무전 도구', subEn: 'F1 radio tool' },
  { id: 'window', ko: '개러지', en: 'Garage', subKo: '3D로 들어가기', subEn: 'Go inside in 3D' },
  { id: 'laptop', ko: '생기부 도구', en: 'School record tool', subKo: '글자 수 계산기', subEn: 'A length counter' },
  { id: 'voice', ko: 'Team Communication', en: 'Team Communication', subKo: 'LoL 대화 연구', subEn: 'A LoL talk study' }
];

/** A label near the window's edge hangs to the inside of its place. */
const sideOf = (x, width) => (x < 84 ? ' is-left' : x > width - 84 ? ' is-right' : '');

export default function HeroStop({ here, onFocus, style, pins, width, onGo, onKick }) {
  const { t } = useLanguage();
  return (
    <section className={`ld-stop ld-stop--hero${here ? ' is-here' : ''}`} style={style} onFocus={onFocus} aria-label={t('분석실 입구', 'The way into the room')}>
      <div className="ld-words">
        <p className="ld-lede">
          {t('반복되는 수작업은 도구로 바꾸고, 결과는 데이터로 확인합니다.', 'I turn repetitive manual work into tools, and check the results with data.')}
        </p>
        <p className="ld-now">
          <strong>{t(PROFILE.currentKo, PROFILE.currentEn)}</strong>
          <span>{t('2025.11 – 현재', 'Nov 2025 – present')}</span>
        </p>
        <div className="ld-enter">
          <button type="button" className="ld-btn ld-btn--light" onClick={() => onGo('telemetry')}>
            {t('둘러보기', 'Look around')}
          </button>
          <p className="ld-hint">{t('스크롤하면 걸어가고, 물건을 누르면 바로 그 앞으로 갑니다.', 'Scroll to walk, or press a thing to go straight to it.')}</p>
        </div>
      </div>
      {pins && (
        <div className="ld-pins">
          {PINS.filter((p) => pins[p.id]).map((p) => (
            <button key={p.id} type="button" className={`ld-pin ld-pin--${p.id}${sideOf(pins[p.id][0], width)}`} style={{ transform: `translate(${Math.round(pins[p.id][0])}px, ${Math.round(pins[p.id][1])}px)` }} onClick={() => onGo(p.id)}>
              <span className="ld-pin-tag">
                <b>{t(p.ko, p.en)}</b>
                <span>{t(p.subKo, p.subEn)}</span>
              </span>
            </button>
          ))}
          {onKick && pins.ball && (
            <button type="button" className={`ld-pin ld-pin--ball${sideOf(pins.ball[0], width)}`} style={{ transform: `translate(${Math.round(pins.ball[0])}px, ${Math.round(pins.ball[1])}px)` }} onClick={onKick}>
              <span className="ld-pin-tag">
                <b>{t('공 차기', 'Kick the ball')}</b>
              </span>
            </button>
          )}
        </div>
      )}
    </section>
  );
}
