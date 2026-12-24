import React, { useState } from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { projectCard } from '../../../data/projects';
import { indexOf } from './stops';
import SkillFinder, { ASKS } from './SkillFinder';
import Words from './Words';

const NEIS = projectCard('log-entry-neis');
const SKILLS = projectCard('log-entry-skill-collection');
const SAMPLE = '팀 발표에서 자료 조사를 맡아 3주 동안 기사 24건을 정리함.';
const SHOWN = 60;

/** One character's size by the NEIS rules: Hangul 3, a line break 2, letters, digits and spaces 1. */
function bytesOf(ch) {
  if (ch === '\n') return 2;
  return ch.codePointAt(0) < 0x80 ? 1 : 3;
}

/** The NEIS counter in small: every character becomes a block as wide as its bytes. */
function ByteCounter({ text, onText }) {
  const { t } = useLanguage();
  const chars = Array.from(text.replace(/\r\n?/g, '\n'));
  const total = chars.reduce((sum, ch) => sum + bytesOf(ch), 0);
  const last = chars.slice(-SHOWN);
  return (
    <div className="ld-scr ld-scr--laptop">
      <div className="ld-bytes">
        <label className="ld-bytes-label" htmlFor="ld-bytes-text">
          {t('문장을 고쳐 보세요', 'Edit the sentence')}
        </label>
        <textarea id="ld-bytes-text" className="ld-bytes-text" maxLength="300" value={text} spellCheck="false" onChange={(e) => onText(e.target.value)} />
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
  );
}

/** The laptop has two small tools on it that work as the real ones do: the byte counter, and the search for a skill. */
export default function LaptopStop({ surface, near, onOpenProject, ...words }) {
  const { t } = useLanguage();
  const [skills, setSkills] = useState(false);
  const [text, setText] = useState(SAMPLE);
  const [query, setQuery] = useState(ASKS[0].q);
  const card = skills ? SKILLS : NEIS;

  const choice = (
    <div className="ld-tabs" role="group" aria-label={t('노트북에서 써 볼 도구', 'Tools on the laptop')}>
      {[
        { on: false, ko: '글자 수 계산', en: 'Byte counter' },
        { on: true, ko: '스킬 찾기', en: 'Skill search' }
      ].map((tab) => (
        <button key={tab.ko} type="button" className={skills === tab.on ? 'is-on' : ''} aria-pressed={skills === tab.on} onClick={() => setSkills(tab.on)}>
          {t(tab.ko, tab.en)}
        </button>
      ))}
    </div>
  );

  return (
    <Words
      id="laptop"
      {...words}
      title={t(card.titleKo, card.titleEn)}
      before={choice}
      surfaces={
        <div className="ld-surf" ref={surface('laptop', { stop: indexOf('laptop') })}>
          {skills ? <SkillFinder query={query} onQuery={setQuery} /> : <ByteCounter text={text} onText={setText} />}
        </div>
      }
    >
      {skills ? (
        <>
          <p className="ld-words-text">
            {t('설치한 Claude 스킬을 모아 보여 주고, 하고 싶은 일을 적으면 맞는 스킬을 찾는 사이트입니다.', 'A site that gathers the Claude skills on a computer, and finds one by what you want to do.')}
          </p>
          <p className="ld-try">{t('노트북에 직접 적거나 예시를 눌러 보세요.', 'Press an example, or type in Korean on the laptop.')}</p>
          <div className="ld-asks" role="group" aria-label={t('예시 문장', 'Examples')}>
            {ASKS.map((a) => (
              <button key={a.q} type="button" className={query === a.q ? 'is-on' : ''} aria-pressed={query === a.q} onClick={() => setQuery(a.q)}>
                {t(a.q, a.en)}
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <p className="ld-words-text">
            {t('학교생활기록부의 글자 수를 나이스 기준으로 세고, 엑셀에서 중복 문장을 찾는 도구입니다.', 'Counts the length of school records by the NEIS rules, and finds duplicate sentences in Excel.')}
          </p>
          <p className="ld-words-stat">
            <b>{t('2초', '2 s')}</b>
            <span>{t('수백 행 엑셀의 중복 문장 확인. 이전에는 1시간이 넘었습니다.', 'to check a sheet of hundreds of rows for duplicates. It used to take over an hour.')}</span>
          </p>
          <p className="ld-try">{t('노트북 화면의 문장을 고치면 바이트가 바로 바뀝니다.', 'Edit the sentence on the laptop and the bytes follow.')}</p>
        </>
      )}
      <div className="ld-actions">
        <button type="button" className="ld-btn ld-btn--light" onClick={() => onOpenProject(card.id)}>
          {t('프로젝트 자세히 보기', 'Open the project')}
        </button>
      </div>
    </Words>
  );
}
