import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { renderInline } from './MarkdownContent';

/**
 * The case study itself, in six steps. Each step opens with one bold
 * headline, so reading only the six headlines already tells the story;
 * the short points underneath carry the detail.
 */
export const STORY_STEPS = [
  { key: 'problem', labelKo: '문제', labelEn: 'Problem' },
  { key: 'approach', labelKo: '해결 방향', labelEn: 'Approach' },
  { key: 'method', labelKo: '데이터 · 방법', labelEn: 'Data & Methods' },
  { key: 'solution', labelKo: '해결 과정', labelEn: 'Solution' },
  { key: 'result', labelKo: '결과', labelEn: 'Results' },
  { key: 'lessons', labelKo: '배운 점', labelEn: 'Lessons' }
];

/** Steps present in a story, in reading order. */
export const storySteps = (story) => (story ? STORY_STEPS.filter((meta) => story[meta.key]) : []);

export const stepAnchor = (projectId, key) => `cx-${projectId}-${key}`;

// "흩어진 정보: …" — a short lead-in before a colon reads as the point's label
const LEAD_RE = /^([^:*`]{2,20}):\s+/;

function Point({ text }) {
  const m = text.match(LEAD_RE);
  if (!m) return renderInline(text);
  return (
    <>
      <span className="cx-lead">{m[1]}</span>
      {': '}
      {renderInline(text.slice(m[0].length))}
    </>
  );
}

function DefList({ title, items, pick }) {
  return (
    <div className="cx-deflist">
      <h4 className="cx-minor-title">{title}</h4>
      <dl>
        {items.map((item, idx) => (
          <div className="cx-def" key={idx}>
            <dt>{pick(item, 'name')}</dt>
            <dd>{renderInline(pick(item, 'desc'))}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function ProjectStory({ story, projectId }) {
  const { t, lang } = useLanguage();
  const steps = storySteps(story);
  if (steps.length === 0) return null;

  const pick = (obj, base) => {
    if (!obj) return undefined;
    if (lang === 'en') return obj[`${base}En`] ?? obj[`${base}Ko`];
    return obj[`${base}Ko`];
  };

  return (
    <div className="cx-story">
      {steps.map((meta, idx) => {
        const step = story[meta.key];
        const points = pick(step, 'points') || [];
        const next = pick(step, 'next') || [];

        return (
          <section key={meta.key} className="cx-step" id={stepAnchor(projectId, meta.key)}>
            <p className="cx-step-label">
              <span className="cx-step-num">{idx + 1}</span>
              <span>{lang === 'en' ? meta.labelEn : meta.labelKo}</span>
            </p>

            <div className="cx-step-body">
              <h3 className="cx-step-headline">{renderInline(pick(step, 'headline'))}</h3>

              {/* Solution: the pipeline as one ordered line */}
              {step.flow && (
                <ol className="cx-flow" aria-label={t('처리 흐름', 'Process flow')}>
                  {step.flow.map((item, fIdx) => (
                    <li key={fIdx}>{pick(item, 'title')}</li>
                  ))}
                </ol>
              )}

              {/* Data & methods: two definition lists */}
              {(step.data || step.methods) && (
                <div className="cx-deflists">
                  {step.data && <DefList title={t('사용한 데이터', 'Data')} items={step.data} pick={pick} />}
                  {step.methods && <DefList title={t('사용한 방법', 'Methods')} items={step.methods} pick={pick} />}
                </div>
              )}

              {/* Results: numbers first */}
              {step.metrics && (
                <dl className="cx-metrics">
                  {step.metrics.map((m, mIdx) => (
                    <div key={mIdx} className="cx-metric">
                      <dt className="cx-metric-label">
                        {pick(m, 'label')}
                        {pick(m, 'note') && <small>{pick(m, 'note')}</small>}
                      </dt>
                      <dd className="cx-metric-value">{pick(m, 'value')}</dd>
                    </div>
                  ))}
                </dl>
              )}

              {points.length > 0 && (
                <ul className="cx-points">
                  {points.map((p, pIdx) => (
                    <li key={pIdx}>
                      <Point text={p} />
                    </li>
                  ))}
                </ul>
              )}

              {next.length > 0 && (
                <div className="cx-next">
                  <h4 className="cx-minor-title">{t('다음 단계', 'Next steps')}</h4>
                  <ul className="cx-points cx-points--plain">
                    {next.map((item, nIdx) => (
                      <li key={nIdx}>{renderInline(item)}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
