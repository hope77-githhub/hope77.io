import React, { memo, useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { PROJECT_WORLDS, projectCard } from '../../../data/projects';
import { BOARD, BOOSTS, BOOST_ORDER, CHECKS, IDS, RECORD_SAYS, SETS, checkRecord, linkerOf, rowsOf, shotOf } from './tactics';
import { createDirector, goneOver } from './boardActs';
import { BoostWords, GuardWords, LinkerWords, Panel, boostTag, nameOf } from './BoardWords';
import magnets from '../../../assets/images/landing/magnets.webp';
import Words from './Words';

const [BOOST, TRAIT, GUARD] = PROJECT_WORLDS.football.map(projectCard);
const TABS = [
  { id: 'linker', card: TRAIT },
  { id: 'boost', card: BOOST },
  { id: 'record', card: GUARD }
];
/** Where a magnet's own picture is on the sheet: red above, navy below, the ball at the end of the red row. */
const cellOf = (id) => (id === 'ball' ? [11, 0] : [Number(id.slice(1)) - 1, id[0] === 'r' ? 0 : 1]);
/** How far round a magnet a press still picks it up, in the page's pixels: as far as its own ::after goes. */
const REACH = 7;
const ARROWS = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };
/** The record's own rows from the back, and where its magnets belong. */
const EXPECTED = RECORD_SAYS.split('-').map(Number);
const CLEAN = SETS.clean();

/** To a place on the board, which is laid out in container units. */
const place = (x, y) => ({ transform: `translate(${((x / BOARD.w) * 100).toFixed(3)}cqw, ${((y / BOARD.h) * 100).toFixed(3)}cqh)` });

