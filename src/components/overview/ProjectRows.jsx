import React, { useLayoutEffect, useRef, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { PROJECT_CARDS } from '../../data/projects';
import AccPanel from '../ui/AccPanel';
import ProjectPreview from './ProjectPreview';

/**
 * Every project as one row. A row opens in place on its key points, and folds when it is pressed again;
 * from there it goes on to the project's own page. Back from that page its row is still open.
 */
export default function ProjectRows({ openId, onOpenProject }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(openId);
  const cameFrom = useRef(null);
  useLayoutEffect(() => {
    cameFrom.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
  }, []);

  return PROJECT_CARDS.map((card) => {
    const isOpen = card.id === open;
    return (
      <article className="ls-row ls-row--opens t-acc" key={card.id} data-open={isOpen} style={{ '--c': card.color }} ref={card.id === openId ? cameFrom : undefined}>
        <h3>
          <button type="button" className="ls-toggle" aria-expanded={isOpen} aria-controls={`brief-${card.id}`} onClick={() => setOpen(isOpen ? null : card.id)}>
            <span className="ls-name">{t(card.titleKo, card.titleEn)}</span>
            <span className="ls-line">{t(card.summaryKo, card.summaryEn)}</span>
            <span className="t-acc-chevron" aria-hidden="true">
              <svg viewBox="0 0 16 16">
                <path d="M4 6.25l4 3.5 4-3.5" />
              </svg>
            </span>
          </button>
        </h3>
        <AccPanel open={isOpen} id={`brief-${card.id}`}>
          <ProjectPreview card={card} onOpen={onOpenProject} />
        </AccPanel>
      </article>
    );
  });
}
