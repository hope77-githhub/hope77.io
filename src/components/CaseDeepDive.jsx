import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import DiagramViewer from './DiagramViewer';
import MarkdownContent, { renderInline } from './MarkdownContent';
import Seg from './ui/Seg';
import AccPanel from './ui/AccPanel';

export const sectionAnchor = (projectId, idx) => `cx-${projectId}-dd-${idx}`;

export const sectionNum = (idx) => String(idx + 1).padStart(2, '0');

/** The rows of a project's deep dive: what it was made from and with, and then its sections. */
export const deepRows = ({ sources, sections = [] }) => [
  { titleKo: '사용한 데이터와 방법', titleEn: 'Data and methods', summaryKo: sources.summaryKo, summaryEn: sources.summaryEn, sources },
  ...sections
];

function DefList({ title, items, pick }) {
  return (
    <div className="cx-deflist">
      <h4 className="cx-minor-title">{title}</h4>
      <dl>
        {items.map((item) => (
          <div className="cx-def" key={item.nameKo}>
            <dt>{pick(item.nameKo, item.nameEn)}</dt>
            <dd>{renderInline(pick(item.descKo, item.descEn))}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Diagrams({ diagrams, pick }) {
  const [active, setActive] = useState(0);
  const current = diagrams[active] || diagrams[0];
  return (
    <div className="pj-diagrams">
      {diagrams.length > 1 && (
        <Seg active={active} className="pj-diagram-tabs" role="tablist">
          {diagrams.map((diag, dIdx) => (
            <button
              key={dIdx}
              type="button"
              role="tab"
              aria-selected={active === dIdx}
              className={`ui-seg-btn ${active === dIdx ? 'is-active' : ''}`}
              onClick={() => setActive(dIdx)}
            >
              {pick(diag.tabTitleKo || diag.titleKo, diag.tabTitleEn || diag.titleEn)}
            </button>
          ))}
        </Seg>
      )}
      <DiagramViewer diagram={current.diagram} title={pick(current.titleKo, current.titleEn)} />
    </div>
  );
}

function SectionBody({ section, pick, lang, t }) {
  return (
    <>
      {section.sources && (
        <div className="cx-deflists">
          <DefList title={t('사용한 데이터', 'Data')} items={section.sources.data} pick={pick} />
          <DefList title={t('사용한 방법', 'Methods')} items={section.sources.methods} pick={pick} />
        </div>
      )}

      {section.contentKo && <MarkdownContent content={pick(section.contentKo, section.contentEn)} />}

      {section.architectureDiagrams && <Diagrams diagrams={section.architectureDiagrams} pick={pick} />}

      {section.video && (
        <figure className="pj-media pj-media--video">
          <video
            className="pj-video"
            src={section.video.src}
            poster={section.video.poster}
            controls
            playsInline
            preload="metadata"
          />
          <figcaption className="pj-media-caption">
            <strong>{pick(section.video.titleKo, section.video.titleEn)}</strong>
            <span>{pick(section.video.descKo, section.video.descEn)}</span>
          </figcaption>
        </figure>
      )}

      {section.screenshots && (
        <div className="pj-gallery">
          {section.screenshots.map((shot, shotIdx) => {
            const src = (lang === 'en' && shot.srcEn) || shot.src;
            const title = pick(shot.titleKo, shot.titleEn);
            return (
              <figure key={shotIdx} className={`pj-media ${shot.wide ? 'is-wide' : ''}`}>
                <a
                  className="pj-media-img"
                  href={src}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={t('원본 크기로 보기', 'Open full size')}
                >
                  <img src={src} alt={title} loading="lazy" />
                </a>
                <figcaption className="pj-media-caption">
                  <strong>{title}</strong>
                  <span>{pick(shot.descKo, shot.descEn)}</span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      )}
    </>
  );
}

/**
 * Technical deep dive: one collapsible row per section. Collapsed rows show
 * the title and a one-line summary, so the list doubles as a table of
 * contents; `open` is owned by the page so its menu can open a row.
 */
export default function CaseDeepDive({ project, rows, open, onToggle, onSetAll }) {
  const { t, lang } = useLanguage();

  const pick = (ko, en) => (lang === 'en' ? en || ko : ko);
  const allOpen = rows.every((_, idx) => open.has(idx));

  return (
    <section className="cx-deep" aria-labelledby={`cx-${project.id}-deep`}>
      <div className="cx-deep-head">
        <div>
          <h2 className="ui-title" id={`cx-${project.id}-deep`}>
            {t('기술 상세', 'Technical deep dive')}
          </h2>
          <p className="cx-deep-sub">
            {t('구조와 구현을 더 자세히 정리했습니다. 필요한 항목만 펼쳐 보세요.', 'How it was built, in more detail. Open only what you need.')}
          </p>
        </div>
        <button type="button" className="ui-btn ui-btn--gray ui-btn--sm" onClick={() => onSetAll(!allOpen)}>
          <span>{allOpen ? t('모두 접기', 'Collapse all') : t('모두 펼치기', 'Expand all')}</span>
        </button>
      </div>

      <div className="cx-dd-list">
        {rows.map((section, idx) => {
          const isOpen = open.has(idx);
          const bodyId = `${sectionAnchor(project.id, idx)}-body`;
          const summary = pick(section.summaryKo, section.summaryEn);
          return (
            <section
              key={idx}
              id={sectionAnchor(project.id, idx)}
              className="cx-dd t-acc"
              data-open={isOpen}
            >
              <h3 className="cx-dd-heading">
                <button
                  type="button"
                  className="cx-dd-toggle"
                  aria-expanded={isOpen}
                  aria-controls={bodyId}
                  onClick={() => onToggle(idx)}
                >
                  <span className="cx-dd-num">{sectionNum(idx)}</span>
                  <span className="cx-dd-text">
                    <span className="cx-dd-title">{pick(section.titleKo, section.titleEn)}</span>
                    {summary && <span className="cx-dd-summary">{summary}</span>}
                  </span>
                  <span className="t-acc-chevron" aria-hidden="true">
                    <svg viewBox="0 0 16 16">
                      <path d="M4 6.25l4 3.5 4-3.5" />
                    </svg>
                  </span>
                </button>
              </h3>
              <AccPanel open={isOpen} id={bodyId} className="cx-dd-body">
                <SectionBody section={section} pick={pick} lang={lang} t={t} />
              </AccPanel>
            </section>
          );
        })}
      </div>
    </section>
  );
}
