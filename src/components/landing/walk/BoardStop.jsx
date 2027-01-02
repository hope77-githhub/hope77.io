import React, { memo, useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { BOARD, BOOSTS, BOOST_ORDER, CHECKS, HEADER, IDS, SETS, checkRecord, linkerOf, shotOf } from './tactics';
import { createDirector, goneOver } from './boardActs';
import magnets from '../../../assets/images/landing/magnets.webp';
import BoostCard from './BoostCard';
import Shows from './Shows';

/** What each project plays on its board (see boardActs). */
const ACTS = { 'log-entry-fco-trait': 'linker', 'log-entry-fco-liveboost': 'boost', 'entry-data-quality-guard': 'record' };
/** Where a magnet's own picture is on the sheet: red above, navy below, the ball at the end of the red row. */
const cellOf = (id) => (id === 'ball' ? [11, 0] : [Number(id.slice(1)) - 1, id[0] === 'r' ? 0 : 1]);
/** How far round a magnet a press still picks it up, in the page's pixels: as far as its own ::after goes. */
const REACH = 7;
const ARROWS = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };
/** What the magnets are called: red and navy with a number, and the ball. */
const nameOf = (id, t) => (id === 'ball' ? t('공', 'Ball') : id[0] === 'r' ? t(`빨강 ${id.slice(1)}번`, `Red ${id.slice(1)}`) : t(`남색 ${id.slice(1)}번`, `Navy ${id.slice(1)}`));
const signed = (n) => (n > 0 ? `+${n}` : `${n}`);

/** To a place on the board, which is laid out in container units. */
const place = (x, y) => ({ transform: `translate(${((x / BOARD.w) * 100).toFixed(3)}cqw, ${((y / BOARD.h) * 100).toFixed(3)}cqh)` });

/** The three the trait depends on. They call for a hand until one has been moved. */
const PLAYED = new Set(['r8', 'r9', 'r10']);

const Magnet = memo(function Magnet({ id, x, y, up, free, label, tab, onKey, onPick }) {
  const [col, row] = cellOf(id);
  return (
    <button
      type="button"
      className={`ld-mag ld-mag--${id === 'ball' ? 'ball' : id[0]}${up ? ' is-up' : ''}${free ? ' is-free' : ''}`}
      data-id={id}
      style={place(x, y)}
      tabIndex={tab ? 0 : -1}
      aria-label={label}
      aria-describedby="ld-board-help"
      onKeyDown={onKey}
      onFocus={onPick}
    >
      <span style={{ backgroundImage: `url(${magnets})`, backgroundPosition: `${(col / 11) * 100}% ${row * 100}%` }} />
    </button>
  );
});

/** A magnetic strip under a player with three faces: his rating, what was predicted for it, and what was announced. */
const BoostStrip = memo(function BoostStrip({ id, x, y, on, face, none }) {
  const b = BOOSTS[id];
  const turned = (i) => (i === face ? 'is-now' : i < face ? 'is-past' : 'is-next');
  return (
    <div className={`ld-strip ld-strip--under${id === 'r1' ? ' is-keeper' : ''}${on ? ' is-on' : ''}`} style={place(x, y)}>
      {b ? (
        <div>
          <span className={turned(0)}>
            <b>{b.was}</b>
          </span>
          <span className={`${turned(1)}${b.up > 0 ? ' is-up' : ''}`}>
            <b>{signed(b.up)}</b>
            <em>{b.odds}%</em>
          </span>
          <span className={`${turned(2)} ${b.hit ? 'is-hit' : 'is-miss'}`}>
            <b>{signed(b.got)}</b>
            <i className={`fas ${b.hit ? 'fa-check' : 'fa-xmark'}`}></i>
          </span>
        </div>
      ) : (
        <div>
          <span className="is-none">{none}</span>
        </div>
      )}
    </div>
  );
});

/** A strip with a word on it. With a side it begins there instead of lying across its place. */
const Note = ({ x, y, side = '', on, tone = '', big, children }) => (
  <div className={`ld-strip${side && ` ld-strip--${side}`}${big ? ' ld-strip--big' : ''}${on ? ' is-on' : ''}`} style={place(x, y)}>
    <div>
      <span className={tone}>{children}</span>
    </div>
  </div>
);

/** Where a strip goes that belongs beside something so wide: to the right of it, or to the left near the edge. */
const beside = (p, r, side = p.x + r > BOARD.w * 0.82 ? 'left' : 'right') => ({ x: p.x + (side === 'left' ? -r : r), y: p.y, side });

