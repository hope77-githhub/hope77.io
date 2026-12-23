import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

/** The short version of a project: its results, his part in it, and the way to the full page. */
export default function ProjectPreview({ card, onOpen }) {
  const { t, lang } = useLanguage();
  const { study } = card;
  const pick = (ko, en) => (lang === 'en' ? en || ko : ko);

  const metrics = study.story?.result?.metrics || [];
  const results = (study.heroMetrics || [0, 1, 2]).map((idx) => metrics[idx]).filter(Boolean);
  const role = pick(study.roleItemsKo, study.roleItemsEn);
  const link = study.paperUrl
    ? { href: study.paperUrl, label: t('논문 보기', 'Read the paper') }
    : study.demoUrl
      ? { href: study.demoUrl, label: t('데모 보기', 'See the demo') }
      : null;

  return (
    <div className="pv">
      {card.shot && <img className="pv-shot" src={card.shot} alt="" />}

      <header>
        <h3 className="pv-title">{pick(card.titleKo, card.titleEn)}</h3>
        <p className="pv-when">
          {pick(card.periodKo, card.periodEn)}, {pick(card.statusKo, card.statusEn)}
        </p>
      </header>

      <p className="pv-line">{pick(study.oneLinerKo, study.oneLinerEn)}</p>

      {card.spotlight && (
        <p className="pv-spot">
          <strong>{pick(card.spotlight.labelKo, card.spotlight.labelEn)}</strong>
          {pick(card.spotlight.textKo, card.spotlight.textEn)}
        </p>
      )}

      {results.length > 0 && (
        <dl className="pv-results" aria-label={t('핵심 결과', 'Key results')}>
          {results.map((metric) => (
            <div key={metric.labelKo}>
              <dt>{pick(metric.labelKo, metric.labelEn)}</dt>
              <dd>{pick(metric.valueKo, metric.valueEn)}</dd>
            </div>
          ))}
        </dl>
      )}

      <dl className="pv-facts">
        <dt>{t('역할', 'Role')}</dt>
        <dd>{role ? role.join(', ') : pick(study.roleKo, study.roleEn)}</dd>
        {study.techStack?.length > 0 && (
          <>
            <dt>{t('기술', 'Stack')}</dt>
            <dd>{study.techStack.join(', ')}</dd>
          </>
        )}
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
          {t('자세히 보기', 'Read the case study')}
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
