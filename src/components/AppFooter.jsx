import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE } from '../data/profileData';

export default function AppFooter() {
  const { t } = useLanguage();

  return (
    <footer className="ui-footer">
      <div className="ui-wrap ui-footer-inner">
        <p>&copy; {new Date().getFullYear()} {t('장자훈', 'Jahoon Jang')} (HOPE77)</p>
        <a className="ui-text-link" href={`mailto:${PROFILE.email}`}>
          {PROFILE.email}
        </a>
        <a className="ui-text-link" href={PROFILE.github} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
      </div>
    </footer>
  );
}
