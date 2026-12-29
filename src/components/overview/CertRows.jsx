import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { CERTIFICATIONS } from '../../data/profileData';

/** The certifications, newest first. */
export default function CertRows() {
  const { t } = useLanguage();
  return CERTIFICATIONS.map((cert) => (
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
  ));
}
