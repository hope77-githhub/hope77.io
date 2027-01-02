import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { LAP, positionAt, sampleLap } from '../lapModel';
import RunningOrder, { orderAt } from './RunningOrder';
import Shows from './Shows';

/** The car drives its lap this many times faster than the clock. */
const PACE = 2.2;
const MAP = { w: 620, h: 540, pad: 34 };
const TRACE = { w: 1000, h: 132 };

/** What is judged at which point of the lap, and what the engineer says to it: at once where it is urgent (`now`), and otherwise on the next straight. */
const CALLS = [
  { at: 0.005, caseKo: '앞차와의 간격', caseEn: 'Gap to the car ahead', ko: '앞차와 1.3초입니다. 지난 랩보다 0.2초 줄었습니다.', en: '1.3 seconds to the car ahead, down 0.2 on the last lap.' },
  { at: 0.24, caseKo: '이른 브레이크', caseEn: 'Early on the brakes', ko: '6번 코너, 브레이크가 지난 랩보다 일렀습니다.', en: 'Turn 6, you braked earlier than last lap.' },
  { at: 0.5, now: true, caseKo: '옐로 플래그', caseEn: 'Yellow flag', ko: '섹터 3 옐로 플래그입니다. 추월하지 마세요.', en: 'Yellow flag in sector three. No overtaking.' },
  { at: 0.7, caseKo: '추월 기회', caseEn: 'A chance to pass', ko: '앞차와 1초 안입니다. 직선 끝에서 공격하세요.', en: 'Within a second. Attack at the end of the straight.' },
  { at: 0.9, now: true, caseKo: '피트 인', caseEn: 'Time to pit', ko: '이번 랩 박스. 이번 랩 박스.', en: 'Box this lap. Box this lap.' }
];
const callAt = (f) => {
  let i = CALLS.length - 1;
  while (i > 0 && f < CALLS[i].at) i -= 1;
  return i;
};

// the track, fitted to the map
const FIT = (() => {
  const minX = Math.min(...LAP.xs);
  const maxX = Math.max(...LAP.xs);
  const minZ = Math.min(...LAP.zs);
  const maxZ = Math.max(...LAP.zs);
  const s = Math.min((MAP.w - MAP.pad * 2) / (maxX - minX), (MAP.h - MAP.pad * 2) / (maxZ - minZ));
  return { s, x: (MAP.w - (maxX - minX) * s) / 2 - minX * s, y: (MAP.h - (maxZ - minZ) * s) / 2 - minZ * s };
})();
const mapAt = (x, z) => [x * FIT.s + FIT.x, z * FIT.s + FIT.y];
const fixed = (n) => n.toFixed(1);

/** Slow corners red, then yellow, and the straights white. */
function speedColour(kmh) {
  const stops = [
    [70, [225, 37, 27]],
    [185, [242, 194, 48]],
    [320, [226, 236, 255]]
  ];
  const v = Math.max(70, Math.min(320, kmh));
  const k = v < stops[1][0] ? 0 : 1;
  const [a, ca] = stops[k];
  const [b, cb] = stops[k + 1];
  const t = (v - a) / (b - a);
  return `rgb(${ca.map((c, i) => Math.round(c + (cb[i] - c) * t)).join(' ')})`;
}

const PIECES = (() => {
  const out = [];
  const STEP = 5;
  for (let k = 0; k < LAP.N; k += STEP) {
    let d = '';
    for (let i = 0; i <= STEP; i++) {
      const [x, y] = mapAt(LAP.xs[(k + i) % LAP.N], LAP.zs[(k + i) % LAP.N]);
      d += `${i ? 'L' : 'M'}${fixed(x)} ${fixed(y)}`;
    }
    out.push({ d, c: speedColour(LAP.speed[(k + 2) % LAP.N] * 3.6) });
  }
  return out;
})();
const OUTLINE = `M${Array.from({ length: LAP.N / 2 }, (_, i) => mapAt(LAP.xs[i * 2], LAP.zs[i * 2]).map(fixed).join(' ')).join('L')}Z`;

const traceOf = (values, top, height, max) =>
  Array.from({ length: LAP.N / 3 + 1 }, (_, i) => {
    const k = (i * 3) % LAP.N;
    return `${i ? 'L' : 'M'}${fixed(((i * 3) / LAP.N) * TRACE.w)} ${fixed(top + height - (values[k] / max) * height)}`;
  }).join('');
