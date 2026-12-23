import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE, PROFILE_STATS } from '../data/profileData';
import CopyEmail from './ui/CopyEmail';
import portrait from '../assets/images/profile/jahoon-jang-portrait.jpeg';

export default function ProfileSection({ onNavigateToProjects, onNavigateToHistory }) {
  const { t, lang } = useLanguage();

  return (
    <section className="ui-section" id="profile" aria-labelledby="profile-name">
      <div className="pf-head">
        <div className="pf-who">
          <h1 className="pf-name" id="profile-name">
            <span>{lang === 'en' ? PROFILE.nameEn : PROFILE.nameKo}</span>
            <small>{lang === 'en' ? PROFILE.nameKo : PROFILE.nameEn}</small>
          </h1>
          <p className="pf-role">
            <strong>{t(PROFILE.roleKo, PROFILE.roleEn)}</strong>
            <span>
              {t(PROFILE.currentKo, PROFILE.currentEn)}, {PROFILE.currentSince} {t('현재', 'present')}
            </span>
          </p>
        </div>

        <img
          className="pf-photo"
          src={portrait}
          alt={t('장자훈 프로필 사진', 'Profile photo of Jahoon Jang')}
          width="720"
          height="900"
          fetchpriority="high"
        />

        <div className="pf-more">
          <p className="pf-intro">{t(PROFILE.introKo, PROFILE.introEn)}</p>

          <div className="pf-actions">
            <button type="button" className="ui-btn ui-btn--primary" onClick={() => onNavigateToProjects()}>
              {t('프로젝트 보기', 'See projects')}
            </button>
            <button type="button" className="ui-btn ui-btn--gray" onClick={onNavigateToHistory}>
              {t('경력과 연구 보기', 'See career and research')}
            </button>
          </div>

          <div className="pf-links">
            <CopyEmail email={PROFILE.email} />
            <a className="ui-text-link" href={PROFILE.github} target="_blank" rel="noopener noreferrer">
              <i className="fab fa-github" aria-hidden="true"></i>
              <span>{PROFILE.githubLabel}</span>
            </a>
          </div>
        </div>
      </div>

      <dl className="pf-facts">
        {PROFILE_STATS.map((stat) => (
          <div key={stat.labelKo}>
            <dt>{t(stat.labelKo, stat.labelEn)}</dt>
            <dd>
              {stat.value}
              {lang !== 'en' && stat.unitKo}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
