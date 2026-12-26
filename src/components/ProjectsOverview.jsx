import React, { useLayoutEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { PROJECT_CARDS, projectCard } from '../data/projects';
import SectionHead from './SectionHead';
import ProjectPreview from './overview/ProjectPreview';
import Sheet from './ui/Sheet';

/**
 * The chosen project, beside the list. A new choice comes in with transitions-dev "Panel reveal";
 * out of a folded panel it is simply there, since the panel itself is what moves.
 */
function PreviewPanel({ card, open, onOpen }) {
  const { t } = useLanguage();
  const slideRef = useRef(null);
  const shown = useRef({ id: card.id, open });

  useLayoutEffect(() => {
    const before = shown.current;
    shown.current = { id: card.id, open };
    if (before.id === card.id || !before.open) return;
    const slide = slideRef.current;
    slide.style.transition = 'none';
    slide.dataset.open = 'false';
    void slide.offsetWidth;
    slide.style.transition = '';
    slide.dataset.open = 'true';
  }, [card.id, open]);

  return (
    <div
      className="pk-panel"
      id="project-panel"
      style={{ '--c': card.color }}
      role="region"
      aria-label={t('고른 프로젝트', 'Chosen project')}
      inert={open ? undefined : ''}
    >
      <div className="t-panel-slide" data-open="true" ref={slideRef}>
        <ProjectPreview card={card} onOpen={onOpen} />
      </div>
    </div>
  );
}

/**
 * Every project as one row. On wide windows the chosen one opens beside the list, and folds when its
 * row is pressed again; on narrow ones it comes up as a sheet.
 */
export default function ProjectsOverview({ selectedId, wide, panelOpen, sheetOpen, onChoose, onCloseSheet, onOpenProject }) {
  const { t, lang } = useLanguage();
  const chosen = projectCard(selectedId) || PROJECT_CARDS[0];

  return (
    <section className="ui-section" id="projects-overview">
      <SectionHead
        title={t('나의 프로젝트', 'My Projects')}
        sub={
          wide
            ? t('하나를 고르면 핵심 내용과 맡은 역할이 펼쳐지고, 한 번 더 누르면 접힙니다.', 'Choose one to open its key points and my part in it. Press it again to fold it.')
            : t('하나를 고르면 핵심 내용과 맡은 역할을 바로 볼 수 있습니다.', 'Choose one to see its key points and my part in it.')
        }
      />

      <div className="pk-grid" data-open={wide ? panelOpen : undefined}>
        <ul className="pk-list">
          {PROJECT_CARDS.map((card) => {
            const unit = lang === 'en' ? card.statUnitEn : card.statUnitKo;
            const isChosen = wide && panelOpen && card.id === chosen.id;
            return (
              <li key={card.id}>
                <button
                  type="button"
                  className="pk-row"
                  style={{ '--c': card.color }}
                  aria-current={isChosen ? 'true' : undefined}
                  aria-expanded={wide ? isChosen : undefined}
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

        {wide && <PreviewPanel card={chosen} open={panelOpen} onOpen={onOpenProject} />}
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
