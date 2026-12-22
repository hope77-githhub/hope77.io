import React, { useMemo, useState } from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { projectCard } from '../../../data/projects';
import { indexOf } from './stops';
import Words from './Words';

const NEIS = projectCard('log-entry-neis');
const SAMPLE = '팀 발표에서 자료 조사를 맡아 3주 동안 기사 24건을 정리함.';
const SHOWN = 60;

/** One character's size by the NEIS rules: Hangul 3, a line break 2, letters, digits and spaces 1. */
function bytesOf(ch) {
  if (ch === '\n') return 2;
  return ch.codePointAt(0) < 0x80 ? 1 : 3;
}

/** The laptop runs the NEIS counter in small: every character becomes a block as wide as its bytes. */
export default function LaptopStop({ surface, near, onOpenProject, ...words }) {
  const { t } = useLanguage();
  const [text, setText] = useState(SAMPLE);
  const chars = useMemo(() => Array.from(text.replace(/\r\n?/g, '\n')), [text]);
  const total = chars.reduce((sum, ch) => sum + bytesOf(ch), 0);
  const last = chars.slice(-SHOWN);

  const screen = (
    <div className="ld-surf" ref={surface('laptop', { stop: indexOf('laptop') })}>
      <div className="ld-scr ld-scr--laptop">
        <div className="ld-bytes">
          <label className="ld-bytes-label" htmlFor="ld-bytes-text">
            {t('문장을 고쳐 보세요', 'Edit the sentence')}
          </label>
          <textarea id="ld-bytes-text" className="ld-bytes-text" maxLength="300" value={text} spellCheck="false" onChange={(e) => setText(e.target.value)} />
          <p className="ld-bytes-total">
            <b>{total.toLocaleString('en-US')}</b>
            <span>{t('바이트', 'bytes')}</span>
            <span className="ld-bytes-count">{t(`${chars.length}자`, `${chars.length} characters`)}</span>
          </p>
          <div className="ld-bytes-blocks" aria-hidden="true">
            {last.map((ch, i) => (
              <span key={chars.length - last.length + i} data-n={bytesOf(ch)}>
                {ch === '\n' ? '↵' : ch === ' ' ? '\u00a0' : ch}
              </span>
            ))}
          </div>
          <ul className="ld-bytes-rule">
            <li data-n="3">{t('한글 3바이트', 'Hangul, 3 bytes')}</li>
            <li data-n="2">{t('줄바꿈 2바이트', 'Line break, 2')}</li>
            <li data-n="1">{t('영문, 숫자, 공백 1바이트', 'Letters, digits, spaces, 1')}</li>
          </ul>
        </div>
      </div>
    </div>
  );

  return (
    <Words id="laptop" {...words} title={t(NEIS.titleKo, NEIS.titleEn)} surfaces={screen}>
      <p className="ld-words-text">
        {t('학교생활기록부의 글자 수를 나이스 기준으로 세고, 엑셀에서 중복 문장을 찾는 도구입니다.', 'Counts the length of school records by the NEIS rules, and finds duplicate sentences in Excel.')}
      </p>
      <p className="ld-words-stat">
        <b>{t('2초', '2 s')}</b>
        <span>{t('수백 행 엑셀의 중복 문장 확인. 이전에는 1시간이 넘었습니다.', 'to check a sheet of hundreds of rows for duplicates. It used to take over an hour.')}</span>
      </p>
      <p className="ld-try">{t('노트북 화면의 문장을 고치면 바이트가 바로 바뀝니다.', 'Edit the sentence on the laptop and the bytes follow.')}</p>
      <div className="ld-actions">
        <button type="button" className="ld-btn ld-btn--light" onClick={() => onOpenProject(NEIS.id)}>
          {t('프로젝트 자세히 보기', 'Open the project')}
        </button>
      </div>
    </Words>
  );
}
