import React, { useCallback, useEffect, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { PROFILE } from '../../data/profileData';
import { keptPlace } from '../../utils/keepPlace';
import { isFirstRender } from '../usePageEnter';
import { HALL, ROOMS, roomOf } from './walk/tours';
import { show } from './walk/showTexts';
import Walk from './walk/Walk';
import HallStop, { DOORS } from './walk/HallStop';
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

/** How far down the hall and each room the visitor was last, in screens, so that the way back ends where it began. */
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
  { key: 'hero', stop: 0, name: ['현관', 'Entrance'] },
  ...DOORS.map((d) => ({ key: d.id, stop: d.stop, name: d.name })),
  { key: 'lead', stop: HALL.last + 1, name: ['연락', 'Contact'] }
];
const [WHOLE, STAGE, WALL] = [1, 2, 3];
/** The two things in a room to walk up to: the one that works, and the board on the wall. */
const spotsOf = (project) => [
  { id: 'main', stop: STAGE, name: show(project).thing },
  { id: 'wall', stop: WALL, name: ['만든 과정', 'How it was made'] }
];

/**
 * The home page: the hall of an apartment house with a door for every project, and the rooms behind the doors
 * (see walk/tours.js). A room is a page of its own, with an address, but the walk goes on through the door:
 * `room` is the project whose room the visitor is in. Below the hall is how to get in touch.
 */
export default function Landing({ room, canEnterGarage, resume, isHere, onEnterGarage, onCallCar, onOpenProject, onOpenList, onEnterRoom, onLeaveRoom }) {
  const { t } = useLanguage();
  const tour = room ? roomOf(room) : HALL;

  // Where a tour begins. Loaded again, the page shows the place the reader was at from its first picture on. In
  // from the hall he is at the door, and walks in; out of a room he is in front of its door.
  const [begun, setBegun] = useState(() => {
    const kept = resume ? places[tour.key] : isFirstRender() ? keptPlace() / window.innerHeight : 0;
    // at a room's door there is nothing to read: straight in it begins with the whole of it
    return { tour, at: Math.max(kept || 0, room ? tour.screensTo(WHOLE) : 0), walkIn: false };
  });
  let start = begun;
  if (begun.tour !== tour) {
    start = room ? { tour, at: 0, walkIn: true } : { tour, at: HALL.screensTo(begun.tour.door), walkIn: false };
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
    menuLabel: t('복도에서 이동', 'Move along the hall'),
    heading: t(PROFILE.nameKo, PROFILE.nameEn),
    alt: t('현관에서 본 긴 복도. 프로젝트마다 색이 다른 문이 있고, 끝에는 유리 너머로 개러지가 보입니다.', 'A long hall seen from its entrance: a door in its own colour for every project, and a garage behind glass at the end.'),
    onDoor: (door, walk) => (walk.at === door + 1 ? onEnterRoom(ROOMS[door].project) : walk.goTo(door + 1)),
    children: (walk) => (
      <>
        <HallStop {...walk.stop('hero')} shape={walk.shape} failed={walk.failed} onGo={walk.goTo} />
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
      menu: [{ key: 'hall', stop: 0, name: ['복도', 'Hallway'] }, { key: 'whole', stop: WHOLE, name: ['방 전체', 'Room'] }, ...spots.map((s) => ({ key: s.id, stop: s.stop, name: s.name }))],
      menuLabel: t('방 안에서 이동', 'Move around the room'),
      heading: t(...p.name),
      alt: t(`${r.number}호, ${p.name[0]} 방`, `Room ${r.number}: ${p.name[1]}`),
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
                    {t(`${next.number}호로 가기`, `Go to ${next.number}`)}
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
