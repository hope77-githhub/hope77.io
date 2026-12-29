import React, { useLayoutEffect, useRef, useState } from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { useTheme } from '../../../context/ThemeContext';
import { PROFILE } from '../../../data/profileData';
import { ROOMS } from './tours';
import { show } from './showTexts';
import { warmBuild } from '../../world/buildFilms';
import PlanPanel from './PlanPanel';

/** Every project's room, the garage at the back and the front door: by name, and in the colour of its door. */
const PLACES = [
  ...ROOMS.map((r) => ({ id: r.key, room: r, name: show(r.project).label, colour: show(r.project).colour })),
  { id: 'window', garage: true, name: ['개러지', 'Garage'], colour: '#8b97ab' },
  { id: 'entry', contact: true, name: ['연락', 'Contact'], colour: '#f2c230' }
];
/** The rooms everyone uses, named on their floors as on any floor plan, each with what is found there. */
const SHARED = [
  { id: 'living', name: ['거실', 'Living room'], holds: ['경력', 'Career'] },
  { id: 'kitchen', name: ['주방', 'Kitchen'], holds: ['자격증', 'Certificates'] },
  { id: 'bath', name: ['욕실', 'Bath'], holds: ['소개', 'About'] },
  { id: 'balcony', name: ['발코니', 'Balcony'] }
];
const FLOOR = '#c3cde0';
/** The names stand outside of the flat, on the side their rooms are on. */
const ABOVE = ['r0', 'r1', 'entry'];
const BELOW = ['r3', 'r2'];
const BESIDE = ['window', 'r6', 'r5', 'r4'];
/** Between two names, between a name and the wall, and how far its line stays from its ends, in pixels. */
const GAP = 6;
const OFF = { wide: 14, tall: 9 };
const INSET = 12;
/** On a flat drawn smaller than this, in pixels from wall to wall, the shared rooms have no space for their names, only for what they hold. */
const ROOMY = 400;

/** The middle of a room's outline. */
const middle = (q) => {
  const [xs, ys] = [0, 1].map((k) => q.filter((_, n) => n % 2 === k));
  return [xs, ys].map((v) => (Math.min(...v) + Math.max(...v)) / 2);
};
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/** Where every name goes: { left, top, x, y }, the last two being where the line from its room meets it. */
function setOut(rooms, sizes, off) {
  const at = {};
  const deep = rooms.r0[1] - rooms.r0[5]; // a room from its door to its window, for the thickness of the walls
  /**
   * Names side by side over (`foot`) or under (`top`) their rooms, none past `limit`: each stands over its room, or as
   * near to it as the next one lets it. One that has no place left beside the others goes into a row of its own, further out.
   */
  const row = (ids, top, foot, limit) => {
    let free = limit;
    let out = 0;
    let deepest = 0;
    for (const id of ids.filter((k) => sizes[k]).reverse()) {
      const { w, h } = sizes[id];
      const mid = middle(rooms[id])[0];
      if (free - w < 4 && deepest) {
        out += deepest + GAP;
        deepest = 0;
        free = limit;
      }
      deepest = Math.max(deepest, h);
      const left = Math.max(4, Math.min(mid - w / 2, free - w));
      at[id] = { left, top: top == null ? foot - out - h : top + out, x: clamp(mid, left + INSET, left + w - INSET), y: top == null ? foot - out : top + out };
      free = left - GAP;
    }
  };
  row(ABOVE, null, rooms.r0[5] - deep * 0.05 - off, rooms.window[6] - deep * 0.06 - GAP);
  row(BELOW, rooms.r3[5] + deep * 0.32 + off, null, Infinity);
  const x = Math.max(rooms.r4[4], rooms.window[4]) + deep * 0.05 + off;
  let free = Infinity;
  for (const id of [...BESIDE].reverse()) {
    const y = middle(rooms[id])[1];
    const { h } = sizes[id];
    const top = Math.min(y - h / 2, free - GAP - h);
    at[id] = { left: x, top, x, y: top + h / 2 };
    free = top;
  }
  return at;
}

/**
 * What lies on the floor plan: every room can be pressed. The projects have their names beside the flat, each at
 * the end of a line, laid out by how wide they are, so that none runs into another.
 */
