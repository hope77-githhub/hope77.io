import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import TopAppBar from './components/TopAppBar';
import OverviewPage from './components/overview/OverviewPage';
import ProjectsPage from './components/ProjectsPage';
import ContactPage from './components/ContactPage';
import AppFooter from './components/AppFooter';
import GarageWorld, { canUseWebGL } from './components/world/GarageWorld';
import Landing from './components/landing/Landing';
import { DEFAULT_PROJECT_ID, PROJECT_ORDER } from './data/projects';
import { markFirstRenderDone, setPageDirection } from './components/usePageEnter';
import { keepPlace, takePlace } from './utils/keepPlace';
import './styles/style.css';

// '#/' (or no hash) = the home, the floor plan of a flat with a room for every project, '#/room?id=<project id>' =
// one of its rooms, '#/overview' = the 3D garage at the back of the flat, '#/list' = the list of projects with the
// career, '#/contact' = getting in touch, '#/projects?id=<project id>' = a project's own page
const readHash = () => {
  const hash = typeof window !== 'undefined' ? window.location.hash : '';
  const [path, query] = hash.split('?');
  const page = path.startsWith('#/projects')
    ? 'projects'
    : path.startsWith('#/list')
      ? 'list'
      : path.startsWith('#/contact')
        ? 'contact'
        : path.startsWith('#/overview')
          ? 'overview'
          : path.startsWith('#/room')
            ? 'room'
            : 'home';
  const id = query ? new URLSearchParams(query).get('id') : null;
  // there is no such room: the floor plan shows those there are
  if (page === 'room' && !PROJECT_ORDER.includes(id)) return { page: 'home', id: null };
  return { page, id };
};

// How deep a page lies: a deeper one slides in from the right, a shallower one from the left
const DEPTH = { home: 0, room: 0, overview: 1, list: 1, contact: 1, projects: 2 };
const orderOf = (id) => PROJECT_ORDER.indexOf(id);

const HASH_OF = { home: '#/', overview: '#/overview', list: '#/list', contact: '#/contact' };
/** The hall and the rooms are one walk: going from one to another is no change of page. */
const isWalk = (page) => page === 'home' || page === 'room';
/** Whether the address is still that of the walk: it is the first to change when another page is asked for. */
const isOnWalk = () => isWalk(readHash().page);

