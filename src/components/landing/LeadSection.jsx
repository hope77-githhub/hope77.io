import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { PROFILE, PROFILE_STATS } from '../../data/profileData';

/**
 * Part 3. How to reach Jahoon: the address itself, large and selectable, a button that writes the mail
 * and one that copies the address, and beside them the record that backs the projects up, set like
 * the timing board on the garage wall.
 */
export default function LeadSection({ onOpenRecord }) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(null); // null, 'ok' or 'select'
  const addressRef = useRef(null);
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied('ok');
    } catch {
      // no clipboard here: select the address so the reader can copy it themselves
      const range = document.createRange();
      range.selectNodeContents(addressRef.current);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      setCopied('select');
    }
    timer.current = setTimeout(() => setCopied(null), 2400);
  };

  return (
    <section className="ld-lead" id="contact" aria-labelledby="ld-lead-title">
      <div className="ld-wrap ld-lead-grid">
        <div className="ld-lead-main">
          <h2 className="ld-h2" id="ld-lead-title">
            {t('연락하기', 'Get in touch')}
          </h2>
          <p className="ld-lead-text">
            {t(
              '데이터 품질 검사, 자동화 도구, 게임 데이터 분석에 관한 일이라면 메일로 알려 주세요.',
              'If the work is about data quality checks, automation tools or game data, tell me by email.'
            )}
          </p>
          <p className="ld-lead-address" ref={addressRef}>
            {PROFILE.email}
          </p>
          <div className="ld-lead-actions">
            <a className="ld-btn ld-btn--primary" href={`mailto:${PROFILE.email}`}>
              <i className="fas fa-envelope" aria-hidden="true"></i>
              {t('메일 쓰기', 'Write an email')}
            </a>
            <button type="button" className={`ld-btn ld-btn--quiet ld-copy${copied === 'ok' ? ' is-done' : ''}`} onClick={copy}>
              <i className={copied === 'ok' ? 'fas fa-check' : 'far fa-copy'} aria-hidden="true"></i>
              {copied === 'ok' ? t('복사했습니다', 'Copied') : t('주소 복사', 'Copy address')}
            </button>
            <a className="ld-link" href={PROFILE.github} target="_blank" rel="noopener noreferrer">
              <i className="fab fa-github" aria-hidden="true"></i>
              {t('GitHub 보기', 'View GitHub')}
            </a>
          </div>
          <p className="ld-lead-status" role="status">
            {copied === 'select' && t('주소를 선택해 두었습니다. Ctrl+C로 복사하세요.', 'The address is selected. Press Ctrl+C to copy it.')}
            {copied === 'ok' && t('메일 주소를 복사했습니다.', 'Email address copied.')}
          </p>
        </div>

        <aside className="ld-record" aria-labelledby="ld-record-title">
          <h3 className="ld-record-title" id="ld-record-title">
            {t('기록', 'Record')}
          </h3>
          <dl className="ld-record-list">
            {PROFILE_STATS.map((s) => (
              <div className="ld-record-row" key={s.labelEn}>
                <dt>{t(s.labelKo, s.labelEn)}</dt>
                <dd>
                  <b>{s.value}</b>
                  {t(s.unitKo, s.unitEn) && <span>{t(s.unitKo, s.unitEn)}</span>}
                </dd>
              </div>
            ))}
          </dl>
          <button type="button" className="ld-link ld-record-more" onClick={onOpenRecord}>
            {t('경력과 자격 전체 보기', 'See the full career and certifications')}
          </button>
        </aside>
      </div>
      <div className="ld-wrap">
        <p className="ld-lead-foot">&copy; 2026 {t('장자훈', 'Jahoon Jang')} (HOPE77)</p>
      </div>
    </section>
  );
}
