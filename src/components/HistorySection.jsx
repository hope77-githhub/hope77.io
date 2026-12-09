import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { HISTORY_DATA } from '../data/historyData';
import SectionHead from './SectionHead';

const rankOfAward = (award) => {
  const text = award.rankKo || award.ko || '';
  if (text.includes('준우승')) return 'silver';
  if (text.includes('우승')) return 'gold';
  return 'blue';
};

const AWARD_ICON = {
  gold: 'fas fa-trophy',
  silver: 'fas fa-medal',
  blue: 'fas fa-shield-halved'
};

const AWARD_TONE = {
  gold: 'gold',
  silver: 'gray',
  blue: 'blue'
};

function AwardsList({ item }) {
  const { t, lang } = useLanguage();
  const [open, setOpen] = useState(false);
  const wins = item.awards.filter((a) => rankOfAward(a) === 'gold').length;
  const seconds = item.awards.filter((a) => rankOfAward(a) === 'silver').length;
  const others = item.awards.filter((a) => rankOfAward(a) === 'blue');
  const bodyId = `awards-${item.id}`;

  return (
    <div className="ui-collapse">
      <button
        type="button"
        className="ui-collapse-btn"
        aria-expanded={open}
        aria-controls={bodyId}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="ui-tile ui-tile--gold ui-tile--sm">
          <i className="fas fa-trophy"></i>
        </span>
        <span className="ui-collapse-text">
          <span className="ui-collapse-title">
            {t(`대회 성적 ${item.awards.length}건`, `${item.awards.length} tournament results`)}
          </span>
          <span className="ui-collapse-sub">
            {t(`우승 ${wins} · 준우승 ${seconds}`, `${wins} wins · ${seconds} runner-ups`)}
            {others.map((a) => ` · ${lang === 'en' ? a.rankEn : a.rankKo}`).join('')}
            {item.totalPrizeKo && ` · ${t('누적 상금 1,000만 원', 'KRW 10M total prize money')}`}
          </span>
        </span>
        <span className={`ui-collapse-chevron ${open ? 'is-open' : ''}`} aria-hidden="true">
          <i className="fas fa-chevron-down"></i>
        </span>
      </button>

      {open && (
        <div className="ui-collapse-body" id={bodyId}>
          {item.awards.map((award, idx) => {
            const rank = rankOfAward(award);
            return (
              <div className="ui-award-row" key={idx}>
                <span className={`ui-tile ui-tile--sm ui-tile--${AWARD_TONE[rank]}`}>
                  <i className={AWARD_ICON[rank]}></i>
                </span>
                <div className="ui-award-main">
                  <span className="ui-award-title">{lang === 'en' ? award.en : award.ko}</span>
                  <span className="ui-award-sub">
                    {award.date} · {award.team} · {award.issuer}
                  </span>
                </div>
                <div className="ui-award-side">
                  <span className={`ui-chip ${rank === 'gold' ? 'ui-chip--gold' : rank === 'silver' ? '' : 'ui-chip--blue'}`}>
                    {lang === 'en' ? award.rankEn : award.rankKo}
                  </span>
                  {award.prizeKo && (
                    <span className="ui-award-prize">
                      {(lang === 'en' ? award.prizeEn : award.prizeKo).replace(/^Price:\s*/, '')}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function HistorySection({ onNavigateToProject }) {
  const { t, lang } = useLanguage();
  const [activeTab, setActiveTab] = useState('career');
  const items = activeTab === 'career' ? HISTORY_DATA.career : HISTORY_DATA.research;

  const tabs = [
    { key: 'career', icon: 'fas fa-briefcase', labelKo: '경력', labelEn: 'Career', count: HISTORY_DATA.career.length },
    { key: 'research', icon: 'fas fa-flask', labelKo: '연구', labelEn: 'Research', count: HISTORY_DATA.research.length }
  ];

  return (
    <section className="ui-section" id="history">
      <SectionHead
        eyebrow={t('경력 · 연구', 'Career & Research')}
        title={t('일하고 연구해 온 길', 'Where I Have Worked and Researched')}
        sub={t(
          '현장의 수작업 병목을 도구로 해결한 경력과, 논문으로 검증한 연구 이력입니다.',
          'Work where I turned manual bottlenecks into tools, and research verified by publication.'
        )}
      />

      <div className="ui-seg" role="tablist" aria-label={t('이력 종류', 'History type')}>
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.key}
            className={`ui-seg-btn ${activeTab === tab.key ? 'is-active' : ''}`}
            onClick={() => setActiveTab(tab.key)}
          >
            <i className={tab.icon}></i>
            <span>{lang === 'en' ? tab.labelEn : tab.labelKo}</span>
            <span className="ui-seg-count">{tab.count}</span>
          </button>
        ))}
      </div>

      <div className="ui-history-list" role="tabpanel">
        {items.map((item) => {
          const org = lang === 'en' ? item.orgEn : item.orgKo;
          const role = lang === 'en' ? item.roleEn : item.roleKo;
          const duties = lang === 'en' ? item.dutiesEn : item.dutiesKo;
          const note = lang === 'en' ? item.noteEn : item.noteKo;
          const hasLinks = item.repoUrl || item.paperUrl || (item.wikiLinks && item.wikiLinks.length > 0);

          return (
            <article className="ui-card ui-history-card" key={item.id}>
              <header className="ui-history-head">
                <span className={`ui-tile ${item.isCurrent ? 'ui-tile--blue' : activeTab === 'research' ? 'ui-tile--violet' : ''}`}>
                  <i className={item.icon || (activeTab === 'research' ? 'fas fa-flask' : 'fas fa-building')}></i>
                </span>
                <div className="ui-history-title">
                  <h3 className="ui-history-org">{org}</h3>
                  {role && <span className="ui-history-role">{role}</span>}
                </div>
                <span className={`ui-chip ui-history-period ${item.isCurrent ? 'ui-chip--blue ui-chip--dot' : ''}`}>
                  {item.period}
                </span>
              </header>

              {note && <p className="ui-history-note">{note}</p>}

              {duties && duties.length > 0 && (
                <ul className="ui-check-list">
                  {duties.map((duty, idx) => (
                    <li key={idx}>
                      <i className="fas fa-check" aria-hidden="true"></i>
                      <span>{duty}</span>
                    </li>
                  ))}
                </ul>
              )}

              {item.awards && item.awards.length > 0 && <AwardsList item={item} />}

              {(hasLinks || item.relatedProjectId) && (
                <footer className="ui-history-foot">
                  <div className="ui-link-row">
                    {item.paperUrl && (
                      <a className="ui-link-pill" href={item.paperUrl} target="_blank" rel="noopener noreferrer">
                        <i className="fas fa-file-lines"></i>
                        <span>arXiv</span>
                        <i className="fas fa-arrow-up-right-from-square"></i>
                      </a>
                    )}
                    {item.repoUrl && (
                      <a className="ui-link-pill" href={item.repoUrl} target="_blank" rel="noopener noreferrer">
                        <i className="fab fa-github"></i>
                        <span>GitHub</span>
                        <i className="fas fa-arrow-up-right-from-square"></i>
                      </a>
                    )}
                    {item.wikiLinks &&
                      item.wikiLinks.map((link) => (
                        <a className="ui-link-pill" key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">
                          <i className={link.isProfile ? 'fas fa-user' : 'fas fa-globe'}></i>
                          <span>{lang === 'en' ? link.labelEn : link.labelKo}</span>
                          <i className="fas fa-arrow-up-right-from-square"></i>
                        </a>
                      ))}
                  </div>

                  {item.relatedProjectId && (
                    <button
                      type="button"
                      className="ui-btn ui-btn--soft ui-btn--sm"
                      onClick={() => onNavigateToProject && onNavigateToProject(item.relatedProjectId)}
                    >
                      <span>{t('관련 프로젝트', 'Related project')}</span>
                      <i className="fas fa-arrow-right"></i>
                    </button>
                  )}
                </footer>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
