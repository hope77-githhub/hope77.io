import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CERTIFICATIONS, PRINCIPLES } from '../data/profileData';
import SectionHead from './SectionHead';

const TILE_TONES = ['blue', 'violet', 'green', 'gold'];

export function CertificationsSection() {
  const { t, lang } = useLanguage();

  return (
    <section className="ui-section" id="certifications">
      <SectionHead
        eyebrow={t('자격', 'Certifications')}
        title={t('데이터 · 개발 자격증', 'Data & Engineering Certifications')}
        sub={t('국가기술자격 2개와 국가공인 민간자격 2개를 취득했습니다.', 'Two national and two accredited certifications.')}
      />
      <div className="ui-cert-grid">
        {CERTIFICATIONS.map((cert, idx) => {
          const sub = lang === 'en' ? cert.subEn : cert.subKo;
          return (
            <article className="ui-cert-card" key={cert.nameEn}>
              <div className="ui-cert-top">
                <span className={`ui-tile ui-tile--${TILE_TONES[idx % TILE_TONES.length]}`}>
                  <i className={cert.icon}></i>
                </span>
                <span className="ui-chip">{lang === 'en' ? cert.categoryEn : cert.categoryKo}</span>
              </div>
              <h3 className="ui-cert-name">
                {lang === 'en' ? cert.nameEn : cert.nameKo}
                {sub && <span className="ui-cert-sub">{sub}</span>}
              </h3>
              <div className="ui-cert-foot">
                <span className="ui-cert-date">{cert.date}</span>
                <span>{lang === 'en' ? cert.issuerEn : cert.issuerKo}</span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function PrinciplesSection() {
  const { t, lang } = useLanguage();

  return (
    <section className="ui-section" id="principles">
      <SectionHead
        eyebrow={t('일하는 방식', 'How I Work')}
        title={t('문제를 대하는 네 가지 원칙', 'Four Principles I Work By')}
      />
      <div className="ui-principle-grid">
        {PRINCIPLES.map((item, idx) => (
          <article className="ui-principle" key={item.titleEn}>
            <span className={`ui-tile ui-tile--${TILE_TONES[idx % TILE_TONES.length]}`}>
              <i className={item.icon}></i>
            </span>
            <div>
              <h3 className="ui-principle-title">{lang === 'en' ? item.titleEn : item.titleKo}</h3>
              <p className="ui-principle-desc">{lang === 'en' ? item.descEn : item.descKo}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