/** What opens behind the striker: at 1 the half circle a pass has to go into, before that a part of it. */
function openBehind(at, fx, fy, r, k) {
  const mid = Math.atan2(-fy, -fx);
  const half = (Math.PI / 2) * k;
  const p = (a) => `${(at.x + Math.cos(a) * r).toFixed(1)} ${(at.y + Math.sin(a) * r).toFixed(1)}`;
  return `M${at.x.toFixed(1)} ${at.y.toFixed(1)}L${p(mid - half)}A${r} ${r} 0 0 1 ${p(mid + half)}Z`;
}
/** A line that stops short of both magnets, drawn as far as k. */
function between(a, b, k = 1, from = 40, to = 44) {
  const d = Math.hypot(b.x - a.x, b.y - a.y) || 1;
  const ux = (b.x - a.x) / d;
  const uy = (b.y - a.y) / d;
  const long = Math.max(0, d - from - to) * k;
  const [x, y] = [a.x + ux * from, a.y + uy * from];
  return `M${x.toFixed(1)} ${y.toFixed(1)}L${(x + ux * long).toFixed(1)} ${(y + uy * long).toFixed(1)}`;
}
/** Once round with a marker, by hand: the end runs past the start. */
const ring = (r) => `M${-r * 0.5} ${-r * 0.93}C${r * 0.35} ${-r * 1.3} ${r * 1.12} ${-r * 0.62} ${r * 1.02} ${r * 0.12}C${r * 0.92} ${r * 0.86} ${r * 0.1} ${r * 1.18} ${-r * 0.56} ${r * 0.86}C${-r * 1.22} ${r * 0.52} ${-r * 1.16} ${-r * 0.5} ${-r * 0.42} ${-r * 0.92}C${-r * 0.2} ${-r * 1.03} ${r * 0.1} ${-r * 1.06} ${r * 0.34} ${-r * 0.98}`;

/** The trait, drawn as a coach would: the pass in, the half circle behind him, the heel, the run and the shot. */
function LinkerLines({ plan, draw, fired, shot, gone }) {
  const { nine, from, ten, to, on } = plan;
  const line = (k, a, b, kind, tip, ends) => k > 0.03 && <path className={`ld-line${kind}`} d={between(a, b, k, ...ends)} markerEnd={`url(#ld-tip-${tip})`} />;
  return (
    <g className={`ld-plan ${on ? 'is-on' : 'is-off'}${fired ? ' is-fired' : ''}${gone ? ' is-gone' : ''}`}>
      {draw.zone > 0.01 && <path className="ld-zone" d={openBehind(nine, from.x - nine.x, from.y - nine.y, 128, draw.zone)} />}
      {line(draw.pass, from, nine, '', 'ink', [40, 44])}
      {line(draw.heel, nine, to, ' ld-line--pass', on ? 'on' : 'off', [40, 14])}
      {line(draw.run, ten, to, ' ld-line--run', 'ink', [42, 30])}
      <g className={`ld-shot${shot ? ' is-on' : ''}`}>{line(draw.shot, to, shotOf(to).to, ' ld-line--shot', 'on', [40, 30])}</g>
    </g>
  );
}

/**
 * The tactics board of a football project. It goes through its steps on it (see boardActs), and at every step
 * the board is the visitor's: each magnet moves with the mouse, a finger or the arrow keys, and the board
 * answers with whether the proposed trait would fire, or whether the record is clean.
 */