function Plan({ floors, on, open, onPoint, onOpen }) {
  const { t, lang } = useLanguage();
  const { theme } = useTheme();
  const ref = useRef(null);
  const [names, setNames] = useState(null);
  const { rooms, free, shape } = floors;
  const roomy = rooms.r4[4] - rooms.r3[6] > ROOMY;
  // upright there is no space over the front door for its name: it is on the bar at the top
  const named = PLACES.filter((p) => shape === 'wide' || p.id !== 'entry');
  useLayoutEffect(() => {
    const lay = () => {
      const sizes = {};
      for (const el of ref.current.querySelectorAll('.ld-name')) sizes[el.dataset.id] = { w: el.offsetWidth, h: el.offsetHeight };
      setNames(setOut(rooms, sizes, OFF[shape]));
    };
    lay();
    let live = true;
    document.fonts?.ready.then(() => live && ref.current && lay());
    return () => {
      live = false;
    };
  }, [rooms, shape, lang]);
  const holds = (s) => s.holds ?? (theme === 'dark' ? ['낮으로', 'Day'] : ['밤으로', 'Night']);
  const point = (id) => ({ onPointerEnter: () => onPoint(id), onPointerLeave: () => onPoint(null) });
  const focus = (id) => ({ onFocus: () => onPoint(id), onBlur: () => onPoint(null) });
  return (
    <div className="ld-flat" ref={ref}>
      <svg aria-hidden="true">
        {[...SHARED, ...PLACES].map((p) => {
          const q = rooms[p.id];
          const [x, y] = middle(q);
          const n = names?.[p.id];
          return (
            <g key={p.id} className={on === p.id || open === p.id ? 'is-on' : ''} style={{ '--ld-door': p.colour || FLOOR }}>
              <polygon points={q.map((v) => Math.round(v)).join(' ')} onClick={() => onOpen(p)} {...point(p.id)} />
              {n && <path d={`M${x} ${y}L${n.x} ${n.y}`} />}
              {p.colour && (n || p.id !== 'entry') && <circle cx={x} cy={y} r="4" />}
            </g>
          );
        })}
      </svg>
      {SHARED.map((s) => (
        <button
          key={s.id}
          type="button"
          className={`ld-floor${roomy ? '' : ' is-bare'}`}
          style={{ transform: `translate(${Math.round(free[s.id][0])}px, ${Math.round(free[s.id][1])}px) translate(-50%, -50%)` }}
          aria-expanded={s.holds ? open === s.id : undefined}
          onClick={() => onOpen(s)}
          {...point(s.id)}
          {...focus(s.id)}
        >
          <small>{t(...s.name)}</small> <span>{t(...holds(s))}</span>
        </button>
      ))}
      {named.map((p) => (
        <button
          key={p.id}
          type="button"
          data-id={p.id}
          className={`ld-name${on === p.id ? ' is-on' : ''}`}
          style={{ '--ld-door': p.colour, transform: names?.[p.id] ? `translate(${Math.round(names[p.id].left)}px, ${Math.round(names[p.id].top)}px)` : undefined, visibility: names?.[p.id] ? undefined : 'hidden' }}
          onClick={() => onOpen(p)}
          {...point(p.id)}
          {...focus(p.id)}
        >
          {t(...p.name)}
        </button>
      ))}
    </div>
  );
}

/**
 * The home from above, where everything is reached from: a project behind every coloured door, the garage, the
 * front door for getting in touch, and in the rooms everyone uses who lives here.
 */
export default function PlanStop({ here, onFocus, style, floors, onEnter, onGarage, onContact, onOpenList, warm }) {
  const { t } = useLanguage();
  const { theme, chosen, choose } = useTheme();
  const [on, setOn] = useState(null); // the room that is pointed at, on the plan or by its name
  const [open, setOpen] = useState(null); // the shared room whose things are laid out beside the plan
  const point = (id) => {
    setOn(id);
    const place = PLACES.find((p) => p.id === id);
    if (place?.room) warm(place.room);
    else if (place?.garage) warmBuild(theme);
  };
  const press = (p) => {
    if (p.room) onEnter(p.room);
    else if (p.contact) onContact();
    else if (p.garage) onGarage();
    else if (p.id === 'balcony') choose(chosen === 'dark' ? 'light' : 'dark');
    else setOpen(open === p.id ? null : p.id);
  };
  return (
    <section className={`ld-stop ld-stop--hero${here ? ' is-here' : ''}`} style={style} onFocus={onFocus} aria-label={t('평면도', 'Floor plan')}>
      <div className={`ld-words${open ? ' is-open' : ''}`}>
        <p className="ld-lede">
          {t('반복되는 수작업은 도구로 바꾸고, 결과는 데이터로 확인합니다.', 'I turn repetitive manual work into tools, and check the results with data.')}
        </p>
        <p className="ld-text">
          <strong>{t(PROFILE.currentKo, PROFILE.currentEn)}</strong> {t('2025.11 – 현재', 'Nov 2025 – present')}
        </p>
        {open && <PlanPanel room={open} onClose={() => setOpen(null)} onOpenList={onOpenList} />}
      </div>
      {floors && <Plan floors={floors} on={on} open={open} onPoint={point} onOpen={press} />}
    </section>
  );
}
