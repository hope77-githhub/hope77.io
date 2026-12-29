import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import Seg from './ui/Seg';
import avatar from '../assets/images/profile/jahoon-jang-avatar.jpeg';

const PAGES = [
  { key: 'home', ko: '평면도', en: 'Floor plan' },
  { key: 'list', ko: '프로젝트 목록', en: 'Project list', short: ['목록', 'List'] },
  { key: 'contact', ko: '연락', en: 'Contact' }
];

// Drawn here and not taken from the icon font: they are in the first picture, long before that font has come
const SUN = 'M8 4.6a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8ZM8 .9v1.8M8 13.3v1.8M.9 8h1.8M13.3 8h1.8M3 3l1.25 1.25M11.75 11.75 13 13M13 3l-1.25 1.25M4.25 11.75 3 13';
const MOON = 'M13.9 9.9A6.3 6.3 0 0 1 6.1 2.1a6.3 6.3 0 1 0 7.8 7.8Z';

/** `currentPage` is the page whose name is lit, or null where none of them is: in a room and in the garage. */
export default function TopAppBar({ currentPage = 'home', onNavigate, variant = 'default' }) {
  const { lang, setLang, t } = useLanguage();
  const { chosen, choose } = useTheme();

  return (
    <header className={`ui-topbar${variant === 'world' ? ' ui-topbar--world' : ''}`}>
      <div className="ui-wrap ui-topbar-inner">
        <button
          type="button"
          className="ui-brand"
          onClick={() => onNavigate('home')}
          aria-label={t('장자훈, 평면도로', 'Jahoon Jang, to the floor plan')}
        >
          <img className="ui-brand-avatar" src={avatar} alt="" width="36" height="36" />
          <span className="ui-brand-name">{t('장자훈', 'Jahoon Jang')}</span>
        </button>

        <Seg as="nav" active={currentPage} className="ui-topbar-nav" aria-label={t('페이지', 'Pages')}>
          {PAGES.map((page) => (
            <button
              key={page.key}
              type="button"
              className={`ui-seg-btn ${currentPage === page.key ? 'is-active' : ''}`}
              aria-current={currentPage === page.key ? 'page' : undefined}
              onClick={() => onNavigate(page.key)}
            >
              {page.short ? (
                <>
                  <span className="ui-long">{t(page.ko, page.en)}</span>
                  <span className="ui-short">{t(...page.short)}</span>
                </>
              ) : (
                t(page.ko, page.en)
              )}
            </button>
          ))}
        </Seg>

        <div className="ui-topbar-right">
          <Seg active={chosen} className="ui-seg--sm ui-seg--pair ui-theme-seg" role="group" aria-label={t('화면 색', 'Colours')}>
            {[
              { theme: 'dark', icon: MOON, title: t('검정 버전', 'Black version') },
              { theme: 'light', icon: SUN, title: t('화이트 버전', 'White version') }
            ].map(({ theme, icon, title }) => (
              <button
                key={theme}
                type="button"
                className={`ui-seg-btn ${chosen === theme ? 'is-active' : ''}`}
                aria-pressed={chosen === theme}
                aria-label={title}
                title={title}
                onClick={() => chosen !== theme && choose(theme)}
              >
                <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
                  <path d={icon} fill="currentColor" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            ))}
          </Seg>

          <Seg active={lang} className="ui-seg--sm ui-seg--pair" role="group" aria-label="Language">
            {['ko', 'en'].map((code) => (
              <button
                key={code}
                type="button"
                className={`ui-seg-btn ${lang === code ? 'is-active' : ''}`}
                aria-pressed={lang === code}
                onClick={() => setLang(code)}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </Seg>
        </div>
      </div>
    </header>
  );
}
