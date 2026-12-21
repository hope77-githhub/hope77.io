import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useLanguage } from '../../context/LanguageContext';
import ScreenPreview from './ScreenPreview';
import ballImage from '../../assets/images/landing/ball.webp';

/** Where the ball can be, in per cent of the pitch (x across, y from the far goal line). */
const SPOTS = [
  { x: 21, y: 40 },
  { x: 79, y: 34 },
  { x: 50, y: 72 }
];

/**
 * The football projects on a pitch: the ball lies at the one being shown. Pointing at another passes the
 * ball to it, and its own screen and summary come up beside the pitch. Choosing one keeps it there.
 */
export default function PassBoard({ cards, total, onOpenProject, onShoot }) {
  const { t, lang } = useLanguage();
  const [kept, setKept] = useState(0);
  const [pointed, setPointed] = useState(null);
  const at = pointed ?? kept;
  const planeRef = useRef(null);
  const ballRef = useRef(null);
  const spinRef = useRef(null);
  const shadowRef = useRef(null);
  const from = useRef(at);

  const spot = (i) => {
    const plane = planeRef.current;
    return { x: (SPOTS[i].x / 100) * plane.offsetWidth, y: (SPOTS[i].y / 100) * plane.offsetHeight };
  };

  // the ball lies still at its place whatever size the pitch is
  useLayoutEffect(() => {
    const settle = () => {
      const p = spot(from.current);
      gsap.killTweensOf([ballRef.current, spinRef.current, shadowRef.current]);
      gsap.set([ballRef.current, shadowRef.current], { x: p.x, y: p.y, z: 0, scale: 1, opacity: 1 });
    };
    settle();
    const ro = new ResizeObserver(settle);
    ro.observe(planeRef.current);
    return () => ro.disconnect();
  }, []);

  // a pass: along the ground plan at an even pace, up and down again in the air, rolling as it goes
  useEffect(() => {
    if (from.current === at) return;
    const a = spot(from.current);
    const b = spot(at);
    from.current = at;
    const ball = ballRef.current;
    const shadow = shadowRef.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set([ball, shadow], { x: b.x, y: b.y });
      return;
    }
    const far = Math.hypot(b.x - a.x, b.y - a.y);
    const time = 0.42 + far / 1900;
    const lift = Math.min(120, 26 + far * 0.2);
    // from wherever the last pass had got to, so a quick change of mind never makes it jump
    gsap.killTweensOf([ball, spinRef.current, shadow]);
    gsap.to([ball, shadow], { x: b.x, y: b.y, duration: time, ease: 'power1.out' });
    gsap.to(ball, { keyframes: [{ z: lift, duration: time * 0.46, ease: 'power2.out' }, { z: 0, duration: time * 0.44, ease: 'power2.in' }, { z: lift * 0.09, duration: 0.09, ease: 'power2.out' }, { z: 0, duration: 0.09, ease: 'power2.in' }] });
    gsap.to(shadow, { keyframes: [{ scale: 0.6, opacity: 0.45, duration: time * 0.46 }, { scale: 1, opacity: 1, duration: time * 0.44 }] });
    gsap.to(spinRef.current, { rotation: `+=${b.x > a.x ? 420 : -420}`, duration: time + 0.25, ease: 'power2.out' });
  }, [at]);

  const card = cards[at];
  return (
    <div className="ld-pass">
      <div className="ld-pitch" onPointerLeave={(e) => e.pointerType === 'mouse' && setPointed(null)}>
        <div className="ld-pitch-plane" ref={planeRef}>
          <svg className="ld-pitch-turf" viewBox="0 0 680 520" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <pattern id="ld-mown" width="680" height="104" patternUnits="userSpaceOnUse">
                <rect width="680" height="52" fill="#1f5a2b" />
                <rect y="52" width="680" height="52" fill="#266a34" />
              </pattern>
              <filter id="ld-turf-grain" x="0" y="0" width="100%" height="100%">
                <feTurbulence type="fractalNoise" baseFrequency="0.9 0.35" numOctaves="3" seed="7" />
                <feColorMatrix values="0 0 0 0 0.02  0 0 0 0 0.09  0 0 0 0 0.03  0 0 0 1.5 -0.55" />
              </filter>
              <radialGradient id="ld-turf-light" cx="50%" cy="42%" r="72%">
                <stop offset="0" stopColor="#dfffe0" stopOpacity="0.2" />
                <stop offset="0.6" stopColor="#0b2a14" stopOpacity="0" />
                <stop offset="1" stopColor="#03100a" stopOpacity="0.72" />
              </radialGradient>
            </defs>
            <rect width="680" height="520" fill="url(#ld-mown)" />
            <rect width="680" height="520" filter="url(#ld-turf-grain)" />
            <g fill="none" stroke="#eef6ee" strokeOpacity="0.82" strokeWidth="3">
              <path d="M24 20H656V520M24 20V520" />
              <path d="M138 20V185H542V20" />
              <path d="M248 20V75H432V20" />
              <path d="M267 185A91.5 91.5 0 0 0 413 185" />
            </g>
            <circle cx="340" cy="130" r="4" fill="#eef6ee" />
            <rect width="680" height="520" fill="url(#ld-turf-light)" />
          </svg>
          <svg className="ld-pitch-lanes" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {SPOTS.map((a, i) => {
              const b = SPOTS[(i + 1) % SPOTS.length];
              return <path key={i} d={`M${a.x} ${a.y}L${b.x} ${b.y}`} className={i === at || (i + 1) % SPOTS.length === at ? 'is-near' : ''} vectorEffect="non-scaling-stroke" />;
            })}
          </svg>
          <span className="ld-pitch-goal" aria-hidden="true">
            <i />
          </span>
          <span className="ld-pitch-shadow" ref={shadowRef} aria-hidden="true" />
          {cards.map((c, i) => (
            <span key={c.id} className={`ld-pitch-mark${i === at ? ' is-on' : ''}`} style={{ left: `${SPOTS[i].x}%`, top: `${SPOTS[i].y}%` }} aria-hidden="true" />
          ))}
          <span className="ld-pitch-ball" ref={ballRef} aria-hidden="true">
            <span className="ld-pitch-ball-up">
              <img ref={spinRef} src={ballImage} alt="" width="256" height="256" draggable="false" />
            </span>
          </span>
          {cards.map((c, i) => (
            <button
              key={c.id}
              type="button"
              className={`ld-pitch-name${i === at ? ' is-on' : ''}`}
              style={{ left: `${SPOTS[i].x}%`, top: `${SPOTS[i].y}%` }}
              aria-pressed={kept === i}
              onPointerEnter={(e) => e.pointerType === 'mouse' && setPointed(i)}
              onFocus={() => setPointed(i)}
              onBlur={() => setPointed(null)}
              onClick={() => {
                setKept(i);
                setPointed(null);
              }}
            >
              {t(c.titleKo, c.titleEn)}
            </button>
          ))}
        </div>
      </div>

      <div className="ld-pass-side">
        <ScreenPreview key={card.id} project={card} lang={lang} total={total} />
        <div className="ld-pass-words" aria-live="polite">
          <h4 className="ld-card-title">{t(card.titleKo, card.titleEn)}</h4>
          <p className="ld-card-text">{t(card.summaryKo, card.summaryEn)}</p>
          <p className="ld-card-stat">
            <b>
              {card.statValue}
              {t(card.statUnitKo, ` ${card.statUnitEn}`)}
            </b>
            <span>{t(card.statLabelKo, card.statLabelEn)}</span>
          </p>
        </div>
        <div className="ld-card-actions">
          <button type="button" className="ld-btn ld-btn--light" onClick={() => onOpenProject(card.id)}>
            {t('프로젝트 자세히 보기', 'Open the project')}
          </button>
          {onShoot && (
            <button type="button" className="ld-btn ld-btn--quiet" onClick={onShoot}>
              {t('골대 앞에서 고르기', 'Pick one with a shot')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
