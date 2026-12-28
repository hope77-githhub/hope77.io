import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE } from '../data/profileData';
import { PROJECT_CARDS } from '../data/projects';
import { WORK } from '../data/work';
import usePageEnter from './usePageEnter';

/** In the site's own order of the projects, so that none is left out. */
const NEEDS = PROJECT_CARDS.filter((p) => WORK[p.id]).map((p) => ({ ...WORK[p.id], id: p.id, project: p }));

/**
 * Getting in touch: the visitor picks what they need, one choice for every project, and the mail is started
 * with that. Then the address itself, and the way to the career.
 */
export default function ContactPage({ onOpenList }) {
  const { t } = useLanguage();
  const enter = usePageEnter();
  const [need, setNeed] = useState(NEEDS[0]);
  const [copied, setCopied] = useState(null); // null, 'ok' or 'select'
  const addressRef = useRef(null);
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);
  // the ground behind it is the home's
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('ld-page');
    return () => root.classList.remove('ld-page');
  }, []);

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

  const subject = t(`${need.ko} 문의`, `About ${need.en.toLowerCase()}`);
  const body = t(
    `안녕하세요, 포트폴리오를 보고 연락드립니다.\n\n필요한 일: ${need.ko}\n참고한 프로젝트: ${need.project.titleKo}\n지금 상황: \n원하는 시기: \n`,
    `Hello, I am writing after seeing your portfolio.\n\nWhat I need: ${need.en}\nProject I saw: ${need.project.titleEn}\nWhere things stand: \nWhen: \n`
  );
  const mail = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  return (
    <section className="ld ld-lead" aria-labelledby="ld-lead-title">
      <div className={`ld-wrap${enter}`}>
        <h1 className="ld-h2" id="ld-lead-title">
          {t('77번을 투입하세요', 'Bring on number 77')}
        </h1>

        <div className="ld-needs" role="radiogroup" aria-label={t('필요한 일', 'What you need')}>
          {NEEDS.map((n) => (
            <label key={n.id} className={`ld-need${n.id === need.id ? ' is-on' : ''}`}>
              <input type="radio" name="ld-need" value={n.id} checked={n.id === need.id} onChange={() => setNeed(n)} />
              <b>{t(n.ko, n.en)}</b>
              <span>{t(n.project.titleKo, n.project.titleEn)}</span>
            </label>
          ))}
        </div>

        <div className="ld-actions">
          <a className="ld-btn ld-btn--light" href={mail}>
            {t('이 내용으로 메일 쓰기', 'Write this email')}
          </a>
          <button type="button" className={`ld-btn ld-btn--quiet ld-copy${copied === 'ok' ? ' is-done' : ''}`} onClick={copy}>
            <i className={copied === 'ok' ? 'fas fa-check' : 'far fa-copy'} aria-hidden="true"></i>
            {copied === 'ok' ? t('복사했습니다', 'Copied') : t('주소 복사', 'Copy address')}
          </button>
          <a className="ld-link" href={PROFILE.github} target="_blank" rel="noopener noreferrer">
            {t('GitHub 보기', 'View GitHub')}
          </a>
        </div>
        <p className="ld-lead-address" ref={addressRef}>
          {PROFILE.email}
        </p>
        <p className="ld-lead-status" role="status">
          {copied === 'select' && t('주소를 선택해 두었습니다. Ctrl+C로 복사하세요.', 'The address is selected. Press Ctrl+C to copy it.')}
          {copied === 'ok' && t('메일 주소를 복사했습니다.', 'Email address copied.')}
        </p>

        <div className="ld-lead-foot">
          <span>&copy; 2026 {t('장자훈', 'Jahoon Jang')} (HOPE77)</span>
          <button type="button" className="ld-link" onClick={onOpenList}>
            {t('경력과 자격 보기', 'See the career and certifications')}
          </button>
        </div>
      </div>
    </section>
  );
}