export default function BoardStop({ project, surface, stop, still, near, turn, ahead, ...words }) {
  const { t } = useLanguage();
  const { here } = words;
  const [, redraw] = useReducer((n) => n + 1, 0);
  const own = ACTS[project];
  const director = useMemo(() => createDirector({ still, tab: own, onFrame: redraw }), [still, own]);
  const { scene } = director;
  const { tab, at } = scene;
  const [up, setUp] = useState(null); // the magnet in the hand
  const [focus, setFocus] = useState('r9'); // the magnet the keyboard is on
  const [tried, setTried] = useState(false); // the visitor has moved one
  const boardRef = useRef(null);
  const hand = useRef(null);

  useEffect(() => () => director.dispose(), [director]);
  useEffect(() => {
    hand.current = null;
    setUp(null);
    if (here) director.go(own, turn);
    else director.depart(ahead);
  }, [here, turn, ahead, director, own]);

  // ---------------------------------------------------------------- moving a magnet
  const placeOf = (e) => {
    const r = boardRef.current.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * BOARD.w, y: ((e.clientY - r.top) / r.height) * BOARD.h, unit: BOARD.w / r.width };
  };
  const onDown = (e) => {
    if (e.button !== 0 || hand.current) return;
    const p = placeOf(e);
    // the nearest one within reach, so that a finger need not hit a small disc exactly
    let id = null;
    let far = (boardRef.current.querySelector('.ld-mag').offsetWidth / 2 + REACH) * p.unit;
    for (const k of IDS) {
      const d = Math.hypot(at[k].x - p.x, at[k].y - p.y);
      if (d < far) {
        far = d;
        id = k;
      }
    }
    if (!id) return;
    e.preventDefault();
    boardRef.current.setPointerCapture(e.pointerId);
    hand.current = { id: e.pointerId, magnet: id, dx: at[id].x - p.x, dy: at[id].y - p.y, from: p, moved: false };
    setUp(id);
    setFocus(id);
  };
  const onMove = (e) => {
    const h = hand.current;
    if (!h || h.id !== e.pointerId) return;
    const p = placeOf(e);
    if (!h.moved) {
      // a press alone leaves the board as it is
      if (Math.hypot(p.x - h.from.x, p.y - h.from.y) < 4 * p.unit) return;
      h.moved = true;
      setTried(true);
      director.grab(h.magnet);
    }
    director.move(h.magnet, p.x + h.dx, p.y + h.dy);
  };
  const onUp = (e) => {
    const h = hand.current;
    if (h?.id !== e.pointerId) return;
    hand.current = null;
    setUp(null);
    if (h.moved) director.drop();
  };
  const onKey = useCallback(
    (e) => {
      const id = e.currentTarget.dataset.id;
      const way = ARROWS[e.key];
      if (way) {
        e.preventDefault();
        const step = e.shiftKey ? 60 : 15;
        const { x, y } = director.scene.at[id];
        setTried(true);
        director.grab(id);
        director.move(id, x + way[0] * step, y + way[1] * step);
        director.drop();
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const next = IDS[(IDS.indexOf(id) + (e.shiftKey ? IDS.length - 1 : 1)) % IDS.length];
        setFocus(next);
        boardRef.current.querySelector(`[data-id="${next}"]`)?.focus({ preventScroll: true });
      }
    },
    [director]
  );
  const onPick = useCallback((e) => setFocus(e.currentTarget.dataset.id), []);

  // ---------------------------------------------------------------- what the board says
  // Each project's marks stay as they were last while they fade, so nothing in them changes on the way out.
  const last = useRef(null);
  last.current ??= { plan: linkerOf(SETS.linker()), boost: SETS.boost(), faces: [0, 0, 0], record: { found: checkRecord(SETS.record()), goal: false, checked: 0, lit: false, laser: 0, verdict: false, passed: false } };
  if (tab === 'linker') last.current.plan = scene.plan || linkerOf(at);
  if (tab === 'boost') Object.assign(last.current, { boost: at, faces: [scene.rated, scene.tagged, scene.told] });
  if (tab === 'record') {
    const { goal, checked, lit, laser, verdict, passed } = scene;
    last.current.record = { found: checkRecord(at), goal, checked, lit, laser, verdict, passed };
  }
  const { plan, boost, faces, record } = last.current;
  const { found } = record;
  const wrong = CHECKS.filter((k) => !found[k].ok).length;

  // the checker's marks: each stands where its fault is, and stays there while it is wiped off
  const marks = useRef(null);
  marks.current ??= { valid: { ...SETS.record().r7 }, match: { ...SETS.record().ball }, agree: { ...SETS.record().b5 } };
  if (tab === 'record') {
    const m = marks.current;
    if (!found.valid.ok) m.valid = { ...at.r7 };
    if (!found.match.ok) m.match = { ...at.ball };
    if (!found.agree.ok) m.agree = { ...at.b5 };
  }
  const { valid, match, agree } = marks.current;
  const checking = tab === 'record';
  const seen = Object.fromEntries(CHECKS.map((k, i) => [k, checking && !found[k].ok && goneOver(record, i, { whole: HEADER, valid, match, agree }[k].y)]));

  // the trait's own strips go on the side the ball does not, while there is room for them
  const linker = tab === 'linker';
  const linkerSide = plan.nine.x < 370 ? 'right' : plan.nine.x > 590 || plan.to.x > plan.nine.x ? 'left' : 'right';

  const said = [];
  if (linker && scene.play === 'no') said[2] = t('조건이 맞지 않아 특성이 발동하지 않았습니다.', 'The conditions were not met, so the trait did not fire.');
  if (own === 'record') {
    said[2] = wrong
      ? t(`이 골 기록에 오류가 ${wrong}건 있습니다.`, `This record has ${wrong} error${wrong > 1 ? 's' : ''}.`)
      : t('오류가 없습니다. 분석에 써도 되는 기록입니다.', 'No errors. This record is fit for analysis.');
  }

  return (
    <Shows turn={turn} said={said} {...words}>
      <div className="ld-surf ld-board" ref={surface('board', { stop })}>
        <div className="ld-board-face" ref={boardRef} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp} role="group" aria-label={t('전술 보드', 'Tactics board')}>
          <svg viewBox={`0 0 ${BOARD.w} ${BOARD.h}`} aria-hidden="true">
            <defs>
              {['ink', 'on', 'off'].map((k) => (
                <marker key={k} id={`ld-tip-${k}`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.4" markerHeight="4.4" orient="auto-start-reverse">
                  <path d="M1 1.2 8 5 1 8.8" className={`ld-tip is-${k}`} />
                </marker>
              ))}
            </defs>
            <LinkerLines plan={plan} draw={scene.draw} fired={scene.fired} shot={scene.shot} gone={!linker} />
            <circle className={`ld-empty${seen.whole ? ' is-on' : ''}`} cx={HEADER.x} cy={HEADER.y} r="38" />
            {[
              ['valid', valid, 43],
              ['match', match, 42],
              ['agree', agree, 54]
            ].map(([k, p, r]) => (
              <path key={k} className={`ld-ring${seen[k] ? ' is-on' : ''}`} d={ring(r)} pathLength="1" transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`} />
            ))}
          </svg>
          <div className="ld-strips" aria-hidden="true">
            <Note x={480} y={946} big on={linker && scene.survey > 0}>
              {t('신규 특성 17종', '17 new traits')}
            </Note>
            <Note x={480} y={1010} big on={linker && scene.survey > 1} tone="is-amber">
              {t('패스 계열 1종', '1 about passing')}
            </Note>
            <Note {...beside(plan.nine, 134, linkerSide)} on={linker && scene.judged} tone={plan.back ? 'is-green' : 'is-amber'}>
              {t(`등진 각도 ${Math.round(plan.turned)}°`, `Turned ${Math.round(plan.turned)}°`)}
            </Note>
            <Note {...beside(plan.to, 34, plan.to.x > 660 ? 'left' : 'right')} on={linker && scene.judged} tone={plan.behind ? 'is-green' : 'is-amber'}>
              {plan.behind ? t('등 뒤 패스', 'Behind him') : t('몸 앞 패스', 'In front')}
            </Note>
            <Note {...beside(plan.nine, 134, linkerSide)} on={linker && scene.fired} tone="is-red">
              {t('블라인드 링커', 'Blind Linker')}
            </Note>
            {BOOST_ORDER.map((id, i) => (
              <BoostStrip key={id} id={id} x={boost[id].x} y={boost[id].y} on={tab === 'boost' && i < faces[0]} face={i < faces[2] ? 2 : i < faces[1] ? 1 : 0} none={t('없음', 'None')} />
            ))}
            <Note x={640} y={44} on={checking && record.goal} tone="is-red">
              {t('골', 'Goal')}
            </Note>
            <Note {...beside(HEADER, 48, 'left')} on={seen.whole} tone="is-amber">
              {t('득점자 없음', 'No scorer')}
            </Note>
            <Note x={Math.max(100, Math.min(860, valid.x))} y={valid.y + (valid.y > 1180 ? -84 : 84)} on={seen.valid} tone="is-amber">
              {found.valid.axis} {found.valid.value}
            </Note>
            <Note {...beside(match, 54)} on={seen.match} tone="is-amber">
              {t('골라인 앞', 'Not in')}
            </Note>
            <Note {...beside(agree, 68)} on={seen.agree} tone="is-amber">
              {t('퇴장 선수', 'Sent off')}
            </Note>
            <Note x={480} y={1010} big on={checking && record.verdict && wrong > 0} tone="is-red">
              {t(`오류 ${wrong}건`, `${wrong} error${wrong > 1 ? 's' : ''}`)}
            </Note>
            <Note x={480} y={1010} big on={checking && record.verdict && record.passed && !wrong} tone="is-green">
              {t('통과', 'Pass')}
            </Note>
          </div>
          {IDS.map((id) => (
            <Magnet key={id} id={id} x={at[id].x} y={at[id].y} up={up === id || scene.pop === id} free={linker && here && turn === 1 && scene.judged && !tried && PLAYED.has(id)} label={nameOf(id, t)} tab={focus === id} onKey={onKey} onPick={onPick} />
          ))}
          <div className={`ld-laser${checking && record.lit ? ' is-on' : ''}`} style={place(0, record.laser)} aria-hidden="true" />
        </div>
        <p className="ld-sr" id="ld-board-help">
          {t('화살표 키로 옮기고, Enter 키로 다음 자석으로 갑니다.', 'Move it with the arrow keys; Enter goes to the next magnet.')}
        </p>
      </div>
      {own === 'boost' && (
        <div className="ld-surf" ref={surface('card', { stop, seen: 1 })}>
          <BoostCard on={near && ahead} past={!ahead} still={still} />
        </div>
      )}
    </Shows>
  );
}
