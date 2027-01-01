import React from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { useTheme } from '../../../context/ThemeContext';
import { warmBuild } from '../../world/buildFilms';
import { DESK, ROOMS } from './tours';
import { show } from './showTexts';

/** What there is in the lounge: each opens there. */
const KEPT = [
  { id: 'living', name: ['경력', 'Career'] },
  { id: 'kitchen', name: ['자격증', 'Certificates'] },
  { id: 'bath', name: ['소개', 'About'] }
];

/** Every place there is. It grows with the list of projects: more of them stand in more columns, and a little smaller. `id` names its heading. */
function Directory({ id: title, onEnter, onGarage, onKept, onContact, onPoint, warm }) {
  const { t } = useLanguage();
  const { theme } = useTheme();
  const pointing = (id, fetch) => ({
    onPointerEnter: () => (onPoint(id), fetch?.()),
    onPointerLeave: () => onPoint(null),
    onFocus: () => (onPoint(id), fetch?.()),
    onBlur: () => onPoint(null)
  });
  const rows = Math.max(4, Math.ceil((ROOMS.length + 1) / 3));
  return (
    <nav className="ld-list" aria-labelledby={title} style={{ '--ld-rows': rows }}>
      <h3 id={title}>{t('어디로 안내해 드릴까요?', 'Where would you like to go?')}</h3>
      <div>
        <ul className="ld-list-rooms">
          {ROOMS.map((r) => {
            const p = show(r.project);
            return (
              <li key={r.key}>
                <button type="button" style={{ '--ld-door': p.colour }} {...pointing(r.key, () => warm(r))} onClick={() => onEnter(r)}>
                  <span>{t(...p.label)}</span>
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
 * At the desk in the hall. The board on it lists everything the site has, and whoever presses a name is taken there along the
 * walks of the building. In a window that is upright or low the board would be too small to read: then the list
 * lies at the foot of the window, and what is on the board is only to be seen.
 */
export default function DeskStop({ here, onFocus, style, surface, onBoard, ...places }) {
  const { t } = useLanguage();
  return (
    <section className={`ld-stop ld-stop--desk${here ? ' is-here' : ''}${onBoard ? ' is-on-board' : ''}`} style={style} onFocus={onFocus} aria-labelledby="ld-desk-title">
      <div className="ld-words">
        <h2 className="ld-title" id="ld-desk-title">
          {t('안내 데스크', 'Information desk')}
        </h2>
        <p className="ld-text">{t('이름을 누르면 그 방까지 바로 갑니다. 계속 스크롤하면 걸어서 한 바퀴 돌아봅니다.', 'Press a name to go straight to its room, or keep scrolling to walk all the way round.')}</p>
      </div>
      <div className="ld-surf ld-board" ref={surface('directory', { stop: DESK })} {...(onBoard ? {} : { inert: '', 'aria-hidden': true })}>
        <Directory id="ld-list-title" {...places} />
      </div>
      {!onBoard && (
        <div className="ld-sheet">
          <Directory id="ld-sheet-title" {...places} />
        </div>
      )}
    </section>
  );
}
