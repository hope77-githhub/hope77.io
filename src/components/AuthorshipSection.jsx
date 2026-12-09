import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import commitCapture from '../assets/images/authorship/fco-trait-github-commit.png';

// Proof-of-authorship record: the GitHub commit that added the
// "my 신특 공모전" (FC Online new trait contest) proposal to this portfolio.
const COMMIT = {
  repo: 'hope77-githhub/hope77.io',
  sha: 'ac652251a5b3679a368ae8044b0731b98a01a8d3',
  shortSha: 'ac65225',
  branch: 'main',
  committedAt: '2026-11-20 20:47 KST',
  filesChanged: 5,
  additions: 229
};

const COMMIT_URL = `https://github.com/${COMMIT.repo}/commit/${COMMIT.sha}`;
const PROJECT_ID = 'log-entry-fco-trait';

export default function AuthorshipSection({ onNavigateToProject }) {
  const { t } = useLanguage();

  const facts = [
    {
      icon: 'fas fa-lightbulb',
      label: t('작업', 'Work'),
      value: t(
        'FC 온라인 신규 특성 제안 — 블라인드 링커 (my 신특 공모전)',
        'FC Online New Trait Proposal — Blind Linker (Trait Idea Contest)'
      )
    },
    {
      icon: 'fas fa-code-commit',
      label: t('커밋', 'Commit'),
      value: (
        <a href={COMMIT_URL} target="_blank" rel="noopener noreferrer" className="authorship-mono-link">
          {COMMIT.shortSha}
        </a>
      )
    },
    {
      icon: 'far fa-calendar-alt',
      label: t('커밋 일시', 'Committed'),
      value: <span className="authorship-mono">{COMMIT.committedAt}</span>
    },
    {
      icon: 'fas fa-code-branch',
      label: t('브랜치', 'Branch'),
      value: <span className="authorship-mono">{COMMIT.branch}</span>
    },
    {
      icon: 'fas fa-file-circle-plus',
      label: t('변경 내용', 'Changes'),
      value: t(
        `${COMMIT.filesChanged}개 파일 · +${COMMIT.additions}줄 (특성 아이콘 · 설명 이미지 3장, 케이스 스터디 · 마일스톤 데이터)`,
        `${COMMIT.filesChanged} files · +${COMMIT.additions} lines (trait icon & 2 explainer images, case study & milestone data)`
      )
    }
  ];

  return (
    <section className="authorship-section" id="authorship">
      <div className="section-head-simple">
        <div className="section-head-title-group">
          <span className="section-label-chip">
            <i className="fas fa-signature"></i>
            <span>{t('제작 증빙', 'Proof of Authorship')}</span>
          </span>
          <h2 className="section-main-title">
            {t('제가 만들었습니다 — 신특 공모전 기획안 GitHub 기록', 'I Built This — GitHub Record of the Trait Contest Proposal')}
          </h2>
        </div>
        <p className="section-sub-desc">
          {t(
            '넥슨 FC 온라인 "my 신특 공모전"에 제출한 신규 특성 기획안 "블라인드 링커"는 장자훈(Jahoon Jang)이 직접 기획하고 제작했습니다. 아래는 제출일(2026.11.20)에 이 포트폴리오 저장소의 main 브랜치에 기획안을 올린 GitHub 커밋 화면입니다.',
            'The "Blind Linker" trait proposal submitted to Nexon\'s FC Online trait idea contest was designed and built by Jahoon Jang. Below is the GitHub commit that added the proposal to this portfolio\'s main branch on the submission day (2026.11.20).'
          )}
        </p>
      </div>

      <div className="authorship-card">
        <a
          className="authorship-capture"
          href={COMMIT_URL}
          target="_blank"
          rel="noopener noreferrer"
          title={t('GitHub에서 커밋 원본 보기', 'Open the original commit on GitHub')}
        >
          <div className="authorship-capture-bar" aria-hidden="true">
            <span className="authorship-dot"></span>
            <span className="authorship-dot"></span>
            <span className="authorship-dot"></span>
            <span className="authorship-capture-url">
              github.com/{COMMIT.repo}/commit/{COMMIT.shortSha}
            </span>
          </div>
          <img
            src={commitCapture}
            alt={t(
              'GitHub 커밋 ac65225 화면 캡처: hope77-githhub 계정이 main 브랜치에 FC 온라인 신규 특성 제안(블라인드 링커) 파일 5개를 추가한 기록',
              'Screenshot of GitHub commit ac65225: the hope77-githhub account adding 5 files for the FC Online new trait proposal (Blind Linker) to main'
            )}
            loading="lazy"
          />
        </a>

        <div className="authorship-meta">
          <div className="authorship-maker">
            <span className="authorship-maker-label">{t('제작자', 'Made by')}</span>
            <strong className="authorship-maker-name">{t('장자훈', 'Jahoon Jang')}</strong>
            <span className="authorship-maker-sub">
              {t('Jahoon Jang', '장자훈')} · <i className="fab fa-github"></i> hope77-githhub
            </span>
          </div>

          <dl className="authorship-facts">
            {facts.map((fact) => (
              <div className="authorship-fact" key={fact.label}>
                <dt>
                  <i className={fact.icon}></i>
                  <span>{fact.label}</span>
                </dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>

          <div className="authorship-actions">
            <a
              className="authorship-btn primary"
              href={COMMIT_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-github"></i>
              <span>{t('GitHub에서 커밋 보기', 'View Commit on GitHub')}</span>
            </a>
            {onNavigateToProject && (
              <button
                type="button"
                className="authorship-btn"
                onClick={() => onNavigateToProject(PROJECT_ID)}
              >
                <span>{t('기획안 케이스 스터디', 'Proposal Case Study')}</span>
                <i className="fas fa-arrow-right"></i>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
