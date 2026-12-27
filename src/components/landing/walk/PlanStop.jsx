import React, { useLayoutEffect, useRef, useState } from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { PROFILE } from '../../../data/profileData';
import { HALL, ROOMS } from './tours';
import { show } from './showTexts';

/** Every project's room, and the garage at the back, by name and in the colour of its door. */
export const PLACES = [
  ...ROOMS.map((r) => ({ id: r.key, stop: r.door, project: r.project, room: r, name: show(r.project).label, colour: show(r.project).colour })),
  { id: 'window', stop: HALL.last, name: ['개러지', 'Garage'], colour: '#8b97ab' }
];
/** The rooms everyone uses, named on their floors as on any floor plan. */
const SHARED = [
  { id: 'living', name: ['거실', 'Living room'] },
  { id: 'kitchen', name: ['주방', 'Kitchen'] },
  { id: 'entry', name: ['현관', 'Entrance'] },
  { id: 'bath', name: ['욕실', 'Bath'] },
  { id: 'balcony', name: ['발코니', 'Balcony'] }
];
/** The names stand outside of the flat, on the side their rooms are on. */
const ABOVE = ['r0', 'r1'];
const BELOW = ['r3', 'r2'];
const BESIDE = ['window', 'r6', 'r5', 'r4'];
/** Between two names, between a name and the wall, and how far its line stays from its ends, in pixels. */
const GAP = 6;
const OFF = 14;
const INSET = 12;
/** On a flat drawn smaller than this, in pixels from wall to wall, the shared rooms have no space for their names. */
const ROOMY = 520;

