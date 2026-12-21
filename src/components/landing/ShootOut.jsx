import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';

/** A target swings before its project opens over it. */
const OPEN_MS = 620;

/**
 * The shot: three project screens hang in the goal. Clicking a place shoots there, a finger can flick the
 * ball (and bend it), and the buttons below shoot at each screen by name, so the keyboard can play too.
 * The screen that is hit opens as a card with the way into the full project.
 */
export default function ShootOut({ engine, calls, cards, onOpenProject, onBack }) {
  const { t } = useLanguage();
  const [said, setSaid] = useState('hint');
  const [hit, setHit] = useState(null); // the card that is open
  const [found, setFound] = useState(() => new Set());
  const timer = useRef(0);
  const swipe = useRef(null);
  const rootRef = useRef(null);
  const firstRef = useRef(null);
  const cardRef = useRef(null);

  useEffect(() => {
    calls.current = {
      onShot: ({ kind, index }) => {
        setSaid(kind);
        if (kind !== 'target') return;
        setFound((was) => new Set(was).add(index));
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setHit(index), OPEN_MS);
      }
    };
    return () => clearTimeout(timer.current);
  }, [calls]);

  useEffect(() => {
    firstRef.current?.focus({ preventScroll: true });
  }, []);
  useEffect(() => {
    if (hit != null) cardRef.current?.focus({ preventScroll: true });
  }, [hit]);

  const shootAt = useCallback(
    (i) => {
      clearTimeout(timer.current);
      setHit(null);
      if (engine?.kickAt(i)) setSaid('fly');
    },
    [engine]
  );

  // ---------------------------------------------------------------- aiming on the stage itself
  const place = (e) => {
    const r = rootRef.current.getBoundingClientRect();
    return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height, t: e.timeStamp };
  };
  const onMove = (e) => {
    const p = place(e);
    if (e.pointerType === 'mouse') engine?.setAim(p.x, p.y);
    if (swipe.current?.id === e.pointerId) swipe.current.path.push(p);
  };
  const onDown = (e) => {
    if (e.button !== 0 || hit != null) return;
    swipe.current = { id: e.pointerId, path: [place(e)] };
  };
  const onUp = (e) => {
    const s = swipe.current;
    swipe.current = null;
    if (!s || s.id !== e.pointerId || !engine) return;
    const a = s.path[0];
    const b = place(e);
    let aim = b;
    let curve = 0.35;
    let time = 0.72;
    const up = a.y - b.y;
    if (up > 0.05) {
      // a flick: it goes on past the finger, up to the height of the goal, and a bent stroke bends the ball
      const far = b.y > 0.5 ? (b.y - 0.42) / up : 0;
      aim = { x: b.x + (b.x - a.x) * far, y: b.y - up * far };
      const mid = s.path[Math.floor(s.path.length / 2)] || a;
      const along = (a.y - mid.y) / up;
      curve = Math.max(-2.2, Math.min(2.2, (mid.x - (a.x + (b.x - a.x) * along)) * 16));
      time = Math.max(0.55, Math.min(0.95, 0.45 + (b.t - a.t) / 900));
    }
    const p = engine.goalPoint(aim.x, aim.y);
    if (p && engine.kick(p.x, p.y, { curve, time })) setSaid('fly');
  };

  const card = hit != null ? cards[hit] : null;
  const close = () => {
    setHit(null);
    setSaid('hint');
    firstRef.current?.focus({ preventScroll: true });
  };
  const words = {
    hint: t('골대 안의 화면을 맞히면 그 프로젝트가 열립니다. 노리는 곳을 누르거나 공을 위로 튕기세요.', 'Hit a screen in the goal to open its project. Click where you aim, or flick the ball upwards.'),
    fly: '',
    target: '',
    goal: t('골입니다. 이번에는 화면을 노려 보세요.', 'Goal. Now try to hit a screen.'),
    post: t('골대를 맞았습니다. 공을 다시 놓습니다.', 'Off the woodwork. Here comes another ball.'),
    wide: t('빗나갔습니다. 공을 다시 놓습니다.', 'Wide. Here comes another ball.')
  }[said];

  return (
    <div className={`ld-game ld-shoot${card ? ' has-card' : ''}`} ref={rootRef}>
      <div
        className="ld-shoot-field"
        onPointerMove={onMove}
        onPointerDown={onDown}
        onPointerUp={onUp}
        onPointerCancel={() => {
          swipe.current = null;
        }}
        onPointerLeave={() => engine?.setAim(null)}
      />
      <div className="ld-game-bar">
        <button type="button" className="ld-btn ld-btn--quiet ld-btn--small" onClick={onBack}>
          {t('돌아가기', 'Back')}
        </button>
        <p className="ld-shoot-count">{t(`${cards.length}개 중 ${found.size}개 맞힘`, `${found.size} of ${cards.length} hit`)}</p>
      </div>

      <div className="ld-game-say" role="status">
        {!engine && <p className="ld-game-line">{t('경기장을 준비하고 있습니다.', 'Getting the pitch ready.')}</p>}
        {engine && words && !card && (
          <p className="ld-game-line" key={said}>
            {words}
          </p>
        )}
      </div>

      <div className="ld-shoot-aims" role="group" aria-label={t('프로젝트를 골라 차기', 'Pick a project to shoot at')}>
        {[0, 2, 1].map((i) => (
          <button
            key={cards[i].id}
            type="button"
            ref={i === 0 ? firstRef : undefined}
            className={`ld-btn ld-btn--quiet ld-btn--small${found.has(i) ? ' is-found' : ''}`}
            disabled={!engine}
            onClick={() => shootAt(i)}
          >
            {t(cards[i].titleKo, cards[i].titleEn)}
          </button>
        ))}
      </div>

      {/* the second screen hangs on the right, where the card would cover it */}
      {card && (
        <div className={`ld-shot-card${hit === 1 ? ' is-left' : ''}`} ref={cardRef} tabIndex={-1} role="group" aria-labelledby="ld-shot-title">
          <h2 className="ld-shot-title" id="ld-shot-title">
            {t(card.titleKo, card.titleEn)}
          </h2>
          <p className="ld-shot-text">{t(card.summaryKo, card.summaryEn)}</p>
          <p className="ld-shot-stat">
            <b>
              {card.statValue}
              {t(card.statUnitKo, ` ${card.statUnitEn}`)}
            </b>
            <span>{t(card.statLabelKo, card.statLabelEn)}</span>
          </p>
          <div className="ld-shot-actions">
            <button type="button" className="ld-btn ld-btn--primary" onClick={() => onOpenProject(card.id)}>
              {t('프로젝트 자세히 보기', 'Open the project')}
            </button>
            <button type="button" className="ld-btn ld-btn--quiet" onClick={close}>
              {t('다시 차기', 'Shoot again')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
