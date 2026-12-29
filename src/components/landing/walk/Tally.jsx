import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { like, runningTotals, useTally } from '../../../utils/tally';

const HEART = 'M12 20.6C5.4 15.9 2.5 12.5 2.5 8.7 2.5 5.8 4.7 3.7 7.4 3.7c1.9 0 3.6 1 4.6 2.7 1-1.7 2.7-2.7 4.6-2.7 2.7 0 4.9 2.1 4.9 5 0 3.8-2.9 7.2-9.5 11.9Z';

const line = (list, key, w, h) => {
  const most = Math.max(1, ...list.map((d) => d[key]));
  return list.map((d, i) => `${i ? 'L' : 'M'}${((i / (list.length - 1)) * w).toFixed(2)} ${(h - (d[key] / most) * h).toFixed(2)}`).join('');
};

/** Under the plan's words: a heart to press, and how often the page has been seen, which opens how it came about. */
export default function Tally({ open, onOpen }) {
  const { t } = useLanguage();
  const { days, liked, likes, views } = useTally();
  const list = useMemo(() => days && runningTotals(days), [days]);
  const opener = useRef(null);
  const was = useRef(open);
  // the panel has closed over it: the keyboard goes on from here
  useEffect(() => {
    if (was.current && !open && document.activeElement === document.body) opener.current?.focus({ preventScroll: true });
    was.current = open;
  }, [open]);
  const many = (n) => n.toLocaleString(t('ko-KR', 'en-US'));
  return (
    <div className="ld-tally">
      <button type="button" className={`ld-heart${liked ? ' is-on' : ''}`} aria-pressed={liked} aria-label={days ? t(`좋아요 ${many(likes)}개`, `Like, ${many(likes)} so far`) : t('좋아요', 'Like')} onClick={like}>
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path d={HEART} />
          <path className="ld-heart-fill" d={HEART} />
        </svg>
        {days && <b>{many(likes)}</b>}
      </button>
      {list && (
        <button type="button" className="ld-seen" ref={opener} aria-expanded={open} onClick={onOpen}>
          {t('조회', 'Views')} <b>{many(views)}</b>
          <svg viewBox="-1 -1 38 16" width="38" height="16" aria-hidden="true">
            <path d={line(list, 'allViews', 36, 14)} />
          </svg>
        </button>
      )}
    </div>
  );
}

const SERIES = [
  { key: 'views', all: 'allViews', name: ['조회', 'Views'] },
  { key: 'likes', all: 'allLikes', name: ['좋아요', 'Likes'] }
];

/** How the visits and the likes have added up, day by day. Both follow the finger, or the arrow keys, to one day. */
export function Trend() {
  const { t } = useLanguage();
  const { days } = useTally();
  const list = useMemo(() => runningTotals(days ?? {}), [days]);
  const [at, setAt] = useState(null); // the day that is pointed at, or null for today
  const last = list.length - 1;
  const i = at == null ? last : Math.min(at, last);
  const many = (n) => n.toLocaleString(t('ko-KR', 'en-US'));
  const dated = (day) => new Date(`${day}T00:00:00Z`).toLocaleDateString(t('ko-KR', 'en-GB'), { timeZone: 'UTC', month: 'short', day: 'numeric', ...(day.slice(0, 4) !== list[last].day.slice(0, 4) && { year: 'numeric' }) });
  const point = (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    setAt(Math.round(Math.min(1, Math.max(0, (e.clientX - box.left) / box.width)) * last));
  };
  const onKey = (e) => {
    const to = { ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: last }[e.key];
    if (to == null) return;
    e.preventDefault();
    e.stopPropagation();
    setAt(Math.min(last, Math.max(0, to)));
  };
  const share = (n) => `${(n / last) * 100}%`;
  return (
    <div className="ld-trend">
      {SERIES.map((s) => {
        const most = Math.max(1, ...list.map((d) => d[s.all]));
        const path = line(list, s.all, 100, 100);
        return (
          <figure key={s.key} className={`is-${s.key}`}>
            <figcaption>
              {t(...s.name)} <b>{many(list[i][s.all])}</b>
              <span>
                {i === last ? t('오늘', 'Today') : dated(list[i].day)} +{many(list[i][s.key])}
              </span>
            </figcaption>
            <div
              className="ld-trend-plot"
              role="slider"
              tabIndex={0}
              aria-label={t(`누적 ${s.name[0]}`, `${s.name[1]} in total`)}
              aria-valuemin={0}
              aria-valuemax={last}
              aria-valuenow={i}
              aria-valuetext={`${dated(list[i].day)}, ${many(list[i][s.all])}`}
              onPointerDown={point}
              onPointerMove={point}
              onPointerLeave={() => setAt(null)}
              onKeyDown={onKey}
              onBlur={() => setAt(null)}
            >
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <path className="ld-trend-area" d={`${path}V100H0Z`} />
                <path className="ld-trend-line" d={path} />
              </svg>
              {at != null && <i className="ld-trend-hair" style={{ left: share(i) }} />}
              <i className="ld-trend-dot" style={{ left: share(i), top: `${100 - (list[i][s.all] / most) * 100}%` }} />
            </div>
          </figure>
        );
      })}
      <p className="ld-trend-ends" aria-hidden="true">
        <time>{dated(list[0].day)}</time>
        <time>{dated(list[last].day)}</time>
      </p>
      <div className="ld-sr">
        <table>
          <caption>{t('날짜별 누적', 'Totals by day')}</caption>
          <thead>
            <tr>
              <th>{t('날짜', 'Day')}</th>
              {SERIES.map((s) => (
                <th key={s.key}>{t(...s.name)}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {list.map((d) => (
              <tr key={d.day}>
                <td>{d.day}</td>
                <td>{d.allViews}</td>
                <td>{d.allLikes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
