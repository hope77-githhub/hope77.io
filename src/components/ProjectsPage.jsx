import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal, flushSync } from 'react-dom';
import { useLanguage } from '../context/LanguageContext';
import { ORDERED_CASE_STUDIES, projectColor } from '../data/projects';
import ProjectStory, { storySteps, stepAnchor } from './ProjectStory';
import CaseDeepDive, { sectionAnchor, sectionNum } from './CaseDeepDive';
import AuthorshipProof from './AuthorshipProof';
import AccPanel from './ui/AccPanel';
import Sheet from './ui/Sheet';
import useKeepInView from './useKeepInView';
import useMedia from './useMedia';
import usePageEnter from './usePageEnter';

// Anchors count as "current" once their top passes this line (top bar + project row)
const SPY_OFFSET = 170;
// How long a jump may still be scrolling to its row
const JUMP_MS = 900;
const NARROW = '(max-width: 1100px)'; // no room for the menu at the side

// "F125 Tool — Your Own AI Race Engineer" → "F125 Tool"; the one-liner explains the rest
const projectName = (title) => (title || '').split(' — ')[0];

function ProjectLinks({ project }) {
  const { t } = useLanguage();
  const links = [];
  if (project.paperUrl) {
    links.push({ href: project.paperUrl, label: project.publication || 'arXiv', primary: true });
  }
  if (project.demoUrl) {
    links.push({ href: project.demoUrl, label: t('데모 페이지', 'Demo page'), primary: true });
  }
  if (project.repoUrl) {
    links.push({ href: project.repoUrl, label: 'GitHub' });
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
          className={`ui-btn ${link.primary ? 'ui-btn--primary' : 'ui-btn--gray'}`}
        >
          <span>{link.label}</span>
          <i className="fas fa-arrow-up-right-from-square pj-ext" aria-hidden="true"></i>
        </a>
      ))}
    </div>
  );
}

function CaseHero({ project }) {
  const { t, lang } = useLanguage();
  const pick = (ko, en) => (lang === 'en' ? en || ko : ko);

  const spot = project.spotlight;
  const facts = [
    [t('역할', 'Role'), pick(project.roleItemsKo, project.roleItemsEn) || [pick(project.roleKo, project.roleEn)]],
    [t('기술', 'Stack'), project.techStack],
    [t('데이터', 'Data'), pick(project.dataUsedKo, project.dataUsedEn)]
  ].filter(([, items]) => items && items.length > 0);

  return (
    <header className="cx-hero">
      <h1 className="cx-hero-title">{projectName(pick(project.titleKo, project.titleEn))}</h1>
      <p className="cx-hero-meta">
        <span>{pick(project.period, project.periodEn)}</span>
        <span>{pick(project.badgeTextKo, project.badgeTextEn)}</span>
        {project.authorship && <span>{t('직접 낸 아이디어', 'My own idea')}</span>}
      </p>
      <p className="cx-hero-lead">{pick(project.oneLinerKo, project.oneLinerEn)}</p>

      {/* A standout fact (award, first of its kind, paper) */}
      {spot && (
        <p className="cx-spot">
          <i className={spot.icon || 'fas fa-star'} aria-hidden="true"></i>
          <span>
            <strong>{pick(spot.labelKo, spot.labelEn)}</strong>
            {pick(spot.textKo, spot.textEn)}
          </span>
        </p>
      )}

      {project.highlights && (
        <dl className="cx-keys" aria-label={t('핵심 내용', 'Key points')}>
          {project.highlights.map((point) => (
            <div key={point.titleKo}>
              <dt>{pick(point.titleKo, point.titleEn)}</dt>
              <dd>{pick(point.textKo, point.textEn)}</dd>
            </div>
          ))}
        </dl>
      )}

      <dl className="ui-facts">
        {facts.map(([label, items]) => (
          <React.Fragment key={label}>
            <dt>{label}</dt>
            <dd>{items.join(', ')}</dd>
          </React.Fragment>
        ))}
      </dl>

      {project.noticeKo && <p className="cx-notice">{pick(project.noticeKo, project.noticeEn)}</p>}

      <ProjectLinks project={project} />
    </header>
  );
}

/** The contents of one project: under its name in the side menu, or in a sheet on narrow windows. */
function CaseToc({ entries, activeId, onJump, onTop, inSheet = false }) {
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
            aria-expanded={inSheet ? undefined : entry.open}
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
    <nav className={`cx-toc${inSheet ? ' cx-toc--sheet' : ''}`} aria-label={t('이 프로젝트 목차', 'On this page')}>
      <p className="cx-toc-title">{t('스토리', 'Story')}</p>
      {renderList(story)}
      {deep.length > 0 && (
        <>
          <p className="cx-toc-title">{t('기술 상세', 'Deep dive')}</p>
          {renderList(deep)}
        </>
      )}
      <button type="button" className="cx-toc-top" onClick={onTop}>
        {t('맨 위로', 'Back to top')}
      </button>
    </nav>
  );
}

