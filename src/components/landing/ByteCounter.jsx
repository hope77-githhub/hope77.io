import React, { useMemo, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';

const SAMPLE = '팀 발표에서 자료 조사를 맡아 3주 동안 기사 24건을 정리함.';
const SHOWN = 90;

/** One character's size by the NEIS rules: Hangul 3, a line break 2, letters, digits and spaces 1. */
function bytesOf(ch) {
  if (ch === '\n') return 2;
  return ch.codePointAt(0) < 0x80 ? 1 : 3;
}

/**
 * The NEIS counter in small: every character typed becomes a block as wide as its bytes, and the total
 * counts along.
 */
export default function ByteCounter() {
  const { t } = useLanguage();
  const [text, setText] = useState(SAMPLE);
  const chars = useMemo(() => Array.from(text.replace(/\r\n?/g, '\n')), [text]);
  const total = chars.reduce((sum, ch) => sum + bytesOf(ch), 0);
  const last = chars.slice(-SHOWN);

  return (
    <div className="ld-bytes">
      <label className="ld-bytes-label" htmlFor="ld-bytes-text">
        {t('문장을 고쳐 보세요', 'Edit the sentence')}
      </label>
      <textarea id="ld-bytes-text" className="ld-bytes-text" rows="3" maxLength="400" value={text} spellCheck="false" onChange={(e) => setText(e.target.value)} />
      <p className="ld-bytes-total">
        <b>{total.toLocaleString('en-US')}</b>
        <span>{t('바이트', 'bytes')}</span>
        <span className="ld-bytes-count">{t(`${chars.length}자`, `${chars.length} characters`)}</span>
      </p>
      <div className="ld-bytes-blocks" aria-hidden="true">
        {last.map((ch, i) => {
          const n = bytesOf(ch);
          return (
            <span key={chars.length - last.length + i} data-n={n}>
              {ch === '\n' ? '↵' : ch === ' ' ? '\u00a0' : ch}
            </span>
          );
        })}
      </div>
      <ul className="ld-bytes-rule">
        <li data-n="3">{t('한글 3바이트', 'Hangul, 3 bytes')}</li>
        <li data-n="2">{t('줄바꿈 2바이트', 'Line break, 2 bytes')}</li>
        <li data-n="1">{t('영문, 숫자, 공백 1바이트', 'Letters, digits, spaces, 1 byte')}</li>
      </ul>
    </div>
  );
}
