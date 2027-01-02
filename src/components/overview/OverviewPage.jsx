import React, { useEffect, useLayoutEffect, useRef } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { HISTORY_DATA } from '../../data/historyData';
import usePageEnter from '../usePageEnter';
import ProfileHead from './ProfileHead';
import ProjectRows from './ProjectRows';
import HistoryRows from './HistoryRows';
import CertRows from './CertRows';

const CAREER = 'ls-career';
/** The career is what is read once it has come up so far, as a share of the window. */
const READ = 0.45;

/** One part of the page: its name at the left, its rows at the right, all of them along the same two edges. */
function Part({ id, title, children }) {
  return (
    <section className="ls-part" aria-labelledby={id}>
      <h2 className="ls-title" id={id}>
        {title}
      </h2>
      <div className="ls-rows">{children}</div>
    </section>
  );
}

/**
 * The list: everything on one page for a reader in a hurry. Who he is, every project as one row, then the
 * career, the research and the certifications. `openId` is the project the reader has just come back from. `asked` changes when
 * a part of the page is asked for by its name (`asked.part`), and `onRead` hears which one is being read.
 */
export default function OverviewPage({ openId, onOpenProject, asked, onRead }) {
  const { t } = useLanguage();
  const enter = usePageEnter();
  const came = useRef(null);
  useLayoutEffect(() => {
    const first = !came.current;
    if (came.current === asked) return;
    came.current = asked;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior = first || still ? 'instant' : 'smooth';
    if (asked.part === 'career') document.getElementById(CAREER).closest('section').scrollIntoView({ block: 'start', behavior });
    else if (!first) window.scrollTo({ top: 0, behavior });
  }, [asked]);
  useEffect(() => {
    const look = () => onRead(document.getElementById(CAREER).getBoundingClientRect().top < window.innerHeight * READ ? 'career' : 'list');
    look();
    window.addEventListener('scroll', look, { passive: true });
    window.addEventListener('resize', look);
    return () => {
      window.removeEventListener('scroll', look);
      window.removeEventListener('resize', look);
    };
  }, [onRead]);
  return (
    <div className={`ui-wrap ls${enter}`}>
      <ProfileHead />
      <Part id="ls-projects" title={t('프로젝트', 'Projects')}>
        <ProjectRows openId={openId} onOpenProject={onOpenProject} />
      </Part>
      <Part id={CAREER} title={t('경력', 'Career')}>
        <HistoryRows items={HISTORY_DATA.career} onOpenProject={onOpenProject} />
      </Part>
      <Part id="ls-research" title={t('연구', 'Research')}>
        <HistoryRows items={HISTORY_DATA.research} onOpenProject={onOpenProject} />
      </Part>
      <Part id="ls-certs" title={t('자격증', 'Certifications')}>
        <CertRows />
      </Part>
    </div>
  );
}