export default function App() {
  const [hasWebGL] = useState(() => canUseWebGL());

  const [currentPage, setCurrentPage] = useState(() => readHash().page);
  const [selectedProjectId, setSelectedProjectId] = useState(() => readHash().id || DEFAULT_PROJECT_ID);
  // The project the reader has just come back from: its screen in the garage, or its row in the list, is open
  const [backFrom, setBackFrom] = useState(null);

  // The garage is entered from the home page by calling car #77 in for its pit stop
  const [callCar, setCallCar] = useState(false);

  // Back on the home page from a project, the reader stands where the project was opened from
  const [resumeHome, setResumeHome] = useState(false);

  // Asked for by name, the home shows its floor plan, wherever in it the reader is. The bar at the top lights up its name there
  const [planAsked, setPlanAsked] = useState(0);
  const [atPlan, setAtPlan] = useState(true);

  // The page a project was opened from, for the way back at its top
  const [openedFrom, setOpenedFrom] = useState(null);

  const latest = useRef({ page: currentPage, projectId: selectedProjectId });
  latest.current = { page: currentPage, projectId: selectedProjectId };

  // Follow the browser's back / forward buttons
  useEffect(() => {
    const handleHashChange = () => {
      const { page, id } = readHash();
      const { page: was, projectId } = latest.current;
      // the page went there itself, and only the address has followed
      if (page === was && (!id || id === projectId)) return;
      if (isWalk(page) && isWalk(was)) {
        setCurrentPage(page);
        if (id) setSelectedProjectId(id);
        return;
      }
      if (page === was) {
        // from one project to another
        if (page !== 'projects') return;
        setPageDirection(orderOf(id) - orderOf(projectId));
        setSelectedProjectId(id);
        window.scrollTo({ top: 0, behavior: 'instant' });
        return;
      }
      setPageDirection(DEPTH[page] - DEPTH[was]);
      setCallCar(false);
      setBackFrom(latest.current.page === 'projects' ? latest.current.projectId : null);
      setResumeHome(isWalk(page));
      setCurrentPage(page);
      if (id) setSelectedProjectId(id);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // A page that is loaded again opens where the reader was
  useLayoutEffect(() => {
    takePlace();
    return keepPlace();
  }, []);

  // From here on, a page or project that mounts is a switch, so it animates in
  useEffect(() => {
    markFirstRenderDone();
  }, []);

  const navigateTo = (page, projectId, resume = false) => {
    setPageDirection(DEPTH[page] - DEPTH[currentPage]);
    setResumeHome(resume);
    if (page === 'home') setPlanAsked((n) => n + 1);
    setCallCar(false);
    if (page === 'projects') setOpenedFrom(currentPage === 'projects' ? openedFrom : currentPage);
    setBackFrom(currentPage === 'projects' ? selectedProjectId : null);
    setCurrentPage(page);
    if (projectId) setSelectedProjectId(projectId);
    if (page === 'projects' || page === 'room') {
      window.location.hash = `#/${page}?id=${projectId || selectedProjectId}`;
      // into a room straight from the home: then the way out is the browser's way back
      if (page === 'room' && currentPage === 'home') window.history.replaceState({ fromHall: true }, '');
    } else {
      window.location.hash = HASH_OF[page] || '#/';
    }
    // in the home the walk finds its own place
    if (isWalk(page) && isWalk(currentPage)) return;
    // The new page is already rendered, so jump straight to its top instead of
    // smooth-scrolling through it ('instant' overrides html { scroll-behavior: smooth }).
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  // without WebGL there is no garage: its address shows the list
  const showGarage = currentPage === 'overview' && hasWebGL;
  const showList = currentPage === 'list' || (currentPage === 'overview' && !hasWebGL);
  const isHome = isWalk(currentPage);
  const openProject = (projectId) => navigateTo('projects', projectId);
  const enterRoom = (projectId) => navigateTo('room', projectId);
  // out of a room by its door, the reader is in front of it: no other page, and not the floor plan
  const leaveRoom = () => {
    if (window.history.state?.fromHall) {
      window.history.back();
      return;
    }
    setCurrentPage('home');
    window.location.hash = HASH_OF.home;
  };
  const lit = isHome ? (currentPage === 'home' && atPlan ? 'home' : null) : showGarage ? null : currentPage === 'contact' ? 'contact' : 'list';

  return (
    <LanguageProvider>
      <TopAppBar currentPage={lit} onNavigate={navigateTo} variant={showGarage || isHome || currentPage === 'contact' ? 'world' : 'default'} />

      <main className="app-container">
        {isHome && (
          <Landing
            room={currentPage === 'room' ? selectedProjectId : null}
            canEnterGarage={hasWebGL}
            resume={resumeHome}
            onEnterGarage={() => navigateTo('overview')}
            onCallCar={() => {
              navigateTo('overview');
              setCallCar(true);
            }}
            onOpenProject={openProject}
            onOpenList={() => navigateTo('list')}
            onEnterRoom={enterRoom}
            onContact={() => navigateTo('contact')}
            isHere={isOnWalk}
            planAsked={planAsked}
            onPlan={() => navigateTo('home')}
            onAtPlan={setAtPlan}
            onLeaveRoom={leaveRoom}
          />
        )}

        {showGarage && (
          <GarageWorld
            key={backFrom || 'garage'}
            focusProjectId={backFrom}
            callCar={callCar}
            onOpenProject={openProject}
            onOpenList={() => navigateTo('list')}
            onPlan={() => navigateTo('home')}
          />
        )}

        {showList && (
          <>
            <OverviewPage openId={backFrom} onOpenProject={openProject} />
            <AppFooter />
          </>
        )}

        {currentPage === 'contact' && <ContactPage onOpenList={() => navigateTo('list')} />}

        {currentPage === 'projects' && (
          <>
            <ProjectsPage
              selectedProjectId={selectedProjectId}
              openedFrom={openedFrom}
              onBack={() => navigateTo(openedFrom, undefined, true)}
              onSelectProject={(id) => {
                setPageDirection(orderOf(id) - orderOf(selectedProjectId));
                setSelectedProjectId(id);
                window.location.hash = `#/projects?id=${id}`;
              }}
              onNavigateToOverview={() => navigateTo('list')}
            />
            <AppFooter />
          </>
        )}
      </main>
    </LanguageProvider>
  );
}
