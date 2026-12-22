import React, { useState, useEffect, useRef } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import LogStreamOverlay from './components/LogStreamOverlay';
import TopAppBar from './components/TopAppBar';
import ProfileSection from './components/ProfileSection';
import ProjectsOverview from './components/ProjectsOverview';
import HistorySection from './components/HistorySection';
import { CertificationsSection, PrinciplesSection } from './components/CredentialsSection';
import ProjectsPage from './components/ProjectsPage';
import PaddockLounge from './components/PaddockLounge';
import AppFooter from './components/AppFooter';
import GarageWorld, { canUseWebGL } from './components/world/GarageWorld';
import Landing from './components/landing/Landing';
import { DEFAULT_PROJECT_ID } from './data/projects';
import usePageEnter, { markFirstRenderDone } from './components/usePageEnter';
import './styles/style.css';

/** The overview's content column; rises in when the reader comes back from a project. */
function OverviewPage({ children }) {
  const enter = usePageEnter();
  return <div className={`ui-wrap ui-page${enter}`}>{children}</div>;
}

/** 2D view: shown above the card overview when the 3D garage is available. */
function BackToGarage({ onClick, remembered }) {
  const { t } = useLanguage();
  return (
    <div className="cw-list-back">
      <span>
        {t('가벼운 2D 화면으로 보고 있습니다.', 'You are on the light 2D view.')}
        {remembered && <span className="cw-list-note">{t(' 다음에 와도 2D로 열립니다.', ' It will open in 2D next time too.')}</span>}
      </span>
      <button type="button" className="cw-btn cw-btn--primary" onClick={onClick}>
        <i className="fas fa-cube" aria-hidden="true"></i>
        {t('3D 개러지로 보기', 'Open the 3D Garage')}
      </button>
    </div>
  );
}

// '#/' (or no hash) = home page, '#/overview' = 3D garage (or the 2D overview when that was chosen),
// '#/list' = 2D overview, '#/projects?id=<project id>'
const readHash = () => {
  const hash = typeof window !== 'undefined' ? window.location.hash : '';
  const [path, query] = hash.split('?');
  const page = path.startsWith('#/projects')
    ? 'projects'
    : path.startsWith('#/list')
      ? 'list'
      : path.startsWith('#/overview')
        ? 'overview'
        : 'home';
  const id = query ? new URLSearchParams(query).get('id') : null;
  return { page, id };
};

const HASH_OF = { home: '#/', overview: '#/overview', list: '#/list' };

// 2D or 3D for the overview, kept for the next visit: the 3D garage is heavy on slower computers and phones
const VIEW_KEY = 'hope77.view';
const readViewPref = () => {
  try {
    return window.localStorage.getItem(VIEW_KEY) === '2d' ? '2d' : '3d';
  } catch {
    return '3d';
  }
};

