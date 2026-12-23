import React, { useLayoutEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { PROJECT_CARDS, projectCard } from '../data/projects';
import SectionHead from './SectionHead';
import ProjectPreview from './overview/ProjectPreview';
import Sheet from './ui/Sheet';

/** The chosen project, beside the list. A new choice comes in with transitions-dev "Panel reveal". */
function PreviewPanel({ card, onOpen }) {
  const { t } = useLanguage();
  const slideRef = useRef(null);
  const shown = useRef(card.id);

  useLayoutEffect(() => {
    if (shown.current === card.id) return;
    shown.current = card.id;
    const slide = slideRef.current;
    slide.style.transition = 'none';
    slide.dataset.open = 'false';
    void slide.offsetWidth;
    slide.style.transition = '';
    slide.dataset.open = 'true';
  }, [card.id]);

  return (
    <div className="pk-panel" id="project-panel" style={{ '--c': card.color }} role="region" aria-label={t('고른 프로젝트', 'Chosen project')}>
      <div className="t-panel-slide" data-open="true" ref={slideRef}>
        <ProjectPreview card={card} onOpen={onOpen} />
      </div>
    </div>
  );
}

/**
 * Every project as one row. On wide windows the chosen one opens beside the list; on narrow ones
 * it comes up as a sheet.
 */
export default function ProjectsOverview({ selectedId, wide, sheetOpen, onChoose, onCloseSheet, onOpenProject }) {
  const { t, lang } = useLanguage();
  const chosen = projectCard(selectedId) || PROJECT_CARDS[0];

  return (
    <section className="ui-section" id="projects-overview">
      <SectionHead
        title={t('나의 프로젝트', 'My Projects')}
        sub={t('하나를 고르면 핵심 결과와 맡은 역할을 바로 볼 수 있습니다.', 'Choose one to see its key results and my part in it.')}
      />

      <div className="pk-grid">
        <ul className="pk-list">
          {PROJECT_CARDS.map((card) => {
            const unit = lang === 'en' ? card.statUnitEn : card.statUnitKo;
            const isChosen = wide && card.id === chosen.id;
            return (
              <li key={card.id}>
                <button
                  type="button"
                  className="pk-row"
                  style={{ '--c': card.color }}
                  aria-current={isChosen ? 'true' : undefined}
                  aria-controls={wide ? 'project-panel' : undefined}
                  aria-haspopup={wide ? undefined : 'dialog'}
                  onClick={() => onChoose(card.id)}
                >
                  <span className="ui-dot" aria-hidden="true"></span>
                  <span className="pk-title">{lang === 'en' ? card.titleEn : card.titleKo}</span>
                  {card.statValue && (
                    <span className="pk-stat">
                      {card.statValue}
                      {unit && (lang === 'en' ? ` ${unit}` : unit)}
                    </span>
                  )}
                  <span className="pk-summary">{lang === 'en' ? card.summaryEn : card.summaryKo}</span>
                </button>
              </li>
            );
          })}
        </ul>

        {wide && <PreviewPanel card={chosen} onOpen={onOpenProject} />}
      </div>

      {!wide && (
        <Sheet open={sheetOpen} onClose={onCloseSheet} title={t('프로젝트 요약', 'Project summary')}>
          <div style={{ '--c': chosen.color }}>
            <ProjectPreview card={chosen} onOpen={onOpenProject} />
          </div>
        </Sheet>
      )}
    </section>
  );
}
