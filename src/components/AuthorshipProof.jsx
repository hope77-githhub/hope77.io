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
      icon: 'fas fa-code-commit',
      label: t('커밋', 'Commit'),
      value: (
        <a href={commitUrl} target="_blank" rel="noopener noreferrer" className="pj-proof-sha">
          {shortSha}
        </a>
      )
    },
    { icon: 'far fa-clock', label: t('커밋 일시', 'Committed'), value: <span className="pj-mono">{proof.committedAt}</span> },
    { icon: 'fas fa-code-branch', label: t('저장소 · 브랜치', 'Repo · branch'), value: <span className="pj-mono">{proof.repo} · {proof.branch}</span> },
    { icon: 'fas fa-file-circle-plus', label: t('올린 내용', 'Contents'), value: pick('changes') }
  ];

  return (
    <section className="ui-card pj-proof" aria-labelledby="pj-proof-title">
      <div className="pj-proof-head">
        <span className="ui-eyebrow">{t('제작 증빙', 'Proof of Authorship')}</span>
        <h3 className="ui-title" id="pj-proof-title">{pick('title')}</h3>
      </div>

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
                <dt>
                  <i className={fact.icon}></i>
                  <span>{fact.label}</span>
                </dt>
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
        <div className="pj-proof-capture-bar" aria-hidden="true">
          <span className="pj-proof-dot"></span>
          <span className="pj-proof-dot"></span>
          <span className="pj-proof-dot"></span>
          <span className="pj-proof-url">github.com/{proof.repo}/commit/{shortSha}</span>
        </div>
        <img
          src={proof.capture}
          alt={t(
            `GitHub 커밋 ${shortSha} 화면 캡처: hope77-githhub 계정이 main 브랜치에 신규 특성 제안 파일을 올린 기록`,
            `Screenshot of GitHub commit ${shortSha}: the hope77-githhub account adding the trait proposal files to main`
          )}
          loading="lazy"
        />
      </a>

      <div className="pj-proof-actions">
        <a className="ui-btn ui-btn--primary" href={commitUrl} target="_blank" rel="noopener noreferrer">
          <i className="fab fa-github"></i>
          <span>{t('GitHub에서 커밋 원본 보기', 'Open the commit on GitHub')}</span>
        </a>
      </div>
    </section>
  );
}