/**
 * Below 1100px the side menu has no room for the contents: a floating button shows the current
 * section and opens the same list as a bottom sheet.
 */
function CaseTocSheet({ entries, activeId, onJump, onTop }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const current = entries.find((e) => e.id === activeId);

  // Closing is synchronous (it unlocks scrolling at once, so a jump right after it lands)
  const closeThen = (then) => {
    flushSync(() => setOpen(false));
    then();
  };

  return (
    <>
      {/* The button appears once the reader is past the summary, so it never covers it */}
      {current && (
        <button type="button" className="cx-toc-fab t-press" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)}>
          <span className="cx-toc-fab-label">{t('목차', 'Contents')}</span>
          <span className="cx-toc-fab-current">
            {current.num} {current.label}
          </span>
        </button>
      )}
      <Sheet open={open} onClose={() => setOpen(false)} title={t('목차', 'Contents')}>
        <CaseToc
          entries={entries}
          activeId={activeId}
          inSheet
          onJump={(entry) => closeThen(() => onJump(entry))}
          onTop={() => closeThen(onTop)}
        />
      </Sheet>
    </>
  );
}

/** One case study. Keyed by project id, so its state resets on every switch. */
function CaseStudy({ project, prevProject, nextProject, onOpenProject, onNavigateToOverview, onBack, backLabel, tabTitle, tocSlot }) {
  const { t, lang } = useLanguage();
  const sections = project.sections || [];
  const narrow = useMedia(NARROW);
  // Keyed by project, so this mounts on every switch and the new project slides in
  const enter = usePageEnter();

  // Deep-dive rows marked `highlight` start open
  const [open, setOpen] = useState(
    () => new Set(sections.map((s, idx) => (s.highlight ? idx : null)).filter((idx) => idx !== null))
  );
  const [activeId, setActiveId] = useState(null);
  const jumped = useRef({ id: null, until: 0 });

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
      sectionIdx: idx,
      open: open.has(idx)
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
    // content can move without a scroll (images loading, a deep-dive row opening)
    const view = document.getElementById('case-study-view');
    const resize = typeof ResizeObserver !== 'undefined' && view ? new ResizeObserver(onScroll) : null;
    if (resize) resize.observe(view);
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (resize) resize.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [entryIds]);

  // A row at its new height at once, so a scroll right after it lands on its final position
  const toggleAtOnce = (el, idx) => {
    const panel = el.querySelector('.t-acc-panel');
    panel.style.transition = 'none';
    flushSync(() => toggle(idx));
    void panel.offsetHeight;
    panel.style.transition = '';
  };

  const jump = (entry) => {
    const el = document.getElementById(entry.id);
    if (!el) return;
    if (entry.open === false) toggleAtOnce(el, entry.sectionIdx);
    jumped.current = { id: entry.id, until: performance.now() + JUMP_MS };
    // No explicit behavior: the CSS decides (smooth, or instant under reduced motion)
    el.scrollIntoView({ block: 'start' });
  };

  // In the side menu, pressing the row that is being read folds it again
  const jumpOrFold = (entry) => {
    const el = document.getElementById(entry.id);
    const arriving = jumped.current.id === entry.id && performance.now() < jumped.current.until;
    if (!el || !entry.open || !(arriving || activeId === entry.id)) {
      jump(entry);
      return;
    }
    jumped.current.id = null;
    if (el.getBoundingClientRect().top >= 0) {
      toggle(entry.sectionIdx);
      return;
    }
    // read from its middle: its heading has to come back into view
    toggleAtOnce(el, entry.sectionIdx);
    el.scrollIntoView({ block: 'start', behavior: 'instant' });
  };

  const toTop = () => window.scrollTo({ top: 0 });

  const toc = <CaseToc entries={entries} activeId={activeId} onJump={jumpOrFold} onTop={toTop} />;

  return (
    <>
      {!narrow && tocSlot && createPortal(toc, tocSlot)}
      {narrow && <CaseTocSheet entries={entries} activeId={activeId} onJump={jump} onTop={toTop} />}

      <article className={`cx-main${enter}`} id="case-study-view">
        {backLabel && (
          <button type="button" className="pj-back" onClick={onBack}>
            <i className="fas fa-arrow-left" aria-hidden="true"></i>
            {backLabel}
          </button>
        )}
        <CaseHero project={project} />

        {project.authorship && <AuthorshipProof proof={project.authorship} />}

        <ProjectStory story={project.story} projectId={project.id} />

        <CaseDeepDive project={project} open={open} onToggle={toggle} onSetAll={setAll} />

        {/* Previous / next */}
        <nav className="pj-pager" aria-label={t('다른 프로젝트', 'Other projects')}>
          {prevProject ? (
            <button type="button" className="pj-pager-btn" style={{ '--c': projectColor(prevProject.id) }} onClick={() => onOpenProject(prevProject.id)}>
              <span className="pj-pager-dir">{t('이전 프로젝트', 'Previous project')}</span>
              <strong className="pj-pager-title">{tabTitle(prevProject)}</strong>
            </button>
          ) : (
            <span />
          )}
          {nextProject ? (
            <button type="button" className="pj-pager-btn is-next" style={{ '--c': projectColor(nextProject.id) }} onClick={() => onOpenProject(nextProject.id)}>
              <span className="pj-pager-dir">{t('다음 프로젝트', 'Next project')}</span>
              <strong className="pj-pager-title">{tabTitle(nextProject)}</strong>
            </button>
          ) : (
            <button type="button" className="pj-pager-btn is-next" onClick={onNavigateToOverview}>
              <span className="pj-pager-dir">{t('모두 보셨습니다', 'That was all')}</span>
              <strong className="pj-pager-title">{t('프로젝트 목록', 'Project list')}</strong>
            </button>
          )}
        </nav>
      </article>
    </>
  );
}

