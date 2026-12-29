import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { PROFILE } from '../../data/profileData';
import CopyEmail from '../ui/CopyEmail';
import portrait from '../../assets/images/profile/jahoon-jang-portrait.jpeg';

/** Who he is: the name, what he does and where, and how to reach him. `as` is the name's heading level. */
export default function ProfileHead({ as: Name = 'h1' }) {
  const { t } = useLanguage();
  return (
    <header className="ls-head">
      <div>
        <Name className="ls-who">{t(PROFILE.nameKo, PROFILE.nameEn)}</Name>
        <p className="ls-lead">{t(PROFILE.introKo, PROFILE.introEn)}</p>
        <p className="ls-line">
          {t(PROFILE.currentKo, PROFILE.currentEn)}, {PROFILE.currentSince} {t('현재', 'present')}
        </p>
        <div className="ls-links">
          <CopyEmail email={PROFILE.email} />
          <a className="ui-text-link" href={PROFILE.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </div>
      </div>
      <img src={portrait} alt={t('장자훈 프로필 사진', 'Profile photo of Jahoon Jang')} width="720" height="900" fetchpriority="high" />
    </header>
  );
}
