import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../../context/LanguageContext';
import { PROJECT_CARDS } from '../../data/projects';
import ScreenPreview from './ScreenPreview';

const WIDE = '(min-width: 1024px)';

function useMedia(query) {
  const [match, setMatch] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatch(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [query]);
  return match;
}

/**
 * Part 2. The six projects in the order Jahoon ranks them. On a wide screen the list sits beside the
 * project's own screen. The screen shows the row under the pointer or keyboard focus; failing that, the
 * open row; failing that, the row level with the middle of the window as the reader scrolls. Choosing
 * a row opens its summary and the way into the full project.
 */
export default function ProjectShowcase({ onOpenProject }) {
  const { t, lang } = useLanguage();
  const wide = useMedia(WIDE);
  const [pointed, setPointed] = useState(null);
  const [open, setOpen] = useState(null);
  const [passing, setPassing] = useState(PROJECT_CARDS[0].id);
  const listRef = useRef(null);
  const total = PROJECT_CARDS.length;

  // while the reader scrolls past the list, the screen shows the row level with the middle of the window
  useLayoutEffect(() => {
    const list = listRef.current;
    const mm = gsap.matchMedia();
    mm.add(
      WIDE,
      () => {
        list.querySelectorAll('.ld-work-item').forEach((row) => {
          ScrollTrigger.create({
            trigger: row,
            start: 'top 55%',
            end: 'bottom 55%',
            onToggle: (self) => {
              if (self.isActive) setPassing(row.dataset.id);
            }
          });
        });
      },
      list
    );
    return () => mm.revert();
  }, []);

  const shown = pointed || open || passing;
  const current = PROJECT_CARDS.find((p) => p.id === shown) || PROJECT_CARDS[0];
  const toggle = (id) => setOpen((was) => (was === id ? null : id));

  return (
    <section className="ld-work" id="work" aria-labelledby="ld-work-title">
      <div className="ld-wrap">
        <header className="ld-work-head">
          <h2 className="ld-h2" id="ld-work-title">
            {t('프로젝트', 'Projects')}
          </h2>
          <p className="ld-work-intro">
            {t(
              '중요한 순서대로 놓았습니다. 하나를 고르면 그 프로젝트의 요약과 들어가는 길이 열립니다.',
              'Most important first. Choose one to open its summary and the way into the full project.'
            )}
          </p>
        </header>

        <div className="ld-work-grid">
          <ol
            className="ld-work-list"
            ref={listRef}
            onPointerLeave={(e) => e.pointerType === 'mouse' && setPointed(null)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) setPointed(null);
            }}
          >
            {PROJECT_CARDS.map((p) => {
              const isOpen = open === p.id;
              const title = t(p.titleKo, p.titleEn);
              return (
                <li key={p.id} data-id={p.id} className={`ld-work-item${shown === p.id ? ' is-active' : ''}${isOpen ? ' is-open' : ''}`}>
                  <button
                    type="button"
                    className="ld-work-row"
                    aria-expanded={isOpen}
                    aria-controls={`ld-work-${p.id}`}
                    onPointerEnter={(e) => e.pointerType === 'mouse' && setPointed(p.id)}
                    onFocus={() => setPointed(p.id)}
                    onClick={() => toggle(p.id)}
                  >
                    <span className="ld-work-name">{title}</span>
                    <span className="ld-work-meta">
                      <span>{t(p.periodKo, p.periodEn)}</span>
                      <span className={`ld-work-status ld-work-status--${p.statusType}`}>{t(p.statusKo, p.statusEn)}</span>
                    </span>
                    <span className="ld-work-stat">
                      <b>{p.statValue}</b> {t(p.statUnitKo, p.statUnitEn)}
                    </span>
                    <span className="ld-work-sign" aria-hidden="true" />
                  </button>
                  <div className="ld-work-detail" id={`ld-work-${p.id}`} role="region" aria-label={title}>
                    <div className="ld-work-detail-inner">
                      {!wide && isOpen && <ScreenPreview project={p} lang={lang} total={total} className="ld-screen--inline" />}
                      <p className="ld-work-summary">{t(p.summaryKo, p.summaryEn)}</p>
                      <p className="ld-work-figure">
                        <b>
                          {p.statValue} {t(p.statUnitKo, p.statUnitEn)}
                        </b>{' '}
                        {t(p.statLabelKo, p.statLabelEn)}
                      </p>
                      <button type="button" className="ld-btn ld-btn--line" onClick={() => onOpenProject(p.id)}>
                        {t('프로젝트 자세히 보기', 'Open the project')}
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>

          {wide && (
            <div className="ld-work-preview">
              <div className="ld-work-screen">
                <ScreenPreview key={current.id} project={current} lang={lang} total={total} />
              </div>
              <p className="ld-work-caption" aria-hidden="true">
                {t(current.titleKo, current.titleEn)}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
