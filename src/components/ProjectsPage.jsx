import React, { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { useLanguage } from '../context/LanguageContext';
import { ORDERED_CASE_STUDIES } from '../data/projects';
import ProjectStory, { storySteps, stepAnchor } from './ProjectStory';
import CaseDeepDive, { sectionAnchor, sectionNum } from './CaseDeepDive';
import AuthorshipProof from './AuthorshipProof';

const BADGE_TONE = {
  success: 'ui-chip--green',
  info: 'ui-chip--blue',
  warning: 'ui-chip--gold',
  purple: 'ui-chip--violet'
};

// Anchors count as "current" once their top passes this line (top bar + project tabs)
const SPY_OFFSET = 170;

// "F125 Tool — Your Own AI Race Engineer" → "F125 Tool"; the one-liner explains the rest
const projectName = (title) => (title || '').split(' — ')[0];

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
    <div className="cx-hero-links">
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

// A standout fact (award, first of its kind, paper) as one banner line
function Spotlight({ spot }) {
  const { lang } = useLanguage();
  if (!spot) return null;
  const pick = (ko, en) => (lang === 'en' ? en || ko : ko);
  return (
    <p className={`cx-spot cx-spot--${spot.kind || 'award'}`}>
      <span className="cx-spot-icon" aria-hidden="true">
        <i className={spot.icon || 'fas fa-star'}></i>
      </span>
      <span className="cx-spot-body">
        <strong className="cx-spot-label">{pick(spot.labelKo, spot.labelEn)}</strong>
        <span className="cx-spot-text">{pick(spot.textKo, spot.textEn)}</span>
      </span>
    </p>
  );
}

function CaseHero({ project }) {
  const { t, lang } = useLanguage();
  const pick = (ko, en) => (lang === 'en' ? en || ko : ko);

  // Up to three headline results (default: the first three)
  const allMetrics = project.story?.result?.metrics || [];
  const heroMetrics = (project.heroMetrics || [0, 1, 2]).map((idx) => allMetrics[idx]).filter(Boolean);
  const roleItems = pick(project.roleItemsKo, project.roleItemsEn);

  return (
    <header className="cx-hero">
      <div className="cx-hero-meta">
        <span className={`ui-chip ui-chip--dot ${BADGE_TONE[project.badgeType] || ''}`}>
          {pick(project.badgeTextKo, project.badgeTextEn)}
        </span>
        {project.authorship && (
          <span className="ui-chip ui-chip--gold">
            <i className="fas fa-lightbulb"></i>
            <span>{t('직접 낸 아이디어', 'My own idea')}</span>
          </span>
        )}
        <span className="cx-hero-period">{pick(project.period, project.periodEn)}</span>
      </div>

      <h1 className="cx-hero-title">{projectName(pick(project.titleKo, project.titleEn))}</h1>
      <p className="cx-hero-lead">{pick(project.oneLinerKo, project.oneLinerEn)}</p>

      <Spotlight spot={project.spotlight} />

      {heroMetrics.length > 0 && (
        <ul className="cx-kpis" aria-label={t('핵심 결과', 'Key results')}>
          {heroMetrics.map((metric, idx) => (
            <li className="cx-kpi" key={idx}>
              <span className="cx-kpi-value">{pick(metric.valueKo, metric.valueEn)}</span>
              <span className="cx-kpi-label">{pick(metric.labelKo, metric.labelEn)}</span>
            </li>
          ))}
        </ul>
      )}

      <dl className="cx-facts">
        <div className="cx-fact">
          <dt>{t('역할', 'Role')}</dt>
          {roleItems ? (
            <dd className="cx-chips">
              {roleItems.map((item, idx) => (
                <span key={item} className={`pj-stack-chip${idx === 0 ? ' is-lead' : ''}`}>{item}</span>
              ))}
            </dd>
          ) : (
            <dd>{pick(project.roleKo, project.roleEn)}</dd>
          )}
        </div>
        {project.techStack && project.techStack.length > 0 && (
          <div className="cx-fact">
            <dt>{t('기술', 'Stack')}</dt>
            <dd className="cx-chips">
              {project.techStack.map((tech) => (
                <span key={tech} className="pj-stack-chip">{tech}</span>
              ))}
            </dd>
          </div>
        )}
      </dl>

      {project.noticeKo && (
        <p className="cx-notice">
          <i className="fas fa-circle-info"></i>
          <span>{pick(project.noticeKo, project.noticeEn)}</span>
        </p>
      )}

      <ProjectLinks project={project} />
    </header>
  );
}

function CaseToc({ entries, activeId, onJump }) {
  const { t } = useLanguage();
  const story = entries.filter((e) => e.group === 'story');
  const deep = entries.filter((e) => e.group === 'deep');

  const renderList = (items) => (
    <ol className="cx-toc-list">
      {items.map((entry) => (
        <li key={entry.id}>
          <a
            href={`#${entry.id}`}
            className={`cx-toc-link ${activeId === entry.id ? 'is-active' : ''}`}
            aria-current={activeId === entry.id ? 'location' : undefined}
            onClick={(e) => {
              e.preventDefault();
              onJump(entry);
            }}
          >
            <span className="cx-toc-num">{entry.num}</span>
            <span>{entry.label}</span>
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <nav className="cx-toc" aria-label={t('이 프로젝트 목차', 'On this page')}>
      <p className="cx-toc-title">{t('스토리', 'Story')}</p>
      {renderList(story)}
      {deep.length > 0 && (
        <>
          <p className="cx-toc-title">{t('기술 상세', 'Deep dive')}</p>
          {renderList(deep)}
        </>
      )}
      <button type="button" className="cx-toc-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <i className="fas fa-arrow-up"></i>
        <span>{t('맨 위로', 'Back to top')}</span>
      </button>
    </nav>
  );
}

/** One case study. Keyed by project id, so its state resets on every switch. */
function CaseStudy({ project, prevProject, nextProject, onOpenProject, onNavigateToOverview, tabTitle }) {
  const { t, lang } = useLanguage();
  const sections = project.sections || [];

  // Deep-dive rows marked `highlight` start open
  const [open, setOpen] = useState(
    () => new Set(sections.map((s, idx) => (s.highlight ? idx : null)).filter((idx) => idx !== null))
  );
  const [activeId, setActiveId] = useState(null);

  const toggle = useCallback((idx) => {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  }, []);

  const setAll = useCallback(
    (value) => setOpen(value ? new Set(sections.map((_, idx) => idx)) : new Set()),
    [sections]
  );

  const entries = [
    ...storySteps(project.story).map((meta, idx) => ({
      group: 'story',
      id: stepAnchor(project.id, meta.key),
      num: idx + 1,
      label: lang === 'en' ? meta.labelEn : meta.labelKo
    })),
    ...sections.map((section, idx) => ({
      group: 'deep',
      id: sectionAnchor(project.id, idx),
      num: sectionNum(section, idx),
      label: lang === 'en' ? section.titleEn : section.titleKo,
      sectionIdx: idx
    }))
  ];
  const entryIds = entries.map((e) => e.id).join('|');

  // Scroll spy: the last anchor whose top has passed the sticky header
  useEffect(() => {
    const ids = entryIds.split('|');
    let frame = 0;
    const update = () => {
      frame = 0;
      let current = null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= SPY_OFFSET) current = id;
      }
      setActiveId(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [entryIds]);

  const jump = (entry) => {
    // open a collapsed row first (synchronously), so the scroll lands on its final position
    if (entry.sectionIdx !== undefined && !open.has(entry.sectionIdx)) {
      flushSync(() => toggle(entry.sectionIdx));
    }
    const el = document.getElementById(entry.id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Row 1: reading column (hero → story) beside the sticky TOC.
  // Row 2: deep dive and pager at full width, so diagrams and screenshots get room.
  return (
    <article className="cx-layout" id="case-study-view">
      <div className="cx-main">
        <CaseHero project={project} />

        {project.authorship && <AuthorshipProof proof={project.authorship} />}

        <ProjectStory story={project.story} projectId={project.id} />
      </div>

      <aside className="cx-aside">
        <CaseToc entries={entries} activeId={activeId} onJump={jump} />
      </aside>

      <div className="cx-wide">
        <CaseDeepDive project={project} open={open} onToggle={toggle} onSetAll={setAll} />

        {/* Previous / next */}
        <nav className="pj-pager" aria-label={t('다른 프로젝트', 'Other projects')}>
          {prevProject ? (
            <button type="button" className="pj-pager-btn" onClick={() => onOpenProject(prevProject.id)}>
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
            <button type="button" className="pj-pager-btn is-next" onClick={() => onOpenProject(nextProject.id)}>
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
      </div>
    </article>
  );
}

export default function ProjectsPage({ selectedProjectId, onSelectProject, onNavigateToOverview }) {
  const { t, lang } = useLanguage();
  const tabsRef = useRef(null);

  // Active project (old ids stay valid through `aliases`)
  const currentProject =
    ORDERED_CASE_STUDIES.find((p) => p.id === selectedProjectId) ||
    ORDERED_CASE_STUDIES.find((p) => p.aliases && p.aliases.includes(selectedProjectId)) ||
    ORDERED_CASE_STUDIES[0];

  const currentIndex = ORDERED_CASE_STUDIES.findIndex((p) => p.id === currentProject.id);
  const prevProject = currentIndex > 0 ? ORDERED_CASE_STUDIES[currentIndex - 1] : null;
  const nextProject = currentIndex < ORDERED_CASE_STUDIES.length - 1 ? ORDERED_CASE_STUDIES[currentIndex + 1] : null;

  // Keep the active project tab in view
  useEffect(() => {
    const activeBtn = tabsRef.current?.querySelector('.pj-tab.is-active');
    if (activeBtn) activeBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }, [currentProject.id]);

  const pick = (ko, en) => (lang === 'en' ? en || ko : ko);
  const tabTitle = (p) => pick(p.tabLabelKo || p.titleKo, p.tabLabelEn || p.titleEn);

  const openProject = (id) => {
    onSelectProject(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="pj-page">
      {/* Sticky project picker */}
      <nav className="pj-tabs" aria-label={t('프로젝트 목록', 'Projects')}>
        <div className="cx-wrap">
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
                  {tabTitle(proj)}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      <div className="cx-wrap">
        <CaseStudy
          key={currentProject.id}
          project={currentProject}
          prevProject={prevProject}
          nextProject={nextProject}
          onOpenProject={openProject}
          onNavigateToOverview={onNavigateToOverview}
          tabTitle={tabTitle}
        />
      </div>
    </div>
  );
}
