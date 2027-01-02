import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE } from '../data/profileData';
import { PROJECT_CARDS } from '../data/projects';
import AccPanel from './ui/AccPanel';
import usePageEnter from './usePageEnter';

/**
 * Getting in touch: a mail can be written straight away. Whoever has something to say about one project opens the
 * list of them, and the mail is started with the one they press. Then the way to the career.
 */
export default function ContactPage({ onOpenCareer }) {
  const { t } = useLanguage();
  const enter = usePageEnter();
  const [choosing, setChoosing] = useState(false); // the list of projects is open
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

  /** A mail to me: about one project, or about anything. */
  const mailTo = (project) => {
    const title = project && t(project.titleKo, project.titleEn);
    const subject = title ? t(`${title} 문의`, `About ${title}`) : t('포트폴리오를 보고 연락드립니다', 'After seeing your portfolio');
    const hello = t('안녕하세요, 포트폴리오를 보고 연락드립니다.', 'Hello, I am writing after seeing your portfolio.');
    const body = title ? `${hello}\n\n${t('프로젝트', 'Project')}: ${title}\n${t('문의 내용', 'Message')}: \n` : `${hello}\n\n`;
    return `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section className="ld ld-lead" aria-labelledby="ld-lead-title">
      <div className={`ld-wrap${enter}`}>
        <h1 className="ld-h2" id="ld-lead-title">
          {t('편하게 연락 주세요', 'Get in touch')}
        </h1>

        <div className="ld-actions">
          <a className="ld-btn ld-btn--light" href={mailTo()}>
            {t('메일 쓰기', 'Write an email')}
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

        <div className="ld-about t-acc" data-open={choosing}>
          <button type="button" className="ld-btn ld-btn--quiet" aria-expanded={choosing} aria-controls="ld-about-list" onClick={() => setChoosing((v) => !v)}>
            {t('프로젝트 골라서 문의하기', 'Ask about a project')}
            <span className="t-acc-chevron" aria-hidden="true">
              <svg viewBox="0 0 16 16">
                <path d="M4 6.25l4 3.5 4-3.5" />
              </svg>
            </span>
          </button>
          <AccPanel open={choosing} id="ld-about-list" className="ld-needs">
            {PROJECT_CARDS.map((p) => (
              <a key={p.id} className="ld-need" href={mailTo(p)}>
                {t(p.titleKo, p.titleEn)}
                <i className="far fa-envelope" aria-hidden="true"></i>
              </a>
            ))}
          </AccPanel>
        </div>

        <div className="ld-lead-foot">
          <span>&copy; {new Date().getFullYear()} {t('장자훈', 'Jahoon Jang')} (HOPE77)</span>
          <button type="button" className="ld-link" onClick={onOpenCareer}>
            {t('경력과 자격 보기', 'See the career and certifications')}
          </button>
        </div>
      </div>
    </section>
  );
}
