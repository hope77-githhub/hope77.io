import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { storySteps } from '../data/storySteps';
import { renderInline } from './MarkdownContent';

export const stepAnchor = (projectId, key) => `cx-${projectId}-${key}`;

// "흩어진 정보: …" — a short lead-in before a colon reads as the point's label
const LEAD_RE = /^([^:*`]{2,50}):\s+/;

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

/**
 * The case study itself: what was puzzling or in the way, how it was worked out one turn after another, what
 * was made of it, what came of it, and what was learned. The turns are one path, each going on from the last.
 */
export default function ProjectStory({ project }) {
  const { t, lang } = useLanguage();
  const { story, id } = project;
  const pick = (obj, base) => (lang === 'en' ? obj[`${base}En`] ?? obj[`${base}Ko`] : obj[`${base}Ko`]);

  return (
    <div className="cx-story">
      {storySteps(project).map((meta, idx) => {
        const step = story[meta.key];
        const headline = pick(step, 'headline');
        const text = pick(step, 'text') || [];
        const points = pick(step, 'points') || [];
        const next = pick(step, 'next') || [];

        return (
          <section key={meta.key} className={`cx-step cx-step--${meta.key}`} id={stepAnchor(id, meta.key)}>
            <h2 className="cx-step-label">
              <span className="cx-step-num">{idx + 1}</span>
              <span>{t(...meta.name)}</span>
            </h2>

            <div className="cx-step-body">
              {headline && <p className="cx-step-headline">{renderInline(headline)}</p>}

              {text.length > 0 && (
                <div className="cx-prose">
                  {text.map((p) => (
                    <p key={p}>{renderInline(p)}</p>
                  ))}
                </div>
              )}

              {step.turns && (
                <ol className="cx-turns">
                  {step.turns.map((turn) => (
                    <li key={turn.titleKo}>
                      <h3>{pick(turn, 'title')}</h3>
                      <p>{renderInline(pick(turn, 'text'))}</p>
                    </li>
                  ))}
                </ol>
              )}

              {step.does && (
                <dl className="cx-does">
                  {step.does.map((point) => (
                    <div key={point.titleKo}>
                      <dt>{pick(point, 'title')}</dt>
                      <dd>{pick(point, 'text')}</dd>
                    </div>
                  ))}
                </dl>
              )}

              {step.flow && (
                <div>
                  <h3 className="cx-minor-title">{t('처리 순서', 'How it runs')}</h3>
                  <ol className="cx-flow">
                    {step.flow.map((item) => (
                      <li key={item.titleKo}>{pick(item, 'title')}</li>
                    ))}
                  </ol>
                </div>
              )}

              {/* Results: numbers first */}
              {step.metrics && (
                <dl className="cx-metrics">
                  {step.metrics.map((m) => (
                    <div key={m.labelKo} className="cx-metric">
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
                  {points.map((p) => (
                    <li key={p}>
                      <Point text={p} />
                    </li>
                  ))}
                </ul>
              )}

              {next.length > 0 && (
                <div className="cx-next">
                  <h3 className="cx-minor-title">{t('다음 단계', 'Next steps')}</h3>
                  <ul className="cx-points">
                    {next.map((item) => (
                      <li key={item}>{renderInline(item)}</li>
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
