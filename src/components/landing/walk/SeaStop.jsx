import React from 'react';
import { useLanguage } from '../../../context/LanguageContext';

/** Out of the glass on to the terrace, with the grass and the sea before him: a place to rest between the two sides of the building. */
export default function SeaStop({ here, onFocus, style, onContact, onDesk }) {
  const { t } = useLanguage();
  return (
    <section className={`ld-stop ld-stop--sea${here ? ' is-here' : ''}`} style={style} onFocus={onFocus} aria-labelledby="ld-sea-title">
      <div className="ld-words">
        <h2 className="ld-title" id="ld-sea-title">
          {t('잠깐 쉬어 가는 바닷가', 'A rest by the sea')}
        </h2>
        <div className="ld-actions">
          <button type="button" className="ld-btn ld-btn--light" onClick={onContact}>
            {t('연락하기', 'Get in touch')}
          </button>
          <button type="button" className="ld-btn ld-btn--quiet" onClick={onDesk}>
            {t('안내 데스크로', 'To the desk')}
          </button>
        </div>
      </div>
    </section>
  );
}
