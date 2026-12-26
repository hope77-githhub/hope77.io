import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import Seg from './ui/Seg';
import avatar from '../assets/images/profile/jahoon-jang-avatar.jpeg';

const PAGES = [
  { key: 'home', ko: '분석실', en: 'The room' },
  { key: 'list', ko: '프로젝트 목록', en: 'Project list' }
];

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
          aria-label={t('장자훈, 처음으로', 'Jahoon Jang, to the start')}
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
              {t(page.ko, page.en)}
            </button>
          ))}
        </Seg>

        <div className="ui-topbar-right">
          <Seg active={chosen} className="ui-seg--sm ui-seg--pair ui-theme-seg" role="group" aria-label={t('화면 색', 'Colours')}>
            {[
              { theme: 'dark', icon: 'fas fa-moon', title: t('검정 버전', 'Black version') },
              { theme: 'light', icon: 'fas fa-sun', title: t('화이트 버전', 'White version') }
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
                <i className={icon} aria-hidden="true"></i>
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