/** Where the reader came from, as the way back is labelled. */
const BACK_TO = {
  home: ['분석실로 돌아가기', 'Back to the room'],
  overview: ['개러지로 돌아가기', 'Back to the garage'],
  list: ['목록으로 돌아가기', 'Back to the list']
};

export default function ProjectsPage({ selectedProjectId, onSelectProject, openedFrom, onBack, onNavigateToOverview }) {
  const { t, lang } = useLanguage();
  const menuRef = useRef(null);
  const narrow = useMedia(NARROW);
  // The contents of the open project are drawn by CaseStudy, inside this menu
  const [tocSlot, setTocSlot] = useState(null);
  // The project whose contents were folded by pressing its name again; another project starts open
  const [foldedId, setFoldedId] = useState(null);

  // Active project (old ids stay valid through `aliases`)
  const currentProject =
    ORDERED_CASE_STUDIES.find((p) => p.id === selectedProjectId) ||
    ORDERED_CASE_STUDIES.find((p) => p.aliases && p.aliases.includes(selectedProjectId)) ||
    ORDERED_CASE_STUDIES[0];

  const currentIndex = ORDERED_CASE_STUDIES.findIndex((p) => p.id === currentProject.id);
  const prevProject = currentIndex > 0 ? ORDERED_CASE_STUDIES[currentIndex - 1] : null;
  const nextProject = currentIndex < ORDERED_CASE_STUDIES.length - 1 ? ORDERED_CASE_STUDIES[currentIndex + 1] : null;

  useKeepInView(menuRef, '.ix-btn[aria-current]', currentProject.id);

  const pick = (ko, en) => (lang === 'en' ? en || ko : ko);
  const tabTitle = (p) => pick(p.tabLabelKo || p.titleKo, p.tabLabelEn || p.titleEn);

  const openProject = (id) => {
    setFoldedId(null);
    onSelectProject(id);
    // The next project is already rendered: jump to its top rather than scroll through it
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <div className="ui-wrap ov pj-page" style={{ '--c': projectColor(currentProject.id) }}>
      <div className="ov-rail">
        <nav className="ix" ref={menuRef} aria-label={t('프로젝트 목록', 'Projects')}>
          <ul className="ix-cases">
            {ORDERED_CASE_STUDIES.map((proj) => {
              const isActive = proj.id === currentProject.id;
              const isOpen = isActive && foldedId !== proj.id;
              const press = () => {
                if (!isActive) openProject(proj.id);
                else if (!narrow) setFoldedId(isOpen ? proj.id : null);
              };
              return (
                <li key={proj.id} className="t-acc" data-open={isOpen} style={{ '--c': projectColor(proj.id) }}>
                  <button
                    type="button"
                    className="ix-btn"
                    aria-current={isActive ? 'page' : undefined}
                    aria-expanded={isActive && !narrow ? isOpen : undefined}
                    aria-controls={isActive && !narrow ? 'case-toc' : undefined}
                    onClick={press}
                  >
                    <span className="ui-dot" aria-hidden="true"></span>
                    {tabTitle(proj)}
                    {isActive && (
                      <span className="t-acc-chevron" aria-hidden="true">
                        <svg viewBox="0 0 16 16">
                          <path d="M4 6.25l4 3.5 4-3.5" />
                        </svg>
                      </span>
                    )}
                  </button>
                  {isActive && (
                    <AccPanel open={isOpen} id="case-toc">
                      <div className="ix-toc" ref={setTocSlot}></div>
                    </AccPanel>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <CaseStudy
        key={currentProject.id}
        project={currentProject}
        prevProject={prevProject}
        nextProject={nextProject}
        onOpenProject={openProject}
        onNavigateToOverview={onNavigateToOverview}
        onBack={onBack}
        backLabel={BACK_TO[openedFrom] && t(...BACK_TO[openedFrom])}
        tabTitle={tabTitle}
        tocSlot={tocSlot}
      />
    </div>
  );
}
