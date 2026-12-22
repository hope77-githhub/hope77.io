import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { PROFILE, PROFILE_STATS } from '../../data/profileData';
import { PROJECT_CARDS } from '../../data/projects';
import SubBoard from './SubBoard';

/** What Jahoon can come on for, one for every project: the word that goes off the board, and what the work is. */
const WORK = {
  'log-entry-com-study': {
    ko: '게임 데이터 분석',
    en: 'Game data analysis',
    outKo: '추측',
    outEn: 'GUESS',
    whatKo: '경기 기록과 대화를 맞춰 보고 무엇이 달랐는지 숫자로 설명하는 일입니다.',
    whatEn: 'Lining up match logs with what was said, and explaining the difference in numbers.'
  },
  'entry-data-quality-guard': {
    ko: '데이터 품질 검사',
    en: 'Data quality checks',
    outKo: '누락',
    outEn: 'GAPS',
    whatKo: '빠지거나 서로 맞지 않는 값을 사람 대신 찾는 일입니다.',
    whatEn: 'Finding missing and contradictory values so that nobody has to look for them.'
  },
  'log-entry-f1': {
    ko: '실시간 데이터 앱',
    en: 'Real-time data apps',
    outKo: '지연',
    outEn: 'DELAY',
    whatKo: '1초에 수십 번 들어오는 값을 읽고, 지금 필요한 것을 바로 알려 주는 일입니다.',
    whatEn: 'Reading values that arrive dozens of times a second, and saying at once what matters now.'
  },
  'log-entry-fco-liveboost': {
    ko: '웹 서비스 개발',
    en: 'Web services',
    outKo: '오류',
    outEn: 'ERROR',
    whatKo: '흩어진 정보를 한곳에 모으고, 여러 사람이 함께 써도 오류가 나지 않게 만드는 일입니다.',
    whatEn: 'Bringing scattered information into one place, and keeping it free of errors with many people on it.'
  },
  'log-entry-fco-trait': {
    ko: '게임 콘텐츠 기획',
    en: 'Game content design',
    outKo: '빈틈',
    outEn: 'BLANK',
    whatKo: '사용률 데이터에서 비어 있는 곳을 찾아 새 콘텐츠를 제안하는 일입니다.',
    whatEn: 'Finding what is missing in the usage data, and proposing new content for it.'
  },
  'log-entry-neis': {
    ko: '업무 자동화 도구',
    en: 'Automation tools',
    outKo: '반복',
    outEn: 'REPEAT',
    whatKo: '매번 손으로 하던 일을 한 번 누르면 끝나는 도구로 바꾸는 일입니다.',
    whatEn: 'Turning work done by hand every time into a tool that takes one click.'
  }
};
/** In the site's own order of the projects, so that none is left out. */
const NEEDS = PROJECT_CARDS.filter((p) => WORK[p.id]).map((p) => ({ ...WORK[p.id], id: p.id, project: p }));

/**
 * Part 3. The substitution: the visitor picks what they need, the fourth official's board shows what goes
 * off and that number 77 comes on, and the mail is started with that subject. There is one choice for every
 * project. Below, the address itself and the record behind it.
 */
export default function LeadSection({ onOpenProject, onOpenRecord }) {
  const { t } = useLanguage();
  const [need, setNeed] = useState(NEEDS[0]);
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

  const subject = t(`${need.ko} 문의`, `About ${need.en.toLowerCase()}`);
  const body = t(
    `안녕하세요, 포트폴리오를 보고 연락드립니다.\n\n필요한 일: ${need.ko}\n참고한 프로젝트: ${need.project.titleKo}\n지금 상황: \n원하는 시기: \n`,
    `Hello, I am writing after seeing your portfolio.\n\nWhat I need: ${need.en}\nProject I saw: ${need.project.titleEn}\nWhere things stand: \nWhen: \n`
  );
  const mail = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const { project } = need;
  const out = t(need.outKo, need.outEn);

  return (
    <section className="ld-lead" id="contact" aria-labelledby="ld-lead-title">
      <div className="ld-wrap ld-lead-grid">
        <div className="ld-lead-main">
          <h2 className="ld-h2" id="ld-lead-title">
            {t('77번을 투입하세요', 'Bring on number 77')}
          </h2>
          <p className="ld-lead-text">{t('필요한 일을 고르면 그 내용으로 메일을 시작합니다.', 'Pick what you need, and the email starts with it.')}</p>

          <div className="ld-needs" role="radiogroup" aria-label={t('필요한 일', 'What you need')}>
            {NEEDS.map((n) => (
              <label key={n.id} className={`ld-need${n.id === need.id ? ' is-on' : ''}`}>
                <input type="radio" name="ld-need" value={n.id} checked={n.id === need.id} onChange={() => setNeed(n)} />
                <span className="ld-need-words">
                  <b>{t(n.ko, n.en)}</b>
                  <span>{t(n.project.titleKo, n.project.titleEn)}</span>
                </span>
              </label>
            ))}
          </div>

          <div className="ld-lead-actions">
            <a className="ld-btn ld-btn--primary ld-btn--big" href={mail}>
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
        </div>

        <div className="ld-lead-board">
          <SubBoard
            out={out}
            into="77"
            label={t(`교체 보드. 나가는 것은 ${out}, 들어오는 번호는 77번입니다.`, `Substitution board: ${out} goes off, number 77 comes on.`)}
          />
          <p className="ld-lead-what">{t(need.whatKo, need.whatEn)}</p>
          <button type="button" className="ld-link" onClick={() => onOpenProject(project.id)}>
            {t(`이렇게 한 프로젝트: ${project.titleKo}`, `A project like this: ${project.titleEn}`)}
          </button>
        </div>
      </div>

      <div className="ld-wrap">
        <div className="ld-record">
          <h3 className="ld-sr">{t('기록', 'Record')}</h3>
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
          <button type="button" className="ld-link" onClick={onOpenRecord}>
            {t('경력과 자격 전체 보기', 'See the full career and certifications')}
          </button>
        </div>
        <p className="ld-lead-foot">&copy; 2026 {t('장자훈', 'Jahoon Jang')} (HOPE77)</p>
      </div>
    </section>
  );
}
