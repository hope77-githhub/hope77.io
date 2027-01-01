import React from 'react';
import { useLanguage } from '../../../context/LanguageContext';

/** Back in the hall after the whole way round. */
export default function EndStop({ here, onFocus, style, onContact, onDesk, onOpenList }) {
  const { t } = useLanguage();
  return (
    <section className={`ld-stop ld-stop--end${here ? ' is-here' : ''}`} style={style} onFocus={onFocus} aria-labelledby="ld-end-title">
      <div className="ld-words">
        <h2 className="ld-title" id="ld-end-title">
          {t('한 바퀴 다 도셨습니다', 'That was the whole way round')}
        </h2>
        <div className="ld-actions">
          <button type="button" className="ld-btn ld-btn--light" onClick={onContact}>
            {t('연락하기', 'Get in touch')}
          </button>
          <button type="button" className="ld-btn ld-btn--quiet" onClick={onDesk}>
            {t('안내 데스크로', 'To the desk')}
          </button>
          <button type="button" className="ld-btn ld-btn--quiet" onClick={onOpenList}>
            {t('프로젝트 목록', 'Project list')}
          </button>
        </div>
      </div>
    </section>
  );
}