const SPEED_LINE = traceOf(LAP.speed, 6, 76, 93);
const areaOf = (values, top, height) => `${traceOf(values, top, height, 1)}L${TRACE.w} ${top + height}L0 ${top + height}Z`;
const THROTTLE_AREA = areaOf(LAP.throttle, 92, 16);
const BRAKE_AREA = areaOf(LAP.brake, 114, 16);

/** The engineer's voice on the large screen: how high each bar goes (a share), and how long it takes (ms). */
const VOICE = Array.from({ length: 34 }, (_, i) => ({ '--high': (0.2 + 0.8 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.53 + 0.4))).toFixed(2), '--takes': `${300 + ((i * 97) % 240)}ms` }));

/** The last packets of the game, a sixtieth of a second apart. */
const PACKETS = 7;
const PACKET_MS = 90;

/**
 * The three monitors, and the radio on the wall: a lap of Shanghai as the F125 Tool sees it. The upper one has the map and what the car
 * is doing, and the upright one beside them the running order (an upright window is too narrow for it: there
 * its first rows are on the upper one). The lower one goes through the three steps: the values as the game
 * sends them, the graph with the situations judged on it, and what the engineer says on the radio. The car
 * drives by itself; rubbing along the graph (or the arrow keys on it) takes the lap back and forth.
 */
