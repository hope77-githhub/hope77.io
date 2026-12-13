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
import { DEFAULT_PROJECT_ID } from './data/projects';
import usePageEnter, { markFirstRenderDone } from './components/usePageEnter';
import './styles/style.css';

/** The overview's content column; rises in when the reader comes back from a project. */
function OverviewPage({ children }) {
  const enter = usePageEnter();
  return <div className={`ui-wrap ui-page${enter}`}>{children}</div>;
}

/** List view: shown above the card overview when the 3D garage is available. */
function BackToGarage({ onClick }) {
  const { t } = useLanguage();
  return (
    <div className="cw-list-back">
      <span>{t('이 화면은 3D 개러지의 목록 보기입니다.', 'This is the list version of the 3D garage.')}</span>
      <button type="button" className="cw-btn cw-btn--primary" onClick={onClick}>
        <i className="fas fa-cube" aria-hidden="true"></i>
        {t('3D 개러지로 보기', 'Open the 3D Garage')}
      </button>
    </div>
  );
}

// '#/overview' = 3D garage, '#/list' = card overview, '#/projects?id=<project id>'
const readHash = () => {
  const hash = typeof window !== 'undefined' ? window.location.hash : '';
  const [path, query] = hash.split('?');
  const page = path.startsWith('#/projects') ? 'projects' : path.startsWith('#/list') ? 'list' : 'overview';
  const id = query ? new URLSearchParams(query).get('id') : null;
  return { page, id };
};

const HASH_OF = { overview: '#/overview', list: '#/list' };

export default function App() {
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [hasWebGL] = useState(() => canUseWebGL());

  const [currentPage, setCurrentPage] = useState(() => readHash().page);
  const [selectedProjectId, setSelectedProjectId] = useState(() => readHash().id || DEFAULT_PROJECT_ID);
  // When the reader comes back from a project, the garage opens on that project's screen
  const [garageFocus, setGarageFocus] = useState(null);

  const latest = useRef({ page: currentPage, projectId: selectedProjectId });
  latest.current = { page: currentPage, projectId: selectedProjectId };

  // Follow the browser's back / forward buttons
  useEffect(() => {
    const handleHashChange = () => {
      const { page, id } = readHash();
      if (page === latest.current.page) return;
      setGarageFocus(latest.current.page === 'projects' && page === 'overview' ? latest.current.projectId : null);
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

  const navigateTo = (page, projectId) => {
    setGarageFocus(currentPage === 'projects' && page === 'overview' ? selectedProjectId : null);
    setCurrentPage(page);
    if (projectId) setSelectedProjectId(projectId);
    if (page === 'projects') {
      window.location.hash = `#/projects?id=${projectId || selectedProjectId}`;
    } else {
      window.location.hash = HASH_OF[page] || '#/overview';
    }
    // The new page is already rendered, so jump straight to its top instead of
    // smooth-scrolling through it ('instant' overrides html { scroll-behavior: smooth }).
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  // No explicit behavior: the CSS decides (smooth, or instant under reduced motion).
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ block: 'start' });
  };

  const showGarage = currentPage === 'overview' && hasWebGL;
  const showList = currentPage === 'list' || (currentPage === 'overview' && !hasWebGL);

  return (
    <LanguageProvider>
      {/* Pit Wall telemetry overlay (opened from the top bar) */}
      <LogStreamOverlay isOpen={isTerminalOpen} onClose={() => setIsTerminalOpen(false)} />

      <TopAppBar
        onOpenTerminal={() => setIsTerminalOpen(true)}
        currentPage={currentPage === 'list' ? 'overview' : currentPage}
        onNavigate={navigateTo}
        variant={showGarage ? 'world' : 'default'}
      />

      <main className="app-container">
        {showGarage && (
          <GarageWorld
            key={garageFocus || 'garage'}
            focusProjectId={garageFocus}
            paused={isTerminalOpen}
            onOpenProject={(projectId) => navigateTo('projects', projectId)}
            onOpenList={() => navigateTo('list')}
            onOpenPitWall={() => setIsTerminalOpen(true)}
          />
        )}

        {showList && (
          <>
            <OverviewPage>
              {hasWebGL && <BackToGarage onClick={() => navigateTo('overview')} />}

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
