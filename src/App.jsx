import React, { useState, useEffect } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import LogStreamOverlay from './components/LogStreamOverlay';
import TopAppBar from './components/TopAppBar';
import ProfileSection from './components/ProfileSection';
import ProjectsOverview from './components/ProjectsOverview';
import HistorySection from './components/HistorySection';
import { CertificationsSection, PrinciplesSection } from './components/CredentialsSection';
import ProjectsPage from './components/ProjectsPage';
import PaddockLounge from './components/PaddockLounge';
import AppFooter from './components/AppFooter';
import { DEFAULT_PROJECT_ID } from './data/projects';
import usePageEnter, { markFirstRenderDone } from './components/usePageEnter';
import './styles/style.css';

/** The overview's content column; rises in when the reader comes back from a project. */
function OverviewPage({ children }) {
  const enter = usePageEnter();
  return <div className={`ui-wrap ui-page${enter}`}>{children}</div>;
}

const readHash = () => {
  const hash = typeof window !== 'undefined' ? window.location.hash : '';
  const [path, query] = hash.split('?');
  const page = path.startsWith('#/projects') ? 'projects' : 'overview';
  const id = query ? new URLSearchParams(query).get('id') : null;
  return { page, id };
};

export default function App() {
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);

  // URL hash router: '#/overview' | '#/projects?id=<project id>'
  const [currentPage, setCurrentPage] = useState(() => readHash().page);
  const [selectedProjectId, setSelectedProjectId] = useState(() => readHash().id || DEFAULT_PROJECT_ID);

  // Follow the browser's back / forward buttons
  useEffect(() => {
    const handleHashChange = () => {
      const { page, id } = readHash();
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
    setCurrentPage(page);
    if (projectId) setSelectedProjectId(projectId);
    if (page === 'projects') {
      window.location.hash = `#/projects?id=${projectId || selectedProjectId}`;
    } else {
      window.location.hash = '#/overview';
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

  return (
    <LanguageProvider>
      {/* Pit Wall telemetry overlay (opened from the top bar) */}
      <LogStreamOverlay isOpen={isTerminalOpen} onClose={() => setIsTerminalOpen(false)} />

      <TopAppBar
        onOpenTerminal={() => setIsTerminalOpen(true)}
        currentPage={currentPage}
        onNavigate={navigateTo}
      />

      <main className="app-container">
        {currentPage === 'overview' ? (
          <>
            <OverviewPage>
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
        ) : (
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
