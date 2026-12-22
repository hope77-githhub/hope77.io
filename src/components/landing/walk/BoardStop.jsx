import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useLanguage } from '../../../context/LanguageContext';
import { PROJECT_WORLDS, projectCard } from '../../../data/projects';
import { BOARD, FORMATIONS, PITCH, RECORD_SAYS, SETS, checkRecord, formationOf, linkerOf } from './tactics';
import magnets from '../../../assets/images/landing/magnets.webp';
import Words from './Words';

const [BOOST, TRAIT, GUARD] = PROJECT_WORLDS.football.map(projectCard);
const TABS = [
  { id: 'linker', card: TRAIT },
  { id: 'shape', card: BOOST },
  { id: 'record', card: GUARD }
];
const IDS = [...Array.from({ length: 11 }, (_, i) => `b${i + 1}`), ...Array.from({ length: 11 }, (_, i) => `r${i + 1}`), 'ball'];
/** Where a magnet's own picture is on the sheet: red above, navy below, the ball at the end of the red row. */
const cellOf = (id) => (id === 'ball' ? [11, 0] : [Number(id.slice(1)) - 1, id[0] === 'r' ? 0 : 1]);
/** How far round a magnet a press still picks it up, in the page's pixels: as far as its own ::after goes. */
const REACH = 7;
const ARROWS = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };
const EDGE = 26;
const keep = (x, y) => ({ x: Math.max(EDGE, Math.min(BOARD.w - EDGE, x)), y: Math.max(EDGE, Math.min(BOARD.h - EDGE, y)) });
/** In the trait's set the ball waits at the passer's feet. */
const AT_FEET = { x: 34, y: 34 };

