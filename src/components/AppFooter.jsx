import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE } from '../data/profileData';
import avatar from '../assets/images/profile/jahoon-jang-avatar.jpeg';

export default function AppFooter() {
  const { t } = useLanguage();

  return (
    <footer className="ui-footer" id="contact">
      <div className="ui-wrap ui-footer-inner">
        <div className="ui-footer-id">
          <img className="ui-footer-avatar" src={avatar} alt="" width="40" height="40" loading="lazy" />
          <div>
            <span className="ui-footer-name">{t('장자훈 (Jahoon Jang)', 'Jahoon Jang (장자훈)')}</span>
            <span className="ui-footer-copy">&copy; 2026 {t('장자훈', 'Jahoon Jang')} (HOPE77). All rights reserved.</span>
          </div>
        </div>
        <div className="ui-link-row">
          <a className="ui-link-pill" href={`mailto:${PROFILE.email}`}>
            <i className="fas fa-envelope"></i>
            <span>{PROFILE.email}</span>
          </a>
          <a className="ui-link-pill" href={PROFILE.github} target="_blank" rel="noopener noreferrer">
            <i className="fab fa-github"></i>
            <span>GitHub</span>
            <i className="fas fa-arrow-up-right-from-square"></i>
          </a>
        </div>
      </div>
    </footer>
  );
}
