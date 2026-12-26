import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import AccPanel from '../ui/AccPanel';

const rankOfAward = (award) => {
  const text = award.rankKo || award.ko || '';
  if (text.includes('준우승')) return 'silver';
  if (text.includes('우승')) return 'gold';
  return 'other';
};

function AwardsList({ item }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const wins = item.awards.filter((a) => rankOfAward(a) === 'gold').length;
  const seconds = item.awards.filter((a) => rankOfAward(a) === 'silver').length;
  const others = item.awards.filter((a) => rankOfAward(a) === 'other');
  const bodyId = `awards-${item.id}`;
  const summary = [
    t(`우승 ${wins}회`, `${wins} wins`),
    t(`준우승 ${seconds}회`, `${seconds} runner-ups`),
    ...others.map((a) => t(a.rankKo, a.rankEn)),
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
              {t(award.ko, award.en)}
              <small>
                {award.team}, {award.issuer}
              </small>
            </div>
            <div className={`aw-rank${rankOfAward(award) === 'gold' ? ' is-gold' : ''}`}>
              {t(award.rankKo, award.rankEn)}
              {award.prizeKo && <small>{t(award.prizeKo, award.prizeEn).replace(/^Price:\s*/, '')}</small>}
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
    </a>
  );
}

/** The places he has worked or done research at, newest first. */
export default function HistoryRows({ items, onOpenProject }) {
  const { t } = useLanguage();
  return items.map((item) => {
    const duties = t(item.dutiesKo, item.dutiesEn);
    const links = [
      item.paperUrl && { url: item.paperUrl, label: 'arXiv' },
      item.repoUrl && { url: item.repoUrl, label: 'GitHub' },
      ...(item.wikiLinks || []).map((link) => ({ url: link.url, label: t(link.labelKo, link.labelEn) }))
    ].filter(Boolean);
    return (
      <article className="ls-row" key={item.id}>
        <header className="ls-row-head">
          <h3 className="ls-name">{t(item.orgKo, item.orgEn)}</h3>
          <p className="ls-when">{t(item.period, item.periodEn)}</p>
        </header>
        {item.roleKo && <p className="ls-line">{t(item.roleKo, item.roleEn)}</p>}
        {item.noteKo && <p className="ls-line">{t(item.noteKo, item.noteEn)}</p>}
        {duties?.length > 0 && (
          <ul className="ui-list">
            {duties.map((duty) => (
              <li key={duty}>{duty}</li>
            ))}
          </ul>
        )}
        {item.awards?.length > 0 && <AwardsList item={item} />}
        {(links.length > 0 || item.relatedProjectId) && (
          <footer className="ls-links">
            {item.relatedProjectId && (
              <button type="button" className="ui-text-btn" onClick={() => onOpenProject(item.relatedProjectId)}>
                {t('관련 프로젝트 보기', 'See the related project')}
              </button>
            )}
            {links.map((link) => (
              <OutLink key={link.url} href={link.url}>
                {link.label}
              </OutLink>
            ))}
          </footer>
        )}
      </article>
    );
  });
}
