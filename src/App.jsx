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

// '#/' (or no hash) = the home, a building with a room for every project, '#/room?id=<project id>' =
// one of its rooms, '#/overview' = the 3D garage behind it, '#/list' = the list of projects with the
// career, '#/career' = the same page at the career, '#/contact' = getting in touch, '#/projects?id=<project id>' = a project's own page
const readHash = () => {
  const hash = typeof window !== 'undefined' ? window.location.hash : '';
  const [path, query] = hash.split('?');
  const page = path.startsWith('#/projects')
    ? 'projects'
    : path.startsWith('#/list')
      ? 'list'
      : path.startsWith('#/career')
        ? 'career'
        : path.startsWith('#/contact')
          ? 'contact'
          : path.startsWith('#/overview')
            ? 'overview'
            : path.startsWith('#/room')
              ? 'room'
              : 'home';
  const id = query ? new URLSearchParams(query).get('id') : null;
  // there is no such room: the board on the desk shows those there are
  if (page === 'room' && !PROJECT_ORDER.includes(id)) return { page: 'home', id: null };
  return { page, id };
};

// How deep a page lies: a deeper one slides in from the right, a shallower one from the left
const DEPTH = { home: 0, room: 0, overview: 1, list: 1, career: 1, contact: 1, projects: 2 };
const orderOf = (id) => PROJECT_ORDER.indexOf(id);

const HASH_OF = { home: '#/', overview: '#/overview', list: '#/list', career: '#/career', contact: '#/contact' };
/** The hall and the rooms are one walk: going from one to another is no change of page. */
const isWalk = (page) => page === 'home' || page === 'room';
/** And the projects and the career are one page. */
const isList = (page) => page === 'list' || page === 'career';
/** Whether the address is still that of the walk: it is the first to change when another page is asked for. */
const isOnWalk = () => isWalk(readHash().page);

export default function App() {
  const [hasWebGL] = useState(() => canUseWebGL());

  const [currentPage, setCurrentPage] = useState(() => readHash().page);
  const [selectedProjectId, setSelectedProjectId] = useState(() => readHash().id || DEFAULT_PROJECT_ID);
  // The project the reader has just come back from: its screen in the garage, or its row in the list, is open
  const [backFrom, setBackFrom] = useState(null);

  // Back on the home page from a project, the reader stands where the project was opened from
  const [resumeHome, setResumeHome] = useState(false);

  // Asked for by name, the home shows its front, and from a room also the desk in its hall, wherever in it the reader is.
  // The bar at the top lights up its name in front
  const [planAsked, setPlanAsked] = useState(() => ({ at: 'front' }));
  const [atPlan, setAtPlan] = useState(true);

  // Which part of the list was asked for, and which one is being read: the bar at the top lights up its name
  const [partAsked, setPartAsked] = useState(() => ({ part: readHash().page }));
  const [partRead, setPartRead] = useState('list');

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
      if (isList(page) && isList(was)) {
        setCurrentPage(page);
        setPartAsked({ part: page });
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
      setBackFrom(latest.current.page === 'projects' ? latest.current.projectId : null);
      setResumeHome(isWalk(page));
      setPartAsked({ part: page });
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

  const navigateTo = (page, projectId, resume = false, at = 'front') => {
    setPageDirection(DEPTH[page] - DEPTH[currentPage]);
    setResumeHome(resume);
    if (page === 'home') setPlanAsked({ at });
    setPartAsked({ part: page });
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
    // in the home the walk finds its own place, and so does the list
    if ((isWalk(page) && isWalk(currentPage)) || (isList(page) && isList(currentPage))) return;
    // The new page is already rendered, so jump straight to its top instead of
    // smooth-scrolling through it ('instant' overrides html { scroll-behavior: smooth }).
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  // without WebGL there is no garage: its address shows the list
  const showGarage = currentPage === 'overview' && hasWebGL;
  const showList = isList(currentPage) || (currentPage === 'overview' && !hasWebGL);
  const isHome = isWalk(currentPage);

  // The building stays where it is behind the pages one reads, so that the way back into it has nothing to load. Only the garage
  // needs all the room there is. `visit` counts how often one has come in, and `room` is the one that is open in there
  const room = currentPage === 'room' ? selectedProjectId : null;
  let [walk, setWalk] = useState({ kept: isHome, here: isHome, room, visit: 0 });
  if (isHome ? !walk.here || walk.room !== room : walk.here || (walk.kept && showGarage)) {
    walk = isHome ? { kept: true, here: true, room, visit: walk.visit + (walk.here ? 0 : 1) } : { ...walk, here: false, kept: walk.kept && !showGarage };
    setWalk(walk);
  }
  const openProject = (projectId) => navigateTo('projects', projectId);
  const enterRoom = (projectId) => navigateTo('room', projectId);
  // out of a room by its door, the reader is in front of it: no other page, and not the front of the building
  const leaveRoom = () => {
    if (window.history.state?.fromHall) {
      window.history.back();
      return;
    }
    setCurrentPage('home');
    window.location.hash = HASH_OF.home;
  };
  const lit = isHome ? (currentPage === 'home' && atPlan ? 'home' : null) : showGarage ? null : currentPage === 'contact' ? 'contact' : showList ? partRead : 'list';

  return (
    <LanguageProvider>
      <TopAppBar currentPage={lit} onNavigate={navigateTo} variant={showGarage || isHome || currentPage === 'contact' ? 'world' : 'default'} />

      <main className="app-container">
        {walk.kept && (
          <Landing
            away={!isHome}
            visit={walk.visit}
            room={walk.room}
            canEnterGarage={hasWebGL}
            resume={resumeHome}
            onEnterGarage={() => navigateTo('overview')}
            onOpenProject={openProject}
            onOpenList={() => navigateTo('list')}
            onOpenCareer={() => navigateTo('career')}
            onEnterRoom={enterRoom}
            onContact={() => navigateTo('contact')}
            isHere={isOnWalk}
            planAsked={planAsked}
            onDesk={() => navigateTo('home', undefined, false, 'desk')}
            onAtPlan={setAtPlan}
            onLeaveRoom={leaveRoom}
          />
        )}

        {showGarage && (
          <GarageWorld
            key={backFrom || 'garage'}
            focusProjectId={backFrom}
            onOpenProject={openProject}
            onOpenList={() => navigateTo('list')}
            onPlan={() => navigateTo('home')}
          />
        )}

        {showList && (
          <>
            <OverviewPage openId={backFrom} onOpenProject={openProject} asked={partAsked} onRead={setPartRead} />
            <AppFooter />
          </>
        )}

        {currentPage === 'contact' && <ContactPage onOpenCareer={() => navigateTo('career')} />}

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
