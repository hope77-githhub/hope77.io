import React, { useEffect, useMemo, useState } from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import game from '../../../assets/images/skills/console_screen.webp';

/** What is asked for to begin with (the catalogue is Korean). */
const ASK = '에러가 나는데 원인을 모르겠어';
const ENGLISH = { 'Claude 공식 플러그인': 'Official plugins', 'Claude 앱 기본': 'Claude app', 'Claude Code 내장': 'Claude Code' };

// the catalogue and the search, fetched when the visitor comes near the console
let loading = null;
const fetchFinder = () =>
  (loading ||= Promise.all([import('../../../data/skillBook.json'), import('../../../data/skillMatch')]).then(([book, { skillFinder }]) => ({
    sets: book.default.sets,
    names: book.default.skills.map(([name]) => name.split(':').pop()),
    find: skillFinder(book.default)
  })));

/**
 * The Skill Collection in small, on the console's own screen: the names of all the skills as they lie about, one cartridge as the real
 * site shows it, and the search, for which the cartridge with the right skill is put in and the screen takes its colour.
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
  const from = lang === 'en' ? ENGLISH[setName] || setName : setName;

  return (
    <>
      <p className={`ld-face ld-names${step === 0 ? ' is-on' : ''}`} aria-hidden="true">
        {tool?.names.map((name, i) => (
          <span key={i}>{name}</span>
        ))}
      </p>
      <div className={`ld-face ld-game${step === 1 ? ' is-on' : ''}`}>
        <img src={game} alt={t('Superpowers 카트리지를 꽂은 게임 화면. 스킬 15개가 칸으로 놓여 있고 고양이가 그중 하나에 서 있습니다.', 'The game with the Superpowers cartridge in: its 15 skills lie there as tiles, and a cat stands on one of them.')} width="1160" height="725" decoding="async" />
      </div>
      <div className={`ld-face ld-finder${step === 2 ? ' is-on' : ''}${sure ? ' is-sure' : ''}`} style={{ '--tint': colour }}>
        <div className="ld-found" role="status">
          {!tool ? null : sure ? (
            <p key={best.id}>
              <i>{from}</i>
              <b>{best.name}</b>
              <span>{lang === 'ko' ? best.one : best.id}</span>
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
    </>
  );
}