const Magnet = memo(function Magnet({ id, x, y, up, bad, label, tab, onKey, onPick }) {
  const [col, row] = cellOf(id);
  return (
    <button
      type="button"
      className={`ld-mag ld-mag--${id === 'ball' ? 'ball' : id[0]}${up ? ' is-up' : ''}${bad ? ' is-bad' : ''}`}
      data-id={id}
      style={{ transform: `translate(${(x / BOARD.w) * 100}cqw, ${(y / BOARD.h) * 100}cqh)` }}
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

/** Half a circle, open to one side: where behind the striker a pass has to go. */
function halfBehind(at, fx, fy, r) {
  const len = Math.hypot(fx, fy) || 1;
  const px = (-fy / len) * r;
  const py = (fx / len) * r;
  return `M${at.x + px} ${at.y + py}A${r} ${r} 0 0 1 ${at.x - px} ${at.y - py}Z`;
}
/** A line that stops short of both magnets. */
function between(a, b, from = 40, to = 44) {
  const d = Math.hypot(b.x - a.x, b.y - a.y) || 1;
  const ux = (b.x - a.x) / d;
  const uy = (b.y - a.y) / d;
  return `M${(a.x + ux * from).toFixed(1)} ${(a.y + uy * from).toFixed(1)}L${(b.x - ux * to).toFixed(1)} ${(b.y - uy * to).toFixed(1)}`;
}

/**
 * The tactics board. Its magnets are real enough to move: with the mouse, a finger, or the arrow keys. Each
 * of the three football projects sets them up its own way and reads the board back: whether the proposed
 * trait would fire, which formation stands there, and whether the board would pass as a clean record.
 */
export default function BoardStop({ surface, near, still, onOpenProject, ...words }) {
  const { t } = useLanguage();
  const [tab, setTab] = useState('linker');
  const [at, setAt] = useState(SETS.linker);
  const now = useRef(at);
  const [up, setUp] = useState(null); // the magnet in the hand
  const [focus, setFocus] = useState('r9'); // the magnet the keyboard is on
  const [pen, setPen] = useState(false);
  const [ink, setInk] = useState([]); // strokes, each a list of points
  const [played, setPlayed] = useState(null); // null, 'on' (running), 'yes' or 'no'
  const boardRef = useRef(null);
  const motion = useRef(null);

  const put = useCallback((next) => {
    now.current = next;
    setAt(next);
  }, []);
  const halt = () => {
    motion.current?.kill();
    motion.current = null;
  };
  useEffect(() => halt, []);

  /** Slides the magnets to their new places. */
  const slide = useCallback(
    (to, secs = 0.62) => {
      halt();
      if (still) {
        put(to);
        return;
      }
      const from = now.current;
      const step = { k: 0 };
      motion.current = gsap.to(step, {
        k: 1,
        duration: secs,
        ease: 'power3.inOut',
        onUpdate: () => put(Object.fromEntries(IDS.map((id) => [id, { x: from[id].x + (to[id].x - from[id].x) * step.k, y: from[id].y + (to[id].y - from[id].y) * step.k }])))
      });
    },
    [put, still]
  );
  const choose = (id) => {
    setTab(id);
    setPlayed(null);
    setInk([]);
    slide(SETS[id]());
  };
  const reset = () => {
    setPlayed(null);
    setInk([]);
    slide(SETS[tab](), 0.45);
  };

  // ---------------------------------------------------------------- moving a magnet
  const hand = useRef(null);
  const placeOf = (e) => {
    const r = boardRef.current.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * BOARD.w, y: ((e.clientY - r.top) / r.height) * BOARD.h, unit: BOARD.w / r.width };
  };
  const move = useCallback(
    (id, x, y) => {
      const next = { ...now.current, [id]: keep(x, y) };
      if (tab === 'linker' && id === 'r8') next.ball = keep(x + AT_FEET.x, y + AT_FEET.y);
      put(next);
      setPlayed(null);
    },
    [put, tab]
  );
  const onDown = (e) => {
    if (e.button !== 0 || hand.current) return;
    const p = placeOf(e);
    if (pen) {
      hand.current = { id: e.pointerId, pen: true };
      boardRef.current.setPointerCapture(e.pointerId);
      setInk((was) => [...was, [p]]);
      return;
    }
    // the nearest one within reach, so that a finger need not hit a small disc exactly
    let id = null;
    let far = (boardRef.current.querySelector('.ld-mag').offsetWidth / 2 + REACH) * p.unit;
    for (const k of IDS) {
      const d = Math.hypot(now.current[k].x - p.x, now.current[k].y - p.y);
      if (d < far) {
        far = d;
        id = k;
      }
    }
    if (!id) return;
    e.preventDefault();
    halt();
    boardRef.current.setPointerCapture(e.pointerId);
    hand.current = { id: e.pointerId, magnet: id, dx: now.current[id].x - p.x, dy: now.current[id].y - p.y };
    setUp(id);
    setFocus(id);
  };
  const onMove = (e) => {
    const h = hand.current;
    if (!h || h.id !== e.pointerId) return;
    const p = placeOf(e);
    if (h.pen) {
      setInk((was) => {
        const line = was[was.length - 1];
        const end = line[line.length - 1];
        return Math.hypot(p.x - end.x, p.y - end.y) < 5 ? was : [...was.slice(0, -1), [...line, p]];
      });
      return;
    }
    move(h.magnet, p.x + h.dx, p.y + h.dy);
  };
  const onUp = (e) => {
    if (hand.current?.id !== e.pointerId) return;
    hand.current = null;
    setUp(null);
  };
  const onKey = useCallback(
    (e) => {
      const id = e.currentTarget.dataset.id;
      const way = ARROWS[e.key];
      if (way) {
        e.preventDefault();
        halt();
        const step = e.shiftKey ? 60 : 15;
        move(id, now.current[id].x + way[0] * step, now.current[id].y + way[1] * step);
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const next = IDS[(IDS.indexOf(id) + (e.shiftKey ? IDS.length - 1 : 1)) % IDS.length];
        setFocus(next);
        boardRef.current.querySelector(`[data-id="${next}"]`)?.focus({ preventScroll: true });
      }
    },
    [move]
  );
  const onPick = useCallback((e) => setFocus(e.currentTarget.dataset.id), []);

  // ---------------------------------------------------------------- the trait, played out
  const linker = tab === 'linker' ? linkerOf(at) : null;
  const run = () => {
    halt();
    const start = { ...now.current, ball: keep(now.current.r8.x + AT_FEET.x, now.current.r8.y + AT_FEET.y) };
    const l = linkerOf(start);
    const got = { x: l.nine.x, y: l.nine.y + 46 };
    if (still) {
      put(l.on ? { ...start, r10: keep(l.to.x, l.to.y), ball: keep(l.to.x, l.to.y - 44) } : { ...start, ball: keep(got.x, got.y) });
      setPlayed(l.on ? 'yes' : 'no');
      return;
    }
    put(start);
    setPlayed('on');
    const s = { ball: 0, through: 0, run: 0 };
    const mix = (a, b, k) => ({ x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k });
    const end = { x: l.to.x, y: l.to.y - 44 };
    const show = () =>
      put({
        ...now.current,
        r10: l.on ? mix(l.ten, l.to, s.run) : start.r10,
        ball: s.through ? mix(got, end, s.through) : mix(start.ball, got, s.ball)
      });
    const line = gsap.timeline({ onUpdate: show, onComplete: () => setPlayed(l.on ? 'yes' : 'no') });
    line.to(s, { ball: 1, duration: 0.42, ease: 'power1.out' }, 0.1);
    if (l.on) line.to(s, { run: 1, duration: 0.95, ease: 'power1.in' }, 0.12).to(s, { through: 1, duration: 0.56, ease: 'power2.out' }, 0.52);
    motion.current = line;
  };

  // ---------------------------------------------------------------- what the board says
  const stands = tab === 'shape' ? formationOf(at) : '';
  const record = useMemo(() => (tab === 'record' ? checkRecord(at) : null), [tab, at]);
  const wrong = record ? Object.values(record).filter((c) => !c.ok).length : 0;
  const bad = new Set(record ? [...record.whole.missing, ...(record.agree.pair || []), ...(record.valid.ok ? [] : ['ball'])] : []);
  const nameOf = (id) =>
    id === 'ball' ? t('공', 'Ball') : id[0] === 'r' ? t(`빨강 ${id.slice(1)}번`, `Red ${id.slice(1)}`) : t(`남색 ${id.slice(1)}번`, `Navy ${id.slice(1)}`);

  const card = TABS.find((x) => x.id === tab).card;
  const said = {
    linker: t('골문을 등진 공격수가 힐이나 노룩으로 한 번에 이어 주는 특성, 블라인드 링커를 제안해 넥슨 공모전에 당첨됐습니다.', 'Blind Linker is a trait for a striker with his back to goal who passes on first time with a heel or no-look ball. It won a place in Nexon’s contest.'),
    shape: t('FC 온라인 카드 구매, 강화, 결제 정보를 탭 5개에 모은 서비스입니다. 팀컬러와 포메이션의 파워랭킹도 매깁니다.', 'Puts buying, upgrading and paying in FC Online into five tabs, and ranks team colours and formations.'),
    record: t('경기 한 판의 값 수백 개가 빠짐없이, 모순 없이 쌓였는지 클릭 한 번으로 확인하는 도구입니다.', 'One click checks that the hundreds of values in a match are complete and do not contradict each other.')
  }[tab];

  const checks = record && [
    {
      id: 'whole',
      name: t('완전성', 'Complete'),
      text: record.whole.ok ? t('22명 모두 경기장 안에 있습니다.', 'All 22 are on the pitch.') : t(`${nameOf(record.whole.missing[0])}이 경기장 밖에 있어 위치가 비었습니다.`, `${nameOf(record.whole.missing[0])} is off the pitch, so a position is missing.`)
    },
    {
      id: 'valid',
      name: t('유효성', 'Valid'),
      text: record.valid.ok ? t('공 좌표가 0과 1 사이입니다.', 'The ball lies between 0 and 1.') : t(`공 좌표 y가 ${((at.ball.y - PITCH.y0) / (PITCH.y1 - PITCH.y0)).toFixed(2)}입니다. 0과 1 사이여야 합니다.`, `The ball’s y is ${((at.ball.y - PITCH.y0) / (PITCH.y1 - PITCH.y0)).toFixed(2)}; it has to be between 0 and 1.`)
    },
    {
      id: 'match',
      name: t('정합성', 'Matching'),
      text: record.match.ok ? t(`요약의 ${RECORD_SAYS}과 배치가 같습니다.`, `The board matches the summary, ${RECORD_SAYS}.`) : t(`요약은 ${RECORD_SAYS}인데 배치는 ${record.match.stands || '알 수 없음'}입니다.`, `The summary says ${RECORD_SAYS}, the board ${record.match.stands || 'nothing clear'}.`)
    },
    {
      id: 'agree',
      name: t('일관성', 'Consistent'),
      text: record.agree.ok ? t('같은 자리에 겹친 선수가 없습니다.', 'Nobody shares a place.') : t(`${nameOf(record.agree.pair[0])}과 ${nameOf(record.agree.pair[1])}이 같은 자리에 있습니다.`, `${nameOf(record.agree.pair[0])} and ${nameOf(record.agree.pair[1])} are in one place.`)
    }
  ];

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
          {linker && (
            <g className={linker.on ? 'is-on' : 'is-off'}>
              <path className="ld-zone" d={halfBehind(linker.nine, linker.from.x - linker.nine.x, linker.from.y - linker.nine.y, 128)} />
              {played !== 'yes' && (
                <>
                  <path className="ld-line" d={between(linker.from, linker.nine)} markerEnd="url(#ld-tip-ink)" />
                  <path className="ld-line ld-line--pass" d={between(linker.nine, linker.to, 40, 14)} markerEnd={`url(#ld-tip-${linker.on ? 'on' : 'off'})`} />
                  <path className="ld-line ld-line--run" d={between(linker.ten, linker.to, 42, 30)} markerEnd="url(#ld-tip-ink)" />
                </>
              )}
            </g>
          )}
          {ink.map((line, i) => (
            <path key={i} className="ld-ink" d={line.length > 1 ? `M${line.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join('L')}` : `M${line[0].x} ${line[0].y}l.1 0`} />
          ))}
        </svg>
        {IDS.map((id) => (
          <Magnet key={id} id={id} x={at[id].x} y={at[id].y} up={up === id} bad={bad.has(id)} label={nameOf(id)} tab={focus === id} onKey={onKey} onPick={onPick} />
        ))}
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
      <button type="button" disabled={!ink.length} onClick={() => setInk([])}>
        <i className="fas fa-eraser" aria-hidden="true"></i>
        <span>{t('지우기', 'Wipe')}</span>
      </button>
      <button type="button" onClick={reset}>
        <i className="fas fa-rotate-left" aria-hidden="true"></i>
        <span>{t('처음대로', 'Reset')}</span>
      </button>
    </div>
  );

  return (
    <Words
      id="board"
      {...words}
      title={t(card.titleKo, card.titleEn)}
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
      <p className="ld-words-text">{said}</p>

      {linker && (
        <div className="ld-live">
          <ul className="ld-checks">
            <li className={linker.back ? 'is-ok' : 'is-bad'}>
              <b>{t('등진 상태', 'Stance')}</b>
              <span>{t(`골문 반대쪽에서 ${Math.round(linker.turned)}°입니다. 60°까지 됩니다.`, `Turned ${Math.round(linker.turned)}° from straight away; up to 60° counts.`)}</span>
            </li>
            <li className={linker.behind ? 'is-ok' : 'is-bad'}>
              <b>{t('패스 방향', 'Pass')}</b>
              <span>{linker.behind ? t('등 뒤 반원 안으로 나갑니다.', 'It goes into the half circle behind him.') : t('몸 앞쪽으로 나갑니다. 등 뒤여야 합니다.', 'It goes in front of him; it has to go behind.')}</span>
            </li>
          </ul>
          <p className="ld-try" role="status">
            {played === 'yes'
              ? t('특성이 발동해 10번에게 한 번에 이어졌습니다.', 'The trait fired, and the ball reached number 10 first time.')
              : played === 'no'
                ? t('조건이 맞지 않아 특성이 발동하지 않았습니다.', 'The conditions were not met, so the trait did not fire.')
                : t('빨강 8번, 9번, 10번을 옮기면 조건이 바뀝니다.', 'Move red 8, 9 and 10, and the conditions change.')}
          </p>
        </div>
      )}
      {tab === 'shape' && (
        <div className="ld-live">
          <p className="ld-formation" role="status">
            <b>{stands || t('이름 없음', 'No name')}</b>
            <span>
              {t('지금 보드의 포메이션입니다.', 'is on the board now.')}
              <span className="ld-more">{t(' 자석을 옮기면 다시 읽습니다.', ' Move the magnets and it is read again.')}</span>
            </span>
          </p>
          <div className="ld-chips" role="group" aria-label={t('포메이션', 'Formations')}>
            {FORMATIONS.map((f) => (
              <button key={f} type="button" className={stands === f ? 'is-on' : ''} onClick={() => slide(SETS.shape(f))}>
                {f}
              </button>
            ))}
          </div>
        </div>
      )}
      {record && (
        <div className="ld-live">
          <p className="ld-try" role="status">
            {wrong ? t(`이 보드에 오류가 ${wrong}건 있습니다. 자석을 옮겨 고쳐 보세요.`, wrong === 1 ? '1 error left. Move a magnet to fix it.' : `${wrong} errors here. Move the magnets to fix them.`) : t('오류가 없습니다. 분석에 써도 되는 기록입니다.', 'No errors. This record is fit for analysis.')}
          </p>
          <ul className="ld-checks">
            {checks.map((c) => (
              <li key={c.id} className={record[c.id].ok ? 'is-ok' : 'is-bad'}>
                <b>{c.name}</b>
                <span>{c.text}</span>
              </li>
            ))}
          </ul>
          {/* where only the checks' names fit, the first fault in words */}
          {wrong > 0 && (
            <p className="ld-fault" aria-hidden="true">
              {checks.find((c) => !record[c.id].ok).text}
            </p>
          )}
        </div>
      )}

      <div className="ld-actions">
        {linker && (
          <button type="button" className="ld-btn ld-btn--primary" disabled={played === 'on'} onClick={run}>
            {t('패스 넣기', 'Play the pass')}
          </button>
        )}
        <button type="button" className="ld-btn ld-btn--light" onClick={() => onOpenProject(card.id)}>
          {t('프로젝트 자세히 보기', 'Open the project')}
        </button>
      </div>
    </Words>
  );
}
