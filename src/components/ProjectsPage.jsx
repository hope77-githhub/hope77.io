import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ORDERED_CASE_STUDIES } from '../data/projects';
import DiagramViewer from './DiagramViewer';
import MarkdownContent from './MarkdownContent';
import ProjectStory from './ProjectStory';
import AuthorshipProof from './AuthorshipProof';

const BADGE_TONE = {
  success: 'ui-chip--green',
  info: 'ui-chip--blue',
  warning: 'ui-chip--gold',
  purple: 'ui-chip--violet'
};

function ProjectLinks({ project }) {
  const { t } = useLanguage();
  const links = [];
  if (project.paperUrl) {
    links.push({ href: project.paperUrl, icon: 'fas fa-file-lines', label: project.publication || 'arXiv', primary: true });
  }
  if (project.demoUrl) {
    links.push({ href: project.demoUrl, icon: 'fas fa-play', label: t('데모 페이지', 'Demo page'), primary: true });
  }
  if (project.repoUrl) {
    links.push({ href: project.repoUrl, icon: 'fab fa-github', label: 'GitHub' });
  }
  if (links.length === 0) return null;

  return (
    <div className="pj-hero-links">
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`ui-btn ui-btn--sm ${link.primary ? 'ui-btn--soft' : 'ui-btn--gray'}`}
        >
          <i className={link.icon}></i>
          <span>{link.label}</span>
          <i className="fas fa-arrow-up-right-from-square pj-ext"></i>
        </a>
      ))}
    </div>
  );
}