const Magnet = memo(function Magnet({ id, x, y, up, label, tab, onKey, onPick }) {
  const [col, row] = cellOf(id);
  return (
    <button
      type="button"
      className={`ld-mag ld-mag--${id === 'ball' ? 'ball' : id[0]}${up ? ' is-up' : ''}`}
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

/** A magnetic strip under a player: what was predicted for him, and on its back what was announced. */
const BoostStrip = memo(function BoostStrip({ id, x, y, on, told, none }) {
  const b = boostTag(id);
  return (
    <div className={`ld-strip ld-strip--under${id === 'r1' ? ' is-keeper' : ''}${on ? ' is-on' : ''}${told ? ' is-told' : ''}`} style={place(x, y)}>
      <div>
        <span className={b ? (b.up > 0 ? 'is-up' : '') : 'is-none'}>{b ? <><b>{b.said}</b><em>{b.odds}%</em></> : none}</span>
        {b && (
          <span className={b.hit ? 'is-hit' : 'is-miss'}>
            <b>{b.got}</b><i className={`fas ${b.hit ? 'fa-check' : 'fa-xmark'}`}></i>
          </span>
        )}
      </div>
    </div>
  );
});

/** A strip with a word on it. With a side it begins there instead of lying across its place. */
const Note = ({ x, y, side = '', on, tone = '', children }) => (
  <div className={`ld-strip${side && ` ld-strip--${side}`}${on ? ' is-on' : ''}`} style={place(x, y)}>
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
 * The tactics board. Each of the three football projects plays its own act on it (see boardActs) when the
 * visitor arrives or picks it, and leaves the board to him: every magnet moves with the mouse, a finger or the
 * arrow keys, and the board answers with whether the proposed trait would fire, what was predicted for the
 * player under the hand, or whether the record is clean.
 */
export default function BoardStop({ surface, still, onOpenProject, ...words }) {
  const { t } = useLanguage();
  const { here } = words;
  const [, redraw] = useReducer((n) => n + 1, 0);
  const director = useMemo(() => createDirector({ still, onFrame: redraw }), [still]);
  const { scene } = director;
  const { tab, at } = scene;
  const [up, setUp] = useState(null); // the magnet in the hand
  const [focus, setFocus] = useState('r9'); // the magnet the keyboard is on
  const [picked, setPicked] = useState(null); // the player whose prediction is read
  const [pen, setPen] = useState(false);
  const [ink, setInk] = useState({ lines: [], gone: false }); // strokes, each a list of points
  const boardRef = useRef(null);
  const hand = useRef(null);

  useEffect(() => () => director.dispose(), [director]);
  useEffect(() => {
    if (here) director.arrive();
    else director.depart();
  }, [here, director]);

  const wipe = () => setInk((was) => (was.gone || !was.lines.length ? was : { ...was, gone: true }));
  const letGo = () => {
    hand.current = null;
    setUp(null);
  };
  const choose = (id) => {
    letGo();
    wipe();
    setPicked(null);
    director.choose(id);
  };
  const reset = () => {
    letGo();
    wipe();
    setPicked(null);
    director.reset();
  };

  // ---------------------------------------------------------------- moving a magnet
  const placeOf = (e) => {
    const r = boardRef.current.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * BOARD.w, y: ((e.clientY - r.top) / r.height) * BOARD.h, unit: BOARD.w / r.width };
  };
  const onDown = (e) => {
    if (e.button !== 0 || hand.current) return;
    const p = placeOf(e);
    if (pen) {
      hand.current = { id: e.pointerId, pen: true };
      boardRef.current.setPointerCapture(e.pointerId);
      setInk((was) => ({ lines: [...(was.gone ? [] : was.lines), [p]], gone: false }));
      return;
    }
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
    hand.current = { id: e.pointerId, magnet: id, dx: at[id].x - p.x, dy: at[id].y - p.y };
    director.grab(id);
    setUp(id);
    setFocus(id);
    if (id in BOOSTS) setPicked(id);
  };
  const onMove = (e) => {
    const h = hand.current;
    if (!h || h.id !== e.pointerId) return;
    const p = placeOf(e);
    if (h.pen) {
      setInk((was) => {
        const line = was.lines[was.lines.length - 1];
        const end = line[line.length - 1];
        return Math.hypot(p.x - end.x, p.y - end.y) < 5 ? was : { ...was, lines: [...was.lines.slice(0, -1), [...line, p]] };
      });
      return;
    }
    director.move(h.magnet, p.x + h.dx, p.y + h.dy);
  };
  const onUp = (e) => {
    if (hand.current?.id !== e.pointerId) return;
    const { magnet } = hand.current;
    letGo();
    if (magnet) director.drop();
  };
  const onKey = useCallback(
    (e) => {
      const id = e.currentTarget.dataset.id;
      const way = ARROWS[e.key];
      if (way) {
        e.preventDefault();
        const step = e.shiftKey ? 60 : 15;
        const { x, y } = director.scene.at[id];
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
  const onPick = useCallback((e) => {
    const { id } = e.currentTarget.dataset;
    setFocus(id);
    if (id in BOOSTS && e.currentTarget.matches(':focus-visible')) setPicked(id);
  }, []);

  // ---------------------------------------------------------------- what the board says
  // Each project's part keeps what it said last while it fades, so nothing in it changes on the way out.
  const said = useRef({});
  if (!said.current.linker) {
    const plan = linkerOf(SETS.linker());
    said.current = { linker: { plan }, boost: { at: SETS.boost(), tagged: 0, told: 0, busy: true }, record: { at: SETS.record(), found: checkRecord(SETS.record()), step: 0, lit: false, laser: 0, passed: false } };
  }
  if (tab === 'linker') said.current.linker = { plan: scene.plan || linkerOf(at) };
  if (tab === 'boost') said.current.boost = { at, tagged: scene.tagged, told: scene.told, busy: scene.busy };
  if (tab === 'record') {
    const { step, lit, laser, passed } = scene;
    said.current.record = { at: Object.fromEntries(IDS.map((id) => [id, { ...at[id] }])), found: checkRecord(at), step, lit, laser, passed };
  }
  const { linker, boost, record } = said.current;
  const { plan } = linker;
  const { found } = record;
  const wrong = CHECKS.filter((k) => !found[k].ok).length;

  // the guard's marks: each stands where its fault is, and stays there while it is wiped off
  const marks = useRef({ whole: { at: record.at.r7, r: 54, home: CLEAN.r7 }, valid: { at: record.at.ball, r: 46 }, agree: { at: record.at.r8, r: 78 } });
  if (tab === 'record') {
    const m = marks.current;
    const [gone] = found.whole.missing;
    if (gone) m.whole = { at: record.at[gone], r: 54, home: CLEAN[gone] };
    if (!found.valid.ok) m.valid = { at: record.at.ball, r: 46 };
    if (found.agree.pair) {
      const [a, b] = found.agree.pair.map((id) => record.at[id]);
      m.agree = { at: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, r: 58 + Math.hypot(a.x - b.x, a.y - b.y) / 2 };
    }
  }
  const { whole, valid, agree } = marks.current;
  const guard = tab === 'record';
  const seen = { whole: guard && !found.whole.ok && goneOver(record, 0, whole.at.y), valid: guard && !found.valid.ok && goneOver(record, 1, valid.at.y), agree: guard && !found.agree.ok && goneOver(record, 3, agree.at.y) };
  const rows = rowsOf(record.at);
  const reading = record.step === 2 && record.lit;
  const rowSeen = (row) => guard && (!found.match.ok || reading) && goneOver(record, 2, row[0].y);
  const front = rows[rows.length - 1]?.at(-1);

  // the trait's name goes on the side the ball does not, while there is room for it
  const linkerSide = plan.nine.x < 370 ? 'right' : plan.nine.x > 590 || plan.to.x > plan.nine.x ? 'left' : 'right';
  const card = TABS.find((x) => x.id === tab).card;
  const board = (
    <div className={`ld-surf ld-board${pen ? ' is-pen' : ''}`} ref={surface('board', { stop: 2, always: true })}>
      <div className="ld-board-face" ref={boardRef} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp} role="group" aria-label={t('전술 보드', 'Tactics board')}>
        <svg viewBox={`0 0 ${BOARD.w} ${BOARD.h}`} aria-hidden="true">
          <defs>
            {['ink', 'on', 'off'].map((k) => (
              <marker key={k} id={`ld-tip-${k}`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.4" markerHeight="4.4" orient="auto-start-reverse">
                <path d="M1 1.2 8 5 1 8.8" className={`ld-tip is-${k}`} />
              </marker>
            ))}
          </defs>
          <LinkerLines plan={plan} draw={scene.draw} fired={scene.fired} shot={scene.shot} gone={tab !== 'linker'} />
          <g className="ld-rows">
            {EXPECTED.map((n, i) => {
              const row = rows[i];
              return <polyline key={i} className={`${row && rowSeen(row) ? 'is-on' : ''}${row && row.length !== n ? ' is-short' : ''}`} points={row ? row.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ') : ''} pathLength="1" />;
            })}
          </g>
          <circle className={`ld-empty${seen.whole ? ' is-on' : ''}`} cx={whole.home.x} cy={whole.home.y} r="36" />
          {[
            ['whole', whole],
            ['valid', valid],
            ['agree', agree]
          ].map(([k, m]) => (
            <path key={k} className={`ld-ring${seen[k] ? ' is-on' : ''}`} d={ring(m.r)} pathLength="1" transform={`translate(${m.at.x.toFixed(1)} ${m.at.y.toFixed(1)})`} />
          ))}
          <g className={`ld-inks${ink.gone ? ' is-gone' : ''}`}>
            {ink.lines.map((line, i) => (
              <path key={i} className="ld-ink" d={line.length > 1 ? `M${line.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join('L')}` : `M${line[0].x} ${line[0].y}l.1 0`} />
            ))}
          </g>
        </svg>
        <div className="ld-strips" aria-hidden="true">
          <Note {...beside(plan.nine, 134, linkerSide)} on={tab === 'linker' && scene.fired} tone="is-red">
            {t('블라인드 링커', 'Blind Linker')}
          </Note>
          {BOOST_ORDER.map((id, i) => (
            <BoostStrip key={id} id={id} x={boost.at[id].x} y={boost.at[id].y} on={tab === 'boost' && i < boost.tagged} told={i < boost.told} none={t('없음', 'None')} />
          ))}
          <Note x={whole.home.x} y={whole.home.y + 75} on={seen.whole} tone="is-amber">
            {t('빈자리', 'Empty')}
          </Note>
          <Note {...beside({ x: valid.at.x, y: Math.max(36, valid.at.y) }, valid.r + 14)} on={seen.valid} tone="is-amber">
            {found.valid.axis} {found.valid.value}
          </Note>
          <Note {...beside(front || CLEAN.r9, 62)} on={guard && !found.match.ok && record.step > 2} tone="is-amber">
            {found.match.stands || '?'}
          </Note>
          <Note x={Math.max(110, Math.min(850, agree.at.x))} y={agree.at.y + (agree.at.y > 1180 ? -1 : 1) * (agree.r + 36)} on={seen.agree} tone="is-amber">
            {t('겹침', 'Overlap')}
          </Note>
          <Note x={480} y={820} on={guard && record.passed && !wrong} tone="is-green">
            {t('통과', 'Pass')}
          </Note>
        </div>
        {IDS.map((id) => (
          <Magnet key={id} id={id} x={at[id].x} y={at[id].y} up={up === id || scene.pop === id} label={nameOf(id, t)} tab={focus === id} onKey={onKey} onPick={onPick} />
        ))}
        <div className={`ld-laser${guard && record.lit ? ' is-on' : ''}`} style={place(0, record.laser)} aria-hidden="true" />
      </div>
      <p className="ld-sr" id="ld-board-help">
        {t('화살표 키로 옮기고, Enter 키로 다음 자석으로 갑니다.', 'Move it with the arrow keys; Enter goes to the next magnet.')}
      </p>
    </div>
  );

  const toolbar = (
    <div className="ld-tools" role="group" aria-label={t('보드 도구', 'Board tools')}>
      <button type="button" className={pen ? 'is-on' : ''} aria-pressed={pen} onClick={() => setPen(!pen)}>
        <i className="fas fa-pen" aria-hidden="true"></i>
        <span>{t('펜', 'Pen')}</span>
      </button>
      <button type="button" disabled={ink.gone || !ink.lines.length} onClick={wipe}>
        <i className="fas fa-eraser" aria-hidden="true"></i>
        <span>{t('지우기', 'Wipe')}</span>
      </button>
      <button type="button" onClick={reset}>
        <i className="fas fa-rotate-left" aria-hidden="true"></i>
        <span>{t('처음대로', 'Reset')}</span>
      </button>
    </div>
  );

  const open = () => onOpenProject(card.id);
  const { missing } = found.whole;
  const { pair } = found.agree;
  return (
    <Words
      id="board"
      {...words}
      label={t(card.titleKo, card.titleEn)}
      surfaces={
        <>
          {board}
          {toolbar}
        </>
      }
      before={
        <div className="ld-tabs" role="group" aria-label={t('축구 프로젝트', 'Football projects')}>
          {TABS.map((x) => (
            <button key={x.id} type="button" className={x.id === tab ? 'is-on' : ''} aria-pressed={x.id === tab} onClick={() => choose(x.id)}>
              {t(x.card.titleKo, x.card.titleEn)}
            </button>
          ))}
        </div>
      }
    >
      <div className="ld-panels">
        <Panel
          on={tab === 'linker'}
          title={t(TRAIT.titleKo, TRAIT.titleEn)}
          text={t('골문을 등진 공격수가 힐이나 노룩으로 한 번에 이어 주는 특성, 블라인드 링커를 제안해 넥슨 공모전에 당첨됐습니다.', 'Blind Linker is a trait for a striker with his back to goal who passes on first time with a heel or no-look ball. It won a place in Nexon’s contest.')}
          action={t('패스 넣기', 'Play the pass')}
          onAct={director.play}
          onOpen={open}
        >
          <LinkerWords turned={Math.round(plan.turned)} back={plan.back} behind={plan.behind} play={scene.play} />
        </Panel>
        <Panel
          on={tab === 'boost'}
          title={t(BOOST.titleKo, BOOST.titleEn)}
          text={t('라운드마다 바뀌는 FC온라인 챔스 카드의 능력치를 예측하는 서비스입니다. 보드에는 16강 리버풀 선발의 예측을 붙였습니다.', 'Predicts how FC Online’s Champions League cards change every round. On the board are the predictions for Liverpool’s eleven in the round of 16.')}
          action={boost.told ? t('예측 다시 보기', 'Back to the predictions') : t('발표 결과 보기', 'Show the announcement')}
          onAct={() => director.tell(!scene.told)}
          onOpen={open}
        >
          <BoostWords tagged={boost.tagged} told={boost.told} busy={boost.busy} picked={picked} />
        </Panel>
        <Panel
          on={tab === 'record'}
          title={t(GUARD.titleKo, GUARD.titleEn)}
          text={t('경기 한 판의 값 수백 개가 빠짐없이, 모순 없이 쌓였는지 클릭 한 번으로 확인하는 도구입니다.', 'One click checks that the hundreds of values in a match are complete and do not contradict each other.')}
          action={wrong ? t('바로잡기', 'Put it right') : t('처음부터 보기', 'From the start')}
          onAct={() => (wrong ? director.mend() : choose('record'))}
          onOpen={open}
        >
          <GuardWords step={record.step} wrong={wrong} wholeOk={found.whole.ok} missing={missing[0]} validOk={found.valid.ok} axis={found.valid.axis} value={found.valid.value} matchOk={found.match.ok} stands={found.match.stands} agreeOk={found.agree.ok} one={pair?.[0]} two={pair?.[1]} />
        </Panel>
      </div>
    </Words>
  );
}