export default function App() {
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [hasWebGL] = useState(() => canUseWebGL());
  const [viewPref, setViewPref] = useState(readViewPref);

  const [currentPage, setCurrentPage] = useState(() => readHash().page);
  const [selectedProjectId, setSelectedProjectId] = useState(() => readHash().id || DEFAULT_PROJECT_ID);
  // When the reader comes back from a project, the garage opens on that project's screen
  const [garageFocus, setGarageFocus] = useState(null);

  // Back on the home page from a project, the reader stands where the project was opened from
  const [resumeHome, setResumeHome] = useState(false);
  // The page a project was opened from, for the way back at its top
  const [openedFrom, setOpenedFrom] = useState(null);

  const latest = useRef({ page: currentPage, projectId: selectedProjectId });
  latest.current = { page: currentPage, projectId: selectedProjectId };

  // Follow the browser's back / forward buttons
  useEffect(() => {
    const handleHashChange = () => {
      const { page, id } = readHash();
      if (page === latest.current.page) return;
      setGarageFocus(latest.current.page === 'projects' && page === 'overview' ? latest.current.projectId : null);
      setResumeHome(latest.current.page !== 'home' && page === 'home');
      setCurrentPage(page);
      if (id) setSelectedProjectId(id);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // From here on, a page or project that mounts is a switch, so it animates in
  useEffect(() => {
    markFirstRenderDone();
  }, []);

  const navigateTo = (page, projectId, resume = false) => {
    setResumeHome(resume);
    if (page === 'projects') setOpenedFrom(currentPage === 'projects' ? openedFrom : currentPage);
    setGarageFocus(currentPage === 'projects' && page === 'overview' ? selectedProjectId : null);
    setCurrentPage(page);
    if (projectId) setSelectedProjectId(projectId);
    if (page === 'projects') {
      window.location.hash = `#/projects?id=${projectId || selectedProjectId}`;
    } else {
      window.location.hash = HASH_OF[page] || '#/';
    }
    // The new page is already rendered, so jump straight to its top instead of
    // smooth-scrolling through it ('instant' overrides html { scroll-behavior: smooth }).
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const switchView = (mode) => {
    setViewPref(mode);
    try {
      window.localStorage.setItem(VIEW_KEY, mode);
    } catch {
      // private mode: the choice lasts for this visit only
    }
    navigateTo(mode === '2d' ? 'list' : 'overview');
  };

  // No explicit behavior: the CSS decides (smooth, or instant under reduced motion).
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ block: 'start' });
  };

  const showGarage = currentPage === 'overview' && hasWebGL && viewPref === '3d';
  const showList = currentPage === 'list' || (currentPage === 'overview' && !showGarage);
  // the 2D / 3D switch: on the overview, when this browser can show the 3D garage at all
  const viewMode = hasWebGL && (currentPage === 'overview' || currentPage === 'list') ? (showGarage ? '3d' : '2d') : null;
  const isHome = currentPage === 'home';

  return (
    <LanguageProvider>
      {/* Pit Wall telemetry overlay (opened from the top bar) */}
      <LogStreamOverlay isOpen={isTerminalOpen} onClose={() => setIsTerminalOpen(false)} />

      <TopAppBar
        onOpenTerminal={() => setIsTerminalOpen(true)}
        currentPage={currentPage === 'list' ? 'overview' : currentPage}
        onNavigate={navigateTo}
        variant={showGarage || isHome ? 'world' : 'default'}
        garageTab={hasWebGL && viewPref === '3d' && currentPage !== 'list'}
        viewMode={viewMode}
        onSwitchView={switchView}
      />

      <main className="app-container">
        {isHome && (
          <Landing
            canEnterGarage={hasWebGL}
            resume={resumeHome}
            onEnterGarage={() => switchView('3d')}
            onOpenProject={(projectId) => navigateTo('projects', projectId)}
            onOpenRecord={() => navigateTo('list')}
          />
        )}

        {showGarage && (
          <GarageWorld
            key={garageFocus || 'garage'}
            focusProjectId={garageFocus}
            paused={isTerminalOpen}
            onOpenProject={(projectId) => navigateTo('projects', projectId)}
            onOpenList={() => switchView('2d')}
            onOpenPitWall={() => setIsTerminalOpen(true)}
          />
        )}

        {showList && (
          <>
            <OverviewPage>
              {hasWebGL && <BackToGarage onClick={() => switchView('3d')} remembered={viewPref === '2d'} />}

              {/* 1. Who I am */}
              <ProfileSection
                onNavigateToProjects={(projectId) => navigateTo('projects', projectId)}
                onNavigateToHistory={() => scrollToSection('history')}
              />

              {/* 2. Projects, most important first */}
              <ProjectsOverview onOpenProject={(projectId) => navigateTo('projects', projectId)} />

              {/* 3. Career & research */}
              <HistorySection onNavigateToProject={(projectId) => navigateTo('projects', projectId)} />

              {/* 4. Certifications, 5. How I work */}
              <CertificationsSection />
              <PrinciplesSection />

              {/* 6. Mini game */}
              <div className="ui-section ui-lounge">
                <PaddockLounge />
              </div>
            </OverviewPage>
            <AppFooter />
          </>
        )}

        {currentPage === 'projects' && (
          <>
            <ProjectsPage
              selectedProjectId={selectedProjectId}
              openedFrom={openedFrom}
              onBack={() => navigateTo(openedFrom, undefined, true)}
              onSelectProject={(id) => {
                setSelectedProjectId(id);
                window.location.hash = `#/projects?id=${id}`;
              }}
              onNavigateToOverview={() => navigateTo('overview')}
            />
            <AppFooter />
          </>
        )}
      </main>
    </LanguageProvider>
  );
}
