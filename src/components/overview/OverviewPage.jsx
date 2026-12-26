import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { HISTORY_DATA } from '../../data/historyData';
import { CERTIFICATIONS } from '../../data/profileData';
import usePageEnter from '../usePageEnter';
import ProfileHead from './ProfileHead';
import ProjectRows from './ProjectRows';
import HistoryRows from './HistoryRows';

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
 * career, the research and the certifications. `openId` is the project the reader has just come back from.
 */
export default function OverviewPage({ openId, onOpenProject }) {
  const { t } = useLanguage();
  const enter = usePageEnter();
  return (
    <div className={`ui-wrap ls${enter}`}>
      <ProfileHead />
      <Part id="ls-projects" title={t('프로젝트', 'Projects')}>
        <ProjectRows openId={openId} onOpenProject={onOpenProject} />
      </Part>
      <Part id="ls-career" title={t('경력', 'Career')}>
        <HistoryRows items={HISTORY_DATA.career} onOpenProject={onOpenProject} />
      </Part>
      <Part id="ls-research" title={t('연구', 'Research')}>
        <HistoryRows items={HISTORY_DATA.research} onOpenProject={onOpenProject} />
      </Part>
      <Part id="ls-certs" title={t('자격증', 'Certifications')}>
        {CERTIFICATIONS.map((cert) => (
          <article className="ls-row" key={cert.nameEn}>
            <header className="ls-row-head">
              <h3 className="ls-name">{t(cert.nameKo, cert.nameEn)}</h3>
              <time className="ls-when" dateTime={cert.date.replace('.', '-')}>
                {cert.date}
              </time>
            </header>
            <p className="ls-line">
              {cert.subKo && `${t(cert.subKo, cert.subEn)}, `}
              {t(cert.issuerKo, cert.issuerEn)}, {t(cert.categoryKo, cert.categoryEn)}
            </p>
          </article>
        ))}
      </Part>
    </div>
  );
}
