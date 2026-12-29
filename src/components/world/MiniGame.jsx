import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { getVisitorSequence } from '../../utils/visitorCounter';
import useMedia from '../useMedia';
import { WHEELS, body, wheels } from './topCar';
import yard from '../../assets/images/garage/yard.webp';

// The picture of the lane is 24 m by 15 m; everything is kept in metres from its top left corner.
const W = 24;
const H = 15;
const CAR = { w: 6, h: 2.4, half: 2.72, side: 0.98 };
const BOX = { x: 12.08, y: 10.85 }; // where the car stands in the pit box
const TOP = 2.05; // the edge of the pit wall's desk

/** The four bays: the part of the lane, where its name stands, and what the button does there. */
const ZONES = [
  { id: 'boost', ko: '부스터', en: 'Booster', doKo: '부스터 켜기', doEn: 'Boost', in: [1.4, 2.4, 8, 6.6], at: [4.1, 2.3] },
  { id: 'wall', ko: '피트월', en: 'Pit wall', doKo: '무전 요청', doEn: 'Radio', in: [15.6, 1.8, 23.8, 5.6], at: [19.3, 2.75] },
  { id: 'box', ko: '피트 박스', en: 'Pit box', doKo: '타이어 교체', doEn: 'Change tyres', in: [8.6, 9, 15.6, 12.7], at: [12.1, 8.8] },
  { id: 'first', ko: '1위 자리', en: 'P1', doKo: '포디움', doEn: 'Podium', in: [17.6, 9, 23.8, 12.7], at: [21.2, 8.8] }
];
const RADIO = [
  ['박스, 박스', 'Box, box'],
  ['페이스 좋습니다', 'Good pace'],
  ['타이어 아껴 주세요', 'Look after the tyres'],
  ['지금 푸시', 'Push now']
];
const SHOUTS = [
  ['박스, 박스', 'Box, box'],
  ['푸시, 푸시', 'Push, push'],
  ['좋은 랩이었습니다', 'Good lap']
];
const KEYS = { ArrowUp: [0, -1], KeyW: [0, -1], ArrowDown: [0, 1], KeyS: [0, 1], ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0] };
const BOOST_S = 4;
const SAY_MS = 3200;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const place = ({ x, y, a }) => `translate(${(((x - CAR.w / 2) / CAR.w) * 100).toFixed(2)}%, ${(((y - CAR.h / 2) / CAR.h) * 100).toFixed(2)}%) rotate(${a.toFixed(4)}rad)`;
const spot = ([x, y]) => ({ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` });

const Car = React.forwardRef(function Car({ other = false }, ref) {
  return (
    <span className={`mg-car${other ? ' is-other' : ''}`} ref={ref}>
      <span className="mg-flame"></span>
      {WHEELS.map((w, i) => (
        <img key={i} className="mg-wheel" src={wheels} alt="" draggable="false" style={{ ...w.style, '--out': `${w.side * 36}%` }} />
      ))}
      <img src={body} alt="" draggable="false" />
    </span>
  );
});

/**
 * The mini game on the sim rig: #77 driven round the pit lane from above, with the arrow keys or WASD, or towards
 * a finger or the pointer. In each of the four bays the button does something else. The other tabs of this browser
 * that have the game open drive on the same lane.
 */
export default function MiniGame() {
  const { t } = useLanguage();
  const me = getVisitorSequence();
  const keysToo = useMedia('(hover: hover) and (pointer: fine)');
  const fieldRef = useRef(null);
  const carRef = useRef(null);
  const sayRef = useRef(null);
  const logRef = useRef(null);
  const channel = useRef(null);
  const otherEls = useRef(new Map());
  const game = useRef({ x: 5.2, y: BOX.y, a: 0, v: 0, steer: 0, boost: 0, rev: 0, held: null, bay: null, keys: new Set(), to: null });
  const [zone, setZone] = useState(null);
  const [said, setSaid] = useState(null); // over the own car
  const [radio, setRadio] = useState(null); // from the pit wall
  const [flash, setFlash] = useState(0); // the photographers at the podium
  const [others, setOthers] = useState([]); // [{ id, said }]
  const [log, setLog] = useState([]);
  const [text, setText] = useState('');
  const timers = useRef({});

  const later = (key, fn, ms) => {
    clearTimeout(timers.current[key]);
    timers.current[key] = setTimeout(fn, ms);
  };
  useEffect(() => () => Object.values(timers.current).forEach(clearTimeout), []);

  const note = (who, words) => setLog((all) => [...all.slice(-19), { key: `${Date.now()}-${Math.random()}`, who, words }]);
  const say = useCallback((words, { quiet = false } = {}) => {
    setSaid(words);
    later('said', () => setSaid(null), SAY_MS);
    if (quiet) return;
    note(null, words);
    channel.current?.postMessage({ type: 'say', id: me, words });
  }, [me]);

  // ---------------------------------------------------------------- the other tabs
  useEffect(() => {
    if (!window.BroadcastChannel) return undefined;
    const bc = new BroadcastChannel('hope77.pitlane');
    channel.current = bc;
    const seen = new Map(); // id -> when it was last heard of
    const here = () => {
      const { x, y, a } = game.current;
      bc.postMessage({ type: 'at', id: me, x, y, a, boost: game.current.boost > 0 });
    };
    bc.onmessage = ({ data }) => {
      if (!data || data.id === me) return;
      if (data.type === 'bye') {
        seen.delete(data.id);
        setOthers((all) => all.filter((o) => o.id !== data.id));
        return;
      }
      if (!seen.has(data.id)) {
        setOthers((all) => (all.some((o) => o.id === data.id) ? all : [...all, { id: data.id }]));
        here();
      }
      seen.set(data.id, performance.now());
      if (data.type === 'at') {
        const el = otherEls.current.get(data.id);
        if (el) {
          el.style.transform = place(data);
          el.dataset.boost = data.boost ? '1' : '0';
        }
      } else if (data.type === 'say') {
        note(data.id, data.words);
        setOthers((all) => all.map((o) => (o.id === data.id ? { ...o, said: data.words } : o)));
        later(`o${data.id}`, () => setOthers((all) => all.map((o) => (o.id === data.id ? { ...o, said: null } : o))), SAY_MS);
      }
    };
    const beat = setInterval(() => {
      here();
      const now = performance.now();
      seen.forEach((when, id) => {
        if (now - when < 7000) return;
        seen.delete(id);
        setOthers((all) => all.filter((o) => o.id !== id));
      });
    }, 2000);
    const bye = () => bc.postMessage({ type: 'bye', id: me });
    window.addEventListener('pagehide', bye);
    here();
    return () => {
      clearInterval(beat);
      window.removeEventListener('pagehide', bye);
      bye();
      bc.close();
      channel.current = null;
    };
  }, [me]);

  // ---------------------------------------------------------------- driving
  useEffect(() => {
    const g = game.current;
    const el = carRef.current;
    const front = [...el.querySelectorAll('.mg-wheel')].filter((_, i) => WHEELS[i].front);
    let raf = 0;
    let last = performance.now();
    let sent = 0;
    let shown = '';
    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      g.boost = Math.max(0, g.boost - dt);
      g.rev = Math.max(0, g.rev - dt);
      let steer = 0;
      if (g.held) {
        // rolling onto its marks in the box
        const k = 1 - Math.exp(-dt * 9);
        g.x += (g.held.x - g.x) * k;
        g.y += (g.held.y - g.y) * k;
        g.a += wrap(g.held.a - g.a) * k;
        g.v = 0;
      } else {
        let dx = 0;
        let dy = 0;
        g.keys.forEach((code) => {
          dx += KEYS[code][0];
          dy += KEYS[code][1];
        });
        if (!dx && !dy && g.to) {
          dx = g.to.x - g.x;
          dy = g.to.y - g.y;
          if (Math.hypot(dx, dy) < 0.7) dx = dy = 0;
        }
        let want = 0;
        if (dx || dy) {
          const off = wrap(Math.atan2(dy, dx) - g.a);
          steer = clamp(off, -0.45, 0.45);
          g.a = wrap(g.a + clamp(off, -dt * 3.6, dt * 3.6));
          want = (g.boost ? 15 : 7.5) * Math.max(0.3, Math.cos(off));
        }
        g.v += (want - g.v) * (1 - Math.exp(-dt * (want ? 2.8 : 3.8)));
        if (g.v < 0.02) g.v = 0;
        const c = Math.abs(Math.cos(g.a));
        const s = Math.abs(Math.sin(g.a));
        const rx = CAR.half * c + CAR.side * s;
        const ry = CAR.half * s + CAR.side * c;
        const x = g.x + Math.cos(g.a) * g.v * dt;
        const y = g.y + Math.sin(g.a) * g.v * dt;
        g.x = clamp(x, rx + 0.1, W - rx - 0.1);
        g.y = clamp(y, TOP + ry, H - ry - 0.1);
        if (Math.abs(g.x - x) + Math.abs(g.y - y) > 1e-4) g.v *= 1 - Math.min(1, dt * 5);
      }
      g.steer += (steer - g.steer) * (1 - Math.exp(-dt * 12));
      const shake = g.rev > 0 ? Math.sin(now * 0.09) * 0.02 : 0;
      const next = place({ x: g.x, y: g.y + shake, a: g.a });
      if (next !== shown || Math.abs(g.steer) > 0.002) {
        shown = next;
        el.style.transform = next;
        front.forEach((w) => (w.style.rotate = `${g.steer.toFixed(3)}rad`));
        // the bubble hangs under the car, clear of the bays' names, and over it along the bottom edge
        sayRef.current.style.transform = `translate(${((clamp(g.x, 2.6, W - 2.6) / W) * 100).toFixed(2)}cqw, ${((g.y / W) * 100).toFixed(2)}cqw)`;
        sayRef.current.classList.toggle('is-below', g.y < 11.8);
        if (now - sent > 80) {
          sent = now;
          channel.current?.postMessage({ type: 'at', id: me, x: g.x, y: g.y, a: g.a, boost: g.boost > 0 });
        }
      }
      const fire = g.boost > 0 ? '1' : g.rev > 0 ? '2' : '0';
      if (el.dataset.boost !== fire) el.dataset.boost = fire;
      const bay = ZONES.find((z) => g.x > z.in[0] && g.y > z.in[1] && g.x < z.in[2] && g.y < z.in[3])?.id ?? null;
      if (bay !== g.bay) {
        g.bay = bay;
        setZone(bay);
      }
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [me]);

  const act = () => {
    const g = game.current;
    if (g.held) return;
    if (zone === 'boost') {
      g.boost = BOOST_S;
      say(t('부스터 켬', 'Boost on'));
    } else if (zone === 'wall') {
      const line = RADIO[Math.floor(Math.random() * RADIO.length)];
      setRadio(t(...line));
      note('wall', t(...line));
      later('radio', () => setRadio(null), SAY_MS);
    } else if (zone === 'first') {
      setFlash((n) => n + 1);
      say(t('1위!', 'P1!'));
    } else if (zone === 'box') {
      const secs = (2 + Math.random() * 0.9).toFixed(2);
      g.held = { ...BOX, a: Math.abs(g.a) < Math.PI / 2 ? 0 : Math.PI };
      later('off', () => (carRef.current.dataset.tyres = 'off'), 420);
      later('on', () => (carRef.current.dataset.tyres = 'on'), 1250);
      later('go', () => {
        g.held = null;
        say(t(`타이어 교체 ${secs}초`, `New tyres, ${secs} s`));
      }, 1900);
    } else g.rev = 0.8;
  };

  // ---------------------------------------------------------------- keys and pointer
  const onKeyDown = (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.target.tagName === 'INPUT') return;
    if (KEYS[e.code]) {
      e.preventDefault();
      game.current.keys.add(e.code);
    } else if (e.code === 'Space' && !e.target.closest('button')) {
      e.preventDefault();
      if (!e.repeat) act();
    }
  };
  useEffect(() => {
    const g = game.current;
    const up = (e) => g.keys.delete(e.code);
    const rest = () => g.keys.clear();
    window.addEventListener('keyup', up);
    window.addEventListener('blur', rest);
    return () => {
      window.removeEventListener('keyup', up);
      window.removeEventListener('blur', rest);
    };
  }, []);
  const aim = (e) => {
    const r = fieldRef.current.getBoundingClientRect();
    game.current.to = { x: ((e.clientX - r.left) / r.width) * W, y: ((e.clientY - r.top) / r.height) * H };
  };
  const onPointerDown = (e) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    aim(e);
  };
  const onPointerMove = (e) => {
    if (game.current.to) aim(e);
  };
  const letGo = () => {
    game.current.to = null;
  };

  useEffect(() => {
    logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [log]);

  const send = (e) => {
    e.preventDefault();
    const words = text.trim();
    if (!words) return;
    say(words);
    setText('');
  };
  const who = (id) => (id === null ? t(`방문자 ${me} (나)`, `Visitor ${me} (you)`) : id === 'wall' ? t('피트월', 'Pit wall') : t(`방문자 ${id}`, `Visitor ${id}`));
  const now = ZONES.find((z) => z.id === zone);

  return (
    <div className="mg" onKeyDown={onKeyDown}>
      <div
        className="mg-field"
        ref={fieldRef}
        tabIndex={0}
        role="application"
        aria-label={t('피트레인. 방향키로 움직이고 스페이스로 실행합니다', 'The pit lane. Arrow keys to drive, Space to act')}
        data-start
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={letGo}
        onPointerCancel={letGo}
      >
        <img className="mg-floor" src={yard} alt="" draggable="false" />
        {ZONES.map((z) => (
          <span key={z.id} className={`mg-zone${zone === z.id ? ' is-on' : ''}`} style={spot(z.at)}>
            {t(z.ko, z.en)}
          </span>
        ))}
        {others.map((o) => (
          <Car
            key={o.id}
            other
            ref={(el) => {
              if (el) otherEls.current.set(o.id, el);
              else otherEls.current.delete(o.id);
            }}
          />
        ))}
        <Car ref={carRef} />
        {flash > 0 && (
          <span className="mg-flashes" key={flash}>
            {[...Array(9)].map((_, i) => (
              <i key={i} style={{ left: `${72 + ((i * 37) % 27)}%`, top: `${59 + ((i * 53) % 30)}%`, animationDelay: `${(i * 97) % 700}ms` }}></i>
            ))}
          </span>
        )}
        {radio && (
          <span className="mg-say is-below" style={spot([19.3, 2.2])}>
            <span>{radio}</span>
          </span>
        )}
        <span className="mg-say mg-say--me" ref={sayRef} data-on={said ? '1' : '0'}>
          <span>{said}</span>
        </span>
      </div>

      <div className="mg-row">
        <button type="button" className="cw-btn cw-btn--primary" onClick={act}>
          {now ? t(now.doKo, now.doEn) : t('엔진 회전', 'Rev the engine')}
          {keysToo && <kbd>Space</kbd>}
        </button>
        {keysToo && (
          <span className="mg-keys" aria-hidden="true">
            {['W', 'A', 'S', 'D'].map((k) => (
              <kbd key={k}>{k}</kbd>
            ))}
          </span>
        )}
      </div>

      <div className="mg-talk">
        <div className="mg-shouts">
          {SHOUTS.map((s) => (
            <button key={s[1]} type="button" className="cw-btn" onClick={() => say(t(...s))}>
              {t(...s)}
            </button>
          ))}
        </div>
        <form onSubmit={send}>
          <input value={text} onChange={(e) => setText(e.target.value)} maxLength={40} placeholder={t('무전하기', 'Say something')} aria-label={t('무전하기', 'Say something')} />
          <button type="submit" className="cw-btn" disabled={!text.trim()}>
            {t('보내기', 'Send')}
          </button>
        </form>
        <ul ref={logRef} role="log" aria-label={t('무전 기록', 'Radio log')}>
          {log.map((l) => (
            <li key={l.key}>
              <b>{who(l.who)}</b> {l.words}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
