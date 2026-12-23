import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import findProjects from './findProjects';

const CLOSE_MS = 150; // --dropdown-close-dur in motion.css

/**
 * Finds a project by the work it stands for. It looks through the text already on the site;
 * nothing is sent anywhere. The results open like a menu (transitions-dev "Menu dropdown").
 */
export default function FindBox({ onChoose }) {
  const { t, lang } = useLanguage();
  const [query, setQuery] = useState('');
  const [menu, setMenu] = useState('closed'); // closed, open or closing
  const [hits, setHits] = useState([]);
  const boxRef = useRef(null);
  const inputRef = useRef(null);
  const timer = useRef(0);

  const open = () => {
    clearTimeout(timer.current);
    setMenu('open');
  };
  const close = () => {
    clearTimeout(timer.current);
    setMenu((m) => (m === 'open' ? 'closing' : m));
    timer.current = setTimeout(() => setMenu('closed'), CLOSE_MS);
  };

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    if (menu !== 'open') return undefined;
    const onDown = (e) => {
      if (!boxRef.current.contains(e.target)) close();
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [menu]);

  const change = (value) => {
    setQuery(value);
    // while it closes, the menu keeps showing what it had
    if (!value.trim()) {
      close();
      return;
    }
    setHits(findProjects(value));
    open();
  };

  const choose = (id) => {
    close();
    setQuery('');
    onChoose(id);
  };

  const moveFocus = (e) => {
    if (e.key === 'Escape') {
      close();
      inputRef.current.focus();
      return;
    }
    if (menu !== 'open' || (e.key !== 'ArrowDown' && e.key !== 'ArrowUp')) return;
    const stops = [inputRef.current, ...boxRef.current.querySelectorAll('.fd-hit')];
    const at = stops.indexOf(document.activeElement);
    if (at < 0) return;
    e.preventDefault();
    stops[(at + (e.key === 'ArrowDown' ? 1 : stops.length - 1)) % stops.length].focus();
  };

  return (
    <form
      className="fd"
      role="search"
      ref={boxRef}
      onKeyDown={moveFocus}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close();
      }}
      onSubmit={(e) => {
        e.preventDefault();
        if (query.trim() && hits.length > 0) choose(hits[0].card.id);
      }}
    >
      <div
        className={`fd-results t-dropdown${menu === 'open' ? ' is-open' : menu === 'closing' ? ' is-closing' : ''}`}
        data-origin="bottom-center"
        id="find-results"
        inert={menu === 'open' ? undefined : ''}
      >
        <p role="status">
          {menu !== 'closed' &&
            (hits.length > 0
              ? t(`맞는 프로젝트 ${hits.length}개`, `${hits.length} matching ${hits.length === 1 ? 'project' : 'projects'}`)
              : t('맞는 프로젝트가 없습니다. 실시간, 엑셀, 논문처럼 짧은 낱말로 찾아보세요.', 'No match. Try a short word such as real-time, Excel or research.'))}
        </p>
        <ul>
          {hits.map(({ card, work }) => (
            <li key={card.id}>
              <button type="button" className="fd-hit" style={{ '--c': card.color }} onClick={() => choose(card.id)}>
                <span className="ui-dot" aria-hidden="true"></span>
                <strong>{lang === 'en' ? card.titleEn : card.titleKo}</strong>
                <span>{t(work.ko, work.en)}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="fd-box">
        <label htmlFor="find-project">{t('프로젝트 찾기', 'Find a project')}</label>
        <input
          id="find-project"
          ref={inputRef}
          type="text"
          autoComplete="off"
          enterKeyHint="search"
          aria-controls="find-results"
          aria-expanded={menu === 'open'}
          placeholder={t('어떤 일을 맡기고 싶으세요? 예: 엑셀 반복 작업', 'What do you need done? e.g. repetitive Excel work')}
          value={query}
          onChange={(e) => change(e.target.value)}
          onFocus={() => query.trim() && open()}
        />
        {query && (
          <button
            type="button"
            className="ui-icon-btn t-press t-press--icon"
            aria-label={t('지우기', 'Clear')}
            onClick={() => {
              change('');
              inputRef.current.focus();
            }}
          >
            <i className="fas fa-xmark" aria-hidden="true"></i>
          </button>
        )}
      </div>
    </form>
  );
}
