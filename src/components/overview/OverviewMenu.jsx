import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { PROJECT_CARDS } from '../../data/projects';
import useKeepInView from '../useKeepInView';

const SECTIONS = [
  { id: 'profile', ko: '프로필', en: 'Profile' },
  { id: 'projects-overview', ko: '프로젝트', en: 'Projects' },
  { id: 'history', ko: '경력과 연구', en: 'Career and research' },
  { id: 'certifications', ko: '자격증', en: 'Certifications' },
  { id: 'principles', ko: '일하는 방식', en: 'How I work' },
  { id: 'paddock-lounge', ko: '미니 게임', en: 'Mini game' }
];

// A section is the current one once its top passes this share of the window
const READ_LINE = 0.35;

/** The overview's own menu. On narrow windows it is a row under the top bar, without the projects. */
export default function OverviewMenu({ selectedId, onChooseProject, onJump }) {
  const { t } = useLanguage();
  const [current, setCurrent] = useState('profile');
  const navRef = useRef(null);

  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * READ_LINE;
      const root = document.documentElement;
      // the last section may be too short to reach the line
      const atEnd = window.scrollY > 0 && window.innerHeight + window.scrollY >= root.scrollHeight - 4;
      const passed = SECTIONS.filter((s) => {
        const el = document.getElementById(s.id);
        return el && el.getBoundingClientRect().top <= line;
      });
      setCurrent(atEnd ? SECTIONS[SECTIONS.length - 1].id : (passed[passed.length - 1] || SECTIONS[0]).id);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  useKeepInView(navRef, '.ix-sections > li > [aria-current]', current);

  return (
    <nav className="ix" ref={navRef} aria-label={t('이 페이지 메뉴', 'On this page')}>
      <ul className="ix-sections">
        {SECTIONS.map((section) => (
          <li key={section.id}>
            <button
              type="button"
              className="ix-btn"
              aria-current={current === section.id ? 'location' : undefined}
              onClick={() => onJump(section.id)}
            >
              {t(section.ko, section.en)}
            </button>
            {section.id === 'projects-overview' && (
              <ul className="ix-projects">
                {PROJECT_CARDS.map((card) => (
                  <li key={card.id}>
                    <button
                      type="button"
                      className="ix-btn"
                      style={{ '--c': card.color }}
                      aria-current={current === section.id && card.id === selectedId ? 'true' : undefined}
                      onClick={() => onChooseProject(card.id)}
                    >
                      <span className="ui-dot" aria-hidden="true"></span>
                      {t(card.titleKo, card.titleEn)}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
