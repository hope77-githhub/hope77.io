import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { HISTORY_DATA } from '../data/historyData';
import SectionHead from './SectionHead';
import Seg from './ui/Seg';
import AccPanel from './ui/AccPanel';

const rankOfAward = (award) => {
  const text = award.rankKo || award.ko || '';
  if (text.includes('준우승')) return 'silver';
  if (text.includes('우승')) return 'gold';
  return 'other';
};

function AwardsList({ item }) {
  const { t, lang } = useLanguage();
  const [open, setOpen] = useState(false);
  const wins = item.awards.filter((a) => rankOfAward(a) === 'gold').length;
  const seconds = item.awards.filter((a) => rankOfAward(a) === 'silver').length;
  const others = item.awards.filter((a) => rankOfAward(a) === 'other');
  const bodyId = `awards-${item.id}`;
  const summary = [
    t(`우승 ${wins}회`, `${wins} wins`),
    t(`준우승 ${seconds}회`, `${seconds} runner-ups`),
    ...others.map((a) => (lang === 'en' ? a.rankEn : a.rankKo)),
    item.totalPrizeKo && t('누적 상금 1,000만 원', 'KRW 10M total prize money')
  ].filter(Boolean);

  return (
    <div className="aw t-acc" data-open={open}>
      <button
        type="button"
        className="aw-head"
        aria-expanded={open}
        aria-controls={bodyId}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="aw-head-text">
          <strong>{t(`대회 성적 ${item.awards.length}건`, `${item.awards.length} tournament results`)}</strong>
          <span>{summary.join(', ')}</span>
        </span>
        <span className="t-acc-chevron" aria-hidden="true">
          <svg viewBox="0 0 16 16">
            <path d="M4 6.25l4 3.5 4-3.5" />
          </svg>
        </span>
      </button>

      <AccPanel open={open} id={bodyId} className="aw-list">
        {item.awards.map((award, idx) => (
          <div className="aw-row" key={idx}>
            <time>{award.date}</time>
            <div>
              {lang === 'en' ? award.en : award.ko}
              <small>
                {award.team}, {award.issuer}
              </small>
            </div>
            <div className={`aw-rank${rankOfAward(award) === 'gold' ? ' is-gold' : ''}`}>
              {lang === 'en' ? award.rankEn : award.rankKo}
              {award.prizeKo && <small>{(lang === 'en' ? award.prizeEn : award.prizeKo).replace(/^Price:\s*/, '')}</small>}
            </div>
          </div>
        ))}
      </AccPanel>
    </div>
  );
}

function OutLink({ href, children }) {
  return (
    <a className="ui-link-pill" href={href} target="_blank" rel="noopener noreferrer">
      <span>{children}</span>
      <i className="fas fa-arrow-up-right-from-square" aria-hidden="true"></i>
    </a>
  );
}

export default function HistorySection({ onNavigateToProject }) {
  const { t, lang } = useLanguage();
  const [activeTab, setActiveTab] = useState('career');
  const items = activeTab === 'career' ? HISTORY_DATA.career : HISTORY_DATA.research;

  const tabs = [
    { key: 'career', labelKo: '경력', labelEn: 'Career', count: HISTORY_DATA.career.length },
    { key: 'research', labelKo: '연구', labelEn: 'Research', count: HISTORY_DATA.research.length }
  ];

  return (
    <section className="ui-section" id="history">
      <SectionHead
        title={t('일하고 연구해 온 길', 'Where I Have Worked and Researched')}
        sub={t(
          '현장의 수작업 병목을 도구로 해결한 경력과, 논문으로 검증한 연구 이력입니다.',
          'Work where I turned manual bottlenecks into tools, and research verified by publication.'
        )}
      />

      <Seg active={activeTab} role="tablist" aria-label={t('이력 종류', 'History type')}>
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.key}
            className={`ui-seg-btn ${activeTab === tab.key ? 'is-active' : ''}`}
            onClick={() => setActiveTab(tab.key)}
          >
            <span>{lang === 'en' ? tab.labelEn : tab.labelKo}</span>
            <span className="ui-seg-count">{tab.count}</span>
          </button>
        ))}
      </Seg>

      <div className="hs-list" role="tabpanel">
        {items.map((item) => {
          const org = lang === 'en' ? item.orgEn : item.orgKo;
          const role = lang === 'en' ? item.roleEn : item.roleKo;
          const duties = lang === 'en' ? item.dutiesEn : item.dutiesKo;
          const note = lang === 'en' ? item.noteEn : item.noteKo;
          const hasLinks = item.repoUrl || item.paperUrl || (item.wikiLinks && item.wikiLinks.length > 0);

          return (
            <article className={`hs-item${item.isCurrent ? ' is-now' : ''}`} key={item.id}>
              <p className="hs-period">{item.period}</p>
              <div className="hs-body">
                <header>
                  <h3 className="hs-org">{org}</h3>
                  {role && <p className="hs-role">{role}</p>}
                </header>

                {note && <p className="hs-note">{note}</p>}

                {duties && duties.length > 0 && (
                  <ul className="ui-list">
                    {duties.map((duty, idx) => (
                      <li key={idx}>{duty}</li>
                    ))}
                  </ul>
                )}

                {item.awards && item.awards.length > 0 && <AwardsList item={item} />}

                {(hasLinks || item.relatedProjectId) && (
                  <footer className="hs-foot">
                    {item.relatedProjectId && (
                      <button
                        type="button"
                        className="ui-btn ui-btn--gray ui-btn--sm"
                        onClick={() => onNavigateToProject && onNavigateToProject(item.relatedProjectId)}
                      >
                        {t('관련 프로젝트 보기', 'See the related project')}
                      </button>
                    )}
                    {item.paperUrl && <OutLink href={item.paperUrl}>arXiv</OutLink>}
                    {item.repoUrl && <OutLink href={item.repoUrl}>GitHub</OutLink>}
                    {item.wikiLinks &&
                      item.wikiLinks.map((link) => (
                        <OutLink key={link.url} href={link.url}>
                          {lang === 'en' ? link.labelEn : link.labelKo}
                        </OutLink>
                      ))}
                  </footer>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
