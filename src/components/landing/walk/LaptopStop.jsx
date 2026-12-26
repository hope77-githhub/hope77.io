import React, { useState } from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { STEPS, indexOf } from './stops';
import SkillFinder from './SkillFinder';
import Shows from './Shows';

const SAMPLE = '팀 발표에서 자료 조사를 맡아 3주 동안 기사 24건을 정리함.';
const SHOWN = 60;

/** Some rows of an example sheet. Numbers 5, 19 and 23 have the same sentence. */
const SHEET = [
  { row: 5, text: '과학 실험 결과를 표로 정리함.', same: [19, 23] },
  { row: 6, text: '학급 회의에서 서기를 맡음.' },
  { row: 12, text: '독서 토론에서 사회를 맡음.' },
  { row: 19, text: '과학 실험 결과를 표로 정리함.', same: [5, 23] },
  { row: 23, text: '과학 실험 결과를 표로 정리함.', same: [5, 19] }
];

/** One character's size by the NEIS rules: Hangul 3, a line break 2, letters, digits and spaces 1. */
function bytesOf(ch) {
  if (ch === '\n') return 2;
  return ch.codePointAt(0) < 0x80 ? 1 : 3;
}

/** The school record tool in small: a sentence, its bytes as blocks, and the rows of a sheet that say the same. */
function RecordTool({ step }) {
  const { t } = useLanguage();
  const [text, setText] = useState(SAMPLE);
  const chars = Array.from(text.replace(/\r\n?/g, '\n'));
  const total = chars.reduce((sum, ch) => sum + bytesOf(ch), 0);
  const last = chars.slice(-SHOWN);
  return (
    <>
      <div className={`ld-face ld-bytes${step < 2 ? ' is-on' : ''}${step === 0 ? ' is-raw' : ''}`}>
        <label className="ld-bytes-label" htmlFor="ld-bytes-text">
          {t('생활기록부 문장', 'A sentence for a school record')}
          <em>{t('예시', 'Example')}</em>
        </label>
        <textarea id="ld-bytes-text" className="ld-bytes-text" maxLength="300" value={text} spellCheck="false" onChange={(e) => setText(e.target.value)} />
        <div className="ld-bytes-out">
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
      <table className={`ld-face ld-sheet${step === 2 ? ' is-on' : ''}`}>
        <caption>
          {t('중복 문장 찾기', 'Duplicate sentences')}
          <em>{t('예시', 'Example')}</em>
        </caption>
        <tbody>
          {SHEET.map((r) => (
            <tr key={r.row} className={r.same ? 'is-same' : ''}>
              <th scope="row">{r.row}</th>
              <td>{r.text}</td>
              <td>{r.same ? t(`Row ${r.same.join(', Row ')}와 중복`, `Same as Row ${r.same.join(', Row ')}`) : ''}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

/** The laptop shows two projects one after the other, and both work as the real ones do. */
export default function LaptopStop({ surface, near, still, turn, ...words }) {
  const step = turn % STEPS.length;
  const skills = turn >= STEPS.length;
  return (
    <Shows id="laptop" turn={turn} {...words}>
      <div className="ld-surf" ref={surface('laptop', { stop: indexOf('laptop') })}>
        <div className={`ld-scr ld-app ld-app--record${skills ? '' : ' is-on'}`}>
          <RecordTool step={skills ? 2 : step} />
        </div>
        <div className={`ld-scr ld-app ld-app--skills${skills ? ' is-on' : ''}`}>
          <SkillFinder step={skills ? step : 0} wake={near} />
        </div>
      </div>
    </Shows>
  );
}
