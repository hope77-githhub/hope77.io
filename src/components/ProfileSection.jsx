import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE, PROFILE_STATS } from '../data/profileData';
import portrait from '../assets/images/profile/jahoon-jang-portrait.jpeg';

export default function ProfileSection({ onNavigateToProjects, onNavigateToHistory }) {
  const { t, lang } = useLanguage();

  return (
    <section className="ui-section" id="profile" aria-labelledby="profile-name">
      <div className="ui-card ui-profile-card">
        <div className="ui-profile-photo">
          <img
            src={portrait}
            alt={t('장자훈 프로필 사진', 'Profile photo of Jahoon Jang')}
            width="720"
            height="900"
            fetchpriority="high"
          />
          <span className="ui-profile-photo-tag">
            <i className="fab fa-github"></i>
            <span>{PROFILE.handle}</span>
          </span>
        </div>

        <div className="ui-profile-body">
          <div>
            <span className="ui-chip ui-chip--blue">
              <i className="fas fa-wand-magic-sparkles"></i>
              <span>{t(PROFILE.roleKo, PROFILE.roleEn)}</span>
            </span>
          </div>

          <h1 className="ui-profile-name" id="profile-name">
            <span>{lang === 'en' ? PROFILE.nameEn : PROFILE.nameKo}</span>
            <span className="ui-profile-name-en">{lang === 'en' ? PROFILE.nameKo : PROFILE.nameEn}</span>
          </h1>

          <div className="ui-profile-now">
            <span className="ui-tile ui-tile--blue ui-tile--sm">
              <i className="fas fa-briefcase"></i>
            </span>
            <div className="ui-profile-now-text">
              <span className="ui-profile-now-label">
                {t('지금 하는 일', 'Currently')} · {PROFILE.currentSince} {t('현재', 'present')}
              </span>
              <span className="ui-profile-now-value">{t(PROFILE.currentKo, PROFILE.currentEn)}</span>
            </div>
          </div>

          <p className="ui-profile-intro">{t(PROFILE.introKo, PROFILE.introEn)}</p>

          <div className="ui-profile-actions">
            <button type="button" className="ui-btn ui-btn--primary" onClick={() => onNavigateToProjects()}>
              <span>{t('프로젝트 보기', 'See Projects')}</span>
              <i className="fas fa-arrow-right"></i>
            </button>
            <button type="button" className="ui-btn ui-btn--gray" onClick={onNavigateToHistory}>
              <span>{t('경력 · 연구 이력', 'Career & Research')}</span>
            </button>
          </div>

          <div className="ui-profile-links">
            <a className="ui-text-link" href={`mailto:${PROFILE.email}`}>
              <i className="fas fa-envelope"></i>
              <span>{PROFILE.email}</span>
            </a>
            <a className="ui-text-link" href={PROFILE.github} target="_blank" rel="noopener noreferrer">
              <i className="fab fa-github"></i>
              <span>{PROFILE.githubLabel}</span>
            </a>
          </div>
        </div>
      </div>

      <div className="ui-stat-row">
        {PROFILE_STATS.map((stat) => (
          <div className="ui-stat" key={stat.labelKo}>
            <span className="ui-stat-value">
              {stat.value}
              {lang !== 'en' && stat.unitKo && <small>{stat.unitKo}</small>}
            </span>
            <span className="ui-stat-label">{t(stat.labelKo, stat.labelEn)}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
