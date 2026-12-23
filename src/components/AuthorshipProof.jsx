import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { renderInline } from './MarkdownContent';
import avatar from '../assets/images/profile/jahoon-jang-avatar.jpeg';

/**
 * Proof-of-authorship block for a case study (shown right under its header).
 * `proof` comes from the case study's `authorship` field.
 */
export default function AuthorshipProof({ proof }) {
  const { t, lang } = useLanguage();
  if (!proof) return null;

  const pick = (base) => (lang === 'en' ? proof[`${base}En`] ?? proof[`${base}Ko`] : proof[`${base}Ko`]);
  const commitUrl = `https://github.com/${proof.repo}/commit/${proof.sha}`;
  const shortSha = proof.sha.slice(0, 7);
  const didItems = pick('did') || [];

  const facts = [
    {
      label: t('커밋', 'Commit'),
      value: (
        <a href={commitUrl} target="_blank" rel="noopener noreferrer" className="pj-proof-sha">
          {shortSha}
        </a>
      )
    },
    { label: t('커밋 일시', 'Committed'), value: <span className="pj-mono">{proof.committedAt}</span> },
    { label: t('저장소 · 브랜치', 'Repo · branch'), value: <span className="pj-mono">{proof.repo} · {proof.branch}</span> },
    { label: t('올린 내용', 'Contents'), value: pick('changes') }
  ];

  return (
    <section className="ui-card pj-proof" aria-labelledby="pj-proof-title">
      <h2 className="ui-title" id="pj-proof-title">{pick('title')}</h2>

      {/* Explicit statement of ownership */}
      <div className="pj-proof-statement">
        <img className="pj-proof-avatar" src={avatar} alt="" width="56" height="56" />
        <div className="pj-proof-statement-text">
          <p className="pj-proof-claim">{renderInline(pick('claim'))}</p>
          <p className="pj-proof-detail">{renderInline(pick('detail'))}</p>
        </div>
      </div>

      <div className="pj-proof-grid">
        {/* What I did myself */}
        <div className="pj-proof-did">
          <h4 className="pj-proof-subtitle">{t('제가 직접 한 일', 'What I did myself')}</h4>
          <ul className="ui-check-list">
            {didItems.map((item) => (
              <li key={item}>
                <i className="fas fa-check" aria-hidden="true"></i>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Commit facts */}
        <div className="pj-proof-facts">
          <h4 className="pj-proof-subtitle">{t('GitHub 커밋 기록', 'GitHub commit record')}</h4>
          <dl className="pj-proof-list">
            {facts.map((fact) => (
              <div className="pj-proof-row" key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Capture of the commit page */}
      <a
        className="pj-proof-capture"
        href={commitUrl}
        target="_blank"
        rel="noopener noreferrer"
        title={t('GitHub에서 커밋 원본 보기', 'Open the original commit on GitHub')}
      >
        <img
          src={proof.capture}
          alt={t(
            `GitHub 커밋 ${shortSha} 화면 캡처: hope77-githhub 계정이 main 브랜치에 신규 특성 제안 파일을 올린 기록`,
            `Screenshot of GitHub commit ${shortSha}: the hope77-githhub account adding the trait proposal files to main`
          )}
          loading="lazy"
        />
      </a>

      <div>
        <a className="ui-btn ui-btn--gray" href={commitUrl} target="_blank" rel="noopener noreferrer">
          {t('GitHub에서 커밋 원본 보기', 'Open the commit on GitHub')}
        </a>
      </div>
    </section>
  );
}
