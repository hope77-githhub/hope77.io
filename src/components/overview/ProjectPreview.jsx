import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

/** The short version of a project: its key points, his part in it, and the way to the full page. */
export default function ProjectPreview({ card, onOpen }) {
  const { t } = useLanguage();
  const { study } = card;
  const role = t(study.roleItemsKo, study.roleItemsEn || study.roleItemsKo);
  const facts = [
    [t('기간', 'Period'), `${t(card.periodKo, card.periodEn)}, ${t(card.statusKo, card.statusEn)}`],
    [t('역할', 'Role'), role ? role.join(', ') : t(study.roleKo, study.roleEn)],
    [t('기술', 'Stack'), study.techStack?.join(', ')]
  ].filter(([, fact]) => fact);
  const link = study.paperUrl
    ? { href: study.paperUrl, label: t('논문 보기', 'Read the paper') }
    : study.demoUrl
      ? { href: study.demoUrl, label: t('데모 보기', 'See the demo') }
      : null;

  return (
    <div className="pv">
      {study.highlights && (
        <dl className="pv-points" aria-label={t('핵심 내용', 'Key points')}>
          {study.highlights.map((point) => (
            <div key={point.titleKo}>
              <dt>{t(point.titleKo, point.titleEn)}</dt>
              <dd>{t(point.textKo, point.textEn)}</dd>
            </div>
          ))}
        </dl>
      )}
      {card.spotlight && (
        <p className="pv-spot">
          <strong>{t(card.spotlight.labelKo, card.spotlight.labelEn)}</strong> {t(card.spotlight.textKo, card.spotlight.textEn)}
        </p>
      )}
      <dl className="ui-facts">
        {facts.map(([name, fact]) => (
          <React.Fragment key={name}>
            <dt>{name}</dt>
            <dd>{fact}</dd>
          </React.Fragment>
        ))}
      </dl>
      <div className="pv-actions">
        <a
          className="ui-btn ui-btn--primary"
          href={`#/projects?id=${card.id}`}
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey) return;
            e.preventDefault();
            onOpen(card.id);
          }}
        >
          {t('프로젝트 자세히 보기', 'Open the project')}
        </a>
        {link && (
          <a className="ui-btn ui-btn--gray" href={link.href} target="_blank" rel="noopener noreferrer">
            {link.label}
          </a>
        )}
      </div>
    </div>
  );
}