const middle = (q) => [(q[0] + q[2] + q[4] + q[6]) / 4, (q[1] + q[3] + q[5] + q[7]) / 4];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/** Where every name goes: { left, top, x, y }, the last two being where the line from its room meets it. */
function setOut(rooms, sizes) {
  const at = {};
  const deep = rooms.r0[1] - rooms.r0[5]; // a room from its door to its window, for the thickness of the walls
  const row = (ids, top, foot, limit) => {
    const [a, b] = ids;
    const [xa, xb] = ids.map((id) => middle(rooms[id])[0]);
    const right = Math.min(xb - sizes[b].w / 2, limit - sizes[b].w);
    const over = xa + sizes[a].w / 2 + GAP - right;
    const push = over > 0 ? clamp(over / 2, 0, Math.max(0, Math.min(sizes[b].w / 2 - INSET, limit - sizes[b].w - right))) : 0;
    const lefts = { [b]: right + push, [a]: Math.min(xa - sizes[a].w / 2, right + push - GAP - sizes[a].w) };
    for (const id of ids) {
      const { w, h } = sizes[id];
      at[id] = { left: lefts[id], top: top ?? foot - h, x: clamp(middle(rooms[id])[0], lefts[id] + INSET, lefts[id] + w - INSET), y: top ?? foot };
    }
  };
  row(ABOVE, null, rooms.r0[5] - deep * 0.05 - OFF, rooms.window[6] - deep * 0.06 - GAP);
  row(BELOW, rooms.r3[5] + deep * 0.32 + OFF, null, Infinity);
  const x = Math.max(rooms.r4[4], rooms.window[4]) + deep * 0.05 + OFF;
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
 * What lies on the floor plan: every room can be pressed, and in a wide window has its name beside the flat, at
 * the end of a line. The names are laid out by how wide they are, so that none runs into another.
 */
function Plan({ rooms, pins, wide, on, onPoint, onOpen }) {
  const { t, lang } = useLanguage();
  const ref = useRef(null);
  const [names, setNames] = useState(null);
  useLayoutEffect(() => {
    if (!wide) return undefined;
    const lay = () => {
      const sizes = {};
      for (const el of ref.current.querySelectorAll('button')) sizes[el.dataset.id] = { w: el.offsetWidth, h: el.offsetHeight };
      setNames(setOut(rooms, sizes));
    };
    lay();
    let live = true;
    document.fonts?.ready.then(() => live && ref.current && lay());
    return () => {
      live = false;
    };
  }, [rooms, wide, lang]);
  const point = (id) => ({ onPointerEnter: () => onPoint(id), onPointerLeave: () => onPoint(null) });
  return (
    <div className="ld-flat" ref={ref}>
      <svg aria-hidden="true">
        {PLACES.map((p) => {
          const q = rooms[p.id];
          const [x, y] = middle(q);
          const n = wide && names?.[p.id];
          return (
            <g key={p.id} className={on === p.id ? 'is-on' : ''} style={{ '--ld-door': p.colour }}>
              <polygon points={q.map((v) => Math.round(v)).join(' ')} onClick={() => onOpen(p)} {...point(p.id)} />
              {n && <path d={`M${x} ${y}L${n.x} ${n.y}`} />}
              <circle cx={x} cy={y} r="4" />
            </g>
          );
        })}
        {pins && rooms.r4[4] - rooms.r3[6] > ROOMY && SHARED.filter((s) => pins[s.id]).map((s) => <text key={s.id} x={pins[s.id][0]} y={pins[s.id][1]}>{t(...s.name)}</text>)}
      </svg>
      {wide &&
        PLACES.map((p) => (
          <button
            key={p.id}
            type="button"
            data-id={p.id}
            className={on === p.id ? 'is-on' : ''}
            style={{ '--ld-door': p.colour, transform: names ? `translate(${Math.round(names[p.id].left)}px, ${Math.round(names[p.id].top)}px)` : undefined, visibility: names ? undefined : 'hidden' }}
            onClick={() => onOpen(p)}
            onFocus={() => onPoint(p.id)}
            onBlur={() => onPoint(null)}
            {...point(p.id)}
          >
            {t(...p.name)}
          </button>
        ))}
    </div>
  );
}

/** The home from above: who lives here, and which project is in which room. */
export default function PlanStop({ here, onFocus, style, pins, rooms, shape, failed, onGo, onEnter, warm }) {
  const { t } = useLanguage();
  const [on, setOn] = useState(null); // the room that is pointed at, on the plan or by its name
  const wide = shape === 'wide';
  const listed = !wide || failed;
  const point = (id) => {
    setOn(id);
    const place = PLACES.find((p) => p.id === id);
    if (place?.room) warm(place.room);
  };
  const open = (p) => (p.project ? onEnter(p.project) : onGo(p.stop));
  return (
    <section className={`ld-stop ld-stop--hero${here ? ' is-here' : ''}`} style={style} onFocus={onFocus} aria-label={t('평면도', 'Floor plan')}>
      <div className="ld-words">
        <p className="ld-lede">
          {t('반복되는 수작업은 도구로 바꾸고, 결과는 데이터로 확인합니다.', 'I turn repetitive manual work into tools, and check the results with data.')}
        </p>
        <p className="ld-text">
          <strong>{t(PROFILE.currentKo, PROFILE.currentEn)}</strong> {t('2025.11 – 현재', 'Nov 2025 – present')}
        </p>
        {listed && (
          <ul className="ld-doors">
            {PLACES.map((p) => (
              <li key={p.id}>
                <button type="button" style={{ '--ld-door': p.colour }} onClick={() => open(p)}>
                  {t(...p.name)}
                </button>
              </li>
            ))}
          </ul>
        )}
        <div className="ld-enter">
          <button type="button" className="ld-btn ld-btn--light" onClick={() => onGo(1)}>
            {t('둘러보기', 'Look around')}
          </button>
          <p className="ld-note">
            {t('방 하나가 프로젝트 하나입니다. 방을 고르면 바로 들어가고, 스크롤하면 방문 앞을 차례로 지나갑니다.', 'Every room is one project. Pick a room to go straight in, or scroll to walk past the doors.')}
          </p>
        </div>
      </div>
      {rooms && <Plan rooms={rooms} pins={pins} wide={wide} on={on} onPoint={point} onOpen={open} />}
    </section>
  );
}
