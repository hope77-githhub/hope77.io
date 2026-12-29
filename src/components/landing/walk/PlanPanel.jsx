import React, { useEffect } from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { CERTIFICATIONS, PROFILE } from '../../../data/profileData';
import { HISTORY_DATA } from '../../../data/historyData';
import { Trend } from './Tally';
import portrait from '../../../assets/images/profile/jahoon-jang-portrait.jpeg';

const TITLES = { living: ['경력', 'Career'], kitchen: ['자격증', 'Certificates'], bath: ['소개', 'About'], tally: ['누적 추이', 'Over time'] };

const Row = ({ name, line, when }) => (
  <li>
    <b>{name}</b>
    {line && <span>{line}</span>}
    <time>{when}</time>
  </li>
);

/** What a shared room of the flat holds, beside the plan: the career in the living room, the certificates in the kitchen, and who he is in the bathroom's mirror. And how the visits and likes add up. */
export default function PlanPanel({ room, onClose, onOpenList }) {
  const { t } = useLanguage();
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      e.preventDefault();
      onClose();
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onClose]);
  return (
    <section className="ld-panel" aria-labelledby="ld-panel-title">
      <header>
        <h2 className="ld-title" id="ld-panel-title">
          {t(...TITLES[room])}
        </h2>
        <button type="button" className="ld-shut" onClick={onClose} aria-label={t('닫기', 'Close')}>
          <i className="fas fa-xmark" aria-hidden="true"></i>
        </button>
      </header>
      {room === 'living' && (
        <ul>
          {HISTORY_DATA.career.map((c) => (
            <Row key={c.id} name={t(c.orgKo, c.orgEn)} line={c.roleKo && t(c.roleKo, c.roleEn)} when={t(c.period, c.periodEn)} />
          ))}
        </ul>
      )}
      {room === 'kitchen' && (
        <ul>
          {CERTIFICATIONS.map((c) => (
            <Row key={c.nameEn} name={t(c.nameKo, c.nameEn)} line={t(c.issuerKo, c.issuerEn)} when={c.date} />
          ))}
        </ul>
      )}
      {room === 'bath' && (
        <div className="ld-mirror">
          <img src={portrait} alt={t('장자훈 프로필 사진', 'Profile photo of Jahoon Jang')} width="720" height="900" />
          <p>
            <b>{t(PROFILE.nameKo, PROFILE.nameEn)}</b>
            <span>{t(PROFILE.roleKo, PROFILE.roleEn)}</span>
            <a className="ld-link" href={PROFILE.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </p>
        </div>
      )}
      {room === 'tally' && <Trend />}
      {room === 'living' && (
        <button type="button" className="ld-link" onClick={onOpenList}>
          {t('전체 보기', 'See all of it')}
        </button>
      )}
    </section>
  );
}