export default function ProjectsPage({ selectedProjectId, onSelectProject, onNavigateToOverview }) {
  const { t, lang } = useLanguage();
  const tabsRef = useRef(null);
  const [activeArchTab, setActiveArchTab] = useState({});

  // Active project (old ids stay valid through `aliases`)
  const currentProject =
    ORDERED_CASE_STUDIES.find((p) => p.id === selectedProjectId) ||
    ORDERED_CASE_STUDIES.find((p) => p.aliases && p.aliases.includes(selectedProjectId)) ||
    ORDERED_CASE_STUDIES[0];

  const currentIndex = ORDERED_CASE_STUDIES.findIndex((p) => p.id === currentProject.id);
  const prevProject = currentIndex > 0 ? ORDERED_CASE_STUDIES[currentIndex - 1] : null;
  const nextProject = currentIndex < ORDERED_CASE_STUDIES.length - 1 ? ORDERED_CASE_STUDIES[currentIndex + 1] : null;

  // Each project starts on its first diagram tab
  useEffect(() => {
    setActiveArchTab({});
  }, [currentProject.id]);

  // Keep the active project tab in view
  useEffect(() => {
    const activeBtn = tabsRef.current?.querySelector('.pj-tab.is-active');
    if (activeBtn) activeBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }, [currentProject.id]);

  const pick = (ko, en) => (lang === 'en' ? en || ko : ko);

  // Up to three headline results for the header (default: the first three)
  const allMetrics = currentProject.story?.result?.metrics || [];
  const heroMetrics = (currentProject.heroMetrics || [0, 1, 2])
    .map((idx) => allMetrics[idx])
    .filter(Boolean);

  const tabTitle = (p) => pick(p.tabLabelKo || p.titleKo, p.tabLabelEn || p.titleEn);

  const openProject = (id) => {
    onSelectProject(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (idx) => {
    const el = document.getElementById(`pj-sec-${currentProject.id}-${idx}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="pj-page">
      {/* 1. Page heading */}
      <div className="ui-wrap">
        <header className="pj-head">
          <button type="button" className="ui-btn ui-btn--gray ui-btn--sm" onClick={onNavigateToOverview}>
            <i className="fas fa-arrow-left"></i>
            <span>{t('소개로 돌아가기', 'Back to overview')}</span>
          </button>
          <h1 className="ui-title pj-head-title">{t('프로젝트 케이스 스터디', 'Project Case Studies')}</h1>
          <p className="ui-sub">
            {t(
              '프로젝트마다 문제 → 해결 방향 → 데이터 · 방법 → 해결 과정 → 결과를 먼저 보여 주고, 아래에서 구조와 구현을 자세히 다룹니다.',
              'Each project opens with the five-step story (problem → approach → data & methods → solution → results), followed by a technical deep dive.'
            )}
          </p>
        </header>
      </div>

      {/* 2. Sticky project picker */}
      <nav className="pj-tabs" aria-label={t('프로젝트 목록', 'Projects')}>
        <div className="ui-wrap">
          <div className="pj-tabs-scroll" ref={tabsRef} role="tablist">
            {ORDERED_CASE_STUDIES.map((proj) => {
              const isActive = proj.id === currentProject.id;
              return (
                <button
                  key={proj.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`pj-tab ${isActive ? 'is-active' : ''}`}
                  onClick={() => openProject(proj.id)}
                >
                  <span className="pj-tab-title">{tabTitle(proj)}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* 3. Case study */}
      <div className="ui-wrap">
        <article className="pj-article" id="case-study-view">
          <header className="ui-card pj-hero">
            <div className="pj-hero-meta">
              <span className={`ui-chip ui-chip--dot ${BADGE_TONE[currentProject.badgeType] || ''}`}>
                {pick(currentProject.badgeTextKo, currentProject.badgeTextEn)}
              </span>
              {currentProject.authorship && (
                <span className="ui-chip ui-chip--gold">
                  <i className="fas fa-lightbulb"></i>
                  <span>{t('직접 낸 아이디어', 'My own idea')}</span>
                </span>
              )}
              <span className="ui-chip">
                <i className="far fa-calendar"></i>
                <span>{pick(currentProject.period, currentProject.periodEn)}</span>
              </span>
            </div>

            <span className="pj-hero-category">{currentProject.category}</span>
            <h2 className="pj-hero-title">{pick(currentProject.titleKo, currentProject.titleEn)}</h2>
            <p className="pj-hero-oneliner">{pick(currentProject.oneLinerKo, currentProject.oneLinerEn)}</p>

            {/* Key results first, so the outcome is visible before any reading */}
            {heroMetrics.length > 0 && (
              <section className="pj-kpis" aria-label={t('핵심 결과', 'Key results')}>
                <span className="pj-kpis-label">{t('핵심 결과', 'Key results')}</span>
                <div className="pj-kpis-grid">
                  {heroMetrics.map((metric, idx) => (
                    <div className="pj-kpi" key={idx}>
                      <span className="pj-kpi-value">{pick(metric.valueKo, metric.valueEn)}</span>
                      <span className="pj-kpi-label">{pick(metric.labelKo, metric.labelEn)}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Sections stack vertically; the items inside each one run in a row */}
            <dl className="pj-facts">
              <div className="pj-fact">
                <dt>
                  <i className="fas fa-user-check"></i>
                  <span>{t('담당 역할', 'My role')}</span>
                </dt>
                {currentProject.roleItemsKo ? (
                  <dd className="pj-fact-stack">
                    {pick(currentProject.roleItemsKo, currentProject.roleItemsEn).map((item, idx) => (
                      <span key={item} className={`pj-stack-chip${idx === 0 ? ' is-lead' : ''}`}>{item}</span>
                    ))}
                  </dd>
                ) : (
                  <dd>{pick(currentProject.roleKo, currentProject.roleEn)}</dd>
                )}
              </div>
              {currentProject.techStack && currentProject.techStack.length > 0 && (
                <div className="pj-fact">
                  <dt>
                    <i className="fas fa-layer-group"></i>
                    <span>{t('사용한 기술', 'Tech stack')}</span>
                  </dt>
                  <dd className="pj-fact-stack">
                    {currentProject.techStack.map((tech) => (
                      <span key={tech} className="pj-stack-chip">{tech}</span>
                    ))}
                  </dd>
                </div>
              )}
            </dl>

            {currentProject.noticeKo && (
              <p className="pj-notice">
                <i className="fas fa-circle-info"></i>
                <span>{pick(currentProject.noticeKo, currentProject.noticeEn)}</span>
              </p>
            )}

            <ProjectLinks project={currentProject} />
          </header>

          {/* Proof of authorship sits right under the "submitted" header */}
          {currentProject.authorship && <AuthorshipProof proof={currentProject.authorship} />}

          {/* 5-step story */}
          <ProjectStory key={currentProject.id} story={currentProject.story} projectId={currentProject.id} />

          {/* Technical deep dive */}
          {currentProject.sections && currentProject.sections.length > 0 && (
            <>
              <div className="pj-deep-head">
                <span className="ui-eyebrow">{t('기술 상세', 'Technical Deep Dive')}</span>
                <h3 className="ui-title">{t('더 자세히 — 구조와 구현', 'In Depth — Architecture & Implementation')}</h3>
                <p className="ui-sub">
                  {t(
                    '위 5단계를 실제로 어떻게 만들었는지 정리했습니다. 궁금한 항목으로 바로 이동할 수 있습니다.',
                    'How the five steps above were actually built. Jump to any part.'
                  )}
                </p>
                <nav className="pj-toc" aria-label={t('기술 상세 목차', 'Deep dive contents')}>
                  {currentProject.sections.map((section, sIdx) => (
                    <button key={sIdx} type="button" className="pj-toc-btn" onClick={() => scrollToSection(sIdx)}>
                      <span className="pj-toc-idx">{section.num || String(sIdx + 1).padStart(2, '0')}</span>
                      <span>{pick(section.tocKo || section.titleKo, section.tocEn || section.titleEn)}</span>
                    </button>
                  ))}
                </nav>
              </div>

              <div className="pj-sections">
                {currentProject.sections.map((section, sIdx) => {
                  const diagrams = section.architectureDiagrams;
                  const activeDiagIdx = activeArchTab[sIdx] || 0;
                  const activeDiag = diagrams ? diagrams[activeDiagIdx] || diagrams[0] : null;

                  return (
                    <section
                      key={`${currentProject.id}-${sIdx}`}
                      id={`pj-sec-${currentProject.id}-${sIdx}`}
                      className={`ui-card pj-section ${section.highlight ? 'is-highlight' : ''}`}
                    >
                      <div className="pj-section-head">
                        <span className="pj-section-num">{section.num || String(sIdx + 1).padStart(2, '0')}</span>
                        <h3 className="pj-section-title">{pick(section.titleKo, section.titleEn)}</h3>
                      </div>

                      {section.contentKo && (
                        <MarkdownContent content={pick(section.contentKo, section.contentEn)} />
                      )}

                      {diagrams && (
                        <div className="pj-diagrams">
                          {diagrams.length > 1 && (
                            <div className="ui-seg pj-diagram-tabs" role="tablist">
                              {diagrams.map((diag, dIdx) => (
                                <button
                                  key={dIdx}
                                  type="button"
                                  role="tab"
                                  aria-selected={activeDiagIdx === dIdx}
                                  className={`ui-seg-btn ${activeDiagIdx === dIdx ? 'is-active' : ''}`}
                                  onClick={() => setActiveArchTab((prev) => ({ ...prev, [sIdx]: dIdx }))}
                                >
                                  {pick(diag.tabTitleKo || diag.titleKo, diag.tabTitleEn || diag.titleEn)}
                                </button>
                              ))}
                            </div>
                          )}
                          <DiagramViewer
                            diagram={activeDiag.diagram}
                            title={pick(activeDiag.titleKo, activeDiag.titleEn)}
                          />
                        </div>
                      )}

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
                          {section.screenshots.map((shot, shotIdx) => (
                            <figure key={shotIdx} className={`pj-media ${shot.wide ? 'is-wide' : ''}`}>
                              <div className="pj-media-img">
                                <img
                                  src={(lang === 'en' && shot.srcEn) || shot.src}
                                  alt={pick(shot.titleKo, shot.titleEn)}
                                  loading="lazy"
                                />
                              </div>
                              <figcaption className="pj-media-caption">
                                <strong>{pick(shot.titleKo, shot.titleEn)}</strong>
                                <span>{pick(shot.descKo, shot.descEn)}</span>
                              </figcaption>
                            </figure>
                          ))}
                        </div>
                      )}
                    </section>
                  );
                })}
              </div>
            </>
          )}

          {/* Previous / next */}
          <nav className="pj-pager" aria-label={t('다른 프로젝트', 'Other projects')}>
            {prevProject ? (
              <button type="button" className="pj-pager-btn" onClick={() => openProject(prevProject.id)}>
                <span className="pj-pager-dir">
                  <i className="fas fa-arrow-left"></i>
                  {t('이전 프로젝트', 'Previous')}
                </span>
                <strong className="pj-pager-title">{tabTitle(prevProject)}</strong>
              </button>
            ) : (
              <span />
            )}
            {nextProject ? (
              <button type="button" className="pj-pager-btn is-next" onClick={() => openProject(nextProject.id)}>
                <span className="pj-pager-dir">
                  {t('다음 프로젝트', 'Next')}
                  <i className="fas fa-arrow-right"></i>
                </span>
                <strong className="pj-pager-title">{tabTitle(nextProject)}</strong>
              </button>
            ) : (
              <button type="button" className="pj-pager-btn is-next" onClick={onNavigateToOverview}>
                <span className="pj-pager-dir">
                  {t('처음으로', 'Back to start')}
                  <i className="fas fa-arrow-right"></i>
                </span>
                <strong className="pj-pager-title">{t('소개 페이지', 'Overview')}</strong>
              </button>
            )}
          </nav>
        </article>
      </div>
    </div>
  );
}
