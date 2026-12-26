import React, { useEffect, useMemo, useState } from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import galaxies from '../../../assets/images/skills/galaxies.webp';

/** What is asked for to begin with (the catalogue is Korean). */
const ASK = '에러가 나는데 원인을 모르겠어';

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

// the catalogue and the search, fetched when the visitor comes near the laptop
let loading = null;
const fetchFinder = () =>
  (loading ||= Promise.all([import('../../../data/skillBook.json'), import('../../../data/skillMatch')]).then(([book, { skillFinder }]) => ({
    sets: book.default.sets,
    names: book.default.skills.map(([name]) => name.split(':').pop()),
    find: skillFinder(book.default)
  })));

/**
 * The Skill Collection in small: the names of all the skills as they lie about, the collections they belong to
 * as galaxies, and the search, which rings the galaxy a skill came from.
 */
export default function SkillFinder({ step, wake }) {
  const { t, lang } = useLanguage();
  const [tool, setTool] = useState(null);
  const [query, setQuery] = useState(ASK);
  useEffect(() => {
    if (!wake) return undefined;
    let gone = false;
    fetchFinder().then(
      (made) => !gone && setTool(made),
      () => (loading = null)
    );
    return () => {
      gone = true;
    };
  }, [wake]);

  const found = useMemo(() => (tool ? tool.find(query) : []), [tool, query]);
  const best = found[0];
  const sure = best && !best.weak;
  const [setName, colour] = sure ? tool.sets[best.set] : [];
  const english = { 'Claude 공식 플러그인': 'Official plugins', 'Claude 앱 기본': 'Claude app', 'Claude Code 내장': 'Claude Code' };
  const from = lang === 'en' ? english[setName] || setName : setName;

  return (
    <>
      <p className={`ld-face ld-names${step === 0 ? ' is-on' : ''}`} aria-hidden="true">
        {tool?.names.map((name, i) => (
          <span key={i}>{name}</span>
        ))}
      </p>
      <div className={`ld-face ld-finder${step > 0 ? ' is-on' : ''}${step === 2 ? ' is-asking' : ''}`}>
        <div className="ld-sky">
          <img src={galaxies} alt={t('스킬 모음집 8개를 은하로 그린 화면', 'Eight collections of skills drawn as galaxies')} width="1160" height="580" decoding="async" />
          {sure && step === 2 && (
            <span key={best.set} className="ld-sky-ring" style={{ left: `${AT[best.set][0]}%`, top: `${AT[best.set][1]}%`, '--tint': colour }}>
              <b>{from}</b>
            </span>
          )}
        </div>
        <div className="ld-search">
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
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>
    </>
  );
}