export default function TelemetryStop({ surface, stop, near, still, turn, ahead, ...words }) {
  const { t } = useLanguage();
  const rangeRef = useRef(null);
  const el = useRef({});
  const bind = (key) => (node) => {
    el.current[key] = node;
  };
  const lap = useRef({ f: still ? 0.24 : 0.02, held: false, parked: still });
  const [parked, setParked] = useState(still);
  const [call, setCall] = useState(() => callAt(lap.current.f));
  const [order, setOrder] = useState(() => orderAt(lap.current.f));

  const packets = useRef(null);
  const step = useRef(turn);
  step.current = turn;
  const wrote = useRef(0);
  /** The raw values, newest first. */
  const write = useCallback((time) => {
    [...packets.current.children].forEach((row, k) => {
      const at = Math.max(0, time - k / 60);
      const s = sampleLap(positionAt(at));
      [at.toFixed(3), Math.round(s.kmh), s.gear, s.throttle.toFixed(2), s.brake.toFixed(2)].forEach((v, i) => {
        row.children[i].textContent = v;
      });
    });
  }, []);

  const show = useCallback((f) => {
    const s = sampleLap(f);
    const q = el.current;
    if (!q.car) return; // the page is being left: the pictures go a moment before the loop is told to stop
    const [x, y] = mapAt(s.x, s.z);
    q.car.setAttribute('transform', `translate(${fixed(x)} ${fixed(y)}) rotate(${fixed((s.heading * 180) / Math.PI)})`);
    q.head.setAttribute('transform', `translate(${fixed(f * TRACE.w)} 0)`);
    q.speed.textContent = String(Math.round(s.kmh));
    q.gear.textContent = String(s.gear);
    q.throttle.style.transform = `scaleY(${s.throttle.toFixed(3)})`;
    q.brake.style.transform = `scaleY(${s.brake.toFixed(3)})`;
    const m = Math.floor(s.time / 60);
    q.time.textContent = `${m}:${(s.time - m * 60).toFixed(1).padStart(4, '0')}`;
    rangeRef.current.value = String(Math.round(f * 1000));
    const now = performance.now();
    if (step.current === 0 && now - wrote.current > PACKET_MS) {
      wrote.current = now;
      write(s.time);
    }
    setCall(callAt(f));
    setOrder((was) => {
      const now = orderAt(f);
      return now.gap === was.gap && now.ahead === was.ahead ? was : now;
    });
  }, [write]);

  useEffect(() => {
    show(lap.current.f);
    if (!near) return undefined;
    let raf = 0;
    let last = performance.now();
    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (lap.current.held || lap.current.parked) return;
      const at = sampleLap(lap.current.f).time;
      lap.current.f = positionAt(at + dt * PACE);
      show(lap.current.f);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [show, near]);

  const to = (f) => {
    lap.current.f = Math.max(0, Math.min(0.9999, f));
    show(lap.current.f);
  };
  // the mouse only has to pass over the graph; a finger or the keyboard moves the slider itself
  const rub = (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    lap.current.held = true;
    to((e.clientX - r.left) / r.width);
  };
  const hold = (v) => () => {
    lap.current.held = v;
  };
  const park = () => {
    lap.current.parked = !lap.current.parked;
    setParked(lap.current.parked);
  };

  const upper = (
    <div className="ld-surf" ref={surface('high', { stop })}>
      <div className="ld-scr ld-scr--high">
        <svg className="ld-map" viewBox={`0 0 ${MAP.w} ${MAP.h}`} role="img" aria-label={t('상하이 서킷 지도. 느린 코너는 빨간색, 빠른 직선은 흰색입니다.', 'Map of the Shanghai circuit, slow corners in red and fast straights in white.')}>
          <path className="ld-map-road" d={OUTLINE} />
          {PIECES.map((p, i) => (
            <path key={i} d={p.d} stroke={p.c} className="ld-map-piece" />
          ))}
          {/* the car from above, far larger than life */}
          <g ref={bind('car')}>
            <g transform="scale(1.25)">
              <rect x="-21" y="-11" width="10" height="5.5" rx="1.6" fill="#101318" />
              <rect x="-21" y="5.5" width="10" height="5.5" rx="1.6" fill="#101318" />
              <rect x="10" y="-10.5" width="8.5" height="4.6" rx="1.4" fill="#101318" />
              <rect x="10" y="5.9" width="8.5" height="4.6" rx="1.4" fill="#101318" />
              <rect x="-26" y="-8.5" width="4.4" height="17" rx="1" fill="#e1251b" />
              <path d="M-22 -3.2 L-12 -5 L-6 -7.4 L4 -7 L9 -3 L24 -1.8 L26 0 L24 1.8 L9 3 L4 7 L-6 7.4 L-12 5 L-22 3.2 Z" fill="#2546c8" />
              <path d="M12 -2.6 L24 -1.8 L26 0 L24 1.8 L12 2.6 Z" fill="#f2c230" />
              <path d="M23.5 -9.5 L28 -8.5 L28 8.5 L23.5 9.5 Z" fill="#dfe6f4" />
              <ellipse cx="1" cy="0" rx="5" ry="2.6" fill="#0b0f1c" />
              <circle cx="0" cy="0" r="1.9" fill="#f2c230" />
            </g>
          </g>
        </svg>
        <div className="ld-dash">
          <p className="ld-dash-speed" aria-hidden="true">
            <b ref={bind('speed')}>0</b>
            <span>km/h</span>
          </p>
          <p className="ld-dash-gear" aria-hidden="true">
            <b ref={bind('gear')}>1</b>
            <span>{t('단', 'gear')}</span>
          </p>
          <div className="ld-dash-pedals" aria-hidden="true">
            <span>
              <i ref={bind('brake')} className="ld-is-brake" />
            </span>
            <span>
              <i ref={bind('throttle')} className="ld-is-throttle" />
            </span>
          </div>
          <p className="ld-dash-clock" aria-hidden="true" ref={bind('time')}>
            0:00.0
          </p>
          <div className="ld-dash-order">
            <RunningOrder {...order} rows={4} />
          </div>
        </div>
        <button type="button" className="ld-park" onClick={park} aria-label={parked ? t('다시 달리기', 'Drive on') : t('차 멈추기', 'Stop the car')}>
          <i className={`fas ${parked ? 'fa-play' : 'fa-pause'}`} aria-hidden="true"></i>
        </button>
      </div>
    </div>
  );
  const face = (i, kind) => `ld-face ld-face--${kind}${turn === i ? ' is-on' : ''}`;
  const example = <em>{t('예시 랩', 'Example lap')}</em>;
  const lower = (
    <div className="ld-surf" ref={surface('low', { stop })}>
      <div className="ld-scr ld-scr--low">
        <div className={face(0, 'packets')} aria-hidden="true">
          <p className="ld-packet ld-packet--head">
            <span>{t('시간', 'Time')}</span>
            <span>{t('속도', 'Speed')}</span>
            <span>{t('기어', 'Gear')}</span>
            <span>{t('액셀', 'Throttle')}</span>
            <span>{t('브레이크', 'Brake')}</span>
          </p>
          <div className="ld-packets" ref={packets}>
            {Array.from({ length: PACKETS }, (_, k) => (
              <p className="ld-packet" key={k}>
                <span />
                <span />
                <span />
                <span />
                <span />
              </p>
            ))}
          </div>
          <p className="ld-keys">
            <span>{t('1초에 60줄', '60 rows a second')}</span>
            {example}
          </p>
        </div>

        <div className={face(1, 'graph')}>
          <p className="ld-judged">
            <span>{t('판단한 상황', 'Situation')}</span>
            <b>{t(CALLS[call].caseKo, CALLS[call].caseEn)}</b>
          </p>
          <div className="ld-trace" onPointerMove={rub} onPointerLeave={hold(false)}>
            <svg viewBox={`0 0 ${TRACE.w} ${TRACE.h}`} preserveAspectRatio="none" aria-hidden="true">
              {CALLS.map((c, i) => (
                <path key={c.at} className={`ld-trace-mark${i === call ? ' is-on' : ''}`} d={`M${c.at * TRACE.w} 0V${TRACE.h}`} vectorEffect="non-scaling-stroke" />
              ))}
              <path className="ld-trace-line" d={SPEED_LINE} vectorEffect="non-scaling-stroke" />
              <path className="ld-trace-throttle" d={THROTTLE_AREA} />
              <path className="ld-trace-brake" d={BRAKE_AREA} />
              <path ref={bind('head')} className="ld-trace-head" d={`M0 0V${TRACE.h}`} vectorEffect="non-scaling-stroke" />
            </svg>
            <input
              type="range"
              ref={rangeRef}
              min="0"
              max="999"
              step="1"
              defaultValue="20"
              aria-label={t('랩에서의 위치', 'Position on the lap')}
              onInput={(e) => to(Number(e.currentTarget.value) / 1000)}
              onPointerDown={hold(true)}
              onPointerUp={hold(false)}
              onPointerCancel={hold(false)}
              onFocus={(e) => {
                if (e.currentTarget.matches(':focus-visible')) lap.current.held = true;
              }}
              onBlur={hold(false)}
            />
          </div>
          <p className="ld-keys" aria-hidden="true">
            <span className="is-speed">{t('속도', 'Speed')}</span>
            <span className="is-throttle">{t('액셀', 'Throttle')}</span>
            <span className="is-brake">{t('브레이크', 'Brake')}</span>
            {example}
          </p>
        </div>

        <div className={face(2, 'radio')}>
          <p className="ld-radio" key={call}>
            <span className="ld-radio-wave" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
              <i />
            </span>
            <span>{t(CALLS[call].ko, CALLS[call].en)}</span>
          </p>
          <p className="ld-keys">
            <span>{t('AI 엔지니어', 'AI engineer')}</span>
            <em>{t('예시 무전', 'Example radio')}</em>
          </p>
        </div>
      </div>
    </div>
  );

  const beside = (
    <div className="ld-surf" ref={surface('order', { stop })}>
      <div className={`ld-scr ld-scr--order${ahead ? ' is-afar' : ''}`}>
        <RunningOrder {...order} />
      </div>
    </div>
  );

  // what is on the radio, large on the wall for whoever comes in
  const { now, ko, en } = CALLS[call];
  const radio = (
    <div className="ld-surf" ref={surface('radio', { stop, seen: 1 })}>
      <div className={`ld-scr ld-scr--team${now ? ' is-now' : ''}${ahead ? '' : ' is-past'}`} aria-hidden="true">
        <p className="ld-team-head">
          <b>77</b>
          <span>{t('팀 라디오', 'Team radio')}</span>
          <i>{now ? t('긴급, 바로', 'Urgent, at once') : t('일반, 직선에서', 'On the straight')}</i>
        </p>
        <div className="ld-team-voice" key={call}>
          {VOICE.map((style, i) => (
            <i key={i} style={style} />
          ))}
        </div>
        <p className="ld-team-says" key={`said-${call}`}>
          {t(ko, en)}
        </p>
      </div>
    </div>
  );

  return (
    <Shows turn={turn} {...words}>
      {upper}
      {lower}
      {beside}
      {radio}
    </Shows>
  );
}
