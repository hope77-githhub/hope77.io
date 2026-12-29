import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useLanguage } from '../../context/LanguageContext';
import { WHEELS, body, wheels } from './topCar';
import box from '../../assets/images/garage/box.webp';

let best = 0; // the quickest stop of this visit

/** How long a stop takes: two to four seconds, most of them near two. */
const stopTime = () => Math.round((2 + 2 * Math.random() ** 2.2) * 100) / 100;

/** The pit stop from above: #77 comes into its box, four wheels go off and four go on against the clock, and it leaves on green. */
export default function PitStop() {
  const { t } = useLanguage();
  const stageRef = useRef(null);
  const clockRef = useRef(null);
  const line = useRef(null);
  const [light, setLight] = useState('off');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(null); // { time, best, record }

  const run = useCallback(() => {
    line.current?.kill();
    const time = stopTime();
    const q = gsap.utils.selector(stageRef.current);
    const [car] = q('.ps-car');
    const old = q('.ps-old');
    const next = q('.ps-new');
    const say = (v) => {
      clockRef.current.textContent = v.toFixed(2);
    };
    const finish = () => {
      const record = best > 0 && time < best;
      best = best ? Math.min(best, time) : time;
      say(time);
      setLight('green');
      setDone({ time, best, record });
    };
    const side = (i) => WHEELS[i].side;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set([car, ...old], { xPercent: 0, yPercent: 0, autoAlpha: 1 });
      gsap.set(next, { autoAlpha: 0 });
      finish();
      return;
    }
    setBusy(true);
    setDone(null);
    setLight('red');
    say(0);
    const clock = { v: 0 };
    const at = (share, spread = 0) => `stop+=${((share + Math.random() * spread) * time).toFixed(3)}`;
    const tl = gsap.timeline({ onComplete: () => setBusy(false) });
    line.current = tl;
    // what is left of the stop before goes, and the next four wheels are laid out beside the box
    tl.to(old, { autoAlpha: 0, duration: 0.12 })
      .set(next, { xPercent: 9, yPercent: (i) => side(i) * 47, rotation: (i) => side(i) * -7, autoAlpha: 0 })
      .set(old, { xPercent: -140, yPercent: 0, rotation: 0, autoAlpha: 1 })
      .set(car, { xPercent: -140, scale: 1, autoAlpha: 1 })
      .to(next, { autoAlpha: 1, duration: 0.2 })
      .to([car, ...old], { xPercent: 0, duration: 1.05, ease: 'power3.out' }, '<')
      .addLabel('stop')
      .to(clock, { v: time, duration: time, ease: 'none', onUpdate: () => say(clock.v) }, 'stop')
      .to(car, { scale: 1.022, duration: 0.1 * time, ease: 'power2.out' }, at(0.02));
    WHEELS.forEach((w, i) => {
      tl.to(old[i], { yPercent: w.side * 47, duration: 0.2 * time, ease: 'power2.out' }, at(0.13, 0.05))
        .to(old[i], { xPercent: -9, rotation: w.side * 9, duration: 0.2 * time, ease: 'power1.inOut' }, '<0.05')
        .to(next[i], { xPercent: 0, rotation: 0, duration: 0.18 * time, ease: 'power1.inOut' }, at(0.36, 0.06))
        .to(next[i], { yPercent: 0, duration: 0.24 * time, ease: 'power2.inOut' }, '<0.03');
    });
    tl.to(car, { scale: 1, duration: 0.07 * time, ease: 'power2.in' }, at(0.93))
      .call(finish, null, `stop+=${time}`)
      .to([car, ...next], { xPercent: 155, duration: 0.95, ease: 'power2.in' }, `stop+=${time + 0.12}`);
  }, []);

  useEffect(() => {
    run();
    return () => line.current?.kill();
  }, [run]);

  const wheel = (kind) => WHEELS.map((w, i) => <img key={`${kind}${i}`} className={`ps-part ps-${kind}`} src={wheels} alt="" style={w.style} />);

  return (
    <div className="ps">
      <div className="ps-stage" ref={stageRef} data-light={light} role="img" aria-label={t('위에서 본 피트스톱', 'The pit stop from above')}>
        <img className="ps-floor" src={box} alt="" />
        <span className="ps-lamp"></span>
        <div className="ps-frame">
          {wheel('old')}
          {wheel('new')}
          <img className="ps-part ps-car" src={body} alt="" />
        </div>
      </div>
      <div className="ps-foot">
        <p className="ps-time">
          <b ref={clockRef}>0.00</b>
          {t('초', 's')}
        </p>
        {done && <p className="ps-best">{done.record ? t('최고 기록', 'New best') : t(`최고 ${done.best.toFixed(2)}초`, `Best ${done.best.toFixed(2)} s`)}</p>}
        <button type="button" className="cw-btn cw-btn--primary" onClick={run} disabled={busy} data-start>
          {t('다시', 'Again')}
        </button>
      </div>
      <p className="cw-sr" role="status">
        {done && t(`${done.time.toFixed(2)}초`, `${done.time.toFixed(2)} seconds`)}
      </p>
    </div>
  );
}
