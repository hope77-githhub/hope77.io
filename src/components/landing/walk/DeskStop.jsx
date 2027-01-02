import React from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { useTheme } from '../../../context/ThemeContext';
import { warmBuild } from '../../world/buildFilms';
import { HOUSES, buttonOf, plateButton } from '../house/deskPlan';
import { DESK, HALL, ROOMS } from './tours';
import { CHOSEN, show } from './showTexts';

const [HERO, LIVING] = ['hero', 'living'].map(HALL.indexOf);
/** What there is in the lounge: each opens there. */
const KEPT = [
  { id: 'living', name: ['경력', 'Career'] },
  { id: 'kitchen', name: ['자격증', 'Certificates'] },
  { id: 'bath', name: ['소개', 'About'] }
];

/** What both the plan and the list do with the hand: the house one points at comes up, and what it needs is fetched. */
const pointer = (onPoint) => (id, fetch) => ({
  onPointerEnter: () => (onPoint(id), fetch?.()),
  onPointerLeave: () => onPoint(null),
  onFocus: () => (onPoint(id), fetch?.()),
  onBlur: () => onPoint(null)
});

/**
 * The names on the wooden plan: a button over every house on it, and one over each plate at its foot. Where they lie is worked out
 * with the plan itself (house/deskPlan.js).
 */
function Plan({ onEnter, onGarage, onKept, onContact, onStop, onPoint, warm }) {
  const { lang, t } = useLanguage();
  const { theme } = useTheme();
  const pointing = pointer(onPoint);
  const others = {
    window: { name: ['#77 개러지', 'Garage #77'], go: onGarage, fetch: () => warmBuild(theme) },
    hero: { name: ['메인', 'Main'], go: () => onStop(HERO) },
    living: { name: ['라운지', 'Lounge'], go: () => onStop(LIVING) }
  };
  const rooms = Object.fromEntries(ROOMS.map((r, i) => [r.key, { name: show(r.project).label, kind: show(r.project).kind, chosen: i < CHOSEN, go: () => onEnter(r), fetch: () => warm(r) }]));
  const plates = [...KEPT.map((k) => ({ ...k, go: () => onKept(k.id), house: 'living' })), { id: 'contact', name: ['연락', 'Contact'], go: onContact }];
  return (
    <nav className={`ld-wood is-${lang}`} aria-labelledby="ld-desk-title">
      <ul>
        {HOUSES.map((h) => {
          const { name, kind, chosen, go, fetch } = rooms[h.id] || others[h.id];
          return (
            <li key={h.id} className={`is-${h.side}${chosen ? ' is-chosen' : ''}`} style={buttonOf(h)}>
              <button type="button" {...pointing(h.id, fetch)} onClick={go}>
                <span>
                  {t(...name)}
                  {kind && <small>{t(...kind)}</small>}
                </span>
              </button>
            </li>
          );
        })}
        {plates.map((p, i) => (
          <li key={p.id} className="is-plate" style={plateButton(i)}>
            <button type="button" {...pointing(p.house || null)} onClick={p.go}>
              <span>{t(...p.name)}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** The same places as a list. */
function Directory({ onEnter, onGarage, onKept, onContact, onPoint, warm }) {
  const { t } = useLanguage();
  const { theme } = useTheme();
  const pointing = pointer(onPoint);
  return (
    <nav className="ld-list" aria-labelledby="ld-list-title">
      <h3 id="ld-list-title">{t('어디로 안내해 드릴까요?', 'Where would you like to go?')}</h3>
      <div>
        <ul className="ld-list-rooms">
          {ROOMS.map((r, i) => {
            const p = show(r.project);
            return (
              <li key={r.key} className={i < CHOSEN ? 'is-chosen' : ''}>
                <button type="button" style={{ '--ld-door': p.colour }} {...pointing(r.key, () => warm(r))} onClick={() => onEnter(r)}>
                  <span>
                    {t(...p.label)}
                    {p.kind && <small>{t(...p.kind)}</small>}
                  </span>
                </button>
              </li>
            );
          })}
          <li>
            <button type="button" className="is-garage" {...pointing('window', () => warmBuild(theme))} onClick={onGarage}>
              <span>{t('#77 개러지', 'Garage #77')}</span>
            </button>
          </li>
        </ul>
        <ul className="ld-list-more">
          {KEPT.map((k) => (
            <li key={k.id}>
              <button type="button" {...pointing('living')} onClick={() => onKept(k.id)}>
                <span>{t(...k.name)}</span>
              </button>
            </li>
          ))}
          <li>
            <button type="button" onClick={onContact}>
              <span>{t('연락', 'Contact')}</span>
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}

/**
 * At the desk in the hall. On it lies the whole building as a wooden plan, and whoever presses a house is taken there along the
 * walks of the building. In a window too low for its names to be read, or if the building did not open, a list lies at the foot
 * of the window instead.
 */
export default function DeskStop({ here, onFocus, style, surface, onBoard, ...places }) {
  const { t } = useLanguage();
  return (
    <section className={`ld-stop ld-stop--desk${here ? ' is-here' : ''}`} style={style} onFocus={onFocus} aria-labelledby="ld-desk-title">
      <div className="ld-words">
        <h2 className="ld-title" id="ld-desk-title">
          {t('안내 데스크', 'Information desk')}
        </h2>
      </div>
      {onBoard ? (
        <div className="ld-surf ld-on-wood" ref={surface('directory', { stop: DESK })}>
          <Plan {...places} />
        </div>
      ) : (
        <div className="ld-sheet">
          <Directory {...places} />
        </div>
      )}
    </section>
  );
}
