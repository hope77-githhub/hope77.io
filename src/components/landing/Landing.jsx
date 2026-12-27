import React, { useCallback, useEffect, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { PROFILE } from '../../data/profileData';
import { keptPlace } from '../../utils/keepPlace';
import { isFirstRender } from '../usePageEnter';
import { HALL, ROOMS, roomOf } from './walk/tours';
import { show } from './walk/showTexts';
import Walk from './walk/Walk';
import PlanStop, { PLACES } from './walk/PlanStop';
import DoorStop from './walk/DoorStop';
import WindowStop from './walk/WindowStop';
import WholeStop from './walk/WholeStop';
import WallStop from './walk/WallStop';
import TelemetryStop from './walk/TelemetryStop';
import BoardStop from './walk/BoardStop';
import VoiceStop from './walk/VoiceStop';
import LaptopStop from './walk/LaptopStop';
import SkillsStop from './walk/SkillsStop';
import LeadSection from './LeadSection';

/** How far down the home and each room the visitor was last, in screens, so that the way back ends where it began. */
const places = {};

/** What works in each room. */
const MAIN = {
  'log-entry-com-study': VoiceStop,
  'entry-data-quality-guard': BoardStop,
  'log-entry-f1': TelemetryStop,
  'log-entry-fco-liveboost': BoardStop,
  'log-entry-fco-trait': BoardStop,
  'log-entry-neis': LaptopStop,
  'log-entry-skill-collection': SkillsStop
};

const HALL_MENU = [
  { key: 'hero', stop: 0, name: ['평면도', 'Floor plan'] },
  ...PLACES.map((p) => ({ key: p.id, stop: p.stop, name: p.name })),
  { key: 'lead', stop: HALL.last + 1, name: ['연락', 'Contact'] }
];
const [WHOLE, STAGE, WALL] = [1, 2, 3];
/** The two things in a room to walk up to: the one that works, and the board on the wall. */
const spotsOf = (project) => [
  { id: 'main', stop: STAGE, name: show(project).thing },
  { id: 'wall', stop: WALL, name: ['만든 과정', 'How it was made'] }
];

/**
 * The home page: a flat with a room for every project, first as a floor plan and then door by door (see
 * walk/tours.js). A room is a page of its own, with an address, but the walk goes on through the door:
 * `room` is the project whose room the visitor is in. Below the flat is how to get in touch.
 */
export default function Landing({ room, canEnterGarage, resume, isHere, onEnterGarage, onCallCar, onOpenProject, onOpenList, onEnterRoom, onLeaveRoom }) {
  const { t } = useLanguage();
  const tour = room ? roomOf(room) : HALL;

  // Where a tour begins. Loaded again, the page shows the place the reader was at from its first picture on. In
  // from outside he is at the door, and walks in; out of a room he is in front of its door, but the browser's
  // way back from the middle of a room leads to where he went in from, which may be the floor plan.
  const [begun, setBegun] = useState(() => {
    const kept = resume ? places[tour.key] : isFirstRender() ? keptPlace() / window.innerHeight : 0;
    // at a room's door there is nothing to read: straight in it begins with the whole of it
    return { tour, at: Math.max(kept || 0, room ? tour.screensTo(WHOLE) : 0), walkIn: false };
  });
  let start = begun;
  if (begun.tour !== tour) {
    const walkedOut = !(places[begun.tour.key] > 0.1);
    start = room ? { tour, at: 0, walkIn: true } : { tour, at: walkedOut ? HALL.screensTo(begun.tour.door) : (places.hall ?? HALL.screensTo(begun.tour.door)), walkIn: false };
    setBegun(start);
  }

  // The page goes dark behind the home page.
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('ld-page');
    return () => root.classList.remove('ld-page');
  }, []);

  // The 3D garage's code is large: fetch it once the page is idle on a computer, so entering is quick.
  useEffect(() => {
    if (!canEnterGarage) return undefined;
    const slow = navigator.connection && (navigator.connection.saveData || /2g/.test(navigator.connection.effectiveType || ''));
    if (slow || !window.matchMedia('(pointer: fine)').matches) return undefined;
    const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 1));
    const timer = setTimeout(() => idle(() => import('../world/garageEngine')), 6000);
    return () => clearTimeout(timer);
  }, [canEnterGarage]);

  const onPlace = useCallback(
    (screens) => {
      places[tour.key] = screens;
    },
    [tour]
  );

  const hall = {
    menu: HALL_MENU,
    menuLabel: t('집 안에서 이동', 'Move around the home'),
    heading: t(PROFILE.nameKo, PROFILE.nameEn),
    alt: t(
      '위에서 내려다본 아파트. 프로젝트마다 방이 하나씩 있고, 거실과 주방, 욕실, 현관, 발코니가 있습니다. 위쪽에는 #77 차가 선 개러지가 붙어 있습니다.',
      'A flat seen from above: a room for every project, a living room, a kitchen, a bathroom, an entrance and a balcony, and at the back a garage with car #77.'
    ),
    onDoor: (key, walk) => {
      const door = ROOMS.find((r) => r.key === key);
      if (walk.at === door.door) onEnterRoom(door.project);
      else walk.goTo(door.door);
    },
    children: (walk) => (
      <>
        <PlanStop {...walk.stop('hero')} shape={walk.shape} failed={walk.failed} onGo={walk.goTo} onEnter={onEnterRoom} warm={walk.warm} />
        {ROOMS.map((r) => (
          <DoorStop key={r.key} {...walk.stop(r.key)} room={r} warm={walk.warm} onEnter={onEnterRoom} />
        ))}
        <WindowStop
          {...walk.stop('window')}
          canEnterGarage={canEnterGarage}
          still={walk.still}
          onCallCar={() => walk.leave('out', onCallCar)}
          onEnter={() => walk.leave('out', onEnterGarage)}
          onOpenList={onOpenList}
        />
      </>
    )
  };

  const inside = (r) => {
    const { project } = r;
    const p = show(project);
    const next = ROOMS[r.next];
    const spots = spotsOf(project);
    const Main = MAIN[project];
    return {
      onBack: onLeaveRoom,
      menu: [{ key: 'out', stop: 0, name: ['방 나가기', 'Leave'] }, { key: 'whole', stop: WHOLE, name: ['방 전체', 'Room'] }, ...spots.map((s) => ({ key: s.id, stop: s.stop, name: s.name }))],
      menuLabel: t('방 안에서 이동', 'Move around the room'),
      heading: t(...p.name),
      alt: t(`${p.name[0]} 방`, `The room of ${p.name[1]}`),
      children: (walk) => {
        const open = () => walk.leave('in', () => onOpenProject(project));
        return (
          <>
            <WholeStop {...walk.stop('whole')} project={project} spots={spots} onGo={walk.goTo} onOpen={open} />
            <Main
              {...walk.telling('main')}
              project={project}
              title={p.thing}
              steps={p.steps}
              actions={
                <button type="button" className="ld-btn ld-btn--light" onClick={() => walk.goTo(WALL)}>
                  {t('만든 과정 보기', 'How it was made')}
                </button>
              }
            />
            <WallStop
              {...walk.telling('wall')}
              project={project}
              actions={
                <>
                  <button type="button" className="ld-btn ld-btn--light" onClick={open}>
                    {t('프로젝트 자세히 보기', 'Open the project')}
                  </button>
                  <button type="button" className="ld-btn ld-btn--quiet" onPointerEnter={() => walk.warm(next)} onFocus={() => walk.warm(next)} onClick={() => onEnterRoom(next.project)}>
                    {t(`옆방: ${show(next.project).label[0]}`, `Next: ${show(next.project).label[1]}`)}
                  </button>
                </>
              }
            />
          </>
        );
      }
    };
  };

  return (
    <div className="ld">
      <Walk tour={tour} startAt={start.at} walkIn={start.walkIn} isHere={isHere} onPlace={onPlace} {...(room ? inside(tour) : hall)} />
      {!room && <LeadSection onOpenList={onOpenList} />}
    </div>
  );
}
