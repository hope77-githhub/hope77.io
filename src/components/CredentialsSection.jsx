import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CERTIFICATIONS, PRINCIPLES } from '../data/profileData';
import SectionHead from './SectionHead';

export function CertificationsSection() {
  const { t, lang } = useLanguage();

  return (
    <section className="ui-section" id="certifications">
      <SectionHead
        title={t('데이터 · 개발 자격증', 'Data & Engineering Certifications')}
        sub={t('국가기술자격 2개와 국가공인 민간자격 2개를 취득했습니다.', 'Two national and two accredited certifications.')}
      />
      <ul className="ct-list">
        {CERTIFICATIONS.map((cert) => {
          const sub = lang === 'en' ? cert.subEn : cert.subKo;
          return (
            <li className="ct-row" key={cert.nameEn}>
              <time dateTime={cert.date.replace('.', '-')}>{cert.date}</time>
              <h3 className="ct-name">
                {lang === 'en' ? cert.nameEn : cert.nameKo}
                {sub && <small>{sub}</small>}
              </h3>
              <span>
                {lang === 'en' ? cert.issuerEn : cert.issuerKo}, {lang === 'en' ? cert.categoryEn : cert.categoryKo}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function PrinciplesSection() {
  const { t, lang } = useLanguage();

  return (
    <section className="ui-section" id="principles">
      <SectionHead title={t('문제를 대하는 네 가지 원칙', 'Four Principles I Work By')} />
      <div className="pr-list">
        {PRINCIPLES.map((item) => (
          <article className="pr-item" key={item.titleEn}>
            <h3>{lang === 'en' ? item.titleEn : item.titleKo}</h3>
            <p>{lang === 'en' ? item.descEn : item.descKo}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
