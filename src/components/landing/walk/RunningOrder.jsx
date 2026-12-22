import React from 'react';
import { useLanguage } from '../../../context/LanguageContext';

/** Where on the lap number 77 gets past the car ahead: on the brakes at the end of the long straight. */
const PASS = 0.822;
/** An example field in the order it runs in: number, last lap, and how far behind the leader. */
const FIELD = [
  { n: 14, lap: '1:34.6' },
  { n: 77, lap: '1:34.4' },
  { n: 5, lap: '1:34.7', gap: 3.4 },
  { n: 31, lap: '1:34.9', gap: 4.9 },
  { n: 8, lap: '1:34.8', gap: 6.3 },
  { n: 22, lap: '1:35.2', gap: 8.2 },
  { n: 63, lap: '1:35.1', gap: 9.6 },
  { n: 40, lap: '1:35.4', gap: 11.4 },
  { n: 16, lap: '1:35.3', gap: 12.5 },
  { n: 27, lap: '1:35.6', gap: 14.1 },
  { n: 9, lap: '1:35.9', gap: 15.7 },
  { n: 55, lap: '1:36.1', gap: 17.3 }
];

/** How 77 stands at place f of the lap, in step with what the engineer says: 1.3 s behind, within a second, past. */
export function orderAt(f) {
  if (f >= PASS) return { ahead: true, gap: (0.2 + ((f - PASS) / (1 - PASS)) * 0.6).toFixed(1) };
  const gap = f < 0.7 ? 1.3 - (f / 0.7) * 0.4 : 0.9 - ((f - 0.7) / (PASS - 0.7)) * 0.7;
  return { ahead: false, gap: gap.toFixed(1) };
}

/** The running order as a list of rows. A car that is passed goes down a row, and the other one up. */
export default function RunningOrder({ ahead, gap, rows = FIELD.length }) {
  const { t } = useLanguage();
  return (
    <div
      className="ld-order"
      style={{ '--rows': rows }}
      role="img"
      aria-label={
        ahead
          ? t(`예시 순위표. 77번이 1위이고, 뒤차와 ${gap}초 차이입니다.`, `Example running order: number 77 leads by ${gap} seconds.`)
          : t(`예시 순위표. 77번은 2위이고, 앞차와 ${gap}초 차이입니다.`, `Example running order: number 77 is second, ${gap} seconds behind the car ahead.`)
      }
    >
      <p className="ld-order-row ld-order-head">
        <span>{t('순위', 'Pos')}</span>
        <span>{t('번호', 'No.')}</span>
        <span className="ld-order-lap">{t('랩타임', 'Last lap')}</span>
        <span>{t('차이', 'Gap')}</span>
      </p>
      <div className="ld-order-rows">
        {FIELD.slice(0, rows).map((car, i) => {
          const place = i > 1 ? i : (car.n === 77) === ahead ? 0 : 1;
          return (
            <p key={car.n} className={`ld-order-row${car.n === 77 ? ' is-us' : ''}`} style={{ transform: `translateY(${place * 100}%)` }}>
              <span>{place + 1}</span>
              <b>{car.n}</b>
              <span className="ld-order-lap">{car.lap}</span>
              <span>{place === 0 ? t('선두', 'Leader') : `+${car.gap?.toFixed(1) ?? gap}`}</span>
            </p>
          );
        })}
      </div>
    </div>
  );
}
