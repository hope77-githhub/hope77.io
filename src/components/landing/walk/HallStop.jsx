import React, { useLayoutEffect, useRef, useState } from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { PROFILE } from '../../../data/profileData';
import { HALL, ROOMS } from './tours';
import { show } from './showTexts';

/** Every door in the hall, and the glass at its end, by name. */
export const DOORS = [
  ...ROOMS.map((r) => ({ id: r.key, stop: r.door, number: r.number, name: show(r.project).label })),
  { id: 'window', stop: HALL.last, name: ['개러지', 'Garage'] }
];
/** Between two flags, and the least room under the top bar, in pixels. */
const GAP = 5;
const TOP = 62;

/**
 * The names over the doors, each on a stem of its own. The doors stand closer together the further away they
 * are, so a name that would run into the next one's stem is hoisted above it. In a low window that brings some up
 * against the top bar: `onNoRoom` gets those, to be listed instead.
 */
function Flags({ pins, width, onGo, onNoRoom }) {
  const { t, lang } = useLanguage();
  const ref = useRef(null);
  useLayoutEffect(() => {
    const hoist = () => {
      const flags = [...ref.current.children];
      const named = DOORS.filter((d) => pins[d.id]);
      const placed = [];
      const without = [];
      for (let i = flags.length - 1; i >= 0; i--) {
        const [x, y] = pins[named[i].id];
        const tag = flags[i].lastElementChild;
        const [w, h] = [tag.offsetWidth, tag.offsetHeight];
        // at the window's edge the flag flies the other way
        const back = x + w > width - 10;
        const [from, to] = back ? [x - w, x] : [x, x + w];
        let foot = y - 12;
        for (const p of placed) if (p.x > from - GAP && p.x < to + GAP * 2) foot = Math.min(foot, p.foot - p.h - GAP);
        for (const p of placed) if (p.from < to + GAP && p.to > from - GAP && p.foot - p.h < foot + GAP && p.foot > foot - h - GAP) foot = p.foot - p.h - GAP;
        const fits = foot - h >= TOP;
        flags[i].classList.toggle('is-off', !fits);
        if (!fits) {
          without.push(named[i].id);
          continue;
        }
        placed.push({ x, from, to, foot, h });
        flags[i].style.transform = `translate(${Math.round(x)}px, ${Math.round(foot)}px)`;
        flags[i].firstElementChild.style.height = `${Math.round(y - foot)}px`;
        flags[i].classList.toggle('is-back', back);
      }
      onNoRoom(without.sort().join());
    };
    hoist();
    let live = true;
    document.fonts?.ready.then(() => live && ref.current && hoist());
    return () => {
      live = false;
    };
  }, [pins, width, lang, onNoRoom]);
  return (
    <div className="ld-flags" ref={ref}>
      {DOORS.filter((d) => pins[d.id]).map((d) => (
        <div key={d.id} className="ld-flag">
          <i aria-hidden="true" />
          <button type="button" onClick={() => onGo(d.stop)}>
            {t(...d.name)}
          </button>
        </div>
      ))}
    </div>
  );
}

/** The hall, seen from its entrance: who lives here, and which project is behind which door. */
export default function HallStop({ here, onFocus, style, pins, width, shape, failed, onGo }) {
  const { t } = useLanguage();
  const [without, setWithout] = useState(''); // the doors with no room for a flag
  const wide = shape === 'wide';
  const listed = !wide || failed ? DOORS : pins ? DOORS.filter((d) => !pins[d.id] || without.split(',').includes(d.id)) : [];
  return (
    <section className={`ld-stop ld-stop--hero${here ? ' is-here' : ''}`} style={style} onFocus={onFocus} aria-label={t('복도 입구', 'The entrance of the hall')}>
      <div className="ld-words">
        <p className="ld-lede">
          {t('반복되는 수작업은 도구로 바꾸고, 결과는 데이터로 확인합니다.', 'I turn repetitive manual work into tools, and check the results with data.')}
        </p>
        <p className="ld-text">
          <strong>{t(PROFILE.currentKo, PROFILE.currentEn)}</strong> {t('2025.11 – 현재', 'Nov 2025 – present')}
        </p>
        {listed.length > 0 && (
          <ul className={`ld-doors${listed.length < DOORS.length ? ' is-some' : ''}`}>
            {listed.map((d) => (
              <li key={d.id}>
                <button type="button" onClick={() => onGo(d.stop)}>
                  {d.number && <span>{d.number}</span>}
                  {t(...d.name)}
                </button>
              </li>
            ))}
          </ul>
        )}
        <div className="ld-enter">
          <button type="button" className="ld-btn ld-btn--light" onClick={() => onGo(1)}>
            {t('둘러보기', 'Look around')}
          </button>
          <p className="ld-note">{t('문 하나가 프로젝트 하나입니다. 스크롤하면 문 앞을 차례로 지나갑니다.', 'Every door is one project. Scroll to walk past them.')}</p>
        </div>
      </div>
      {wide && pins && <Flags pins={pins} width={width} onGo={onGo} onNoRoom={setWithout} />}
    </section>
  );
}
