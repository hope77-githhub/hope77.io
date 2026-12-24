import React, { useEffect, useMemo, useState } from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import galaxies from '../../../assets/images/skills/galaxies.webp';

/** What to try: a request in Korean (the catalogue is Korean), and what the button says in English. */
export const ASKS = [
  { q: '에러가 나는데 원인을 모르겠어', en: 'I get an error and do not know why' },
  { q: 'PDF 여러 개를 합치고 싶어', en: 'Merge several PDFs' },
  { q: '모달이 부드럽게 열리게 해줘', en: 'Make the modal open smoothly' },
  { q: '로고 디자인 해줘', en: 'Design a logo' }
];

/** Where each collection's galaxy stands in the picture, in percent, in the order of the catalogue's `sets`. */
const AT = [
  [11.2, 45], // Superpowers
  [88.7, 45.2], // UI UX Pro Max
  [50, 88], // transitions.dev
  [30.6, 24], // Reverse API Engineer
  [69.3, 24.1], // Diagram Design
  [30.6, 67], // Claude's official plugins
  [50, 45.4], // the Claude app's own
  [69.2, 66.8] // Claude Code's own
];

// the catalogue and the search, fetched when the laptop first shows them
let loading = null;
const fetchFinder = () =>
  (loading ||= Promise.all([import('../../../data/skillBook.json'), import('../../../data/skillMatch')]).then(([book, { skillFinder }]) => ({
    sets: book.default.sets,
    find: skillFinder(book.default)
  })));

/** The laptop runs the search of the Skill Collection in small: a request goes in, and the galaxy its skill came from lights up. */
export default function SkillFinder({ query, onQuery }) {
  const { t, lang } = useLanguage();
  const [tool, setTool] = useState(null);
  useEffect(() => {
    let gone = false;
    fetchFinder().then(
      (made) => !gone && setTool(made),
      () => (loading = null)
    );
    return () => {
      gone = true;
    };
  }, []);

  const found = useMemo(() => (tool ? tool.find(query) : []), [tool, query]);
  const best = found[0];
  const sure = best && !best.weak;
  const [setName, colour] = sure ? tool.sets[best.set] : [];
  const english = { 'Claude 공식 플러그인': 'Official plugins', 'Claude 앱 기본': 'Claude app', 'Claude Code 내장': 'Claude Code' };
  const from = lang === 'en' ? english[setName] || setName : setName;

  return (
    <div className="ld-scr ld-scr--skills">
      <div className="ld-sky">
        <img src={galaxies} alt={t('스킬 모음집 8개를 은하로 그린 화면', 'Eight collections of skills drawn as galaxies')} width="1160" height="580" decoding="async" />
        {sure && (
          <span key={best.set} className="ld-sky-ring" style={{ left: `${AT[best.set][0]}%`, top: `${AT[best.set][1]}%`, '--tint': colour }}>
            <b>{from}</b>
          </span>
        )}
      </div>
      <div className="ld-found" role="status">
        {!tool ? null : sure ? (
          <p style={{ '--tint': colour }}>
            <b>{lang === 'en' ? best.name : best.ko}</b>
            <i>{from}</i>
            {lang === 'ko' && <span>{best.one}</span>}
          </p>
        ) : (
          query.trim().length > 1 && (
            <p>
              <b>{t('딱 맞는 스킬이 없습니다.', 'No skill fits this.')}</b>
              {best && <span>{t(`가까운 스킬: ${best.ko}`, `The closest one: ${best.name}`)}</span>}
            </p>
          )
        )}
      </div>
      <label className="ld-sr" htmlFor="ld-ask">
        {t('하고 싶은 일', 'What you want to do, in Korean')}
      </label>
      <input
        id="ld-ask"
        className="ld-ask"
        type="text"
        maxLength="100"
        autoComplete="off"
        spellCheck="false"
        placeholder={t('하고 싶은 일을 적어 보세요', 'Type in Korean')}
        value={query}
        onChange={(e) => onQuery(e.target.value)}
      />
    </div>
  );
}
