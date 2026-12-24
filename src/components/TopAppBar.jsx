import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import Seg from './ui/Seg';
import avatar from '../assets/images/profile/jahoon-jang-avatar.jpeg';

export default function TopAppBar({ onOpenTerminal, currentPage = 'home', onNavigate, variant = 'default', garageTab = false, viewMode = null, onSwitchView }) {
  const { lang, setLang, t } = useLanguage();
  const { chosen, choose } = useTheme();

  // the overview opens the 3D garage when this browser shows it, else the 2D record
  const pages = [
    { key: 'home', labelKo: '홈', labelEn: 'Home' },
    garageTab
      ? { key: 'overview', labelKo: '개러지', labelEn: 'Garage' }
      : { key: 'overview', labelKo: '소개', labelEn: 'About' },
    { key: 'projects', labelKo: '프로젝트', labelEn: 'Projects' }
  ];

  return (
    <header className={`ui-topbar${variant === 'world' ? ' ui-topbar--world' : ''}`}>
      <div className="ui-wrap ui-topbar-inner">
        <button
          type="button"
          className="ui-brand"
          onClick={() => onNavigate && onNavigate('home')}
          aria-label={t('홈으로', 'Go to the home page')}
        >
          <img className="ui-brand-avatar" src={avatar} alt="" width="36" height="36" />
          <span className="ui-brand-name">{t('장자훈', 'Jahoon Jang')}</span>
        </button>

        <Seg as="nav" active={currentPage} className="ui-topbar-nav" aria-label={t('페이지', 'Pages')}>
          {pages.map((page) => (
            <button
              key={page.key}
              type="button"
              className={`ui-seg-btn ui-nav-${page.key} ${currentPage === page.key ? 'is-active' : ''}`}
              aria-current={currentPage === page.key ? 'page' : undefined}
              onClick={() => onNavigate && onNavigate(page.key)}
            >
              {lang === 'en' ? page.labelEn : page.labelKo}
            </button>
          ))}
        </Seg>

        <div className="ui-topbar-right">
          {viewMode && onSwitchView && (
            <Seg active={viewMode} className="ui-seg--sm ui-view-seg" role="group" aria-label={t('화면 방식', 'View')}>
              {[
                { mode: '2d', title: t('가벼운 2D 화면 (3D가 버벅일 때)', 'Light 2D view (if the 3D stutters)') },
                { mode: '3d', title: t('3D 개러지', '3D garage') }
              ].map(({ mode, title }) => (
                <button
                  key={mode}
                  type="button"
                  className={`ui-seg-btn ${viewMode === mode ? 'is-active' : ''}`}
                  aria-pressed={viewMode === mode}
                  title={title}
                  onClick={() => viewMode !== mode && onSwitchView(mode)}
                >
                  {mode.toUpperCase()}
                </button>
              ))}
            </Seg>
          )}

          {onOpenTerminal && (
            <button
              type="button"
              className="ui-btn ui-btn--gray ui-btn--sm ui-pitwall-btn"
              title={t('F1 피트월 & 텔레메트리 콘솔 열기', 'Open the Pit Wall telemetry console')}
              aria-label={t('피트월 콘솔 열기', 'Open Pit Wall console')}
              onClick={onOpenTerminal}
            >
              <span className="ui-live-dot" aria-hidden="true"></span>
              <span className="ui-pitwall-label">Pit Wall</span>
            </button>
          )}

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
