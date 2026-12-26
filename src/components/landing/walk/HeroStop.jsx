import React from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { PROFILE } from '../../../data/profileData';
import { STEPS, STOPS, indexOf } from './stops';
import { show } from './showTexts';

/** The labels on the things in the first picture: every project by name, on the thing that shows it. */
const PINS = STOPS.slice(1).map((s) => ({
  id: s.id,
  names: s.shows ? s.shows.map((project, k) => ({ key: project, turn: k * STEPS.length, name: show(project).label })) : [{ key: s.id, turn: 0, name: [s.ko, s.en] }]
}));

/** A label near the window's edge hangs to the inside of its place. */
const sideOf = (x, width) => (x < 84 ? ' is-left' : x > width - 84 ? ' is-right' : '');

/** The whole room, seen from the door: what every thing in it is, and who works here. */
export default function HeroStop({ here, onFocus, style, pins, width, onGo }) {
  const { t } = useLanguage();
  const tag = (pin) =>
    pin.names.map((n) => (
      <button key={n.key} type="button" onClick={() => onGo(indexOf(pin.id), n.turn)}>
        {t(...n.name)}
      </button>
    ));
  // in an upright window some of the things stand outside the picture
  const outside = pins ? PINS.filter((p) => !pins[p.id]) : [];
  return (
    <section className={`ld-stop ld-stop--hero${here ? ' is-here' : ''}`} style={style} onFocus={onFocus} aria-label={t('분석실 전체', 'The whole room')}>
      <div className="ld-words">
        <p className="ld-lede">
          {t('반복되는 수작업은 도구로 바꾸고, 결과는 데이터로 확인합니다.', 'I turn repetitive manual work into tools, and check the results with data.')}
        </p>
        <p className="ld-text">
          <strong>{t(PROFILE.currentKo, PROFILE.currentEn)}</strong> {t('2025.11 – 현재', 'Nov 2025 – present')}
        </p>
        {outside.length > 0 && <div className="ld-outside">{outside.map((p) => tag(p))}</div>}
        <div className="ld-enter">
          <button type="button" className="ld-btn ld-btn--light" onClick={() => onGo(indexOf('telemetry'))}>
            {t('둘러보기', 'Look around')}
          </button>
          <p className="ld-note">{t('스크롤하면 다가가고, 더 내리면 불편했던 점, 고쳐 나간 과정, 결과가 차례로 나옵니다.', 'Scroll to walk up to a thing. Keep scrolling for the trouble, how I worked it out, and the result.')}</p>
        </div>
      </div>
      {pins && (
        <div className="ld-pins">
          {PINS.filter((p) => pins[p.id]).map((p) => (
            <div key={p.id} className={`ld-pin ld-pin--${p.id}${sideOf(pins[p.id][0], width)}`} style={{ transform: `translate(${Math.round(pins[p.id][0])}px, ${Math.round(pins[p.id][1])}px)` }}>
              <div className="ld-pin-tag">{tag(p)}</div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
